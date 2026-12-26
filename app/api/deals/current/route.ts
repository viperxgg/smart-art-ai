import {publicDiscountAt} from "@/lib/deals/discount-policy";
export const dynamic="force-dynamic";
export function GET(request:Request){const slug=new URL(request.url).searchParams.get("slug")??"nothing-ear-3a";return Response.json(publicDiscountAt(slug),{headers:{"Cache-Control":"no-store, max-age=0","X-Robots-Tag":"noindex"}});}
