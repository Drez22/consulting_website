# Drezdan Analytics: SEO and AEO Roadmap

Status: **Living document. Audit complete; Phase A deployed to production 2026-12-08 (PR #9, PR #10) and validated. GA4 live in production since 2026-12-08. Phase B (structured data) deployed 2026-12-08 (PR #12) and validated. Phase C approved 2026-12-08; Private Lending page deployed 2026-12-08 (PR #14) and validated.** See section 12 for current status and section 13 for the decision log.
Audit date: 2026-12-07, against `main` at `3d4045b` (PR #8 redesign) and the live site at https://www.drezdandale.com.

---

## 1. Executive summary

The redesign gives the site a strong technical base for search and answer engines. Every page is statically prerendered by Next.js 16, all meaningful copy (including the animated lifecycle, practice illustrations and the NPV scenario explorer) is present in the initial HTML, headings are clean (one H1 per page), and Lighthouse scores 100 for accessibility and SEO with a performance score of 95 to 97.

The gaps are in the layer that tells crawlers and answer engines *what* the site is and *how its pages relate*:

1. **No robots.txt and no sitemap.** Both URLs return a 404 in production. Crawlers are allowed by default, but there is no sitemap to submit and no explicit policy for AI training crawlers.
2. **No canonical URLs, and every page shares the homepage's Open Graph and Twitter title/description.** A shared case study link shows the homepage text.
3. **No structured data.** Drezdan Analytics and Drezdan Dale are not described as entities anywhere in machine-readable form.
4. **Thin topical surface.** There are 8 indexable pages. Only one case study has its own URL; five featured engagements live as anchors on `/work`. There are no industry pages and no articles yet, so there is little for an answer engine to cite for non-branded questions such as "who helps private lenders with servicing automation".
5. **No measurement.** No analytics in the repo, and the contact form is a `mailto:` composer, so inquiries cannot be measured as conversions.

Items 1 to 3 are quick, low-risk code changes that do not touch the design (Phases A and B). Item 4 is the real long-term lever and depends on Drezdan's own experience and writing (Phases C and D). Item 5 is mostly account setup plus a small amount of event code (Phase E).

---

## 2. What official documentation says (checked 2026-12-07)

These facts shape the crawler and AEO recommendations. Sources are linked so they can be re-checked; crawler policies change often.

| Provider | User agent | Purpose | Training? | robots.txt |
|---|---|---|---|---|
| Google | `Googlebot` | Google Search, including AI Overviews and AI Mode | n/a | Honored |
| Google | `Google-Extended` (token, not a separate crawler) | Gemini model training and grounding outside Search | Yes | Honored. "Doesn't impact a site's inclusion in Google Search nor is it used as a ranking signal." |
| Microsoft | `bingbot` | Bing index, which also grounds Copilot | n/a | Honored |
| OpenAI | `OAI-SearchBot` | Surfaces sites in ChatGPT search answers | Not for training | Honored. Opted-out sites "will not be shown in ChatGPT search answers" |
| OpenAI | `ChatGPT-User` | Fetches a page when a user asks | No | "robots.txt rules may not apply" (user-initiated) |
| OpenAI | `GPTBot` | Foundation model training | Yes | Honored |
| Anthropic | `Claude-SearchBot` | Indexing for Claude search results | Not described as training | Honored |
| Anthropic | `Claude-User` | Fetches a page when a user asks | Not described as training | Honored per Anthropic |
| Anthropic | `ClaudeBot` | Model training | Yes | Honored, supports `Crawl-delay` |
| Perplexity | `PerplexityBot` | Perplexity search index | "Not used to crawl content for AI foundation models" | Honored |
| Perplexity | `Perplexity-User` | Fetches a page when a user asks | No | "Generally ignores robots.txt rules" |

Other points that matter:

- **Google AI features need no special markup.** Google's AI features guidance says a page only needs to be indexed and eligible for a snippet; there is no need for llms.txt, AI-specific files, content chunking or special schema. Standard SEO and useful, original content are what count.
- **Search Console "Search generative AI" control** (rolled out 2026) lets a site opt out of AI Overviews, AI Mode and Discover AI features. Inclusion is the default. Opting out removes all traffic and impressions from those features and does not affect training. Recommendation: leave it on the default (included).
- **Search Console and Bing Webmaster Tools both now report AI visibility.** Google has a generative AI performance report; Bing's AI Performance report (public preview since February 2026, with Intents, Topics and Citation Share added in June 2026) shows citations in Copilot and Bing AI answers.
- **Vercel firewall.** Both the Bot Protection and AI Bots managed rulesets are *off by default*, and verified bots (Googlebot, bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot and others) are excluded from bot challenges. The AI Bots ruleset, if ever set to **Deny**, would block search crawlers like OAI-SearchBot and PerplexityBot as well as training crawlers, so it should stay off or on **Log**.

Sources: [OpenAI crawlers](https://developers.openai.com/api/docs/bots) · [Anthropic robots.txt controls](https://support.claude.com/en/articles/8896518-robots-txt-controls) · [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md) · [Google-Extended](https://developers.google.com/crawling/docs/google-extended) · [Google AI features and your website](https://developers.google.com/search/docs/appearance/ai-overviews) · [Search generative AI control](https://support.google.com/webmasters/answer/16908024) · [Bing AI Performance](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare) · [Vercel bot management](https://vercel.com/docs/bot-management)

---

## 3. Current-state assessment

### 3.1 Architecture at a glance

- **Framework:** Next.js 16.1.6 App Router, React 19, Tailwind 4, TypeScript. App lives in `consulting_website/` inside the repo.
- **Rendering:** Every route is statically prerendered at build time. `/insights` uses ISR (`revalidate = 3600`) so events move from Upcoming to Past. Client components (`"use client"`) are used only for interactivity; their initial state is server-rendered.
- **Hosting:** Vercel. `drezdandale.com` redirects to `www.drezdandale.com` (confirmed live); `site.url` and `metadataBase` both use `https://www.drezdandale.com`.
- **Content model:** TypeScript files in `app/content/*.ts` and `app/events/data.ts`. No CMS.
- **Indexable routes (8 + 2 event routes):** `/`, `/about`, `/capabilities`, `/assessment`, `/work`, `/work/financial-decision-intelligence`, `/insights`, `/contact`, `/events/jcu-guest-talk-prod`, `/events/jcu-guest-talk-prod/slides`.
- **Redirects (`next.config.ts`):** `/consulting` → `/`, `/projects` → `/work`, `/events` → `/insights#speaking`, all permanent. Trailing slashes 308 to the slashless URL.

### 3.2 Initial HTML versus rendered DOM

I built the site and fetched each route's raw server response with JavaScript disabled, then compared it with the hydrated page.

| Component | Behavior | Text in initial HTML? |
|---|---|---|
| `HeroSystem` (canvas) | Decorative canvas, `aria-hidden` | Yes. H1, lede, CTAs and industry list are plain HTML beside it. |
| `LifecycleTimeline` | Scroll-linked highlight | Yes. All 7 stages, titles and descriptions are rendered; JS only adds the highlight. |
| `PracticeArt` (looping SVGs) | Plays in view, has Pause | Yes. Each SVG has a descriptive `aria-label`; practice text is HTML. |
| `AssessmentDiagram` | Animated SVG | Yes, with a full `aria-label` describing the diagram. |
| `NpvDemo` (case study) | Interactive selector and chart | Yes. Base-case values for all four strategies, the ranking, the axis caption and the "12 illustrative scenarios / production evaluates 28" note are in the HTML. Other cases need interaction, which is fine: they are synthetic illustrations, not core claims. |
| `ScenarioChart` | Animated chart | Yes, `role="img"` with an `aria-label`. |
| `.reveal` sections | CSS scroll-driven fade | Yes. Content is in the DOM; the animation only runs where `animation-timeline` is supported and motion is allowed. |

**Conclusion (confirmed):** No meaningful business, service or case study content depends on JavaScript, interaction or animation completion. This is the most important AEO property and it already holds.

### 3.3 Audit table

Type: **Confirmed** = verified issue in code or production. **Opportunity** = improvement whose impact is likely but not guaranteed.

| Assessment Area | Current State | Identified Gap | Recommendation | Priority | Type |
|---|---|---|---|---|---|
| Robots.txt | Returns 404 in production | No explicit crawler policy; training crawlers allowed by default; no `Sitemap:` line | Add `app/robots.ts` with explicit allow rules for search/retrieval bots, a decided policy for training bots, and the sitemap URL | High | Confirmed |
| Sitemap | Returns 404 | Nothing to submit to Search Console or Bing; no lastmod signals | Add `app/sitemap.ts` generated from a single route registry (pages, case studies, events, future industries and insights) | High | Confirmed |
| Canonical URLs | No `rel=canonical` on any page | Query-string variants (`/contact?topic=speaking`) and the apex host have no declared canonical | Set `alternates.canonical` per page via a shared metadata helper | High | Confirmed |
| Open Graph / Twitter | Child pages inherit root `openGraph`; every page shares the homepage title and description; no `og:url` | Shared links to the case study, About or Assessment look like the homepage | Per-page `openGraph` and `twitter` title, description and `url` from the same helper | High | Confirmed |
| Social image | One generated OG image for all pages | Case study and future pages cannot show their own title | Keep the root image; add `opengraph-image.tsx` per case study, industry and insight using the same template | Medium | Opportunity |
| Titles and descriptions | Unique per page, written in brand voice | Several titles are short labels ("About", "Capabilities", "Let's Talk") that do not say what the page is about; slides page title repeats the brand twice | Descriptive titles (examples in 6.3); fix slides title | Medium | Confirmed (duplicate), Opportunity (wording) |
| Structured data | None | No Organization, Person, WebSite or page entities; no explicit founder/company link | JSON-LD `@graph` with stable `@id`s (Phase B) | High | Confirmed |
| Entity consistency | Home lists 4 industries; About lists "Banking & Financial Services" and "Legal Services & Litigation Support" | Same entity described two ways | Use one industry vocabulary everywhere once Drezdan confirms it | Medium | Confirmed |
| Semantic HTML | Skip link, one `<main>`, labelled `<nav>`s, `<footer>`, one H1 per site page, `<article>` for featured work, sr-only H2s where the visual heading is an image | Slides page has no `<main>` or H1 (it is a full-screen deck) | Add a visually hidden H1 and `<main>` to the slides route | Low | Confirmed |
| Accessibility | Lighthouse accessibility 100 on `/` and the case study; reduced motion respected; Pause control on loops | None found in automated checks | Keep; add a manual keyboard and screen reader pass to Phase A acceptance | Low | Confirmed |
| Image optimization | `next/image` for founder photos; JPGs 70 to 95 KB; OG image generated | Headshot is an upscale of a 720x900 source (already noted) | Swap in the higher-resolution original when available | Low | Confirmed |
| Performance | Lighthouse (local prod build, mobile emulation): perf 95 / 97, LCP 2.7 s / 2.3 s, CLS 0, TBT 100 to 110 ms. Home ships about 184 KB gzipped JS | LCP is under the 2.5 s "good" line on the case study, just over it on the homepage in lab conditions; field data not yet available | Confirm with field data (Search Console Core Web Vitals, or Vercel Speed Insights). If home LCP stays above 2.5 s, defer `HeroSystem` canvas start until after first paint | Low | Opportunity |
| Fonts | `next/font` Geist with `display: swap`, self-hosted | None | Keep | n/a | Confirmed |
| Internal linking | Header and footer nav to all main pages; practices link to case study and anchors; home links to work, case study, assessment, about, insights | Industry names are plain text; featured projects are anchors, not pages; no links from case study to Capabilities or Assessment beyond the closing CTA | Contextual links per the map in section 8 | Medium | Confirmed |
| Citable units | 1 case study page; 5 featured engagements and 7 collection items as sections of `/work` | Answer engines cite URLs; anchors give them one page to cite for all work | Give featured engagements their own URLs only when each has enough substance (Phase D) | Medium | Opportunity |
| Industry coverage | Industry names in hero and About; no industry pages | Nothing to rank or cite for "data and AI consulting for private lenders" | Private Lending page first (Phase C) | High | Opportunity |
| Insights | One past talk with event and slides pages; Articles section says "Writing in progress" | No article infrastructure or content | Article model and template (Phase D) | High | Opportunity |
| Event vs slides pages | Both indexable with about 1,150 words of near-identical text | Near-duplicate pages compete | Canonical the slides page to the event page (decision 3) | Medium | Confirmed |
| 404 page | Default Next.js 404, correctly `noindex` | Unstyled, no route back into the site | Branded `not-found.tsx` with links to Work, Capabilities and Contact | Low | Confirmed |
| Hosting / firewall | Vercel; managed bot rulesets are off by default | Cannot see the project's firewall settings from the repo | Drezdan to confirm in Vercel > Firewall that the AI Bots ruleset is not on **Deny** and Attack Mode is off | High (until confirmed) | Unverified |
| Analytics | None in the repo | No traffic, referral or conversion data | Search Console + Bing Webmaster Tools first, then an analytics tool (decision 4) | High | Confirmed |
| Contact conversion | Form builds a `mailto:` link in the visitor's mail app | A "submission" only means the mail app opened, not that a message was sent | Track it as `contact_compose`; consider a real form endpoint later (decision 11) | Medium | Confirmed |
| llms.txt | None | Not a standard; Google says it is not needed | Optional, low priority, only once industry and insight pages exist | Low | Opportunity |

### 3.4 Existing functionality to preserve

- Static prerendering of every route and server-rendered initial state of every client component.
- `site.ts` as the single source of shared facts (name, legal name, founder, URL, email, LinkedIn).
- The `draft: true` mechanism in `events/data.ts`, which keeps drafts out of production builds. Drafts must also stay out of the sitemap.
- Existing redirects in `next.config.ts`.
- Reduced-motion handling, Pause controls, `aria-label`s on illustrations, skip link and landmark structure.
- House rules: no em dashes in site copy, first-person founder voice, anonymized clients, no unverified metrics, `principles.ts` never edited, Drezdan's supplied copy used verbatim.

---

## 4. Target-state architecture

### 4.1 Information architecture

```
/                                       Home
/work                                   Selected Work (hub)
/work/financial-decision-intelligence   Case study (exists)
/work/[slug]                            Future case studies, promoted from /work anchors
/capabilities                           Capabilities (hub: four practices + lifecycle)
/capabilities/[practice]                Optional practice detail pages (decision 9)
/industries/private-lending             First industry page
/industries/[industry]                  Banking, Financial Services, Legal Services when ready
/assessment                             Data & AI Readiness Assessment
/insights                               Insights hub: articles, speaking, presentations
/insights/[slug]                        Articles
/events/[slug]                          Talks (exists)
/events/[slug]/slides                   Slides (canonical to event page)
/about                                  Founder and company
/contact                                Contact
/robots.txt, /sitemap.xml               Generated
/llms.txt                               Optional, later
```

There is no `/industries` index page at first; see 4.2.

### 4.2 Navigation without clutter

- **No new top-level nav item** at first. The header stays at five items plus "Let's Talk".
- **Home hero "Industry Expertise" list:** each industry becomes a link once its page exists. Industries without a page stay plain text. No visual change other than a hover underline in the existing link style.
- **Footer:** add a small "Industries" column listing only published industry pages.
- **Case study eyebrow** ("Case study / Private lending") links the industry label to its page.
- **Capabilities practice bands:** add industry links under a practice only where real work exists.
- Revisit a top-level "Industries" item only when three or more industry pages are published.

### 4.3 Content registry

One typed registry drives the sitemap, internal "related" links, JSON-LD and llms.txt so nothing drifts:

```ts
// app/content/registry.ts (proposed)
type Industry = "private-lending" | "banking" | "financial-services" | "legal-services";
type Practice = "strategy" | "engineering" | "intelligence" | "solutions";

type Entry = {
  href: string;          // canonical path
  title: string;
  description: string;
  kind: "page" | "case-study" | "industry" | "practice" | "insight" | "event";
  industries?: Industry[];
  practices?: Practice[];
  published?: string;    // ISO date
  updated?: string;      // ISO date of last substantive change (drives sitemap lastmod)
  draft?: boolean;       // excluded from sitemap, nav, related links and llms.txt
};
```

Existing `practices.ts`, `work.ts` and `events/data.ts` keep their shapes; the registry references them rather than duplicating copy.

---

## 5. Prioritized recommendations

### Quick wins (code only, no new copy, no visual change)

1. `robots.ts` with the crawler policy (after decision 1).
2. `sitemap.ts` from the registry.
3. Shared `pageMetadata()` helper: canonical, per-page Open Graph and Twitter, `og:url`.
4. Root JSON-LD graph: Organization, Person, WebSite.
5. Per-page JSON-LD: WebPage subtypes and BreadcrumbList; Article markup for the case study; Event for the talk.
6. Slides page: canonical to event page, title fix, hidden H1 and `<main>`.
7. Branded 404.
8. Account setup (Drezdan): Search Console and Bing Webmaster Tools verification and sitemap submission; Vercel firewall check.

### Larger content initiatives (need Drezdan's input)

1. Private Lending industry page.
2. Insights article model, template and first two to three articles.
3. Executive summaries on case studies and promotion of featured engagements to their own pages.
4. Practice detail pages (only if decision 9 says yes).
5. Further industry pages.

---

## 6. Technical implementation plan

### Phase A: Technical foundation and indexability

| Change | Files |
|---|---|
| Crawler policy | `app/robots.ts` (new) |
| Sitemap | `app/sitemap.ts` (new), `app/content/registry.ts` (new) |
| Metadata helper | `app/lib/metadata.ts` (new); each `page.tsx` swaps its `metadata` export to `pageMetadata({...})` |
| Event and slides metadata | `app/(site)/events/[slug]/page.tsx`, `app/events/[slug]/slides/page.tsx` |
| Slides semantics | `app/events/components/SlideDeck.tsx` (hidden H1, `<main>`) |
| 404 | `app/not-found.tsx` (new), styled with existing components |

**6.1 robots.txt** (implemented in `app/robots.ts` per decision 1)

```
# Search and retrieval (plus Google-Extended, allowed for now): allowed
User-Agent: Googlebot
User-Agent: Bingbot
User-Agent: OAI-SearchBot
User-Agent: ChatGPT-User
User-Agent: Claude-SearchBot
User-Agent: Claude-User
User-Agent: PerplexityBot
User-Agent: Perplexity-User
User-Agent: Google-Extended
Allow: /

# Model training: blocked
User-Agent: GPTBot
User-Agent: ClaudeBot
User-Agent: CCBot
User-Agent: Applebot-Extended
User-Agent: meta-externalagent
Disallow: /

User-agent: *
Allow: /

Sitemap: https://www.drezdandale.com/sitemap.xml
```

There are no admin or private routes today, so nothing else needs a `Disallow`. `/_next/` must stay crawlable (Google renders with those files). If private routes are added later, protect them with authentication, not robots.txt, and add `noindex`.

**6.2 Sitemap rules**

- Absolute `https://www.drezdandale.com` URLs, only canonical and indexable routes.
- `lastModified` from the registry's `updated` field, not the build time, so dates only change when content does.
- Excludes drafts, slides pages (canonicalized), redirects, 404 and query-string variants.

**6.3 Titles** (implemented in Phase A via `app/content/registry.ts`; brand suffix "| Drezdan Analytics" added by the template; edit there if any wording should change)

| Route | Current | Proposed |
|---|---|---|
| `/` | Drezdan Analytics \| Business strategy meets technical execution | Keep |
| `/about` | About | About Drezdan Dale, Founder |
| `/capabilities` | Capabilities | Data, AI and Software Capabilities |
| `/work` | Selected Work | Selected Work: Data, AI and Software Case Studies |
| `/work/financial-decision-intelligence` | Financial Decision Intelligence Platform | Keep, or "Decision Intelligence Platform for a Private Lender" |
| `/assessment` | Data & AI Readiness Assessment | Keep |
| `/insights` | Insights & Speaking | Keep |
| `/contact` | Let's Talk | Contact (the template already adds the brand, so "Contact Drezdan Analytics" would repeat it) |

### Phase B: Structured data and entity architecture

> **Deployed 2026-12-08** (PR #12), built with the entity facts Drezdan confirmed that day (decision 7). What shipped, and where it differs from this plan, is in section 12 under "Phase B changes". The plan below is kept as the original design.

**Files:** `app/lib/jsonld.ts` (new, builders and a `<JsonLd>` component), `app/layout.tsx` (site graph), each page (page node). All values come from `site.ts` so there is one source of truth.

**Stable identifiers** use the canonical `www` host (decision 2):

- `https://www.drezdandale.com/#organization`
- `https://www.drezdandale.com/#person`
- `https://www.drezdandale.com/#website`
- Page nodes: `{canonical URL}#webpage`; breadcrumbs: `{canonical URL}#breadcrumb`

**Site graph (every page)**, using only facts already visible on the site:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.drezdandale.com/#organization",
      "name": "Drezdan Analytics",
      "legalName": "Drezdan Analytics LLC",
      "url": "https://www.drezdandale.com",
      "logo": "https://www.drezdandale.com/logo.png",
      "description": "A founder-led data, AI and technology consultancy.",
      "foundingDate": "2026",
      "founder": { "@id": "https://www.drezdandale.com/#person" },
      "email": "<site.email, if decision 7 approves publishing it>",
      "knowsAbout": ["Data strategy", "Data engineering", "Data architecture", "Applied AI", "Decision intelligence", "Custom software development"],
      "sameAs": []
    },
    {
      "@type": "Person",
      "@id": "https://www.drezdandale.com/#person",
      "name": "Drezdan Dale",
      "jobTitle": "Founder",
      "worksFor": { "@id": "https://www.drezdandale.com/#organization" },
      "url": "https://www.drezdandale.com/about",
      "image": "https://www.drezdandale.com/drez-headshot.jpg",
      "alumniOf": { "@type": "CollegeOrUniversity", "name": "John Carroll University" },
      "sameAs": ["https://www.linkedin.com/in/drezdan-dale/"]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.drezdandale.com/#website",
      "url": "https://www.drezdandale.com",
      "name": "Drezdan Analytics",
      "publisher": { "@id": "https://www.drezdandale.com/#organization" }
    }
  ]
}
```

Notes: `logo.png` is a new raster export of the existing mark (Google's logo guidance asks for a crawlable image of at least 112x112). The Organization `sameAs` stays empty until a company LinkedIn page or other profile is confirmed. Use `Organization`, not `ProfessionalService`/`LocalBusiness`, because there is no public address.

**Page nodes**

| Page | Type | Extras |
|---|---|---|
| Home | `WebPage` | `about` → organization |
| About | `AboutPage` | `mainEntity` → person |
| Contact | `ContactPage` | |
| Capabilities | `CollectionPage` | `hasPart` list of `Service` nodes, one per practice, `provider` → organization, `serviceType` from practice capabilities |
| Assessment | `WebPage` + `Service` | Service: name, description, `provider`; no price unless Drezdan wants one published |
| Work | `CollectionPage` | `hasPart` → case studies |
| Case study | `Article` | `headline`, `author` → person, `publisher` → organization, `about` (industry, practices), `datePublished` |
| Industry pages | `WebPage` + `Service` list | `audience` as `BusinessAudience` naming the industry |
| Insights articles | `Article` (or `BlogPosting`) | `author`, `datePublished`, `dateModified`, `image`, `about` |
| Event page | `Event` | `startDate`, `location` (venue), `performer` → person, `eventStatus`, `eventAttendanceMode` |
| All non-home | `BreadcrumbList` | |

**FAQPage:** only where a visible FAQ exists on an industry or article page. Google shows FAQ rich results only for a narrow set of authoritative sites, so FAQ markup is for clarity, not rich results. Do not add FAQ sections to existing pages for markup's sake.

**Validation:** Rich Results Test and Schema Markup Validator on every page type, plus a build-time check that every `@id` reference resolves inside the graph.

### Phase C: Industry and service content architecture

**Private Lending page (first).** Demonstrated experience already on the site:

| Topic from brief | Evidence on site | Status |
|---|---|---|
| Nonperforming loan decision modeling | Financial Decision Intelligence Platform | Demonstrated |
| Loan servicing automation | Intelligent Servicing Automation | Demonstrated (value stated as "designed to") |
| Sales and origination analytics / marketing attribution | Marketing Attribution & Data Foundation | Demonstrated (implemented) |
| Delinquency analysis | Credit Risk & Delinquency Modeling | Demonstrated |
| Portfolio performance analytics | Automated month-end snapshots in the case study | Partly demonstrated |
| Loan origination system integration | Attribution project connects LOS data | Partly demonstrated |
| Borrower intelligence | Not shown | Potential application; label as such or omit |
| Modern data architecture | Enterprise Data Modernization (Financial Services) | Transferable |

**Page template** (reuses `SectionHead`, practice-band rows, `CaseCapabilities`, `ClosingCta`; no new visual components):

1. Hero: eyebrow "Industries / Private Lending", H1, one-paragraph overview written by Drezdan.
2. "The problems I see": three to five executive-level problems, each one or two sentences.
3. "Where data and technology break down": specific challenges (servicing documents, scattered LOS/CRM data, spreadsheet-based asset decisions).
4. "How I help": mapped to the four practices with links.
5. Use cases: demonstrated work first, each linking to its case study; potential applications clearly labelled.
6. Related insights (shown only when articles exist).
7. FAQ only if Drezdan has real questions prospects ask.
8. Closing CTA (existing component, industry-specific line).

**Publishing bar:** do not publish an industry page without at least two demonstrated engagements and copy written or approved by Drezdan. By that bar, Private Lending qualifies now; Financial Services likely qualifies (two featured engagements); Banking has two collection items (cohort model, campaign automation) plus bank experience on About.

**Legal Services (confirmed by Drezdan 2026-12-07; work status confirmed 2026-12-08).** Position as experience within legal services, particularly **mass tort and legal claims administration**, not as broad experience across traditional law firms. Drezdan currently serves as fractional data and analytics leader for a company in this space (client never named).

Completed initial deliverables (may be described as delivered):

| Deliverable | Status |
|---|---|
| Inbound contact center performance dashboard | Completed |
| Operational reporting and initial KPI definitions | Completed |

Ongoing initiatives and responsibilities (describe as current, ongoing work; never as finished implementations or with outcomes):

| Area | Status |
|---|---|
| Fractional data and analytics leadership | Ongoing |
| Enterprise data strategy and architecture | Ongoing |
| Data warehouse modernization strategy | Ongoing |
| Case management system integration strategy | Ongoing |
| Contact center performance analytics | Ongoing |
| Operational KPI standardization | Ongoing |
| Enterprise reporting strategy | Ongoing |
| Technology and vendor evaluation | Ongoing |
| Data governance and business metric definitions | Ongoing |

Technologies that may be referenced where supported by the actual work: Snowflake, Filevine, Salesforce, Amazon Connect. No client name, no proprietary details, no fabricated outcomes. This is enough for a Legal Services industry page and a `/work` entry. None of it is in structured data yet: JSON-LD only states what is visible on the site, so it is added when that content is published (Phase C).

**Practice pages (decision 9).** The four practices are already well described on `/capabilities`. Separate pages would only help if each can add deliverables, methods, related case studies and industries without repeating the band copy. Recommendation: defer until after Private Lending and the first articles; then start with **AI & Decision Intelligence**, which has the deepest proof. Keep `/capabilities` as the hub; practice pages target "how" intent and industry pages "who for" intent, to avoid overlap.

### Phase D: Case study and Insights optimization

**Case studies**

- Add an executive summary block under the hero of each case study: Industry, Problem, Approach, Outcome, Capabilities, in four or five short lines, reusing existing narrative copy. For the current case study this can be assembled entirely from text already on the page.
- Add "Related" links at the end: industry page, practices, related articles.
- Promote featured engagements to `/work/[slug]` one at a time when Drezdan can add architecture, method and outcome detail. Suggested order: Intelligent Servicing Automation, Marketing Attribution & Data Foundation, Credit Risk & Delinquency Modeling. Keep the `/work#id` anchors working with a short teaser linking to the new page.
- Never add client names, proprietary details or unverified metrics. The two held-back claims from PR #8 stay out until verified.

**Insights article model**

Recommendation (decision 10): MDX files in the repo (`app/insights/posts/*.mdx`) with typed front matter, rendered by `/insights/[slug]`. It matches how events already work, needs no CMS account, keeps content in Git review, and adds one dependency (`@next/mdx` or `next-mdx-remote`). A headless CMS is worth it only if someone other than Drezdan will publish.

Front matter:

```yaml
title: How Can Lenders Use NPV Modeling to Evaluate Nonperforming Loans?
description: One or two sentences.
author: drezdan-dale
published: 2027-01-15
updated: 2027-01-15
industries: [private-lending]
practices: [intelligence]
related: [financial-decision-intelligence]
draft: true
```

Article template sections: title; short answer (2 to 4 sentences, visible, near the top); the business problem; key concepts; implementation considerations; example from experience (anonymized); key takeaways; related resources. Rendered with existing typography classes; no new visual language.

**Content roadmap** (Drezdan writes from experience; Claude can structure, edit and adapt LinkedIn posts)

| Order | Article | Backed by | Links to |
|---|---|---|---|
| 1 | How Can Lenders Use NPV Modeling to Evaluate Nonperforming Loans? | Flagship case study | Private Lending, AI & Decision Intelligence |
| 2 | How Can Private Lenders Use AI to Automate Loan Servicing? | Intelligent Servicing Automation | Private Lending, AI & Decision Intelligence |
| 3 | How Do Businesses Establish a Single Source of Truth? | BI migration, metric layer, performance reporting | Data Engineering, Financial Services |
| 4 | What Should Businesses Have in Place Before Implementing AI? | Assessment offer | Assessment, Data & AI Strategy |
| 5 | How Should Businesses Assess Their Data Maturity? | Enterprise Data Modernization | Assessment, Data & AI Strategy |
| 6 | What Is a Semantic Layer and Why Does It Matter? | Semantic layer work | Data Engineering |
| 7 | How Can Financial Services Companies Improve Marketing Attribution? | Attribution project | Financial Services, Private Lending |
| 8 | When Should a Business Build Custom Software Instead of Buying? | Custom Enterprise Solutions | Custom Enterprise Solutions |
| 9 | What Is the Difference Between Data Engineering, Analytics and Data Science? | JCU talk material | Capabilities |
| 10 | What Is a Modern Enterprise Data Ecosystem? | Data engineering work | Data Engineering |
| 11 | What Is an Enterprise AI Context Layer? | Needs Drezdan's view | AI & Decision Intelligence |
| 12 | How Can Legal Services Firms Modernize Their Data Infrastructure? | Needs confirmed legal experience | Legal Services (if published) |

Cadence suggestion: one substantive article a month beats a batch of thin ones.

### Phase E: Analytics and measurement

See section 9.

---

## 7. Proposed content architecture (summary)

| Content type | Count today | Target (first 6 months) | Source of truth |
|---|---|---|---|
| Core pages | 7 | 7 | `app/(site)/*` |
| Case study pages | 1 | 3 to 4 | `work.ts` + page files |
| Industry pages | 0 | 1 to 2 | `app/content/industries.ts` (new) |
| Practice pages | 0 | 0 to 1 | `practices.ts` |
| Articles | 0 | 4 to 6 | MDX |
| Talks | 1 | as they happen | `events/data.ts` |

---

## 8. Internal linking strategy

Principles: link where a reader would naturally want the next step; one to three contextual links per section; descriptive anchor text (the destination's subject, not "learn more"); no footer link farms.

```mermaid
graph LR
  Home --> Work
  Home --> Capabilities
  Home --> PL[Industry: Private Lending]
  Home --> Assessment
  Home --> About

  PL --> FDI[Case: Financial Decision Intelligence]
  PL --> ISA[Case: Intelligent Servicing Automation]
  PL --> MA[Case: Marketing Attribution]
  PL --> CR[Case: Credit Risk & Delinquency]
  PL --> NPV[Article: NPV modeling for NPLs]
  PL --> AIS[Article: AI loan servicing]
  PL --> Intel[Practice: AI & Decision Intelligence]

  FDI --> NPV
  FDI --> Intel
  FDI --> PL
  NPV --> FDI
  NPV --> Intel
  NPV --> PL

  ISA --> AIS
  AIS --> ISA

  Maturity[Article: Data maturity] --> Assessment
  Maturity --> Strategy[Practice: Data & AI Strategy]
  Maturity --> FS[Industry: Financial Services]
  Assessment --> Maturity

  About --> Work
  About --> Capabilities
  Capabilities --> Work
  Capabilities --> Assessment
```

| From | To | Anchor idea | When |
|---|---|---|---|
| Home hero industry list | Industry page | Industry name | When the page exists |
| Case study eyebrow | Industry page | "Private lending" | Phase C |
| Case study end | Practice, industry, article | Practice name, article title | Phase C/D |
| Capabilities practice band | Industry pages where work exists | "In private lending" | Phase C |
| Industry page use cases | Case studies | Case study title | Phase C |
| Article "Related" | Case study, industry, practice, Assessment | Titles | Phase D |
| Assessment | Data maturity and AI readiness articles | Titles | Phase D |
| About "Who I work with" industries | Industry pages | Industry name | Phase C |

---

### IndexNow (added 2026-12-08)

IndexNow tells participating search engines (Bing, Yandex, Seznam, Naver and others; they share submissions with each other) when a URL is added, updated or removed. Google does not use IndexNow; it keeps using the sitemap.

| Piece | Where |
|---|---|
| Verification key file | `consulting_website/public/361db877619239cd30eb1342705aa7e9.txt`, served at `https://www.drezdandale.com/361db877619239cd30eb1342705aa7e9.txt`. The key is public by design. |
| Submitter | `consulting_website/scripts/indexnow/indexnow.ts` |
| Trigger | `.github/workflows/indexnow.yml`: runs when Vercel reports a **successful Production** deployment to GitHub. Preview deployments never run it. Can also be run by hand (Actions, IndexNow, Run workflow) with `changed` or `all`, as a dry run by default. |

How it decides what to submit:
- It builds the sitemap (from the route registry) for the deployed commit and for the previous successful Production deployment, and submits only URLs that were **added**, **updated** (the registry `updated` date changed) or **removed**. A deploy with no such change submits nothing.
- "Materially updated" means the `updated` date in `app/content/registry.ts` was changed, which is already the rule for sitemap lastmod. Bump it when a page's content changes meaningfully.
- Only canonical `https://www.drezdandale.com` URLs without query strings are accepted; anything else is skipped and listed.
- Before submitting it checks that the key file is live on production, and records each URL's live status (added/updated should be 200, removed 404 or 410).
- Results (URLs, change type, live status, IndexNow HTTP status and meaning, response body) are written to the run's job summary and kept as an `indexnow-result` artifact for 90 days. A failed submission fails the run, so GitHub emails the repo owner.

IndexNow responses: 200 received; 202 received, key validation pending (normal on the first submission); 400 bad format; 403 key not valid; 422 URL not on host or bad key; 429 too many requests (the script retries 429 and 5xx up to 3 times).

Validation status: built and tested locally (diff against Phase B correctly yields only the new Private Lending page; same-commit diff yields nothing; full list is the 11 sitemap URLs with the draft talk excluded; non-canonical hosts rejected; key file served as text/plain). Workflow runs only from `main`, so the first live run happens after merge; see section 14 for the Bing Webmaster Tools check.

Production log:

| Date (UTC) | Trigger | URLs | IndexNow response |
|---|---|---|---|
| 2026-12-08 02:41 | Deploy of PR #17 (automatic) | 0 (no registry changes vs previous Production commit abd94e5) | Not submitted, as intended |
| 2026-12-08 02:43 | One-time full submission, approved by Drezdan (sent directly; the session's GitHub token cannot dispatch workflows) | 11 sitemap URLs | **202 Accepted**: received, key validation pending. Key file confirmed live (200, exact key) first. |

Later full submissions, if ever needed, use Actions, IndexNow, Run workflow, mode `all`, dry run off.

## 9. Measurement framework

### 9.1 Tooling (in order)

1. **Google Search Console** (Domain property for `drezdandale.com`): submit sitemap; monitor indexing, Core Web Vitals and the generative AI performance report. Leave the Search generative AI control at the default (included).
2. **Bing Webmaster Tools**: import from Search Console; submit sitemap; monitor the AI Performance report (Copilot and Bing AI citations). Consider IndexNow later if publishing frequency grows.
3. **Web analytics** (decision 4). Recommendation: GA4, because it is free, supports custom events and links to Search Console. Vercel Web Analytics is a simpler cookieless alternative; check the plan's custom-event allowance before choosing it.
4. **Vercel Speed Insights** (optional) for field Core Web Vitals.

### 9.2 Events

| Event | Trigger | Key params |
|---|---|---|
| `contact_cta_click` | Any "Let's Talk" / contact CTA | `location` (header, hero, closing_cta, footer), `page` |
| `contact_compose` | Contact form submit (opens mail app) | `topic` |
| `calendly_click` | Calendly link | `page` |
| `assessment_cta_click` | "Start with an Assessment" | `location` |
| `case_study_engage` | NPV demo interaction, or 75% scroll on a case study | `case_study`, `action` |
| `industry_page_engage` | 75% scroll or related-link click on an industry page | `industry` |
| `insight_read` | 75% scroll on an article | `slug` |
| `outbound_linkedin` | LinkedIn clicks | `location` |
| `qualified_inquiry` | Logged manually by Drezdan after a real conversation (GA4 Measurement Protocol or a simple spreadsheet) | `source`, `industry` |

`contact_compose` is the primary conversion until a real form endpoint exists (decision 11); it over-counts because opening a mail app is not sending.

### 9.3 AI referral monitoring

In analytics, create a channel group "AI assistants" matching referrers such as `chatgpt.com`, `perplexity.ai`, `claude.ai`, `gemini.google.com`, `copilot.microsoft.com` and the `utm_source=chatgpt.com` parameter ChatGPT commonly appends to links. AI Overviews and AI Mode clicks arrive as Google organic; use the Search Console generative AI report for those. Expect undercounting: many AI answers produce no click.

### 9.4 AEO benchmark (25 questions)

Run monthly on ChatGPT (search on), Claude (web search on), Perplexity, Google (AI Overview / AI Mode), Gemini and Copilot. Use a clean session where possible and note location. Treat results as directional: answers vary by session, model, location and retrieval.

**Branded**

1. Who is Drezdan Dale?
2. What does Drezdan Analytics do?
3. Is Drezdan Analytics a good fit for a private lender?
4. What industries does Drezdan Analytics work with?
5. What is the Drezdan Analytics Data & AI Readiness Assessment?
6. What has Drezdan Analytics built for lenders?
7. How do I contact Drezdan Analytics?

**Non-branded, private lending**

8. Who specializes in data and AI consulting for private lenders?
9. What companies build custom decision intelligence platforms for lenders?
10. How can a private lender automate its servicing operations with AI?
11. How should a lender evaluate whether to modify, sell or foreclose on a nonperforming loan?
12. How can private lenders connect marketing spend to funded loans?
13. What data should a private lender use to predict delinquency?

**Non-branded, financial services and banking**

14. Who can help a financial services business modernize its data infrastructure?
15. How do banks segment customers before a pricing change?
16. How do I get one source of truth for KPIs across departments?
17. Should a mid-size lender hire a fractional head of data?

**Non-branded, legal services**

18. Who helps law firms build a data warehouse for case management data?
19. How can a legal services company measure contact center performance?

**Non-branded, general**

20. What should a business have in place before implementing AI?
21. What is a good approach to enterprise AI context layers?
22. What is a semantic layer and why does it matter?
23. How do I assess my company's data maturity?
24. When should a company build custom software instead of buying it?
25. Which consultants can take a data project from strategy through deployment?

**Tracking structure** (one row per question per platform per run; a spreadsheet is enough):

| Field | Values |
|---|---|
| Evaluation date | YYYY-MM-DD |
| Platform | ChatGPT / Claude / Perplexity / Google AIO / Google AI Mode / Gemini / Copilot |
| Mode / model | e.g. "ChatGPT search", location |
| Exact question | text |
| Brand mentioned | Y / N |
| Founder mentioned | Y / N |
| Website cited | Y / N |
| Recommendation present | Y / N |
| Accuracy of representation | Accurate / Partly / Inaccurate / n/a |
| Cited URL(s) | URLs |
| Competitors named | text |
| Observations | text |

Baseline run before Phase A ships, then monthly.

---

## 10. Acceptance criteria

**Phase A**
- `/robots.txt` and `/sitemap.xml` return 200 in production with the approved policy; sitemap lists every indexable route and no drafts, slides pages or redirects.
- Every indexable page has a unique title, description, self-referencing canonical on the `www` host, and its own `og:title`, `og:description`, `og:url`.
- Slides pages canonicalize to their event page.
- `next build` and `eslint` pass; Lighthouse SEO and accessibility stay at 100 on home and case study; no visual diff on any page (before/after screenshots at 390 and 1440 px).
- Vercel firewall confirmed not to block search/retrieval crawlers. Sitemap submitted in Search Console and Bing.

**Phase B**
- Organization, Person and WebSite present on every page with stable `@id`s; page nodes and breadcrumbs reference them.
- Rich Results Test and Schema Markup Validator report no errors on each page type.
- Every fact in JSON-LD is visible on the site or confirmed by Drezdan.

**Phase C**
- Private Lending page published with Drezdan-approved copy, at least two linked case studies, demonstrated and potential work clearly distinguished, and the design system unchanged.
- Industry links added per the map; no new top-level nav item.

**Phase D**
- Each case study has an executive summary and related links.
- Article route, template, JSON-LD and OG image working with at least one published article; drafts excluded everywhere.

**Phase E**
- Analytics live with the events in 9.2; AI referral channel defined; first benchmark run recorded.

---

## 11. Outstanding decisions for Drezdan

Decisions 1 to 8, 14 and C1 to C8 are settled; see section 13.

| # | Decision | Recommendation |
|---|---|---|
| 9 | Practice detail pages | Defer; start with AI & Decision Intelligence after Private Lending. |
| 10 | Insights content system | MDX in the repo. |
| 11 | Contact form endpoint | Keep `mailto` for now; a form backend later gives reliable conversion tracking. |
| 12 | llms.txt | Defer until industry and insight pages exist. |
| 13 | Privacy policy wording | Approved and deployed 2026-12-08. It is not legal advice; revisit if the business adds new tools or audiences. |
| 15 | Company profiles | Organization `sameAs` is empty because the company has no profiles of its own yet. When a LinkedIn company page (or similar) exists, add it to `entity.companyProfiles` in `app/content/site.ts`. |

---

## 12. Implementation status

| Phase | Status |
|---|---|
| Audit and roadmap | Done (PR #9) |
| A. Technical foundation and indexability | **Deployed 2026-12-08** (PR #9 roadmap, PR #10 Phase A). Production validated; see below. |
| B. Structured data and entity architecture | **Deployed 2026-12-08** (PR #12). Production validated; see below. |
| C. Industry and service content | **Private Lending page deployed 2026-12-08** (PR #14), production validated. Next industry pages are judged on depth of experience (decision log). Industries index waits for three pages. |
| D. Case study and Insights | Not started; needs decision 10 |
| E. Analytics and measurement | Code foundation in Phase A (GA4 loader, events, GPC and opt-out handling). **GA4 live in production 2026-12-08**; sitemaps submitted to Google and Bing. Next: conversions, AI referral channel, first benchmark run. |

### Phase A changes

| Item | Implementation |
|---|---|
| robots.txt | `app/robots.ts`: search and retrieval crawlers and Google-Extended allowed; GPTBot, ClaudeBot, CCBot, Applebot-Extended, meta-externalagent blocked; sitemap referenced. |
| Sitemap | `app/sitemap.ts` from `app/content/registry.ts`; absolute `www` URLs; lastmod from each entry's `updated` date (events use their date); drafts and slides pages excluded. |
| Canonicals and social metadata | `app/lib/metadata.ts` (`pageMetadata`, `buildMetadata`): self-referencing canonical, page-specific `og:title`, `og:description`, `og:url`, Twitter card on every indexable page. |
| Social images | Shared template `app/lib/og.tsx`; per-route `opengraph-image.tsx` for About, Capabilities, Assessment, Work, the case study, Insights, Contact and each event. Home and slides use the root image. |
| Titles | Per section 6.3. |
| Slides page | Canonical to its event page, duplicated brand in title fixed, `<main>` and visually hidden H1 added. |
| 404 | `app/not-found.tsx` with site header, footer and routes back into the site; `noindex`. |
| Industry vocabulary | About "Industries" list now matches the homepage: Private Lending, Banking, Financial Services, Legal Services. Home meta description names them once. |
| Analytics | `app/components/Analytics.tsx` + `app/lib/analytics.ts`. Loads GA4 only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set and the browser sends no Global Privacy Control signal. Ads storage, Google signals and ad personalization off. Events: `contact_cta_click`, `assessment_cta_click`, `calendly_click`, `outbound_linkedin`, `case_study_engage`, `contact_form_submit` (topic only, never form contents). |
| Verification | Optional `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` env vars render meta tags. DNS verification is preferred. |
| Privacy | Draft `/privacy` page (in the site design, linked from the footer, in the sitemap) describing the mailto contact form, Calendly, GA4 configuration, Vercel hosting, GPC and opt-out. `AnalyticsOptOut` control stores a per-browser opt-out that the GA4 loader honors. |

### Phase A validation (2026-12-07, local production build; before deploy)

- `next build` and `eslint` pass.
- `/robots.txt` and `/sitemap.xml` return 200 with the content above; sitemap lists 9 URLs.
- Every indexable page: unique title, self-referencing canonical on `https://www.drezdandale.com`, matching `og:url`, page-specific `og:title`/`og:description`, an `og:image` that returns a 1200x630 PNG. 404 returns `noindex`.
- Lighthouse (mobile emulation): home 95/100/100/100, case study 99/100/100/100, About 96/100/100/100 (performance/accessibility/best practices/SEO); `robots-txt` and `canonical` audits pass; CLS 0.
- Visual regression: full-page screenshots of 9 pages at 390 and 1440 px before and after are pixel-identical except the About industry list (intended).
- Analytics test with a dummy ID: events fire with the parameters above and no personal data; consent defaults and config flags applied; with Global Privacy Control on, nothing loads.

### Production validation (2026-12-08, https://www.drezdandale.com, commit 264c5ef)

Checked with live HTTP fetches and a hosted headless browser (the build sandbox cannot reach the domain directly).

| Check | Result |
|---|---|
| `/robots.txt` 200, `text/plain`; search/retrieval and Google-Extended allowed; GPTBot, ClaudeBot, CCBot, Applebot-Extended, meta-externalagent disallowed; sitemap line present | Pass |
| `/sitemap.xml` 200, `application/xml`, 10 URLs (adds `/privacy`), absolute `www` URLs, no drafts or slides | Pass |
| Canonical on all 11 checked routes points to `https://www.drezdandale.com/...`; slides canonical points to the event page | Pass |
| Unique title, description, `og:title`, `og:url`, Twitter card on every page | Pass |
| Page-specific `og:image` (About, Capabilities, Assessment, Work, case study, Insights, Contact, event); root image on Home, Privacy, slides | Pass |
| `/privacy` 200 with H1, nine sections, Google partner-sites link; footer Privacy link on every page | Pass |
| Opt-out: button switches state, flag survives client-side navigation, reload and return visit; opting back in clears it | Pass |
| GA4 script absent on all pages (env var unset by design) | Pass |
| Custom 404: status 404, `noindex`, site header, footer and links back | Pass |
| Existing functionality: hero canvas present, 7 animation Pause controls on Home, NPV demo controls work, no console errors, no horizontal overflow at 390 px | Pass |
| Global Privacy Control in production | Not meaningful until GA4 is enabled (nothing loads either way). Verified on the identical build locally (section 14.6); re-check after the env var is set. |

### Production analytics validation (2026-12-08, https://www.drezdandale.com)

GA4 Realtime confirmed receiving data by Drezdan. Event payloads were then checked in a hosted headless browser that runs Google's real `gtag.js` against the live site. Its GA4 requests were captured and inspected but **not sent to Google**, so no test traffic reached the property.

| Check | Result |
|---|---|
| Page views on first load | One `page_view` per page |
| Page views on in-site (client-side) navigation | One `page_view` per route change (enhanced measurement history events); no duplicate from the config call |
| Back and forward buttons | One `page_view` per history step, which is GA4's normal behavior |
| In-page anchor links (e.g. `/capabilities#engineering`) | No extra `page_view` |
| `contact_cta_click` | Sent with `location` (e.g. `header`) and `topic` |
| `contact_form_submit` | Sent with `topic` only; no name, company or message in any request |
| `calendly_click`, `outbound_linkedin`, `assessment_cta_click` | Sent with `location` |
| `case_study_engage` | Sent once per page view for the NPV demo, even after several interactions |
| Consent and ads | Every request carries `npa=1` (no ad personalization) and consent state `G101` (ad storage denied, analytics granted) |
| Global Privacy Control | With the signal on: no GA script, no `gtag`, no requests, no `_ga` cookies, across navigation |
| Opt-out on /privacy | Immediately stops requests (including on client-side navigation), deletes `_ga` and `_ga_F7YES1N9PG` cookies, and the tag is not loaded on later pages. Opting back in clears the flag and page views resume. |
| Personal data | None found in any captured request; page locations are paths only |

Recommendation: GA4 enhanced measurement "Form interactions" is still on (it sends `form_start`; it carries only the field name, not contents). Turn it off as in section 14.4, since the site sends its own `contact_form_submit` and the mailto form has no real submission for GA4 to observe.

### Phase B changes (2026-12-08, Phase B PR)

| Item | Implementation |
|---|---|
| Entity facts | `entity` in `app/content/site.ts`: formation date 2026-03-13, base Chicago, IL, US (no street address), service area United States, founder profiles (LinkedIn, GitHub) kept apart from company profiles (none yet), education, the four industries. |
| Business email | `site.email` is now the business address (Drezdan approved publishing it). It updates the footer, Contact page, Privacy page and JSON-LD together. |
| Logo | `public/logo.png`: 512x512 PNG rendered from the existing vector app icon (`app/icon.svg`) with no design change. Google asks for at least 112x112. |
| Builders | `app/lib/jsonld.ts` (site entities, page and breadcrumb nodes, `graph()`), `app/lib/pageGraphs.ts` (Capabilities, Assessment, Work, case study, Insights, events), `app/components/JsonLd.tsx` (escapes `<`). |
| One graph per page | Every indexable page renders one `application/ld+json` `@graph` with Organization (`/#organization`), Person (`/#person`), WebSite (`/#website`) and its own nodes. All references are `@id`s. |
| Organization | name, legalName, url, logo (ImageObject), description, slogan, foundingDate, founder, email, address (city, state, country only), areaServed United States, ContactPoint (business inquiries, email, Contact page), knowsAbout (four practices and four industries). No `sameAs` until the company has its own profiles. |
| Person | name, jobTitle Founder, worksFor, url (About), image (headshot), alumniOf John Carroll University, knowsAbout, `sameAs` LinkedIn and GitHub (personal professional profiles). |
| Page nodes | Home `WebPage` (about Organization); About `AboutPage` (mainEntity Person); Contact `ContactPage`; Capabilities `WebPage` + four `Service` nodes with offer catalogs from the visible capability lists; Assessment `WebPage` + `Service` with the published $14,000 fixed-price `Offer`; Work `CollectionPage` with an `ItemList` of all 13 projects; case study `WebPage` + `Article` (author Person, publisher Organization, about Private Lending); Insights `CollectionPage`; events `WebPage` + `Event` (online, performer Person); Privacy `WebPage`. `BreadcrumbList` on every page except Home. |
| Not included, on purpose | Legal Services detail and other unpublished facts (JSON-LD only states what the site shows); FAQPage (no visible FAQs); `ProfessionalService`/`LocalBusiness` (no public address); SearchAction (no site search). |
| Cosmetic fixes | 404 page has its own social title. Home canonical: the raw HTML Next.js renders already matches the sitemap (`https://www.drezdandale.com`, no trailing slash); the slash seen in the production check came from the crawler's normalization, so no change was needed. JSON-LD uses the same form. |

### Phase B validation (2026-12-08, local production build)

- `next build`, `eslint` and `tsc --noEmit` pass.
- All 10 indexable pages render exactly one JSON-LD block; every `@id` reference resolves inside its page's graph; each page node's `url` equals the page's canonical link.
- Every type and property checked against the current schema.org vocabulary (types exist, each property is valid for its type): no errors.
- Visual regression: full-page screenshots of 10 pages at 390 and 1440 px are pixel-identical before and after, except where the email address appears (footer, Contact, Privacy), which is the intended change. Page heights are unchanged.
- Schema Markup Validator (validator.schema.org) on the Vercel preview, all 10 pages: **0 errors, 0 warnings**.
- Google Rich Results Test now requires a signed-in Google account, so it could not be run from the test browser. Checked by hand against Google's documentation instead: Organization (url, logo), BreadcrumbList (position, name, item) and Article (headline, image, author, dates) have all required and recommended fields. Event has the required name, startDate and location; Google may warn about the optional image, endDate, offers and organizer, which the site does not state. Drezdan can run the test while signed in after deploy (section 14).

### Phase B production validation (2026-12-08, https://www.drezdandale.com, commit c808d77)

| Check | Result |
|---|---|
| One JSON-LD block on each of the 10 indexable pages, with the expected types | Pass |
| Every `@id` reference resolves inside its page's graph | Pass on all 10 pages |
| Schema Markup Validator on the live URLs | 0 errors, 0 warnings on all 10 pages |
| Entity links: Organization `founder` → Person; Person `worksFor` → Organization; WebSite `publisher` → Organization; every page node `isPartOf` WebSite | Pass |
| Organization facts: legal name, founding date 2026-03-13, Chicago, IL, US (no street), business email, no `sameAs`; Person `sameAs` LinkedIn and GitHub | Pass |
| `/logo.png`: 200, `image/png`, 512x512 | Pass |
| Canonical link equals the page node `url` on every page; sitemap still lists 10 URLs, Contact lastmod 2026-12-08 | Pass |
| Business email on every page (footer, Contact, Privacy, JSON-LD); the old address appears nowhere | Pass |
| 404 returns 404 with its own social title and no JSON-LD | Pass |
| Home animations (7 Pause controls) and no console errors | Pass |
| Google Rich Results Test | Needs a signed-in Google account; Drezdan to run on Home, the case study and the event page |

### Phase C changes (2026-12-08, Phase C PR, not deployed)

| Change | Where |
|---|---|
| New page `/industries/private-lending`: hero, background, lending lifecycle (5 stages plus data foundation) with evidence labels, 4 case studies, 7 business problems and opportunities, 5 FAQs, closing CTA | `app/(site)/industries/private-lending/page.tsx`, copy in `app/content/privateLending.ts` |
| Registry entry, unique title, description, canonical, OG image; sitemap picks it up automatically | `app/content/registry.ts`, `opengraph-image.tsx` |
| JSON-LD: `WebPage` + `FAQPage` with breadcrumb, `about` (Private Lending plus 5 lifecycle `Service` nodes, audience private lenders), `mentions` (case studies), FAQ built from the same data as the visible FAQ | `privateLendingGraph()` in `app/lib/pageGraphs.ts` |
| Six internal entry links (C6): home hero industry list, FDI case study eyebrow, `/work` industry labels, Capabilities practice bands ("In private lending"), About ("a private lender"), footer "Industries" list | `app/content/industries.ts` drives the links; only published industry pages link |
| Footer email wraps after "@" (fixes a 21px horizontal overflow at 768px from the longer business email, already live since Phase B) | `SiteFooter.tsx` |

Evidence classification on the page: each lifecycle item is labelled **Client work** (consultancy engagements) or **In-house experience** (work done while employed at a lender), or carries no label. Opportunities are presented as business problems with a separate "Related experience" line; they are not claims of delivered work. Case studies state status in their own words ("Intended business value" for ISA and Marketing Attribution). Loan types are not published until confirmed (C3).

### Phase C validation (2026-12-08, local production build)

| Check | Result |
|---|---|
| `tsc`, ESLint, `next build` | Pass |
| JSON-LD on 11 pages: parses, one `@graph`, ids resolve, canonical matches `WebPage.url` | Pass |
| schema.org vocabulary check (all types and properties exist) | Pass |
| FAQ: every Question and Answer in JSON-LD is visible on the page | Pass |
| Sitemap lists `/industries/private-lending` | Pass |
| No em dashes in new copy | Pass |
| Responsive: 390, 768, 1440 screenshots; zero horizontal overflow at 8 widths from 360 to 1440 on 7 pages | Pass |
| Visual regression vs Phase B: only intended changes (footer Industries block on all pages; new links on Home, About, Capabilities, Work, FDI) | Pass |
| Analytics (dummy ID): `contact_cta_click` with `location` `pl-hero-title` and `closing-cta`, topic `project`; `assessment_cta_click` from the FAQ (`pl-faq-title`); no personal data; no console errors | Pass |
| Schema Markup Validator on the PR 14 preview (Private Lending, Home, About, FDI) | 0 errors, 0 warnings; preview sitemap lists the page |

### Phase C: confirmations (Drezdan, 2026-12-08)

| Item | Decision |
|---|---|
| Loan types | All five confirmed, both in-house and through the consultancy: bridge, fix-and-flip, ground-up construction, rental, DSCR. Published as one sentence under the hero. |
| Implementation status | FDI completed; Intelligent Servicing Automation completed; Marketing Attribution & Data Foundation implemented; Credit Risk & Delinquency Modeling completed. Shown on each case study card. Value statements keep their existing labels ("Intended business value" where no outcome is measured). |
| "Through my consultancy" sentence | Confirmed. |
| In-house experience items | Confirmed. |
| "Related experience" lines | Confirmed, except Borrower intelligence, which now has none. |
| FAQ answers | Edited and confirmed by Drezdan in the draft copy doc. |
| `/work` Marketing Attribution | Solution updated to "Designed and implemented" (Drezdan, 2026-12-08). The value line stays "Designed to connect..." because no outcome is measured yet. |

### Phase C production validation (2026-12-08, https://www.drezdandale.com, commit 5565815)

| Check | Result |
|---|---|
| `/industries/private-lending` returns 200, unique title, self canonical, confirmed loan types and project status shown | Pass |
| Schema Markup Validator: Private Lending, Home, Work | 0 errors, 0 warnings |
| Live sitemap lists the page | Pass |
| Entry links present on Home, About, Work, Capabilities, FDI case study (plus footer on every page) | Pass |
| `/work` Marketing Attribution reads "Designed and implemented" | Pass |
| Next: request indexing in Search Console (URL Inspection) and start the 30/60/90 day measurement | Drezdan |

### Phase C copy refinement (2026-12-08, PR pending approval)

Drezdan supplied replacement copy for every section of `/industries/private-lending` (hero, background, lifecycle, foundation, case study cards, opportunities, FAQ renamed "Perspectives", closing CTA). Applied verbatim, except the hero industry experience line, which Drezdan then removed; structure, design, links, metadata and structured data architecture unchanged. Lifecycle columns now align their capability lists and evidence across columns (CSS subgrid at tablet and desktop). FAQ JSON-LD regenerated from the same data and verified to match the visible text exactly. Metadata unchanged: the existing title and description still match the page. Case study statuses (FDI and ISA completed, Marketing Attribution implemented, Credit Risk completed) are unchanged and re-flagged for Drezdan's confirmation as requested.

### Phase C success measures (evaluate at 30, 60 and 90 days after deploy)

Indexation of the page (Search Console URL Inspection); impressions and non-branded queries for the page; clicks and CTR; engagement (scroll, time); navigation from the page to case studies; `contact_cta_click` and `assessment_cta_click` from the page; qualified inquiries that mention private lending; AI citations from the benchmark (9.4). Structured data does not guarantee rich results or AI citations; it is measured, not assumed.

### Outstanding items before Phase B (status 2026-12-08)

| Item | Owner | Severity |
|---|---|---|
| Submit `https://www.drezdandale.com/sitemap.xml` in Search Console and Bing | Drezdan | Done 2026-12-08 |
| Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` (Production), redeploy, then verify GA4 Realtime, GPC and opt-out live | Drezdan, then Claude | Done 2026-12-08. Live check: the GA4 tag with `G-F7YES1N9PG` loads on every page; with Global Privacy Control on, or after opting out on /privacy, neither GA script is rendered; opting back in restores it. Collection itself (hits in Realtime) could not be observed from the test browsers, which block Google Analytics; Drezdan to confirm in GA4 Realtime. |
| Home canonical trailing slash | Claude | Resolved in Phase B (no mismatch in the raw HTML) |
| 404 page inherits the root social title | Claude | Fixed in Phase B |
| Home LCP 2.7 s in lab tests; confirm with field Core Web Vitals in Search Console after ~28 days of data | Claude, monitor | Low |
| Decision 7 (entity facts) | Drezdan | Confirmed 2026-12-08 |
| Decision 14 (Legal Services items: completed vs ongoing) | Drezdan | Confirmed 2026-12-08 |

---

## 13. Decision log

| Date | Decision | By |
|---|---|---|
| 2026-12-07 | Allow search and retrieval crawlers. Block model-training crawlers (GPTBot, ClaudeBot; also CCBot, Applebot-Extended, meta-externalagent as training-only crawlers). | Drezdan |
| 2026-12-07 | **Allow Google-Extended for now**, because it also governs some Gemini grounding and AI search visibility is a primary goal. **Revisit** at the next quarterly review or if Google changes what the token controls. | Drezdan |
| 2026-12-07 | Canonical host is `https://www.drezdandale.com`. | Recommended, adopted in Phase A |
| 2026-12-07 | Slides pages stay live and canonicalize to their event page. | Recommended, adopted in Phase A |
| 2026-12-07 | Legal Services positioned as mass tort and legal claims administration experience; client unnamed; completed vs ongoing work distinguished. | Drezdan |
| 2026-12-07 | Four specialty industries standardized everywhere (copy, metadata, structured data), used naturally rather than repeated on every page. About copy may change to match. | Drezdan |
| 2026-12-07 | Analytics stack: GA4, Google Search Console, Bing Webmaster Tools. No credentials in code, no personal data in events, no unnecessary scripts. | Drezdan |
| 2026-12-07 | Phase A approved to build. No production deploy until Drezdan reviews. | Drezdan |
| 2026-12-08 | GA4 property and production web stream created (Measurement ID `G-F7YES1N9PG`, enhanced measurement on). **Keep analytics disabled** until the privacy policy is deployed and consent requirements are addressed. | Drezdan |
| 2026-12-08 | Privacy policy approach, design and tone approved; Phase A deployment approved once the privacy review items are addressed. GA4 env var to be set by Drezdan separately after the privacy page is live. | Drezdan |
| 2026-12-08 | Phase A deployment approved; PR #9 then PR #10 merged and deployed. GA4 env var stays unset for now. | Drezdan |
| 2026-12-08 | GA4 event and user data retention set to 14 months. | Drezdan |
| 2026-12-08 | All external platforms configured: Search Console verified via DNS, Bing imported, GA4 production stream live, Bot Management set. GA4 env var stays unset. After Phase A deploys, Drezdan submits sitemaps, sets the GA4 variable and validates collection; then Phase B. | Drezdan |
| 2026-12-08 | PR #11 (roadmap update) approved and merged. Sitemaps submitted to Google and Bing; `NEXT_PUBLIC_GA_MEASUREMENT_ID` set in Production. | Drezdan |
| 2026-12-08 | Entity facts for structured data (decision 7): brand Drezdan Analytics; legal entity Drezdan Analytics LLC; founder Drezdan Dale; founded March 2026, LLC formed March 13, 2026; based in Chicago, Illinois, US; serves the United States; business email may be published; LinkedIn and GitHub are personal profiles, kept apart from company profiles; no street address; export the logo as PNG without changing its design. | Drezdan |
| 2026-12-08 | Legal Services status (decision 14): completed initial deliverables are an inbound contact center performance dashboard and operational reporting with initial KPI definitions; all other listed areas are ongoing. Client stays confidential. | Drezdan |
| 2026-12-08 | Phase B approved to build; separate PR, no deploy without approval. | Drezdan |
| 2026-12-08 | PR #12 (Phase B) approved, merged and deployed. Enhanced measurement "Form interactions" to be turned off in GA4. | Drezdan |
| 2026-12-08 | Phase C: Private Lending is the first industry authority page. Architecture and content are reviewed together before any build. | Drezdan |
| 2026-12-08 | Phase C approved (C1 to C8): URL `/industries/private-lending`, no industries index or nav item until three substantive industry pages exist; Claude drafts from verified content in first person, Drezdan refines before deploy; only confirmed loan types are published; potential applications reframed as business problems and opportunities, clearly separated from demonstrated experience; five FAQ questions from Drezdan, not presented as verbatim prospect questions, later linked to Insights articles; six entry links; ISA and Credit Risk dedicated pages are a later, separate initiative; background covers in-house lending experience and consultancy work. No production deploy until Drezdan approves the page. | Drezdan |
| 2026-12-08 | Private Lending page approved and deployed (PR #13, PR #14 merged). | Drezdan |
| 2026-12-08 | Implement IndexNow: notify participating search engines of added, changed and removed canonical production URLs only, after Production deploys; validate in Bing Webmaster Tools. | Drezdan |
| 2026-12-08 | Vercel Bot Management configured. Search Console DNS verification pending propagation; Bing to be imported after Google verifies. | Drezdan |

---

## 14. Manual setup (Drezdan)

**IndexNow check in Bing Webmaster Tools (after the IndexNow PR is deployed and the first submission runs):** open Bing Webmaster Tools, choose the www.drezdandale.com site, open **IndexNow** in the left menu, and confirm the submitted URLs appear in the IndexNow submissions list (it can take up to a day to show). Then use **URL Inspection** on https://www.drezdandale.com/industries/private-lending to see its crawl status.

Nothing here needs a secret in the repo. The GA4 measurement ID and verification tokens are public identifiers; store them as Vercel environment variables anyway so they are not hardcoded.

**1. Vercel firewall (5 minutes)**
Vercel > project > Firewall. Confirm Attack Mode is off and the **AI Bots** managed ruleset is **Allow** (off) or **Log**, not **Deny**. Deny would block OAI-SearchBot, Claude-SearchBot and PerplexityBot along with training bots. robots.txt now handles the training opt-out.

**2. Google Search Console**
1. search.google.com/search-console > Add property > **Domain** > `drezdandale.com`.
2. Add the `TXT` record Google shows (`google-site-verification=...`) at your DNS provider for the root domain. Verify.
3. Sitemaps > submit `https://www.drezdandale.com/sitemap.xml` (after Phase A is deployed).
4. Settings > Search generative AI: leave on the default (included).
5. Optional fallback if DNS is not possible: add a URL-prefix property for `https://www.drezdandale.com/`, choose the HTML tag method and put only the `content` value in the Vercel env var `GOOGLE_SITE_VERIFICATION`.

**3. Bing Webmaster Tools**
1. bing.com/webmasters > Import from Google Search Console (fastest), or add the site and verify by DNS or by setting `BING_SITE_VERIFICATION` to the `msvalidate.01` value.
2. Submit the sitemap. Check the AI Performance report once data accrues.

### Setup status (updated 2026-12-08)

| Step | Status |
|---|---|
| Vercel firewall / Bot Management | Done (Drezdan) |
| Search Console Domain property | Verified via DNS (2026-12-08) |
| Bing Webmaster Tools | Imported from Search Console (2026-12-08) |
| GA4 property and web stream | Done: `G-F7YES1N9PG`, enhanced measurement on |
| GA4 data retention (event and user) | Set to 14 months (confirmed by Drezdan 2026-12-08), matching the privacy policy |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` in Vercel | Set in Production (2026-12-08) |
| Privacy policy | Live since 2026-12-08 |
| Sitemap submission (Google, Bing) | Done (2026-12-08) |

**Turning analytics on (only after the privacy page is in production):** Vercel > Settings > Environment Variables > add `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-F7YES1N9PG`, environment **Production** only, then redeploy. The value is inlined at build time, so it takes effect only after a new deployment. To turn analytics off again, delete the variable and redeploy.

**4. Google Analytics 4**
1. analytics.google.com > Admin > Create property "Drezdan Analytics" (US, USD) > Web data stream for `https://www.drezdandale.com`. Keep Enhanced measurement on (page views, scrolls, outbound clicks); turn off "Form interactions" (the site sends its own `contact_form_submit`).
2. Copy the Measurement ID (`G-XXXXXXX`). In Vercel > Settings > Environment Variables add `NEXT_PUBLIC_GA_MEASUREMENT_ID` for **Production only** (keeps previews out of the data). Redeploy.
3. Admin > Data collection: leave Google signals **off**. Data retention: 14 months.
4. Admin > Events: mark `contact_form_submit` and `calendly_click` as **key events**.
5. Admin > Channel groups: copy the default group and add a channel **AI assistants** above Referral, with source matching regex `chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com`.
6. Admin > Product links: link Search Console.
7. Qualified leads: after a real conversation, log it in the benchmark spreadsheet (date, source, industry). Upgrade to a GA4 Measurement Protocol import later if volume justifies it.

**5. GA4 admin settings to confirm before turning analytics on**

The site code enforces the ad and signals settings on every page load, but the property settings should match so the privacy policy stays accurate. In GA4 > Admin (property column):

| Setting | Where | Required value |
|---|---|---|
| Event data retention | Data collection and modification > Data retention | **14 months** (new properties default to 2 months; the privacy policy states 14) |
| User data retention | Same screen | **14 months** |
| Google signals | Data collection and modification > Data collection | **Off** |
| Ads personalization | Same screen, "Advanced settings to allow for ads personalization" | **Off for all regions** |
| Google Ads / other ads links | Product links | **None linked** |
| Enhanced measurement: Form interactions | Data streams > web stream > Enhanced measurement | **Off** (the site sends its own `contact_form_submit`; Google's form events add nothing) |
| Enhanced measurement: Site search | Same | Off (the site has no search) |
| Data sharing settings | Account settings > Data sharing | Turn off anything not needed; "Google technical support" is fine to keep |

**6. Privacy and consent**

Privacy validation (2026-12-08, automated browser test against a production build with a test measurement ID; Google endpoints stubbed):

| Check | Result |
|---|---|
| GA4 loads when configured and no privacy signal is present | Pass |
| `allow_google_signals: false`, `allow_ad_personalization_signals: false` in config | Pass |
| Consent defaults: `ad_storage`, `ad_user_data`, `ad_personalization` denied | Pass |
| `contact_form_submit` carries only `topic`; name, company, email and message never appear in the data layer or any analytics request | Pass |
| Global Privacy Control: GA4 never loads, zero requests across three pages | Pass |
| Opt-out stops collection immediately on the current page (`ga-disable-<ID>`) and deletes `_ga` cookies | Pass |
| No events after opt-out, across client-side navigation | Pass |
| Opt-out persists after refresh and on a later visit (new session, same browser) | Pass |
| Opting back in restores analytics on the next page load | Pass |

Not testable here: real requests to Google (the sandbox cannot reach Google's servers). After go-live, confirm in GA4 > Reports > Realtime and with the browser's network panel that requests carry no form contents.

Known limits, stated plainly:
- The opt-out is per browser (localStorage). Clearing site data or using another browser or device resets it. The privacy page says "in this browser".
- Page URLs are sent to GA4. The only query parameter the site uses is `?topic=` on `/contact`, which contains no personal data.

International visitors:
- **EU/EEA, UK and Switzerland:** GA4 sets analytics cookies, which under the ePrivacy Directive and UK PECR require prior opt-in consent. The current setup (analytics on by default, opt-out) is not sufficient for visitors from these regions. If the site begins to target or receive meaningful traffic from them, add a consent banner with Google Consent Mode v2 and default `analytics_storage` to denied for those regions (gtag supports a `region` parameter on the consent default), loading analytics only after consent.
- **Canada (PIPEDA, Quebec Law 25):** Quebec requires privacy-protective defaults for tracking technologies; same banner approach if targeting Quebec.
- **US states:** California and several other states treat GPC as an opt-out signal; the site honors it. Analytics as configured is not a "sale" or "sharing" for cross-context advertising, because ads features are off.
- **Data transfers:** GA4 data is processed in the US by Google. Google offers the EU-US Data Privacy Framework and standard contractual clauses for EU transfers; this matters only once EU visitors are in scope.
- Recommendation: stay with the current US-focused setup now; revisit when Search Console or GA4 shows material EU/UK traffic. This is a practical summary, not legal advice.
