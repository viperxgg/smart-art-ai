// Content refresh 2026-09-29: editorial attribution, method, sourced questions and offer eligibility.
import {nothingEarBuyLink} from "@/lib/deals/buy-links";
import { SelectedProductPage } from "@/components/SelectedProductPage";
import { getSelectedProduct, selectedProductMetadata } from "@/lib/selected-products";

// 2026-09-22: Source-led decision guide in canonical records.
const product = getSelectedProduct("nothing-ear-3a");
export const metadata = selectedProductMetadata(product);
export const revalidate = 3600;

export default function Page() {
  const affiliate=nothingEarBuyLink();
  return <SelectedProductPage product={product} primaryAction={affiliate?<div className="mt-5"><p className="text-xs text-ink-soft">Reklam / annonslänk – vi kan få provision om du handlar.</p><a href={affiliate} rel="sponsored nofollow noopener noreferrer" referrerPolicy="no-referrer" data-merchant="kjell" data-product="nothing-ear-3a" data-placement="selected-product-primary" className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-wine px-6 py-3 text-center font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine">Kontrollera pris hos Kjell →</a><p className="mt-2"><a href="#butiker" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">Se butiksvillkor och exakt variant</a></p></div>:undefined} />;
}
