export const MERCHANT_PRICE_MAX_AGE_MS = 60 * 60 * 1000;
export type MerchantPriceEvidence = {
  productSlug: string;
  merchantId: string;
  sourceId: string;
  sourceUrl: string;
  sourceObservedAt: string;
  expiresAt: string;
  exactVariantVerified: true;
  channelApproved: true;
  merchantApproved: true;
  displayRightsVerified: true;
  unconditional: true;
};
export type MerchantPriceSnapshot = {
  amount: number;
  currency: "SEK";
  checkedAt: string;
  source: string;
  priceBasis?: "campaign_without_end";
  nextReviewDue?: string;
  evidence?: MerchantPriceEvidence;
};
type PriceContext = {
  productSlug: string;
  merchantId: string;
  availability?: string;
  availabilityCheckedAt: string;
};
const validTime = (value: string | undefined) => typeof value === "string" && /^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/.test(value) ? Date.parse(value) : NaN;
/** Dated legacy snapshots are evidence history, NOT live prices. Fail closed.
 * Future ingestion must supply independently verified, exact source entitlement. */
export function getVerifiedMerchantPrice(price: MerchantPriceSnapshot, now = Date.now(), context?: PriceContext) {
  const proof = price.evidence;
  if (!proof || !context || !Number.isFinite(now) || !Number.isFinite(price.amount)
    || price.amount <= 0 || !Number.isSafeInteger(Math.round(price.amount * 100))
    || Math.abs(price.amount * 100 - Math.round(price.amount * 100)) > 1e-6
    || price.currency !== "SEK" || price.priceBasis || typeof proof.sourceId !== "string" || !proof.sourceId.trim()
    || proof.productSlug !== context.productSlug || proof.merchantId !== context.merchantId
    || proof.sourceUrl !== price.source || proof.exactVariantVerified !== true || proof.channelApproved !== true
    || proof.merchantApproved !== true || proof.displayRightsVerified !== true || proof.unconditional !== true
    || context.availability !== "https://schema.org/InStock") return undefined;
  try { const source = new URL(price.source); if (source.protocol !== "https:" || source.username || source.password) return undefined; } catch { return undefined; }
  const checked = validTime(price.checkedAt), observed = validTime(proof.sourceObservedAt);
  const end = validTime(proof.expiresAt), stock = validTime(context.availabilityCheckedAt);
  if (![checked, observed, end, stock].every(Number.isFinite)
    || observed > checked || checked > now || stock > now || now >= end
    || now - observed > MERCHANT_PRICE_MAX_AGE_MS || now - stock > MERCHANT_PRICE_MAX_AGE_MS
    || end > observed + MERCHANT_PRICE_MAX_AGE_MS) return undefined;
  if (price.nextReviewDue !== undefined) {
    const due = validTime(price.nextReviewDue);
    if (!Number.isFinite(due) || now >= due) return undefined;
  }
  return price;
}
