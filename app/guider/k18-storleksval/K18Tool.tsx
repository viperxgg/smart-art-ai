"use client";
import {useState,useEffect,useRef,type FormEvent} from "react";
import {kDecision,type K18Result} from "@/lib/buying-pilot/k18-engine.mjs";
import {Choice,Amount,Result,DecisionActions,validAmount,usePrefill,PrefillPrompt} from "../_components/buying-pilot/Shared";
import styles from "../usb-c-till-hdmi/pilot.module.css";
const needs=[["unknown","Välj behov"],["try","Jag vill prova först"],["repeat","Jag använder redan produkten"],["already","Jag har redan tillräckligt"]] as const;
const initial={purpose:"unknown",p15:"",p50:"",budget:""};
type Fields=typeof initial;
function validate(x:unknown):x is Fields{return !!x&&typeof x==="object"&&needs.some(o=>o[0]===(x as Fields).purpose)&&["p15","p50","budget"].every(k=>validAmount((x as Record<string,unknown>)[k]));}
export function K18Tool({publicMode=false}:{publicMode?:boolean}={}){
const [fields,setFields]=useState(initial),[result,setResult]=useState<K18Result|null>(null),[prefill,clear]=usePrefill("k18");const ref=useRef<HTMLDivElement>(null);
useEffect(()=>{if(result&&window.matchMedia("(max-width:700px)").matches)ref.current?.scrollIntoView({block:"start"});},[result]);
function set(k:keyof Fields,v:string){setFields(f=>({...f,[k]:v}));setResult(null)}
function submit(e:FormEvent){e.preventDefault();setResult(kDecision(fields.purpose,fields.p15,fields.p50,fields.budget))}
const safe=result?["Elins val – beslutsunderlag","K18 Leave-In Molecular Repair Hair Mask, 15 ml EAN 0858511001289 / 50 ml EAN 0858511001128",result.status==="stop"?"Avstå enligt dina val.":result.status==="wait"?"Vänta och kontrollera behovet.":"Jämför dina egna totalpriser och mängden du behöver.","Egna priser och budget utelämnade. Inga verifierade butikspriser, egna tester eller effektlöften."].join("\n"):"";
return <section id="beslut" className={styles.tool}><h2>Jämför dina två totalpriser</h2><PrefillPrompt offer={prefill} clear={clear} apply={x=>{setFields({...initial,purpose:needs.some(o=>o[0]===x.purpose)?x.purpose:"unknown",budget:validAmount(x["k-budget"])?x["k-budget"]:""});setResult(null);}}/><div className={styles.journey}>
<form className={styles.fields} onSubmit={submit}><Choice id="purpose" label="Ditt behov" value={fields.purpose} options={needs} onChange={v=>set("purpose",v)}/><Amount id="p15" label="15 ml – eget totalpris inklusive frakt (kr)" value={fields.p15} onChange={v=>set("p15",v)}/><Amount id="p50" label="50 ml – eget totalpris inklusive frakt (kr)" value={fields.p50} onChange={v=>set("p50",v)}/><Amount id="k-budget" label="Maxbudget (valfritt)" value={fields.budget} onChange={v=>set("budget",v)}/><button type="submit">Jämför mina alternativ</button></form>
<div ref={ref} style={{scrollMarginTop:100}}><Result title={result?.title??"Jämför utan att gissa."} status={result?.status??"wait"}><p>{result?.why??"Vi räknar på dina egna priser, inte ett butikspris."}</p>{result?.rows&&<table className={styles.table}><thead><tr>{["Mängd","Totalpris","Pris/ml"].map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>{result.rows.map(row=><tr key={row[0]}>{row.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody></table>}{result?.alt&&<p>{result.alt}</p>}{result?.caveat&&<small>{result.caveat}</small>}</Result></div></div>
<DecisionActions publicMode={publicMode} kind="k18" values={fields} result={!!result&&result.status!=="error"} safe={safe} validate={validate} restore={f=>{setFields(f);setResult(null)}} reset={()=>{setFields(initial);setResult(null)}}/></section>
}