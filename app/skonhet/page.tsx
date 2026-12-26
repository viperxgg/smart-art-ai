// 2026-10-04: Approved local price recheck or held-route discovery update; editorial facts and publication state preserved.
// 2026-10-01: Wave-2 records and contextual paths updated; existing decision prose preserved.
// 2026-09-06: "Bäst i test 2026" card for /guider/harinpackning, EditorialMeta
// under the H1, and three new hair masks under Hårvård via lib/categoryGroups.ts
// (SHARED_LIB_MODULE) — this dated comment is what moves the sitemap date.
// 2026-09-06 (D3 override): a fourth new mask, Garnier Fructis Hair Food, under
// Hårvård; the card now says six inpackningar.
// Content refresh 2026-09-02: generisk länktext till aftersun-eller-aloe-vera.
// 2026-09-29: Include the standalone Redken ABC Pre-Treatment guide.
import Link from "next/link";
import { ArrowUpRight, Home, Sparkles, WandSparkles } from "lucide-react";

import { Breadcrumbs, buildBreadcrumbSchema } from "@/components/Breadcrumbs";
import { CategoryComparisonSections } from "@/components/CategoryComparisonSections";
import { CategoryProductSections } from "@/components/CategoryProductSections";
import { EditorialMeta } from "@/components/EditorialMeta";
import { JsonLd } from "@/components/JsonLd";
import { PartnerCategoryLinks } from "@/components/PartnerCategoryLinks";
import { RelatedLinks } from "@/components/RelatedLinks";
import { createSeoMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createSeoMetadata({
  title: "Skönhet | Elins val",
  description:
    "Jämför skönhetsprodukter efter användning, begränsningar och källor. Se när din nuvarande rutin räcker.",
  url: `${siteConfig.url}/skonhet`,
});

const breadcrumbItems = [
  { name: "Hem", href: "/" },
  { name: "Skönhet", href: "/skonhet" },
];

const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems);

