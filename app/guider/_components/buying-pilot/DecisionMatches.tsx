"use client";
import Link from "next/link";
import intent from "@/lib/buying-pilot/intent.cjs";
import {routes,storePrefill,type Kind} from "./Shared";
import styles from "./home.module.css";
export const queryPlan=(raw:string)=>{const clean=raw.trim();const valid=!!clean&&raw.length<=300&&!/[<>\u0000-\u001f]/.test(raw);const result=intent.search(valid?raw:"");return {result,clean,fallback:valid&&result.type==="none"}};
export function DecisionMatches({found,className}:{found:ReturnType<typeof intent.search>;className?:string}){return <ul className={className??styles.matches}>{found.matches.filter(m=>m.id in routes||m.id==="legacy-k18").map(m=><li key={m.id}><div><Link href={m.id==="legacy-k18"?"/skonhet/olaplex-no3-plus-eller-k18":routes[m.id as Kind]} onClick={()=>{if(m.id in routes)storePrefill(m.id as Kind,found.type===m.id?found.prefill:{})}}>{m.title} →</Link><p>{m.detail}</p></div></li>)}</ul>}
