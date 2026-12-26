import "server-only";
import {open} from "node:fs/promises";
import {validateReceipt,type PrivateOffer} from "./kjell-offer-validation.mjs";
import {privatePilot} from "./private-gates";
const MAX_BYTES=64*1024;
export async function readPrivateKjellOffer():Promise<PrivateOffer>{
 const file=process.env.ELINS_PRIVATE_KJELL_RECEIPT_PATH;
 if(!privatePilot()||!file)return {state:"unavailable"};
 let handle:Awaited<ReturnType<typeof open>>|undefined;
 try{
  handle=await open(file,"r");const stat=await handle.stat();
  if(!stat.isFile()||stat.size<=0||stat.size>MAX_BYTES)return {state:"unavailable"};
  // One bounded read from the same descriptor; never modify the receipt.
  const buffer=Buffer.alloc(MAX_BYTES+1);let length=0;
  while(length<=MAX_BYTES){const {bytesRead}=await handle.read(buffer,length,buffer.length-length,length);if(bytesRead===0)break;length+=bytesRead;}
  if(length<=0||length>MAX_BYTES)return {state:"unavailable"};
  return validateReceipt(JSON.parse(buffer.subarray(0,length).toString("utf8").replace(/^\uFEFF/,"")));
 }catch{return {state:"unavailable"}}
 finally{if(handle)await handle.close().catch(()=>{});}
}