import Link from "next/link";
import {privatePilot} from "@/lib/buying-pilot/private-gates";
import type { Metadata } from "next";

import { Breadcrumbs, buildBreadcrumbSchema } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { SavedProductsClient } from "@/components/SavedProductsClient";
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

        <section className="mb-8 rounded-[2.4rem] border border-line bg-surface/72 p-7 shadow-[0_28px_80px_rgba(185,131,166,0.12)] md:p-10">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-rose">
            Lokalt i din webbläsare
          </p>
          <h1 className="editorial-color-kiss mt-4 font-display text-5xl leading-[1.02] tracking-[-0.04em] sm:text-7xl">
            Sparat
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-9 text-ink-soft">
            Dina sparade produkter lagras bara i den här webbläsaren med
            localStorage. Inget konto, ingen cookie och ingen serverlista.
          </p>
        </section>

        {privatePilot()&&<p className="my-5"><Link href="/mina-val" className="underline">Mina val – sparade köpbeslut</Link>. Listorna sparas separat i webbläsaren.</p>}
        <SavedProductsClient />
      </div>
    </main>
  );
}
