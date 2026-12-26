import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Breadcrumbs, buildBreadcrumbSchema } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import {
  activeProductCategories,
  getProductsByCategory,
} from "@/lib/products";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kategorier | Elins val",
  description:
    "Hitta produktinformation inom skönhet, träning, hälsa och resa. Börja med behovet och läs begränsningarna.",
  alternates: {
    canonical: `${siteConfig.url}/kategorier`,
  },
};

const breadcrumbItems = [
  { name: "Hem", href: "/" },
  { name: "Kategorier", href: "/kategorier" },
];

const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems);

export default function CategoriesPage() {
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

        <section className="rounded-xl border border-line bg-surface p-5 md:p-7">
          <p className="text-xs font-semibold uppercase tracking-wide text-rose">
            Hitta rätt snabbt
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">
            Kategorier
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
            Välj området där du har en fråga. Här finns både granskade
            beslutsunderlag under arbete och produkter som ännu inte har
            granskats. Antalet produkter säger inget om vad du behöver köpa.
          </p>
        </section>

        <section className="mt-5 grid gap-3 md:grid-cols-2">
          {activeProductCategories.map((category) => {
            const count = getProductsByCategory(category.slug).length;

            return (
              <Link
                key={category.slug}
                href={category.href}
                className="group rounded-xl border border-line bg-white p-5 transition hover:border-wine hover:bg-surface"
              >
                <h2 className="font-display text-xl font-bold text-ink group-hover:text-wine">
                  {category.label}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {category.description}
                </p>
                <span className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-wine">
                  {count} {count === 1 ? "produkt" : "produkter"}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </section>
      </div>
    </main>
  );
}
