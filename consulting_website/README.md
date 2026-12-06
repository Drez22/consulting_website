# Drezdan Analytics website

Next.js 16 (App Router), React 19, TypeScript and Tailwind 4. Deployed on Vercel with this folder as the project root.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Where things live

| What | Where |
| --- | --- |
| Brand tokens (Ink, Ivory, Green), type scale, buttons | `app/globals.css` |
| Site name, email, Calendly, LinkedIn, navigation | `app/content/site.ts` |
| Four practice areas | `app/content/practices.ts` |
| Seven-stage lifecycle | `app/content/lifecycle.ts` |
| Case studies and project collection | `app/content/work.ts` |
| Operating principles | `app/content/principles.ts` |
| Talks and slides | `app/events/data.ts` (set `draft: true` to hide a talk in production) |
| Pages with header and footer | `app/(site)/` |
| Full-screen slide viewer (no header) | `app/events/[slug]/slides/` |

## Routes

`/`, `/capabilities`, `/work`, `/work/financial-decision-intelligence`, `/assessment`, `/insights`, `/about`, `/contact`, `/events/[slug]`, `/events/[slug]/slides`.

Old URLs redirect in `next.config.ts`: `/projects` to `/work`, `/events` to `/insights#speaking`, `/consulting` to `/`.

## Copy rules

No em dashes. First person for the founder's work, "Drezdan Analytics" for the company. No unverified metrics, adoption or ROI claims. Clients stay anonymous unless they have approved otherwise.
