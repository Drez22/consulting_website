// Route registry: the single source for page titles, descriptions, canonical
// paths, social previews and the sitemap. Add a page here and it gets
// metadata and a sitemap entry. `updated` is the date of the last substantive
// content change (not the build date); it becomes the sitemap lastmod.

import { getVisibleEvents } from "../events/data";

export type RouteEntry = {
  path: string;
  title: string; // page title; the template adds " | Drezdan Analytics"
  description: string;
  eyebrow: string; // small label on the social preview image
  updated: string; // YYYY-MM-DD
  absoluteTitle?: boolean; // use title as-is, without the brand suffix
  image?: string; // only for routes without their own opengraph-image file
};

export const routes = {
  home: {
    path: "/",
    title: "Drezdan Analytics | Business strategy meets technical execution",
    absoluteTitle: true,
    description:
      "Drezdan Analytics is a founder-led data, AI and technology consultancy for private lending, banking, financial services and legal services. I take complex business problems from discovery through enterprise deployment.",
    eyebrow: "Strategy. Engineering. Execution.",
    image: "/opengraph-image",
    updated: "2026-12-07",
  },
  about: {
    path: "/about",
    title: "About Drezdan Dale, Founder",
    description:
      "Drezdan Analytics is a founder-led data, AI and technology consultancy. Meet Drezdan Dale and the principles behind the work.",
    eyebrow: "About",
    updated: "2026-12-07",
  },
  capabilities: {
    path: "/capabilities",
    title: "Data, AI and Software Capabilities",
    description:
      "Four interconnected practice areas and a seven-stage approach that takes business problems from discovery through enterprise deployment.",
    eyebrow: "Capabilities",
    updated: "2026-12-07",
  },
  assessment: {
    path: "/assessment",
    title: "Data & AI Readiness Assessment",
    description:
      "A fixed-scope, three-week diagnostic of how information moves through your business, where it breaks down and what to build first.",
    eyebrow: "Assessment",
    updated: "2026-12-07",
  },
  work: {
    path: "/work",
    title: "Selected Work: Data, AI and Software Case Studies",
    description:
      "Enterprise engagements in decision intelligence, applied AI, data engineering and custom applications: the business problem, the solution and the value. Clients are anonymized.",
    eyebrow: "Selected Work",
    updated: "2026-12-07",
  },
  fdi: {
    path: "/work/financial-decision-intelligence",
    title: "Financial Decision Intelligence Platform",
    description:
      "Case study: a financial decision-support platform that evaluates 28 comparable scenarios per asset for a private lender's distressed asset resolution strategies.",
    eyebrow: "Case study / Private Lending",
    updated: "2026-12-07",
  },
  privateLending: {
    path: "/industries/private-lending",
    title: "Data, AI and Software for Private Lenders",
    description:
      "Data, AI and custom software for private lenders, from origination and underwriting to servicing, nonperforming loan resolution and portfolio reporting.",
    eyebrow: "Industries / Private Lending",
    updated: "2026-12-08",
  },
  insights: {
    path: "/insights",
    title: "Insights & Speaking",
    description:
      "Practical perspectives on data, AI and technology, drawn from hands-on work with businesses. Speaking engagements and presentation slides.",
    eyebrow: "Insights",
    updated: "2026-12-07",
  },
  contact: {
    path: "/contact",
    title: "Contact",
    description: "Start a conversation about a business problem, an assessment or a speaking engagement.",
    eyebrow: "Let's Talk",
    updated: "2026-12-08",
  },
  privacy: {
    path: "/privacy",
    title: "Privacy Policy",
    description: "How Drezdan Analytics handles information from website visitors, including analytics, email and scheduling.",
    eyebrow: "Privacy",
    image: "/opengraph-image",
    updated: "2026-12-08",
  },
} satisfies Record<string, RouteEntry>;

export type RouteKey = keyof typeof routes;

// Every indexable URL, for the sitemap. Drafts are already excluded by
// getVisibleEvents(). Slides pages are left out: they canonicalize to their
// event page.
export function indexableUrls(): { path: string; updated: string }[] {
  return [
    ...Object.values(routes).map(({ path, updated }) => ({ path, updated })),
    ...getVisibleEvents().map((e) => ({ path: `/events/${e.slug}`, updated: e.date })),
  ];
}
