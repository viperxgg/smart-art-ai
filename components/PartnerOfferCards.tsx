import { MerchantAction } from "@/components/MerchantAction";
import { MerchantOfferStatus } from "@/components/MerchantOfferStatus";
import { getMerchantOfferPresentation } from "@/lib/merchant-offer-availability";
import { getMerchantOffers } from "@/lib/merchant-offers";
import { getProductRecord } from "@/lib/selected-product-records";

export function PartnerOfferCards({ productIds, now }: { productIds: readonly string[]; now: number }) {
  return <div className="mt-6 grid gap-5 sm:grid-cols-2">
    {productIds.flatMap(id => {
      const record = getProductRecord(id)!;
      return getMerchantOffers(id).map(offer => {
        const presentation = getMerchantOfferPresentation(offer, now);
        return <section key={`${id}:${offer.merchantId}`} className="min-w-0 rounded-2xl border border-line bg-surface p-5">
        <h3 className="text-lg font-bold">{record.name} · {offer.merchantName}</h3>
        <p className="mt-2 text-sm text-ink-soft">{record.variant}</p>
        <MerchantOfferStatus offer={offer} now={now} />
        <MerchantAction href={offer.href} merchant={offer.merchantId} product={id} placement="selected-product-offer" label={presentation.ctaLabel} direct={offer.linkKind === "direct"} disclosure={offer.linkKind === "direct" ? "Butikslänk" : `Annons / Reklam för ${offer.merchantName}`} />
      </section>;
      });
    })}
  </div>;
}
