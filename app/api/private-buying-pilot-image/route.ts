import {privatePilot} from "@/lib/buying-pilot/private-gates";
import {readFile} from "node:fs/promises";
import path from "node:path";
export const dynamic="force-dynamic";
export async function GET(){
 if(!privatePilot())return new Response(null,{status:404,headers:{"X-Robots-Tag":"noindex"}});
 const bytes=await readFile(path.join(process.cwd(),"lib/buying-pilot/assets/category-sprite.webp"));
 return new Response(new Uint8Array(bytes),{headers:{"Content-Type":"image/webp","Cache-Control":"private, max-age=3600","X-Robots-Tag":"noindex, nofollow","X-Content-Type-Options":"nosniff"}});
}