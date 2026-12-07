import type { Metadata } from "next";
import { routes, type RouteKey } from "../content/registry";
import { site } from "../content/site";

type PageMeta = {
  path: string;
  title: string;
  description: string;
  absoluteTitle?: boolean;
  // Social image for routes without their own opengraph-image file. Setting
  // openGraph on a page drops the inherited root image, so pass it here.
  image?: string;
};

// Page metadata with a self-referencing canonical and page-specific Open Graph
// and Twitter fields. Child pages must set these explicitly: Next.js replaces
// (does not merge) the parent's openGraph and twitter objects.
export function buildMetadata({ path, title, description, absoluteTitle, image }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      ...(image && { images: [{ url: image, width: 1200, height: 630, alt: fullTitle }] }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(image && { images: [image] }),
    },
  };
}

export function pageMetadata(key: RouteKey): Metadata {
  return buildMetadata(routes[key]);
}
