import {createHash} from "node:crypto";
import {usbDecision} from "./usb-engine.mjs";
import {canShowKjellPreview} from "./kjell-cta-preview.mjs";
// Exact vetted official link digest; URL supplied through supervisor-controlled server-only env, never committed.
export const APPROVED_LINK_SHA256="c09754ecfed32b19634a7461b1a4e68fa4e2c1ccfc3b1e51bee600a73136f434";
const MAX=24*60*60*1000;
export function publicKjellLink(fields,env=process.env,now=Date.now()){
 if(env.ELINS_PUBLIC_RELEASE!=="1"||env.ELINS_PUBLIC_KJELL_CTA!=="1"||!fields||typeof fields!=="object"||Array.isArray(fields)||!Number.isFinite(now))return null;
 if(Object.keys(fields).sort().join(",")!=="device,display,port,use"||Object.values(fields).some(v=>typeof v!=="string"||v.length>25))return null;
 const result=usbDecision(fields.device,fields.port,fields.display,fields.use,"");if(!canShowKjellPreview(fields,result))return null;
 const stamp=env.ELINS_KJELL_ELIGIBILITY_RECHECKED_AT;
 if(typeof stamp!=="string"||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(stamp))return null;
 const t=Date.parse(stamp);if(!Number.isFinite(t)||new Date(t).toISOString().replace(".000Z","Z")!==stamp.replace(".000Z","Z")||t>now||now>=t+MAX)return null;
 const href=env.ELINS_KJELL_APPROVED_HREF;
 if(typeof href!=="string"||href.length>2048||createHash("sha256").update(href,"utf8").digest("hex")!==APPROVED_LINK_SHA256)return null;
 let u;try{u=new URL(href)}catch{return null}if(u.protocol!=="https:"||u.hostname!=="ion.kjell.com"||u.username||u.password||u.port||u.hash)return null;
 return {href,expires_utc:new Date(t+MAX).toISOString()};
}
