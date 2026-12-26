import {privatePilot} from "@/lib/buying-pilot/private-gates";
import {searchLegacy} from "@/lib/buying-pilot/legacy-search";
export const dynamic="force-dynamic";
export const revalidate=0;
const headers={"Cache-Control":"private, no-store, max-age=0","X-Robots-Tag":"noindex, nofollow","X-Content-Type-Options":"nosniff"};
export async function GET(request:Request){if(!privatePilot())return Response.json({state:"unavailable",results:[],total:0},{status:404,headers});return Response.json(searchLegacy(new URL(request.url).searchParams.get("q")),{headers})}