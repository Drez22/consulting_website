/*
  IndexNow submitter. Runs in GitHub Actions after Vercel reports a successful
  Production deployment (see .github/workflows/indexnow.yml), never for
  previews.

  It compares the sitemap of the deployed commit with the sitemap of the
  previous Production deployment, both built from the route registry
  (app/sitemap.ts), and submits only:
    added    URLs that are new in the sitemap
    updated  URLs whose lastmod (the registry's `updated` date) changed
    removed  URLs that left the sitemap
  A code change that does not touch `updated` is not a material update, so it
  is not submitted.

  Usage (from consulting_website/, with tsx):
    npx tsx scripts/indexnow/indexnow.ts --prev-root <dir> [--dry-run]
    npx tsx scripts/indexnow/indexnow.ts --all [--dry-run]

  The results table goes to stdout and, in Actions, to the job summary.
*/

import { appendFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Drafts must be excluded exactly as in the production build.
(process.env as Record<string, string>).NODE_ENV = "production";

export const INDEXNOW_KEY = "361db877619239cd30eb1342705aa7e9";
const SITE = "https://www.drezdandale.com";
const HOST = new URL(SITE).host;
const KEY_LOCATION = `${SITE}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

type Entry = { url: string; lastModified: string };
type Change = { url: string; reason: "added" | "updated" | "removed" | "full"; live?: number };

const MEANING: Record<number, string> = {
  200: "OK: URLs received",
  202: "Accepted: URLs received, key validation pending",
  400: "Bad request: invalid format",
  403: "Forbidden: key not valid (key file missing or wrong)",
  422: "Unprocessable: URLs do not belong to the host, or key format wrong",
  429: "Too many requests: retry later",
};

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

async function loadSitemap(root: string): Promise<Entry[]> {
  const mod = await import(pathToFileURL(resolve(root, "app/sitemap.ts")).href);
  const fn = (mod.default?.default ?? mod.default) as () => { url: string; lastModified?: string | Date }[];
  return fn().map((e) => ({ url: e.url, lastModified: String(e.lastModified ?? "") }));
}

export function diff(prev: Entry[], curr: Entry[]): Change[] {
  const before = new Map(prev.map((e) => [e.url, e.lastModified]));
  const after = new Map(curr.map((e) => [e.url, e.lastModified]));
  const out: Change[] = [];
  for (const [url, mod] of after) {
    if (!before.has(url)) out.push({ url, reason: "added" });
    else if (before.get(url) !== mod) out.push({ url, reason: "updated" });
  }
  for (const url of before.keys()) if (!after.has(url)) out.push({ url, reason: "removed" });
  return out;
}

// Canonical production URLs only: right scheme and host, no query or fragment.
export function isCanonical(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.host === HOST && !u.search && !u.hash;
  } catch {
    return false;
  }
}

async function status(url: string): Promise<number> {
  try {
    const res = await fetch(url, { method: "GET", redirect: "manual", headers: { "user-agent": "indexnow-check" } });
    return res.status;
  } catch {
    return 0;
  }
}

async function submit(urlList: string[]): Promise<{ status: number; body: string; attempts: number }> {
  let last = { status: 0, body: "", attempts: 0 };
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: KEY_LOCATION, urlList }),
      });
      last = { status: res.status, body: (await res.text()).slice(0, 500), attempts: attempt };
      if (res.status !== 429 && res.status < 500) return last;
    } catch (e) {
      last = { status: 0, body: String(e), attempts: attempt };
    }
    await new Promise((r) => setTimeout(r, 5000 * attempt));
  }
  return last;
}

function report(lines: string[]) {
  const text = lines.join("\n") + "\n";
  process.stdout.write(text);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, text);
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const all = process.argv.includes("--all");
  const prevRoot = arg("--prev-root");
  const curr = await loadSitemap(process.cwd());

  let changes: Change[];
  if (all) changes = curr.map((e) => ({ url: e.url, reason: "full" as const }));
  else if (prevRoot) changes = diff(await loadSitemap(prevRoot), curr);
  else throw new Error("Pass --prev-root <dir> or --all");

  const rejected = changes.filter((c) => !isCanonical(c.url));
  changes = changes.filter((c) => isCanonical(c.url));

  const lines = [`## IndexNow ${dryRun ? "(dry run)" : ""}`, ""];
  if (rejected.length) lines.push(`Skipped ${rejected.length} non-canonical URL(s): ${rejected.map((c) => c.url).join(", ")}`, "");
  if (!changes.length) {
    lines.push("No added, updated or removed URLs since the previous Production deployment. Nothing submitted.");
    report(lines);
    return;
  }

  // The key file must be live on the production host before submitting.
  const keyRes = await fetch(KEY_LOCATION).catch(() => null);
  const keyText = keyRes?.ok ? (await keyRes.text()).trim() : "";
  if (keyText !== INDEXNOW_KEY && dryRun) {
    lines.push(`Note: key file not live yet at ${KEY_LOCATION} (status ${keyRes?.status ?? "no response"}).`, "");
  } else if (keyText !== INDEXNOW_KEY) {
    lines.push(`Key file check failed at ${KEY_LOCATION} (status ${keyRes?.status ?? "no response"}). Nothing submitted.`);
    report(lines);
    process.exitCode = 1;
    return;
  }

  // Live status for the record: added/updated should be 200, removed 404/410.
  for (const c of changes) c.live = await status(c.url);
  const unexpected = changes.filter((c) => (c.reason === "removed" ? c.live === 200 : c.live !== 200));

  lines.push("| URL | Change | Live status |", "|---|---|---|");
  for (const c of changes) lines.push(`| ${c.url} | ${c.reason} | ${c.live} |`);
  lines.push("");
  if (unexpected.length) lines.push(`Warning: ${unexpected.length} URL(s) have an unexpected live status (see table).`, "");

  if (dryRun) {
    lines.push(`Dry run: ${changes.length} URL(s) would be submitted to ${ENDPOINT}.`);
    report(lines);
    return;
  }

  const res = await submit(changes.map((c) => c.url));
  const ok = res.status === 200 || res.status === 202;
  lines.push(
    `Submitted ${changes.length} URL(s) to ${ENDPOINT}: **HTTP ${res.status}** ${MEANING[res.status] ?? "unexpected response"} (attempts: ${res.attempts}).`,
  );
  if (res.body) lines.push("", "Response body:", "", "```", res.body, "```");
  report(lines);
  writeFileSync(
    "indexnow-result.json",
    JSON.stringify({ at: new Date().toISOString(), endpoint: ENDPOINT, changes, response: res }, null, 2),
  );
  if (!ok) process.exitCode = 1;
}

main().catch((e) => {
  report([`IndexNow failed: ${e instanceof Error ? e.message : String(e)}`]);
  process.exitCode = 1;
});
