"use client";
import {useState,useEffect,type ReactNode} from "react";
import Link from "next/link";
import styles from "../../usb-c-till-hdmi/pilot.module.css";
import {parseOre} from "@/lib/buying-pilot/usb-engine.mjs";
export const routes={usb:"/guider/usb-c-till-hdmi",k18:"/guider/k18-storleksval",headset:"/guider/gamingheadset"} as const;
export type Kind=keyof typeof routes;
const prefix="elins-private-intent-";
export function storePrefill(kind:Kind,data:Record<string,string>){try{sessionStorage.setItem(prefix+kind,JSON.stringify(Object.fromEntries(Object.entries(data).filter(([k,v])=>["device","use","usb-budget","purpose","k-budget","h-platform","h-connection","h-use","h-mic","h-budget"].includes(k)&&typeof v==="string"&&v.length<=25))));}catch{/* no storage required */}}
export function usePrefill(kind:Kind){
const [offer,setOffer]=useState<Record<string,string>|null>(null);
useEffect(()=>{let parsed:Record<string,string>|null=null;try{const raw=sessionStorage.getItem(prefix+kind);sessionStorage.removeItem(prefix+kind);if(raw){const x=JSON.parse(raw);if(x&&typeof x==="object"&&!Array.isArray(x))parsed=Object.fromEntries(Object.entries(x).filter(([,v])=>typeof v==="string"&&v.length<=25)) as Record<string,string>;}}catch{}const value=parsed;if(value)queueMicrotask(()=>setOffer(value));},[kind]);
return [offer,()=>setOffer(null)] as const;
}
export function PrefillPrompt({offer,apply,clear}:{offer:Record<string,string>|null;apply:(x:Record<string,string>)=>void;clear:()=>void}){
if(!offer||!Object.keys(offer).length)return null;
return <div className={styles.offer}><p>Sökningen har föreslagit några val. Använd dem om de stämmer, och kontrollera resten.</p><div className={styles.actions}><button type="button" onClick={()=>{apply(offer);clear();}}>Använd sökförslaget</button><button type="button" onClick={clear}>Välj själv</button></div></div>;
}
export function Choice({id,label,value,options,onChange}:{id:string;label:string;value:string;options:readonly (readonly [string,string])[];onChange:(s:string)=>void}){return <div><label htmlFor={id}>{label}</label><select id={id} value={value} onChange={e=>onChange(e.target.value)}>{options.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></div>}
export function Amount({id,label,value,onChange}:{id:string;label:string;value:string;onChange:(s:string)=>void}){return <div><label htmlFor={id}>{label}</label><input id={id} inputMode="decimal" maxLength={20} value={value} onChange={e=>onChange(e.target.value)}/></div>}
export function validAmount(v:unknown){return typeof v==="string"&&(v===""||parseOre(v)!==null)}
export function DecisionActions<T>({kind,values,result,safe,restore,reset,validate,publicMode=false}:{publicMode?:boolean;kind:Kind;values:T;result:boolean;safe:string;restore:(v:T)=>void;reset:()=>void;validate:(x:unknown)=>x is T}){
const [msg,setMsg]=useState(""),[preview,setPreview]=useState(false);const key="elins-private-"+kind+"-v002";
return <><div className={styles.actions}>{result&&<><button type="button" onClick={()=>{try{localStorage.setItem(key,JSON.stringify(values));setMsg("Sparat endast i den här webbläsaren.");}catch{setMsg("Kunde inte spara lokalt.");}}}>Spara mina val</button><button type="button" onClick={()=>setPreview(p=>!p)}>Granska delning</button></>}
<button type="button" onClick={()=>{try{const x=JSON.parse(localStorage.getItem(key)||"null");if(!validate(x)){setMsg("Inga giltiga sparade val.");return;}restore(x);setPreview(false);setMsg("Sparade val ifyllda, kontrollera igen med aktuella uppgifter.");}catch{setMsg("Inga giltiga sparade val.");}}}>Kontrollera sparade val igen</button>
<button type="button" onClick={()=>{try{localStorage.removeItem(key);setMsg("Sparat borttaget.");}catch{setMsg("Kunde inte radera lokalt.");}setPreview(false);reset();}}>Radera sparat</button></div>
{preview&&result&&<><label htmlFor={kind+"-share"}>Rensad sammanfattning, granska före delning</label><textarea id={kind+"-share"} readOnly value={safe} rows={6}/><button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(safe);setMsg("Kopierat.");}catch{setMsg("Markera och kopiera texten själv.");}}}>Kopiera text</button></>}{!publicMode&&<div className={styles.actions}><Link href="/mina-val">Mina val</Link><Link href="/bevaka-pris">Bevaka pris · Kommer snart</Link></div>}<p role="status">{msg}</p></>;
}
export function Result({title,status,children}:{title:string;status:string;children:ReactNode}){return <aside className={styles.result} aria-live="polite"><p className={styles.kicker}>Ditt beslut</p><strong className={styles.status}>{({possible:"Möjligt",wait:"Vänta",stop:"Avstå",error:"Kontrollera"} as Record<string,string>)[status]}</strong><h3>{title}</h3>{children}</aside>}