import type { Metadata } from "next";
import {pilotExperience,publicRelease} from "@/lib/buying-pilot/private-gates";
import {PilotHome} from "./guider/_components/buying-pilot/PilotHome";

import { ConsumerHome } from "@/components/ConsumerHome";
import {DealsShowcase} from "@/components/deals/DealsShowcase";
import {dealsMode} from "@/lib/deals/release";
import { defaultOgImage } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

// 2026-10-07: Feature the Gisou lip-mask guide while preserving the curated product grid.
// 2026-09-22: Kjell prices shown on the homepage were reverified in the shared
// merchant-offers module; this dated comment moves the route's sitemap date.
// Re-evaluate time-bounded homepage offer eligibility without changing price timestamps.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "sv_SE",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [defaultOgImage.url],
  },
};

export default function Home() {
  return pilotExperience()? <PilotHome publicMode={publicRelease()} lead={dealsMode()!=="off"?<DealsShowcase home/>:undefined}>{publicRelease()?<ConsumerHome embedded/>:null}</PilotHome> : <ConsumerHome />;
}
