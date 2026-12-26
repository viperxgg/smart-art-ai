"use client";
import Link from "next/link";
import {useRouter,useSearchParams} from "next/navigation";
import {useEffect,useMemo,useState,type FormEvent} from "react";
import {Search} from "lucide-react";
import styles from "../guider/_components/buying-pilot/home.module.css";
import {DecisionMatches,queryPlan} from "../guider/_components/buying-pilot/DecisionMatches";
type Result={href:string;title:string;kind:string};
type Payload={state:string;results:Result[];total:number};
const allowed=(x:unknown):x is Payload=>!!x&&typeof x==="object"&&Array.isArray((x as Payload).results)&&Number.isSafeInteger((x as Payload).total)&&(x as Payload).results.every(r=>typeof r.title==="string"&&typeof r.href==="string"&&/^\/(skonhet|halsa|traning|guider|sommar)(\/|$)/.test(r.href)&&["Guide","Produkt","Kategori"].includes(r.kind));
export function PilotLegacySearch({publicMode=false}:{publicMode?:boolean}){
 const params=useSearchParams(),router=useRouter(),q=params.get("q")??"";
 const plan=useMemo(()=>queryPlan(q),[q]);
 const [query,setQuery]=useState(q),[payload,setPayload]=useState<Payload|null>(null);
 useEffect(()=>{const abort=new AbortController();let alive=true;queueMicrotask(()=>{if(alive){setQuery(q);setPayload(null)}});
  if(plan.fallback)void fetch((publicMode?"/api/buying-guide-search?q=":"/api/private-legacy-search?q=")+encodeURIComponent(q),{cache:"no-store",signal:abort.signal,credentials:"same-origin"}).then(r=>r.ok?r.json():null).then((x:unknown)=>{if(alive)setPayload(allowed(x)?x:{state:"unavailable",results:[],total:0})}).catch(()=>{if(alive)setPayload({state:"unavailable",results:[],total:0})});
  return()=>{alive=false;abort.abort()}
 },[q,plan.fallback,publicMode]);
 function submit(e:FormEvent){e.preventDefault();const clean=query.trim();if(clean&&clean.length<=300&&!/[<>\u0000-\u001f]/.test(clean))router.push("/sok?q="+encodeURIComponent(clean))}
 return <><form className={styles.search} onSubmit={submit}><Search aria-hidden="true" size={30}/><label className="sr-only" htmlFor="legacy-query">Sök bland befintliga guider och produkter</label><input id="legacy-query" value={query} onChange={e=>setQuery(e.target.value)} maxLength={300} placeholder="Produkt eller behov"/><button type="submit">Sök</button></form>
 <p role="status">{plan.result.matches.length?plan.result.reason:!q.trim()?"Skriv vad du letar efter.":!plan.fallback?"Kontrollera sökfrågan.":!payload?"Söker bland befintliga guider…":payload.state==="matches"?payload.total+(payload.total===1?" träff":" träffar")+" för “"+q+"”.":payload.state==="unavailable"?"Sökningen är tillfälligt otillgänglig.":payload.state==="invalid"?"Kontrollera sökfrågan.":"Vi har ingen guide eller produkt som matchar “"+q+"” ännu."}</p>
 {plan.result.matches.length>0&&<DecisionMatches found={plan.result}/>}
 {plan.fallback&&payload?.results.length?<><p>Träffarna är befintliga redaktionella guider och produkter. Provision styr inte ordningen; inga aktuella butikspriser visas här.</p><ul>{payload.results.map(r=><li key={r.href}><div><small>{r.kind}</small><p><Link href={r.href}>{r.title}</Link></p></div></li>)}</ul>{payload.total>payload.results.length&&<p>Visar de {payload.results.length} mest relevanta träffarna. Sök mer specifikt för fler relevanta resultat.</p>}</>:null}
 <p><Link href="/guider">Tillbaka till köpbesluten</Link></p></>
}