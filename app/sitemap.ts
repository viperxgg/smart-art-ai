import type { MetadataRoute } from "next";

import {publicRelease,publicGuidePaths,newGuidePaths,newGuidesPublicRelease} from "@/lib/buying-pilot/private-gates";
import { sitemapEntries } from "@/lib/sitemap-entries";
import {additionalDeals,additionalPublic} from "@/lib/deals/additional";
import { dealsPublic } from "@/lib/deals/release";
import { siteConfig } from "@/lib/site";

// Entries are generated from the app-router filesystem by
// scripts/generate-sitemap.mjs (runs on `prebuild`), so new pages are picked
// up automatically instead of being hand-added here.
export default function sitemap(): MetadataRoute.Sitemap {
  const additions=publicRelease()?publicGuidePaths.map(path=>({path,lastModified:"2026-12-26",changeFrequency:"monthly" as const,priority:0.7})):[];
  const newAdditions=newGuidesPublicRelease()?newGuidePaths.map(path=>({path,lastModified:"2026-12-26",changeFrequency:"monthly" as const,priority:0.7})):[];
  const dealsAddition=dealsPublic()?[{path:"/erbjudanden",lastModified:"2026-12-26",changeFrequency:"daily" as const,priority:0.7}]:[];
  const extra=additionalPublic()?additionalDeals.map(d=>({path:d.route,lastModified:"2026-12-26",changeFrequency:"monthly" as const,priority:0.7})):[];
  return [...sitemapEntries,...additions,...newAdditions,...dealsAddition,...extra].map((entry) => ({
    url: entry.path ? `${siteConfig.url}${entry.path}` : `${siteConfig.url}/`,
    lastModified: entry.lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
