# AI Outside the 9–5: setup & operations

Free-resource signup and passwordless access for the AI Outside the 9–5 series.

```
Signup form → /api/resource-signup → Google Apps Script → Signups sheet → MailApp email
Email link  → /resources/access (validate token, set signed cookie) → /…/toolkit
```

No database, no accounts, no passwords. Google Sheets is the only store.

## Pages

| URL | What |
|---|---|
| `/ai-outside-the-9-to-5` | Public hub (lists resources from `lib/resources/config.ts`) |
| `/ai-outside-the-9-to-5/health-assistant` | Public landing page + email form + "Lost your access link?" |
| `/ai-outside-the-9-to-5/health-assistant/toolkit` | **Protected** toolkit (server-checked on every request) |
| `/resources/access?resource=…&token=…` | Exchanges the emailed link for a cookie, then redirects to the clean toolkit URL |
| `/api/resource-signup`, `/api/resource-resend` | Server-side signup / new-link endpoints (never return a token) |
| `/api/resource-record` | Records first/last access once the toolkit loads in a real browser |

## One-time setup

### 1. Create the private signup spreadsheet
1. In Google Sheets, create a new blank spreadsheet (name it e.g. "AI Outside the 9–5 Signups"). **Keep it private.**
2. Copy its ID from the URL: `docs.google.com/spreadsheets/d/<THIS PART>/edit`.

### 2. Create the Apps Script project
1. Go to https://script.google.com → **New project** (use the Google account that should send the emails).
2. Replace the contents of `Code.gs` with `apps-script/Code.gs` from this repo.
3. **Project Settings → Script properties → Add**:
   - `API_SECRET`: a long random string. Generate one: `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"`
   - `SPREADSHEET_ID`: the ID from step 1.
4. In the editor, choose the function **`setup`** and click **Run**. Approve the permission prompts (Sheets, and sending email as you). This creates the `Signups` and `Summary` tabs.

### 3. Deploy the web app
1. **Deploy → New deployment → type: Web app**.
2. *Execute as:* **Me**. *Who has access:* **Anyone**. (Required so your server can call it. Every request is rejected without `API_SECRET`.)
3. Deploy and copy the **Web app URL** (ends in `/exec`).
4. After any later change to `Code.gs`: **Deploy → Manage deployments → ✏️ → Version: New version → Deploy.** (The URL stays the same.)

### 4. Configure the website
Set these environment variables (locally in `.env.local`, and in your host's dashboard, e.g. Vercel → Settings → Environment Variables). See `.env.example`.

| Variable | Value |
|---|---|
| `GOOGLE_SIGNUP_ENDPOINT` | The `/exec` URL from step 3 |
| `GOOGLE_SIGNUP_SECRET` | Exactly the same string as the `API_SECRET` script property |
| `RESOURCE_SESSION_SECRET` | 32+ random characters (signs cookies, salts IP hashes) |
| `SITE_URL` | `https://www.drezdandale.com` (no trailing slash; used in emailed links) |

Never prefix these with `NEXT_PUBLIC_`. Redeploy after adding them.

### 5. Add your content
Edit `lib/resources/content/health-assistant.ts`; everything marked `PLACEHOLDER` is yours to replace:
- `sheetCopyUrl`: your **blank, view-only template**'s force-copy link. Take the template's share URL and replace `/edit…` with `/copy`. Never use your personal tracker.
- `setupSteps`, `prompts`, `examples`, `videos` (set `youtubeId` to show an embed).

This file is server-only and only ever rendered after the access check.

## The signup sheet

`Signups` columns (created by `setup()`): Signup ID · Email · Signup Date · Resource ID · Token Hash · Token Created Date · Access Status · Email Sent · Sent Date · First Access Date · Last Access Date.

- One row per email + resource. Only a SHA-256 **hash** of the token is stored.
- **Revoke access:** set `Access Status` to `Revoked`. It takes effect on the next request, including existing cookies. Set it back to `Active` to restore.
- **Failed sends:** rows with `Email Sent = No`. The person's next signup attempt retries with a fresh token.
- `Summary` tab (automatic): total signups, unique emails, emails sent, failed sends, revoked, signups that accessed the toolkit, conversion rate, first/most recent access, signups by resource, and signups per day. "Accessed" means a real browser loaded the toolkit; it is engagement, not proof the assistant was set up.

## How protection works
- The toolkit page is rendered on demand and checks a signed `HttpOnly` cookie **and** the sheet's `Access Status` on every request. No cookie, a bad cookie, or a revoked row → redirect to the landing page.
- Prompts live in a server-only module, not in `public/`, static pages, or client bundles. The copy buttons read text already on the page.
- Protected and token-exchange routes send `Cache-Control: private, no-store`, `X-Robots-Tag: noindex`, and `Referrer-Policy: no-referrer` (`next.config.ts`). There is no sitemap in this site, so nothing to exclude.
- The emailed token appears only in the email and the one-time exchange URL, which redirects immediately. Tokens are never logged or sent to analytics. The site currently has no analytics scripts.
- Cookie: 30 days, `Secure` in production, `SameSite=Lax`, bound to one resource. It stores the signup ID, not the token, so requesting a new link does not log out an existing browser.
- Abuse limits: honeypot field, same-origin check, best-effort per-instance limiter in Next.js, and durable limits in Apps Script (per hashed IP per hour, 10-minute cooldown per signup for new links, and a stop when the daily MailApp quota is nearly used up). Consumer Gmail allows about 100 emails/day; Workspace about 1,500.
- Anyone who gets a link can use it or forward it. This deters casual access; it is not DRM.

## Adding another resource
1. Add an entry to `lib/resources/config.ts` and the same ID to `ALLOWED_RESOURCES` in `Code.gs` (then redeploy the script).
2. Add its landing and toolkit pages (copy the health-assistant pair) and a server-only content file.
3. Add a protected-path header rule in `next.config.ts` if the URL pattern differs.

For a future paid resource, call `grantAccessLink()` in `lib/resources/access.ts` after a successful payment. It doesn't depend on how access was earned.

## Testing a change end to end
1. Submit your own email on the landing page; confirm the row appears and the email arrives.
2. Open the link: you should land on the clean toolkit URL. Open the toolkit URL in a private window: you should be sent to the landing page.
3. Set the row to `Revoked` and refresh the toolkit: you should be sent to the landing page.
4. Use **Lost your access link?** (wait 10 minutes after the first email); the old link should stop working.
