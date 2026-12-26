import { getVerifiedMerchantPrice } from "@/lib/merchant-price";
import type { MerchantOffer } from "@/lib/merchant-offers";

export function MerchantPrice({ offer, now = Date.now() }: { offer: MerchantOffer; now?: number }) {
  const price = offer.price;
  const verified = price && getVerifiedMerchantPrice(price, now, offer);
  return (
    <div className="mt-4 rounded-xl bg-bg p-4" data-merchant-price>
      {verified ? <>
        <p className="text-xs font-semibold text-ink-soft">Senast kontrollerat pris</p>
        <p className="mt-1 font-display text-3xl font-bold text-wine">{new Intl.NumberFormat("sv-SE", { style: "currency", currency: verified.currency, minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(verified.amount)}</p>
        <p className="mt-2 text-xs text-ink-soft"><time dateTime={verified.checkedAt}>{new Intl.DateTimeFormat("sv-SE", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Stockholm" }).format(new Date(verified.checkedAt))}</time> · svensk tid</p>
        <p className="mt-2 text-xs leading-relaxed text-ink-soft">Frakt kan tillkomma. Priset kan ändras; butikens pris gäller vid köp.</p>
      </> : <p className="text-sm leading-relaxed text-ink-soft">Prisuppgiften behöver kontrolleras på nytt. Se aktuellt pris hos butiken.</p>}
    </div>
  );
}
