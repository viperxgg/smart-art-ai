import "server-only";
import { dealsMode,publicPriceAt } from "./release";
import {additionalDeals,additionalPublic,additionalPriceAt} from "./additional";
type IndependentBasis={slug:string;price:number;previous30d:number;checkedAt:string;expiresAt:string;independentEvidenceId:string;prior30DayBasisIndependentlyVerified:true};
// HOLD: KO announced pending price-display fine proceedings involving Kjell (19 Nov 2026).
// Merchant-reported 30-day values alone do not satisfy our independent verification gate.
// A release reviewer may add only exact independently verified evidence for a new receipt; no switch can bypass it.
const independentReceipts:readonly IndependentBasis[]=[];
export function publicDiscountAt(slug:string,now=Date.now(),proofs=independentReceipts){if(dealsMode()!=="public"||!Number.isFinite(now))return null;const d=additionalDeals.find(x=>x.slug===slug);const amount=slug==="nothing-ear-3a"?publicPriceAt(now):additionalPublic()&&d?additionalPriceAt(d,now):null;if(!amount)return null;const proof=proofs.find(p=>p.slug===slug&&p.price===amount.price&&p.previous30d===amount.previous30d&&p.checkedAt===amount.checkedAt&&p.expiresAt===amount.expiresAt&&p.prior30DayBasisIndependentlyVerified===true&&typeof p.independentEvidenceId==="string"&&!!p.independentEvidenceId.trim()&&now<Date.parse(p.expiresAt));return proof?{...amount,discountBasis:"independent-30d" as const}:null;}
