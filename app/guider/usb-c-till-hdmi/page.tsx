import {guideEnabled,publicRelease} from "@/lib/buying-pilot/private-gates";
import {siteConfig} from "@/lib/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import copy from "@/lib/buying-pilot/usb-content.json";
import { UsbDecisionTool } from "./UsbDecisionTool";
import styles from "./pilot.module.css";
import {PrivateKjellOffer} from "./PrivateKjellOffer";

export function generateMetadata(){return {title:copy.title,description:copy.meta,robots:publicRelease()?{index:true,follow:true}:{index:false,follow:false},alternates:publicRelease()?{canonical:`${siteConfig.url}/guider/usb-c-till-hdmi`}:undefined}}
export const dynamic = "force-dynamic";
export default function UsbGuidePage() {
  if(!guideEnabled("/guider/usb-c-till-hdmi"))notFound();
  return <main id="content" tabIndex={-1} className={styles.main}>
    <article className={styles.wrap}>
      <Breadcrumbs items={[{name:"Hem",href:"/"},{name:"Guider",href:"/guider"},{name:"USB-C till HDMI",href:"/guider/usb-c-till-hdmi"}]} />
      <header className={styles.hero}>
        <p className={styles.kicker}>Elins val / Köpbeslut{publicRelease()?"":" · Privat förhandsvisning"}</p>
        <h1>{copy.h1}</h1>
        <p>{copy.lead}</p>
        <a href="#beslut">Kontrollera din utrustning ↓</a>
      </header>
      <UsbDecisionTool publicMode={publicRelease()}/>
      <section className={styles.section} aria-labelledby="alternativ">
        <h2 id="alternativ">Plexgear USB-C till HDMI · artikel 65795</h2>
        <p>{copy.fit}</p><p>{copy.wait}</p><p>{copy.avoid}</p><p>{copy.alternative}</p>
        {publicRelease()?<p>Aktuellt pris, lager och frakt är inte verifierade. Kontrollera totalpriset hos återförsäljaren.</p>:<PrivateKjellOffer/>}
      </section>
      {copy.sections.map(s=><section className={styles.section} key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></section>)}
      <section className={styles.section} aria-labelledby="sources"><h2 id="sources">Källor och begränsningar</h2>
        <p>Källfakta granskade 26 december 2026. Vi har inte själva testat kombinationerna eller verifierat ett kassapris. {!publicRelease()&&"Privat källkontroll kan visa pris från produktflödet, inte ett publicerat erbjudande. "} Källorna är vanliga referenser, inte annonslänkar.</p>
        <ul>{copy.sources.map(s=><li key={s.url}><a href={s.url} rel="noreferrer"> {s.role==="manufacturer"?"Apple: USB-C-bildutgång":"Kjell: specifikation för artikel 65795"}</a><p>{s.role==="manufacturer"?"Tillverkarens modellista och skärmstöd.":"Produktens angivna gräns och krav; inte ett verifierat erbjudande."}</p></li>)}
        <li><a href="https://support.apple.com/sv-se/108399" rel="noreferrer">Apple: AV-adapter, HDCP och appstöd</a></li></ul>
      </section>
      <nav aria-label="Fler guider" className={styles.section}><Link href="/guider">Tillbaka till alla guider</Link></nav>
    </article>
  </main>;
}