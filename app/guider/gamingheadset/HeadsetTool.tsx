"use client";
import {useState,useEffect,useRef,type FormEvent} from "react";
import engine from "@/lib/buying-pilot/headset-engine.cjs";
import pack from "@/lib/buying-pilot/headset-evidence.cjs";
import {Choice,Amount,Result,DecisionActions,validAmount,usePrefill,PrefillPrompt} from "../_components/buying-pilot/Shared";
import styles from "../usb-c-till-hdmi/pilot.module.css";
const options={
 need:[["buy","Jag letar efter headset"],["already","Jag har redan vad jag behöver"]],
 platform:[["","Välj plattform"],["pc","PC"],["ps5","PlayStation 5"],["xbox","Xbox"],["pc+xbox","PC och Xbox"],["pc+ps5","PC och PS5"],["ps5+xbox","PS5 och Xbox"],["pc+ps5+xbox","PC, PS5 och Xbox"],["switch","Nintendo Switch – ej granskat"]],
 connection:[["","Välj anslutning"],["any","Båda går bra"],["wired","Kabel"],["wireless","Trådlöst"]],
 use:[["","Välj användning"],["gaming","Spel och ljud"],["chat","Spel och röstchatt"],["commute","Även på resan – ej granskat"]],
 mic:[["","Välj mikrofonkrav"],["any","Inget särskilt krav"],["yes","Mikrofon krävs"],["boom","Bommikrofon krävs"]],
 priority:[["","Välj prioritet"],["price","Lägsta totalpris"],["wireless","Trådlöst först"],["light","Låg angiven vikt"],["mic","Bommikrofon först"]]
} as const;
const labels={need:"Behöver du köpa?",platform:"Plattform",connection:"Anslutning",use:"Användning",mic:"Mikrofonkrav",priority:"Prioritering"} as const;
type Key=keyof typeof options;
const allowed=(k:Key,v:unknown)=>typeof v==="string"&&options[k].some(o=>o[0]===v);
const initial={need:"buy",platform:"",connection:"",use:"",mic:"",priority:"",budget:"",prices:{} as Record<string,string>};
type Fields=typeof initial;
function validate(x:unknown):x is Fields {if(!x||typeof x!=="object")return false;const f=x as Fields;return (Object.keys(options) as Key[]).every(k=>allowed(k,f[k]))&&validAmount(f.budget)&&!!f.prices&&typeof f.prices==="object"&&!Array.isArray(f.prices)&&Object.keys(f.prices).every(k=>pack.products.some(p=>p.id===k)&&validAmount(f.prices[k]));}
export function HeadsetTool({publicMode=false}:{publicMode?:boolean}={}){
const [fields,setFields]=useState(initial),[result,setResult]=useState<ReturnType<typeof engine.decide>|null>(null),[prefill,clear]=usePrefill("headset");const ref=useRef<HTMLDivElement>(null);
useEffect(()=>{if(result&&window.matchMedia("(max-width:700px)").matches)ref.current?.scrollIntoView({block:"start"});},[result]);
const ready=!!fields.platform&&!!fields.connection&&!!fields.use&&!!fields.mic;
const fit=ready?pack.products.filter(p=>fields.platform.split("+").every(x=>p.platforms.includes(x))&&(fields.connection==="any"||p.connection===fields.connection)&&(fields.mic==="boom"?p.boom:(fields.mic==="any"&&fields.use!=="chat"||p.microphone))):[];
function set(k:Key|"budget",v:string){setFields(f=>({...f,[k]:v}));setResult(null)}
function submit(e:FormEvent){e.preventDefault();setResult(engine.decide(fields,pack))}
const safe=result?["Elins val – beslutsunderlag",result.title,...result.candidates.map(p=>p.model+" · "+p.sku+" · "+p.reasons.join("; ")),"Egna pris- och budgetbelopp utelämnade. Inga verifierade butikserbjudanden. Källgranskat 26 december 2026."].join("\n"):"";
return <section id="beslut" className={styles.tool}><h2>Hitta rätt modell före prisjämförelsen</h2><PrefillPrompt offer={prefill} clear={clear} apply={x=>{const f={...initial};for(const k of ["platform","connection","use","mic"] as Key[]){const v=x["h-"+k];if(allowed(k,v))f[k]=v;}if(validAmount(x["h-budget"]))f.budget=x["h-budget"];setFields(f);setResult(null);}}/><div className={styles.journey}>
<form onSubmit={submit} className={styles.fields}>{(Object.keys(options) as Key[]).map(k=><Choice key={k} id={"h-"+k} label={labels[k]} value={fields[k]} options={options[k]} onChange={v=>set(k,v)}/>)}<Amount id="h-budget" label="Maxbudget (kr)" value={fields.budget} onChange={v=>set("budget",v)}/>
{fields.need==="buy"&&<><h3>{ready?fit.length+" verifierade matchande modeller":"Välj plattform och krav först"}</h3>{fit.map(p=><Amount key={p.id} id={"hp-"+p.id} label={p.model+" · "+p.sku+" – eget totalpris (kr)"} value={fields.prices[p.id]??""} onChange={v=>{setFields(f=>({...f,prices:{...f.prices,[p.id]:v}}));setResult(null)}}/>)}<small>Fyll endast i faktiska totalpriser inklusive frakt. Inga butikspriser är verifierade.</small></>}<button type="submit">Kontrollera mitt val</button></form>
<div ref={ref} style={{scrollMarginTop:100}}><Result title={result?.title??"Välj dina krav först."} status={result?.status??"wait"}><p>{result?.why??"Vi sorterar bort fel plattform och fel anslutning."}</p>{result?.eligible&&<ul>{result.eligible.map(p=><li key={p.id}>{p.model} · {p.sku}</li>)}</ul>}{result?.candidates.length?<ol>{result.candidates.map(p=><li key={p.id}><h3>{p.model}</h3><p>{p.sku} · {engine.fmt(p.price)} – ditt prisexempel</p><p>{p.reasons.join(" · ")}</p>{p.limitations.map(l=><small key={l}>{l}</small>)}<a href={p.sources[0].url} rel="noreferrer">Källa: specifikation</a></li>)}</ol>:null}{result?.delta&&<p>Skillnad mot nästa match: {result.delta} i dina egna priser.</p>}{result?.caveat&&<small>{result.caveat}</small>}</Result></div></div>
<DecisionActions publicMode={publicMode} kind="headset" values={fields} result={!!result&&result.status!=="error"} safe={safe} validate={validate} restore={f=>{setFields(f);setResult(null)}} reset={()=>{setFields(initial);setResult(null)}}/></section>
}