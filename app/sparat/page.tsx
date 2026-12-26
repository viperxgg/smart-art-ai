import Link from "next/link";
import {privatePilot} from "@/lib/buying-pilot/private-gates";
import type { Metadata } from "next";

import { Breadcrumbs, buildBreadcrumbSchema } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { SavedProductsClient } from "@/components/SavedProductsClient";
import { SavedDeals } from "@/components/deals/DealSave";
import {dealsMode} from "@/lib/deals/release";
import {additionalEnabled} from "@/lib/deals/additional";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sparat | Elins val",
  description:
    "Dina sparade produkter på Elins val. Sparas bara i din webbläsare.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: `${siteConfig.url}/sparat`,
  },
};

const breadcrumbItems = [
  { name: "Hem", href: "/" },
  { name: "Sparat", href: "/sparat" },
];

const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems);

export default function SavedPage() {
  return (
    <main
      id="content"
      className="min-h-screen bg-bg px-4 py-8 text-ink"
    >
      <JsonLd data={breadcrumbSchema} />

      <div className="mx-auto w-full max-w-5xl pb-24">
        <div className="mb-5">
          <Breadcrumbs items={breadcrumbItems} />
        </div>

        <section className="mb-5 rounded-xl border border-line bg-surface p-5 md:p-7">
          <p className="text-xs font-semibold uppercase tracking-wide text-rose">
            Lokalt i din webbläsare
          </p>
          <h1 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">
            Sparat
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
            Dina sparade produkter lagras bara i den här webbläsaren med
            localStorage. Inget konto, ingen cookie och ingen serverlista.
          </p>
        </section>

        {privatePilot()&&<p className="my-5"><Link href="/mina-val" className="underline">Mina val – sparade köpbeslut</Link>. Listorna sparas separat i webbläsaren.</p>}
        {dealsMode()!=="off"&&<SavedDeals additional={additionalEnabled()}/>}
        <SavedProductsClient />
      </div>
    </main>
  );
}
