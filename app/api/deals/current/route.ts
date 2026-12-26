import {dealsMode,publicPriceAt} from "@/lib/deals/release";
export const dynamic="force-dynamic";
export function GET(){
  const price=dealsMode()==="public"?publicPriceAt():null;
  return Response.json(price,{headers:{"Cache-Control":"no-store, max-age=0","X-Robots-Tag":"noindex"}});
}
