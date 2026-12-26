import {dealsMode,publicPriceAt} from "@/lib/deals/release";
import {additionalDeals,additionalPublic,additionalPriceAt} from "@/lib/deals/additional";
export const dynamic="force-dynamic";
export function GET(request:Request){
 const slug=new URL(request.url).searchParams.get("slug")??"nothing-ear-3a";const d=additionalDeals.find(x=>x.slug===slug);
 const price=dealsMode()!=="public"?null:slug==="nothing-ear-3a"?publicPriceAt():additionalPublic()&&d?additionalPriceAt(d):null;
 return Response.json(price,{headers:{"Cache-Control":"no-store, max-age=0","X-Robots-Tag":"noindex"}});
}
