import { publicRelease } from "@/lib/buying-pilot/private-gates";
import {getVerifiedMerchantPrice,type MerchantPriceEvidence} from "@/lib/merchant-price";

/** The separate public flag cannot override an unresolved placement rights receipt. */
export function dealsMode(): "off" | "preview" | "public" {
  if (!process.env.VERCEL && process.env.ELINS_DEALS_PREVIEW === "1") return "preview";
  return publicRelease() && process.env.ELINS_DEALS_PUBLIC === "1" ? "public" : "off";
}
export const dealsPublic = () => dealsMode() === "public";
export const deal = {
  slug:"nothing-ear-3a",name:"Nothing Ear (3a)",variant:"Svart · trådlösa in-ear · art. 21994",
  merchant:"Kjell & Company",merchantId:"kjell",merchantIdExact:"21994",
  guide:"/halsa/nothing-ear-3a",guideCta:"/halsa/nothing-ear-3a#butiker",
  source:"https://www.kjell.com/se/varumarken/nothing/ljud-bild/horlurar-headset/brusreducerande-horlurar/nothing-ear-3a-tradlosa-horlurar-svart-p21994",
  image:"/products/selected/nothing-ear-3a/1.png",imageHash:"6db6a2f3d194912b638d7b62b33ca4b0a50ca8cab5e702172fc6d74993cc9159",
  imageAlt:"Svarta Nothing Ear (3a) med laddetui, butikens artikel 21994.",
  reason:"Aktiv brusreducering och dubbelanslutning för pendling och vardag. Inte ett eget produkttest.",
  caveat:"LDAC kräver en kompatibel sändare, inte iPhone. Passform kan inte bedömas från specifikationen.",
  observed:{price:890,previous30d:1290,checkedAt:"2026-12-26T22:32:00+01:00",expiresAt:"2026-12-26T23:32:00+01:00",campaignEnd:"2027-01-04T00:00:00+01:00",stock:"100+ i webblager",shipping:"fri frakt",delivery:"beräknad leverans 29–30 dec.",campaignText:"Kampanj t.o.m. 3 jan eller tills lagret tar slut."}
} as const;
/** Held until commercial reviewer records a genuine rights and fresh evidence receipt.
 * Do not turn observation into a public price using only an environment flag. */
type PlacementReceipt = {
  sourceId:string;imageHash:string;photoPlacementApproved:true;pricePresentationApproved:true;
  prior30DayBasisVerified:true;merchantPriceEvidence:MerchantPriceEvidence;
};
// Reviewed exact product and same-site placement; private channel evidence retained outside this repository.
// This does not authorize distribution on social or coupon-only surfaces.
const sourceId="kjell-sku21994-reviewed-20261226T223200+0100";
const placementReceipt: PlacementReceipt | null = {
  sourceId, imageHash:deal.imageHash, photoPlacementApproved:true, pricePresentationApproved:true, prior30DayBasisVerified:true,
  merchantPriceEvidence:{productSlug:deal.slug,merchantId:deal.merchantId,sourceId,sourceUrl:deal.source,sourceObservedAt:deal.observed.checkedAt,expiresAt:deal.observed.expiresAt,exactVariantVerified:true,channelApproved:true,merchantApproved:true,displayRightsVerified:true,unconditional:true}
};
export function publicPhotoAllowed(receipt:PlacementReceipt|null=placementReceipt) {
  return receipt?.photoPlacementApproved===true && receipt.imageHash===deal.imageHash && !!receipt.sourceId.trim();
}
export function publicPriceAt(now=Date.now(),receipt:PlacementReceipt|null=placementReceipt) {
  if(!receipt || receipt.pricePresentationApproved!==true || receipt.prior30DayBasisVerified!==true || !receipt.sourceId.trim() || !Number.isFinite(now) || now >= Date.parse(deal.observed.campaignEnd)) return null;
  const proof=receipt.merchantPriceEvidence;
  // This immutable observation must never be revived by later/ambiguous evidence.
  if(proof.sourceObservedAt!==deal.observed.checkedAt || proof.expiresAt!==deal.observed.expiresAt || proof.sourceId!==receipt.sourceId) return null;
  const verified=getVerifiedMerchantPrice({amount:deal.observed.price,currency:"SEK",checkedAt:deal.observed.checkedAt,source:deal.source,evidence:proof},now,{productSlug:deal.slug,merchantId:deal.merchantId,availability:"https://schema.org/InStock",availabilityCheckedAt:deal.observed.checkedAt});
  return verified ? {...deal.observed,saving:deal.observed.previous30d-deal.observed.price,percent:Math.round((deal.observed.previous30d-deal.observed.price)/deal.observed.previous30d*100)} : null;
}
export function isFreshObservation(expiresAt:string,now=Date.now()) { return Number.isFinite(Date.parse(expiresAt))&&now<Date.parse(expiresAt); }
