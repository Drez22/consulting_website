import type { MetadataRoute } from "next";
import { indexableUrls } from "./content/registry";
import { site } from "./content/site";

// Built from the route registry, so new pages are listed once they are
// registered. lastModified is the last substantive content change.
export default function sitemap(): MetadataRoute.Sitemap {
  return indexableUrls().map(({ path, updated }) => ({
    url: path === "/" ? site.url : `${site.url}${path}`,
    lastModified: updated,
  }));
}
