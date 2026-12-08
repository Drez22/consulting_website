import type { MetadataRoute } from "next";
import { site } from "./content/site";

/*
  Crawler policy (decided by Drezdan, 2026-12-07; see docs/aeo-seo-roadmap.md):
  - Search and retrieval crawlers are allowed, so the site can be found and
    cited in Google, Bing/Copilot, ChatGPT, Claude and Perplexity.
  - Model-training crawlers are blocked.
  - Google-Extended is allowed for now because it also governs some Gemini
    grounding. Revisit this decision periodically.
  Google AI Overviews and AI Mode use Googlebot, not Google-Extended.
*/

const searchAndRetrieval = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
];

const training = ["GPTBot", "ClaudeBot", "CCBot", "Applebot-Extended", "meta-externalagent"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: searchAndRetrieval, allow: "/" },
      { userAgent: training, disallow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