export default function SkonhetHubPage() {
  return (
    <main
      id="content"
      tabIndex={-1}
      className="min-h-screen bg-bg px-4 py-8 text-ink"
    >
      <JsonLd data={breadcrumbSchema} />

      <div className="mx-auto w-full max-w-5xl pb-24">
        <div className="mb-5">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-bold text-ink-soft transition hover:text-wine"
        >
          <Home size={18} aria-hidden="true" />
          Tillbaka till Elins val
        </Link>

        <section className="mt-11 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-rose">
              Skönhet och rutiner
            </p>
            <h1 className="editorial-color-kiss mt-4 font-display text-5xl leading-[1.02] tracking-[-0.04em] sm:text-7xl">
              Skönhet utan överköp.
            </h1>
            <EditorialMeta path="/skonhet" className="mt-4" />
            <p className="mt-6 max-w-2xl text-xl leading-9 text-ink-soft">
              Börja med vad som saknas i din rutin. Jämför användning och
              begränsningar, kontrollera den exakta varianten och se när
              du kan behålla det du redan använder.
            </p>
          </div>

          <Link
            href="/skonhet/cerave-eller-cetaphil"
            className="group overflow-hidden rounded-[2.2rem] border border-line bg-surface/72 p-7 shadow-[0_28px_80px_rgba(185,131,166,0.14)] transition hover:-translate-y-1"
          >
            <div className="flex items-start gap-5">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-3xl bg-rose/15 text-wine">
                <WandSparkles size={30} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-rose">
                  Guide 2026
                </p>
                <h2 className="editorial-color-kiss mt-3 font-display text-4xl leading-tight">
                  Vilken rengöring passar din rutin?
                </h2>
                <p className="mt-4 text-lg leading-8 text-ink-soft">
                  CeraVe eller Cetaphil? Se de namngivna varianterna,
                  skillnaderna och skälen att inte byta.
                </p>
                <span className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-wine px-5 font-black text-bg shadow-[0_18px_42px_rgba(109,60,77,0.3)] transition group-hover:bg-wine/90">
                  Läs Elins guide
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>
            </div>
          </Link>
        </section>

        <section className="reveal-fade mt-10">
          <Link
            href="/guider/harinpackning"
            className="group flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-line bg-rose/12 p-6 shadow-[0_26px_80px_rgba(185,131,166,0.12)] transition hover:-translate-y-0.5 md:p-8"
          >
            <span className="min-w-0">
              <span className="block text-xs font-black uppercase tracking-[0.16em] text-rose">
                Källor och användning
              </span>
              <span className="editorial-color-kiss mt-3 block font-display text-3xl leading-tight">
                Behöver du en annan hårinpackning?
              </span>
              <span className="mt-3 block max-w-2xl leading-8 text-ink-soft">
                Sex namngivna masker: jämför användning och instruktioner,
                läs källorna och se vad vi inte har testat.
              </span>
            </span>
            <span className="inline-flex min-h-12 items-center gap-2 rounded-full bg-wine px-5 font-black text-bg shadow-[0_18px_42px_rgba(109,60,77,0.3)] transition group-hover:bg-wine/90">
              Läs jämförelsen
              <ArrowUpRight size={18} aria-hidden="true" />
            </span>
          </Link>
        </section>

        <CategoryProductSections categorySlug="skonhet" />
        <CategoryComparisonSections categorySlug="skonhet" />
        <PartnerCategoryLinks categorySlug="skonhet" />

        <section className="reveal-fade mt-12 rounded-[2rem] border border-line bg-surface/64 p-6 shadow-[0_24px_70px_rgba(185,131,166,0.1)]">
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-rose/15 text-wine">
              <Sparkles size={24} aria-hidden="true" />
            </span>
            <div>
              <h2 className="editorial-color-kiss font-display text-3xl">
                Mer värde. Mindre badrumslåda.
              </h2>
              <p className="mt-3 text-lg leading-8 text-ink-soft">
                Leta efter ett tydligt användningsfall och den begränsning som
                kan avgöra ditt val. Ett högre pris eller känt namn räcker
                inte som skäl att köpa.
              </p>
            </div>
          </div>
        </section>

        <RelatedLinks
          links={[
            {
              href: "/skonhet/gisou-lappmask-vad-far-du",
              label: "Gisous läppmask",
              text: "Vad får du i den lilla burken? Se vad du får och om den passar din rutin.",
            },
            {
              href: "/skonhet/varmluftsborste",
              label: "Varmluftsborste",
              text: "Vilka funktioner och begränsningar behöver du kontrollera?",
            },
            {
              href: "/skonhet/epilator",
              label: "Epilator",
              text: "Braun Silk-épil 9 och Panasonic i epilatorguiden.",
            },
            {
              href: "/skonhet/harolja-eller-varmeskydd",
              label: "Hårvård",
              text: "Hårolja eller värmeskydd – användningssätten och vad källorna visar.",
            },
            {
              href: "/skonhet/aftersun-eller-aloe-vera",
              label: "Aftersun eller aloe vera",
              text: "Aftersun eller aloe vera – behöver du något utöver din nuvarande lotion?",
            },
            {
              href: "/skonhet/torrschampo",
              label: "Torrschampo",
              text: "Moroccanoil torrschampo Light för ljust hår.",
            },
            {
              href: "/skonhet/skona-fotter-i-vinter",
              label: "Vinterguide",
              text: "Sköna fötter i vinter – fotbad, fotfil och kräm i rätt ordning.",
            },
            {
              href: "/skonhet/tiktok-produkter-som-haller",
              label: "Viralt",
              text: "Frågor att ställa innan du köper en produkt som blivit viral.",
            },
            {
              href: "/halsa",
              label: "Hälsa & livsstil",
              text: "Se Elins val för återhämtning, smart hem och vardagskänsla.",
            },
            {
              href: "/traning",
              label: "Träning",
              text: "Se enkla produkter för hemmaträning och rutiner.",
            },
          ]}
        />
      </div>
    </main>
  );
}
