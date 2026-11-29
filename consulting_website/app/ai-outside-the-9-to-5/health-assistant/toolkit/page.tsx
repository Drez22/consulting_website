import { redirect } from "next/navigation";
import Navbar from "../../../components/Navbar";
import ResourceFooter from "../../components/ResourceFooter";
import Disclaimer from "../../components/Disclaimer";
import CopyButton from "../../components/CopyButton";
import AccessBeacon from "../../components/AccessBeacon";
import { getResource } from "@/lib/resources/config";
import { getAuthorizedSignup } from "@/lib/resources/session";
import { examples, prompts, setupSteps, sheetCopyUrl, trackerTabs, videos } from "@/lib/resources/content/health-assistant";

// Rendered per request after a server-side access check. Never statically
// generated or cached, and never indexed.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "AI Health Assistant Toolkit — Drezdan Analytics LLC",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer" as const,
};

const RESOURCE_ID = "ai-health-assistant";

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-3 mb-4">
    <span className="text-xs font-bold tracking-[0.2em] uppercase [color:#1f8a65]">{children}</span>
    <span className="w-8 h-px bg-slate-200" />
  </div>
);

export default async function Toolkit() {
  const resource = getResource(RESOURCE_ID)!;
  const signupId = await getAuthorizedSignup(resource);
  if (!signupId) redirect(`${resource.landingUrl}?access=required`);

  return (
    <div className="bg-white [color:#26251e] font-sans">
      <Navbar />
      <main className="pt-16">
        <section className="py-12 md:py-16 px-6 bg-gradient-to-b from-slate-50 to-white">
          <div className="mx-auto max-w-4xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase [color:#1f8a65]">AI Outside the 9&ndash;5</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-4">
              Your AI Health Assistant Toolkit
            </h1>
            <p className="max-w-2xl text-base sm:text-lg [color:#5a5852] leading-relaxed">
              Work through the steps in order. Bookmark this page, and keep your access email so you can come back any time.
            </p>
          </div>
        </section>

        {/* ── 1. TEMPLATE ───────────────────────────────────────────── */}
        <section className="py-12 px-6 bg-white">
          <div className="mx-auto max-w-4xl">
            <Eyebrow>Step 1 &middot; The Tracker</Eyebrow>
            <h2 className="text-2xl font-bold mb-3">Make your own copy of the Google Sheets tracker</h2>
            <p className="max-w-2xl text-[15px] [color:#5a5852] leading-relaxed mb-6">
              This opens Google&apos;s &ldquo;Make a copy&rdquo; screen. Your copy lives in your own Google Drive and stays private to you.
              Please don&apos;t share it.
            </p>
            <a
              href={sheetCopyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-700 transition-colors"
            >
              Make Your Copy of the Health Tracker
            </a>
            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              {trackerTabs.map((t) => (
                <div key={t.name} className="rounded-2xl border border-slate-200/70 bg-white px-5 py-4 shadow-sm shadow-slate-100/80">
                  <p className="text-[13px] font-semibold mb-1">{t.name}</p>
                  <p className="text-[13px] [color:#5a5852] leading-[1.5]">{t.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 2. SETUP ──────────────────────────────────────────────── */}
        <section className="py-12 px-6 bg-slate-50">
          <div className="mx-auto max-w-4xl">
            <Eyebrow>Step 2 &middot; Setup</Eyebrow>
            <h2 className="text-2xl font-bold mb-8">Step-by-step setup</h2>
            <ol className="flex flex-col gap-4">
              {setupSteps.map((s, i) => (
                <li key={s.title} className="flex gap-4 rounded-2xl border border-slate-200/70 bg-white px-5 py-5 shadow-sm shadow-slate-100/80">
                  <span className="flex-shrink-0 w-9 h-9 rounded-xl border-2 border-slate-200 flex items-center justify-center text-sm font-bold">{i + 1}</span>
                  <div>
                    <h3 className="text-[15px] font-semibold mb-1">{s.title}</h3>
                    <p className="text-[14px] [color:#5a5852] leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── 3. PROMPTS ────────────────────────────────────────────── */}
        <section className="py-12 px-6 bg-white">
          <div className="mx-auto max-w-4xl">
            <Eyebrow>Step 3 &middot; Prompts</Eyebrow>
            <h2 className="text-2xl font-bold mb-3">Copy-and-paste prompts</h2>
            <p className="max-w-2xl text-[15px] [color:#5a5852] leading-relaxed mb-8">
              Each prompt has its own copy button. Paste it into ChatGPT as described in the setup steps.
            </p>
            <div className="flex flex-col gap-5">
              {prompts.map((p) => (
                <div key={p.id} className="rounded-2xl border border-slate-200/70 bg-white shadow-sm shadow-slate-100/80 overflow-hidden">
                  <div className="px-6 pt-5 pb-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-slate-100">
                    <div>
                      <h3 className="font-semibold text-[15px]">{p.title}</h3>
                      <p className="mt-1 text-[13px] [color:#807d72]">{p.when}</p>
                    </div>
                    <CopyButton targetId={`prompt-${p.id}`} />
                  </div>
                  <pre
                    id={`prompt-${p.id}`}
                    className="px-6 py-5 text-[13px] leading-[1.6] [color:#26251e] whitespace-pre-wrap break-words font-mono bg-slate-50"
                  >
                    {p.text}
                  </pre>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. EXAMPLES ───────────────────────────────────────────── */}
        <section className="py-12 px-6 bg-slate-50">
          <div className="mx-auto max-w-4xl">
            <Eyebrow>In Practice</Eyebrow>
            <h2 className="text-2xl font-bold mb-8">Everyday interactions</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {examples.map((ex, i) => (
                <div key={i} className="rounded-2xl border border-slate-200/70 bg-white px-6 py-5 shadow-sm shadow-slate-100/80">
                  <p className="text-[11px] font-bold tracking-[0.18em] uppercase [color:#807d72] mb-1">You say</p>
                  <p className="text-[14px] mb-4">{ex.you}</p>
                  <p className="text-[11px] font-bold tracking-[0.18em] uppercase [color:#1f8a65] mb-1">Your assistant</p>
                  <p className="text-[14px] [color:#5a5852]">{ex.assistant}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. VIDEOS ─────────────────────────────────────────────── */}
        <section className="py-12 px-6 bg-white">
          <div className="mx-auto max-w-4xl">
            <Eyebrow>Watch</Eyebrow>
            <h2 className="text-2xl font-bold mb-8">Video walkthroughs</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {videos.map((v) => (
                <div key={v.title}>
                  <div className="aspect-video overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-50">
                    {v.youtubeId ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtubeId)}`}
                        title={v.title}
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allow="accelerometer; encrypted-media; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[13px] [color:#807d72]">Video coming soon</div>
                    )}
                  </div>
                  <p className="mt-2 text-[13px] font-medium">{v.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 px-6 bg-slate-50">
          <div className="mx-auto max-w-4xl">
            <Disclaimer />
            <p className="mt-3 text-[13px] [color:#5a5852]">
              Questions or ideas for future resources? Just reply to your access email.
            </p>
          </div>
        </section>
      </main>
      <ResourceFooter />
      <AccessBeacon resourceId={resource.id} />
    </div>
  );
}
