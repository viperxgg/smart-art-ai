"use client";
import {useEffect,useRef,useState,type FormEvent} from "react";
import {usbDecision,parseOre,type UsbDecision} from "@/lib/buying-pilot/usb-engine.mjs";
import intent from "@/lib/buying-pilot/intent.cjs";
import styles from "./pilot.module.css";
import Link from "next/link";
import {canShowKjellPreview} from "@/lib/buying-pilot/kjell-cta-preview.mjs";
import {usePrefill,PrefillPrompt} from "../_components/buying-pilot/Shared";

const choices = {
 device:[["unknown","Vet inte / välj modell"],["iphone15","iPhone 15-serien"],["iphone16","iPhone 16-serien, inte 16e"],["iphone17","iPhone 17-serien, inte 17e"],["iphone18pro","iPhone 18 Pro-modeller"],["iphoneduo","iPhone Duo"],["otheriphone","Annan / osäker iPhone"],["unsupported","iPhone 16e, 17e eller Air"],["lightning","Äldre iPhone med Lightning"],["pc","Dator, surfplatta eller Android"]],
 port:[["unknown","Vet inte ännu"],["yes","Ja, verifierat i specifikationen"],["no","Nej, bara data/laddning eller annan docklösning"]],
 display:[["unknown","Vet inte"],["hdmi","HDMI"],["other","Annan, ingen HDMI"]],
 use:[["normal","Vanlig bild, presentation eller video"],["4k","4K i 60 Hz"],["extra","Högre frekvens, HDR eller ladda samtidigt"]]
} as const;
type Fields = {device:string;port:string;display:string;use:string;budget:string};
const initial:Fields={device:"unknown",port:"unknown",display:"unknown",use:"normal",budget:""};
const key="elins-private-usb-decision-v001";
const allowed=(k:keyof typeof choices,v:unknown)=>typeof v==="string"&&choices[k].some(o=>o[0]===v);
function sanitize(raw:unknown):Fields|null {
 if(!raw||typeof raw!=="object")return null;
 const x=raw as Record<string,unknown>;
 if(!allowed("device",x.device)||!allowed("port",x.port)||!allowed("display",x.display)||!allowed("use",x.use)||typeof x.budget!=="string"||(x.budget!==""&&parseOre(x.budget)===null))return null;
 return {device:x.device as string,port:x.port as string,display:x.display as string,use:x.use as string,budget:x.budget};
}
export function UsbDecisionTool({publicMode=false}:{publicMode?:boolean}={}){
 const [hubPrefill,clearHub]=usePrefill("usb");
 const [fields,setFields]=useState(initial),[result,setResult]=useState<UsbDecision|null>(null),[query,setQuery]=useState(""),[note,setNote]=useState(""),[suggestion,setSuggestion]=useState<Partial<Fields>|null>(null),[message,setMessage]=useState(""),[preview,setPreview]=useState("");
 const [approvedLink,setApprovedLink]=useState<{href:string;expires_utc:string}|null>(null);
 const resultKey=result&&canShowKjellPreview(fields,result)?JSON.stringify({device:fields.device,port:fields.port,display:fields.display,use:fields.use}):null;
 useEffect(()=>{const abort=new AbortController();let alive=true;let expiry:ReturnType<typeof setTimeout>|undefined;queueMicrotask(()=>{if(alive)setApprovedLink(null)});if(publicMode&&resultKey)void fetch("/api/buying-guide-link",{method:"POST",headers:{"Content-Type":"application/json"},body:resultKey,cache:"no-store",credentials:"same-origin",signal:abort.signal}).then(r=>r.ok?r.json():null).then(x=>{if(!alive||x?.state!=="eligible"||typeof x.href!=="string"||typeof x.expires_utc!=="string")return;let u:URL;try{u=new URL(x.href)}catch{return}const expires=Date.parse(x.expires_utc);if(u.protocol!=="https:"||u.hostname!=="ion.kjell.com"||u.username||u.password||u.port||!Number.isFinite(expires)||expires<=Date.now())return;setApprovedLink({href:x.href,expires_utc:x.expires_utc});expiry=setTimeout(()=>{if(alive)setApprovedLink(null)},Math.max(0,expires-Date.now()))}).catch(()=>{});return()=>{alive=false;abort.abort();if(expiry)clearTimeout(expiry)}},[publicMode,resultKey]);
 const resultRef=useRef<HTMLElement>(null); useEffect(()=>{if(result && window.matchMedia("(max-width: 700px)").matches){resultRef.current?.scrollIntoView({block:"start"});}},[result]);
 const set=(k:keyof Fields,v:string)=>{setFields(f=>({...f,[k]:v}));setResult(null);setPreview("");setMessage("");setNote("");};
 function search(e:FormEvent){e.preventDefault();const found=intent.search(query);setSuggestion(null);
 if(found.type!=="usb"){setNote(found.type==="clarify"?"Din fråga omfattar flera köpbeslut. Ange endast ditt HDMI-behov.":"Den här guiden stöder enbart USB-C till HDMI. Prova att beskriva din enhet och skärm.");return;}
 const proposed:Partial<Fields>={};
 for(const k of ["device","use"] as const)if(allowed(k,found.prefill[k]))proposed[k]=found.prefill[k];
 const b=found.prefill["usb-budget"];if(b&&parseOre(b)!==null)proposed.budget=b;
 setSuggestion(proposed);setNote("Bekräfta föreslagna uppgifter. Portens och skärmens stöd måste kontrolleras.");
 }
 function submit(e:FormEvent){e.preventDefault();setResult(usbDecision(fields.device,fields.port,fields.display,fields.use,fields.budget));setMessage("");setPreview("");}
 const safe=result&&result.status!=="error"?["Elins val – beslutsunderlag","Produkt: Plexgear 65795",result.title,result.why,result.alt,"Kassapris, lager vid köp, HDCP och appkompatibilitet ej verifierade. Inget eget test. Källkontroll 26 december 2026. Egna budgetbelopp utelämnade."].filter(Boolean).join("\n"):"";
 return <section id="beslut" className={styles.tool} aria-label="Beslutshjälp">
  <h2>Fungerar det med din utrustning?</h2><PrefillPrompt offer={hubPrefill} clear={clearHub} apply={x=>{const f={...initial};if(allowed("device",x.device))f.device=x.device;if(allowed("use",x.use))f.use=x.use;if(typeof x["usb-budget"]==="string"&&parseOre(x["usb-budget"])!==null)f.budget=x["usb-budget"];setFields(f);setResult(null);setPreview("");}}/>
  <form onSubmit={search} className={styles.search}><label htmlFor="intent">Beskriv ditt behov (valfritt)</label><div><input id="intent" value={query} maxLength={300} onChange={e=>{setQuery(e.target.value);setSuggestion(null);setNote("");}} placeholder="iPhone 16e till HDMI max 500 kr"/><button type="submit">Hitta rätt val</button></div><p role="status">{note}</p>
  {suggestion&&<><ul>{Object.entries(suggestion).map(([k,v])=><li key={k}>{k==="budget"?"Budget: "+v+" kr":choices[k as keyof typeof choices].find(o=>o[0]===v)?.[1]}</li>)}</ul><button type="button" onClick={()=>{setFields({...initial,...suggestion});setResult(null);setPreview("");setSuggestion(null);setNote("Förslaget är ifyllt. Kontrollera dina val.");}}>Använd förslaget</button></>}
  </form>
  <div className={styles.journey}>
    <form onSubmit={submit} className={styles.fields}>
      {(["device","port","display","use"] as const).map((k,i)=><div key={k}><label htmlFor={k}>{["Vilken enhet använder du?","Har just den porten direkt DisplayPort Alt Mode?","Vilken ingång finns på skärmen?","Vilket bildläge behöver du?"][i]}</label><select id={k} value={fields[k]} onChange={e=>set(k,e.target.value)}>{choices[k].map(([value,label])=><option key={value} value={value}>{label}</option>)}</select>{k==="port"&&<small>USB 3.1 eller kontaktens form räcker inte som bevis.</small>}</div>)}
      <label htmlFor="budget">Maxbudget i kronor (valfritt)</label><input id="budget" inputMode="decimal" maxLength={20} value={fields.budget} onChange={e=>set("budget",e.target.value)}/>
      <button type="submit">Kontrollera mitt val</button>
    </form>
    <aside ref={resultRef} className={styles.result} aria-live="polite">
      <p className={styles.kicker}>Ditt beslut</p>
      {result?<><strong className={styles.status}>{({possible:"Möjligt",wait:"Vänta",stop:"Avstå",error:"Kontrollera"})[result.status]}</strong><h3>{result.title}</h3><p>{result.why}</p>{result.alt&&<p>{result.alt}</p>}{result.caveat&&<small>{result.caveat.replace("Pris, lager, HDCP och appkompatibilitet ej verifierade.","Kassapris, lager vid köp, HDCP och appkompatibilitet ej verifierade.")}</small>}{!publicMode&&canShowKjellPreview(fields,result)&&<div className={styles.mockCta} data-private-kjell-cta="disabled"><p>Annonslänk – förhandsvisning, ej aktiv. Elins val kan få provision om du handlar.</p><button disabled aria-disabled="true" type="button">Se aktuellt pris hos återförsäljaren</button><small>Ingen köplänk aktiverad. Priset och frakten bekräftas hos butiken när en godkänd länk blir tillgänglig.</small></div>}{publicMode&&resultKey&&approvedLink&&Date.parse(approvedLink.expires_utc)>Date.now()&&<div className={styles.mockCta} data-public-kjell-cta="eligible"><p>Annonslänk – vi kan få provision om du handlar via länken. Vi rangordnar produkter efter ditt behov, inte provisionen.</p><a className={styles.releaseCta} href={approvedLink.href} rel="sponsored nofollow noopener">Se aktuellt pris hos Kjell</a><small>Aktuellt pris, lager och frakt är inte verifierade. Kontrollera totalpriset inklusive frakt hos butiken.</small></div>}{result.status!=="error"&&<div className={styles.actions}><button type="button" onClick={()=>{try{localStorage.setItem(key,JSON.stringify(fields));setMessage("Valen sparades endast i den här webbläsaren.");}catch{setMessage("Kunde inte spara lokalt.");}}}>Spara mina val</button><button type="button" onClick={()=>setPreview(safe||"")}>Förhandsgranska delning</button></div>}</>:<><h3>Välj din utrustning först.</h3><p>Du får ett av tre besked: möjligt, vänta eller avstå.</p></>}
      {preview&&<><label htmlFor="preview">Rensat beslutsunderlag – granska innan du delar</label><textarea id="preview" readOnly value={preview} rows={7}/><button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(preview);setMessage("Kopierat.");}catch{setMessage("Markera och kopiera texten själv.");}}}>Kopiera text</button></>}
    </aside>
  </div>
  <div className={styles.actions}><button type="button" onClick={()=>{try{const x=sanitize(JSON.parse(localStorage.getItem(key)||"null"));if(!x){setMessage("Inga giltiga sparade val.");return;}setFields(x);setQuery("");setNote("");setSuggestion(null);setResult(null);setPreview("");setMessage("Sparade val ifyllda. Kontrollera igen för ett nytt besked.");}catch{setMessage("Inga giltiga sparade val.");}}}>Kontrollera sparade val igen</button><button type="button" onClick={()=>{try{localStorage.removeItem(key);setMessage("Sparade val borttagna.");}catch{setMessage("Kunde inte radera lokalt.");}setFields(initial);setQuery("");setNote("");setSuggestion(null);setResult(null);setPreview("");}}>Radera sparat</button></div>{!publicMode&&<div className={styles.actions}><Link href="/mina-val">Mina val</Link><Link href="/bevaka-pris">Bevaka pris · Kommer snart</Link></div>}<p role="status">{message}</p>
 </section>;
}