// Schema.org structured data. One JSON-LD @graph per page: the site entities
// (Organization, Person, WebSite) plus that page's own nodes, linked by stable
// @ids on the canonical www host. Every value comes from site content, so the
// markup never states anything the site does not.

import { routes, type RouteKey } from "../content/registry";
import { entity, site } from "../content/site";
import { practices } from "../content/practices";

type Node = Record<string, unknown>;

export const ids = {
  organization: `${site.url}/#organization`,
  person: `${site.url}/#person`,
  website: `${site.url}/#website`,
  logo: `${site.url}/#logo`,
};

const ref = (id: string) => ({ "@id": id });

// Canonical URL for a path, written exactly as the canonical link and sitemap
// write it (home has no trailing slash).
export function absUrl(path: string): string {
  return path === "/" ? site.url : `${site.url}${path}`;
}

// Fragment ids hang off the URL; home's use "/#" like the site entities.
const nodeId = (path: string, fragment: string) => `${path === "/" ? `${site.url}/` : absUrl(path)}#${fragment}`;
const pageId = (path: string) => nodeId(path, "webpage");
const breadcrumbId = (path: string) => nodeId(path, "breadcrumb");

const unitedStates = { "@type": "Country", name: entity.areaServed };

export function siteNodes(): Node[] {
  return [
    {
      "@type": "Organization",
      "@id": ids.organization,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: {
        "@type": "ImageObject",
        "@id": ids.logo,
        url: `${site.url}${entity.logo.src}`,
        contentUrl: `${site.url}${entity.logo.src}`,
        width: entity.logo.width,
        height: entity.logo.height,
        caption: site.name,
      },
      image: ref(ids.logo),
      description: "A founder-led data, AI and technology consultancy.",
      slogan: site.tagline,
      foundingDate: entity.foundingDate,
      founder: ref(ids.person),
      email: site.email,
      // City, state and country only; no street address is published.
      address: {
        "@type": "PostalAddress",
        addressLocality: entity.base.locality,
        addressRegion: entity.base.region,
        addressCountry: entity.base.country,
      },
      areaServed: unitedStates,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "business inquiries",
        email: site.email,
        url: absUrl(routes.contact.path),
        areaServed: entity.base.country,
        availableLanguage: "English",
      },
      knowsAbout: [...practices.map((p) => p.name), ...entity.industries],
      ...(entity.companyProfiles.length > 0 && { sameAs: entity.companyProfiles }),
    },
    {
      "@type": "Person",
      "@id": ids.person,
      name: site.founder,
      givenName: "Drezdan",
      familyName: "Dale",
      jobTitle: "Founder",
      worksFor: ref(ids.organization),
      url: absUrl(routes.about.path),
      image: `${site.url}/drez-headshot.jpg`,
      alumniOf: { "@type": "CollegeOrUniversity", name: entity.education },
      knowsAbout: practices.map((p) => p.name),
      // Personal professional profiles, kept apart from company profiles.
      sameAs: entity.founderProfiles,
    },
    {
      "@type": "WebSite",
      "@id": ids.website,
      url: site.url,
      name: site.name,
      inLanguage: "en-US",
      publisher: ref(ids.organization),
    },
  ];
}

type Crumb = { name: string; path: string };

function breadcrumb(path: string, trail: Crumb[]): Node {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@type": "BreadcrumbList",
    "@id": breadcrumbId(path),
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absUrl(c.path),
    })),
  };
}

type PageInput = {
  path: string;
  name: string;
  description: string;
  updated?: string;
  type?: string | string[];
  trail?: Crumb[]; // breadcrumb trail after Home; omit on the home page
  extra?: Node;
};

export function pageNodes({ path, name, description, updated, type = "WebPage", trail, extra }: PageInput): Node[] {
  const page: Node = {
    "@type": type,
    "@id": pageId(path),
    url: absUrl(path),
    name,
    description,
    isPartOf: ref(ids.website),
    publisher: ref(ids.organization),
    inLanguage: "en-US",
    ...(updated && { dateModified: updated }),
    ...(trail && { breadcrumb: ref(breadcrumbId(path)) }),
    ...extra,
  };
  return trail ? [page, breadcrumb(path, trail)] : [page];
}

// Page nodes for a registry route, with a one-level breadcrumb by default.
export function routeNodes(key: RouteKey, opts: Omit<PageInput, "path" | "name" | "description"> = {}): Node[] {
  const r = routes[key];
  return pageNodes({
    path: r.path,
    name: r.title,
    description: r.description,
    updated: r.updated,
    trail: key === "home" ? undefined : [{ name: r.title, path: r.path }],
    ...opts,
  });
}

export function graph(...nodes: Node[][]): Node {
  return { "@context": "https://schema.org", "@graph": [...siteNodes(), ...nodes.flat()] };
}

export const pageRef = (path: string) => ref(pageId(path));
