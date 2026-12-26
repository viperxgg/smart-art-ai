"use client";

import Link from "next/link";
import { Heart } from "lucide-react";

import { ProductCard } from "@/components/ProductCard";
import { SaveProductButton, useSavedProducts } from "@/components/SaveProductButton";
import { products } from "@/lib/products";

export function SavedProductsClient() {
  const { savedSlugs } = useSavedProducts();
  const savedProducts = products.filter((product) => savedSlugs.includes(product.slug));

  if (savedProducts.length === 0) {
    return (
      <section className="rounded-xl border border-line bg-white p-6 text-center md:p-8">
        <div className="mx-auto grid h-10 w-10 place-items-center text-wine">
          <Heart size={28} aria-hidden="true" />
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold">
          Inget sparat än
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-base leading-relaxed text-ink-soft">
          Du har inte sparat något än – tryck på hjärtat på en produkt du gillar.
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-lg bg-wine px-5 font-semibold text-white transition hover:bg-wine/90"
        >
          Till Elins val
        </Link>
      </section>
    );
  }

  return (
    <section>
      <div className="grid gap-7">
        {savedProducts.map((product) => (
          <div key={product.slug} className="grid gap-3">
            <ProductCard product={product} />
            <SaveProductButton
              productSlug={product.slug}
              productTitle={product.title}
              variant="remove"
              className="mx-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-white px-5 text-sm font-semibold text-wine transition hover:bg-surface"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
