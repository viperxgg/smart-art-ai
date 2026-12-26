"use client";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {Search} from "lucide-react";
import {useState,type FormEvent,type ReactNode} from "react";
import intent from "@/lib/buying-pilot/intent.cjs";
import {routes} from "./Shared";
import {DecisionMatches,queryPlan} from "./DecisionMatches";
import styles from "./home.module.css";
const curated=[{id:"headset",title:"Gamingheadset",why:"Passar det din konsol?",className:styles.photoHeadset},{id:"k18",title:"Hårbehandling",why:"Jämför pris per ml",className:styles.photoCare},{id:"usb",title:"USB-C till HDMI",why:"Kontrollera kompatibilitet",className:styles.photoUsb}] as const;
const examples=[["Gamingheadset","Gamingheadset till Xbox"],["USB-C till HDMI","USB-C till HDMI"],["K18","K18 15 ml eller 50 ml?"]] as const;
export function PilotHome({guides=[],publicMode=false,children,lead}:{guides?:{href:string;title:string;description:string}[];publicMode?:boolean;children?:ReactNode;lead?:ReactNode}){
const router=useRouter();
const [query,setQuery]=useState(""),[found,setFound]=useState<ReturnType<typeof intent.search>|null>(null);
function submit(e:FormEvent){e.preventDefault();const plan=queryPlan(query);if(plan.fallback){router.push("/sok?q="+encodeURIComponent(plan.clean));return}setFound(plan.result)}
function example(value:string){setQuery(value);setFound(intent.search(value))}
return <main id="content" tabIndex={-1} className={styles.landing}><div className={styles.wrap}>{lead}
<section className={styles.hero} aria-label={publicMode?"Sök köpguide":"Privat smart sök"}>{lead?<h2 className={styles.secondaryHeading}>Vad vill du köpa?</h2>:<h1>Vad vill du köpa?</h1>}<p className={styles.sub}>Hitta rätt produkt för ditt behov. Kontrollera funktion och totalpris före köp.</p>
<form onSubmit={submit} className={styles.search}><Search aria-hidden="true" size={30}/><label className="sr-only" htmlFor="pilot-query">Beskriv ditt köpbehov</label><input id="pilot-query" value={query} onChange={e=>{setQuery(e.target.value);setFound(null)}} maxLength={300} placeholder="Produkt eller behov"/><button type="submit">Hitta rätt</button></form>
<div className={styles.examples}><span>Exempel:</span>{examples.map(([label,value])=><button type="button" key={label} onClick={()=>example(value)}>{label}</button>)}</div>
<p className={styles.status} role="status">{found?.reason}</p>{found&&found.matches.length>0&&<DecisionMatches found={found}/>}
</section>
<section className={styles.curated} aria-labelledby="selected"><div className={styles.sectionHead}><h2 id="selected">Utvalda köp</h2><small>Illustrativa kategoribilder</small></div><div className={styles.products}>{curated.map(c=><Link key={c.id} href={routes[c.id]} className={styles.product}><span className={styles.photo} role="img" aria-label={"Illustrativ kategoribild: "+c.title}>{c.id==="k18"?<span className={styles.carePlaceholder}><span>15 ml</span><span>50 ml</span><small>Jämför storlek</small></span>:<span className={styles.photoInner+" "+c.className+(publicMode?" "+styles.photoInnerPublic:"")}/>}</span><h3>{c.title}</h3><p>{c.why}</p></Link>)}</div></section>
<nav className={styles.services} aria-label="Tjänster"><Link href="/guider">Jämför produkter</Link>{publicMode?<><Link href="/kategorier">Utforska kategorier</Link><Link href="/sparat">Sparade produkter</Link></>:<><Link href="/fyndjakten">Hitta erbjudanden</Link><Link href="/bevaka-pris">Bevaka pris <span className={styles.soon}>Kommer snart</span></Link></>}</nav>
<p className={styles.footnote}>Köpguider med tydliga källor · Ingen inloggning behövs</p>
<nav aria-label="Kategorier" className={styles.catalogNav}><span>Utforska</span><Link href="/skonhet">Skönhet</Link><Link href="/halsa">Hälsa</Link><Link href="/traning">Träning</Link><Link href="/kategorier">Alla kategorier</Link></nav>
<section className={styles.existing} aria-labelledby="existing-guides"><h2 id="existing-guides">Vanliga köpval</h2><ul><li><Link href="/skonhet/cerave-eller-cetaphil">CeraVe eller Cetaphil?</Link><p>Rengöring för torr eller känslig hud.</p></li><li><Link href="/halsa/luftfuktare-eller-luftrenare">Luftfuktare eller luftrenare?</Link><p>Välj efter vilket problem du behöver lösa.</p></li><li><Link href="/guider/kettlebell-mjuk-vs-gjutjarn">Mjuk kettlebell eller gjutjärn?</Link><p>Kontrollera vikt, grepp och träning.</p></li></ul></section>
{guides.length>0&&<section className={styles.more} aria-labelledby="more-guides"><h2 id="more-guides">Fler köpguider</h2><ul>{guides.map(g=><li key={g.href}><Link href={g.href}><h3>{g.title}</h3><p>{g.description}</p></Link></li>)}</ul></section>}
{children}
</div></main>
}