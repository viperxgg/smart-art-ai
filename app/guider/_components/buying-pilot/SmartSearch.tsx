"use client";
import Link from "next/link";
import {useState,type FormEvent} from "react";
import intent from "@/lib/buying-pilot/intent.cjs";
import {routes} from "./Shared";
import {DecisionMatches,queryPlan} from "./DecisionMatches";
import {useRouter} from "next/navigation";
import styles from "../../usb-c-till-hdmi/pilot.module.css";
export function SmartSearch(){
const router=useRouter();
const [query,setQuery]=useState(""),[found,setFound]=useState<ReturnType<typeof intent.search>|null>(null);
function submit(e:FormEvent){e.preventDefault();const plan=queryPlan(query);if(plan.fallback){router.push("/sok?q="+encodeURIComponent(plan.clean));return}setFound(plan.result);}
return <section className={styles.tool} aria-label="Privat smart sök"><p className={styles.kicker}>Ny beslutshjälp · Privat förhandsvisning</p><h2>Vad behöver du hjälp att välja?</h2><form onSubmit={submit} className={styles.search}><label htmlFor="pilot-query">Beskriv ditt köpbehov</label><div><input id="pilot-query" value={query} onChange={e=>{setQuery(e.target.value);setFound(null);}} maxLength={300} placeholder="Trådlöst gamingheadset till Xbox under 1500 kr"/><button type="submit">Hitta rätt guide</button></div><p role="status">{found?.reason}</p></form>
{found&&found.matches.length>0&&<DecisionMatches found={found}/>}
<nav aria-label="Testade beslutshjälper" className={styles.section}><ul><li><Link href={routes.usb}>USB-C till HDMI: kontrollera din utrustning</Link></li><li><Link href={routes.k18}>K18 15 eller 50 ml: räkna på dina priser</Link></li><li><Link href={routes.headset}>Gamingheadset: matcha plattform och budget</Link></li></ul></nav>
<p>Tre källgranskade köpbehov. Ingen fri AI-gissning, inga verifierade aktuella priser eller köplänkar.</p></section>}