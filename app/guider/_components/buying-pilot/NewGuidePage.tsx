import Link from "next/link";
import {Fragment} from "react";
import {Breadcrumbs} from "@/components/Breadcrumbs";
import type {NewGuide,Block} from "@/lib/buying-pilot/new-guides";
import styles from "../../usb-c-till-hdmi/pilot.module.css";
import own from "./new-guide.module.css";
import {NewGuideChoice} from "./NewGuideChoice";
function Inline({text}:{text:string}){
 const pattern=/(\*\*([^*]+)\*\*|\[([^\]]+)\]\((https:\/\/[^)]+)\))/g;
 const items=[];let end=0;let m:RegExpExecArray|null;
 while((m=pattern.exec(text))!==null){if(m.index>end)items.push(text.slice(end,m.index));items.push(m[2]?<strong key={m.index}>{m[2]}</strong>:<a key={m.index} href={m[4]} rel="noreferrer">{m[3]}</a>);end=pattern.lastIndex;}
 if(end<text.length)items.push(text.slice(end));return <>{items}</>;
}
function ContentBlock({b}:{b:Block}){
 if(b.kind==="h2")return <h2 className={own.subheading}>{b.text}</h2>;
 if(b.kind==="p")return <p><Inline text={b.text}/></p>;
 if(b.kind==="table")return <div className={own.cards}>{b.rows.map(r=><div key={r[0]} className={own.card}><h3>{r[0]}</h3><strong>{r[1]}</strong><p>{r[2]}</p></div>)}</div>;
 if(b.kind==="ol")return <ol className={own.ordered}>{b.items.map((item,i)=><li key={i}><Inline text={item}/></li>)}</ol>;
 if(b.kind==="ul")return <ul>{b.items.map((item,i)=><li key={i}><Inline text={item}/></li>)}</ul>;
 return null;
}
export function NewGuidePage({copy,publicMode}:{copy:NewGuide;publicMode:boolean}){
 const related=copy.related??(copy.slug==="ps5-ssd-kompatibilitet"?{href:"/guider/gamingheadset",title:"Gamingheadset som passar din konsol"}:copy.slug==="bluetooth-horlurar-till-tv"?{href:"/halsa/bluetooth-hogtalare",title:"Bluetooth-högtalare: vad behöver du?"}:null);
 return <main id="content" tabIndex={-1} className={styles.main}><article className={styles.wrap}><Breadcrumbs items={[{name:"Hem",href:"/"},{name:"Guider",href:"/guider"},{name:copy.h1,href:copy.path}]}/><header className={styles.hero}><p className={styles.kicker}>Köpbeslut{publicMode?"":" · Privat förhandsvisning"}</p><h1>{copy.h1}</h1><p className={own.answer}><strong>Kort svar:</strong> {copy.lead}</p><a href="#beslut">Kontrollera ditt val ↓</a></header>
 <NewGuideChoice rows={copy.decisions}/><section className={styles.section}>{copy.blocks.map((b,i)=><Fragment key={i}><ContentBlock b={b}/></Fragment>)}</section>
 <nav aria-label="Fler guider" className={styles.section}><Link href="/guider">Tillbaka till alla guider</Link>{related&&<p><Link href={related.href}>{related.title}</Link></p>}</nav></article></main>;
}
