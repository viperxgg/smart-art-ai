import {privatePilot} from "@/lib/buying-pilot/private-gates";
import {readPrivateKjellOffer} from "@/lib/buying-pilot/kjell-offer-reader";
export const dynamic="force-dynamic";
export const revalidate=0;
const headers={"Cache-Control":"private, no-store, max-age=0, must-revalidate","X-Robots-Tag":"noindex, nofollow","X-Content-Type-Options":"nosniff"};
export async function GET(){
 if(!privatePilot())return Response.json({state:"unavailable"},{status:404,headers});
 return Response.json(await readPrivateKjellOffer(),{headers});
}