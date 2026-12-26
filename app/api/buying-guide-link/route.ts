import {publicRelease} from "@/lib/buying-pilot/private-gates";
import {publicKjellLink} from "@/lib/buying-pilot/kjell-public-gate.mjs";
export const dynamic="force-dynamic";
const headers={"Cache-Control":"private, no-store, max-age=0","X-Robots-Tag":"noindex, nofollow","X-Content-Type-Options":"nosniff"};
const deny=(status=200)=>Response.json({state:"unavailable"},{status,headers});
export async function POST(request:Request){
 if(!publicRelease())return deny(404);
 const host=request.headers.get("host")??"",origin=request.headers.get("origin");
 const publicHost=host==="www.smartartai.se"||host==="smartartai.se";
 const localHost=!process.env.VERCEL&&/^(?:127\.0\.0\.1|localhost):[0-9]{1,5}$/.test(host);
 if(!(publicHost&&origin===`https://${host}`||localHost&&origin===`http://${host}`)||request.headers.get("content-type")?.split(";")[0]!=="application/json")return deny(400);
 const reader=request.body?.getReader();if(!reader)return deny(400);
 let size=0;const chunks:Uint8Array[]=[];
 try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>2048){await reader.cancel();return deny(400)}chunks.push(value)}
 const body=new Uint8Array(size);let offset=0;for(const c of chunks){body.set(c,offset);offset+=c.byteLength}
 const fields:unknown=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(body));const link=publicKjellLink(fields);return link?Response.json({state:"eligible",...link},{headers}):deny();
 }catch{return deny(400)}
}
