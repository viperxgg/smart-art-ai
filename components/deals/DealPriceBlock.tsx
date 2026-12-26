"use client";
import {useEffect,useState} from "react";
import styles from "./deals.module.css";
type Snapshot={discountBasis?:"independent-30d";price:number;previous30d:number;saving:number;percent:number;checkedAt:string;expiresAt:string;stock:string;shipping:string;delivery:string;campaignText:string};
// Historical snapshots are passed only into the explicit local preview.
const format=(n:number)=>n.toLocaleString("sv-SE");
const time=(s:string)=>new Intl.DateTimeFormat("sv-SE",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",timeZone:"Europe/Stockholm"}).format(new Date(s));
export function DealPriceBlock({preview,historical,slug="nothing-ear-3a"}:{preview:boolean;historical?:Snapshot;slug?:string}){
  const [snapshot,setSnapshot]=useState<Snapshot|null>(preview&&historical?historical:null);
  useEffect(()=>{
    if(preview)return;
    const abort=new AbortController();let timer:ReturnType<typeof setTimeout>;
    const enforceExpiry=()=>setSnapshot(value=>value&&Date.parse(value.expiresAt)>Date.now()?value:null);
    window.addEventListener("focus",enforceExpiry);document.addEventListener("visibilitychange",enforceExpiry);
    fetch("/api/deals/current?slug="+encodeURIComponent(slug),{cache:"no-store",signal:abort.signal}).then(r=>r.ok?r.json():null).then((value:Snapshot|null)=>{
      if(abort.signal.aborted)return;
      if(value&&value.discountBasis==="independent-30d"&&Number.isFinite(Date.parse(value.expiresAt))&&Date.parse(value.expiresAt)>Date.now()){
        setSnapshot(value);timer=setTimeout(()=>setSnapshot(null),Math.max(0,Date.parse(value.expiresAt)-Date.now()));
      }
    }).catch(()=>{});
    return()=>{abort.abort();clearTimeout(timer);window.removeEventListener("focus",enforceExpiry);document.removeEventListener("visibilitychange",enforceExpiry)};
  },[preview,slug]);
  useEffect(()=>{const emit=(active:boolean)=>window.dispatchEvent(new CustomEvent("elins:discount-state",{detail:{slug,active,expiresAt:snapshot?.expiresAt}}));emit(!preview&&!!snapshot&&snapshot.discountBasis==="independent-30d"&&Date.parse(snapshot.expiresAt)>Date.now());return()=>{emit(false);};},[snapshot,preview,slug]);
  if(!snapshot)return <div className={styles.priceFallback} data-deal-fallback><strong>Kontrollera dagens pris</strong><p>Se butikens aktuella pris och villkor. Vi visar ingen obekräftad rabatt.</p></div>;
  return <div data-deal-price data-preview={preview?"historical":"current"}><div className={styles.priceRow}><div className={styles.price}><strong>{format(snapshot.price)}</strong> kr</div><div className={styles.saving}>Spara {format(snapshot.saving)} kr<br/>{snapshot.percent} %</div></div><div className={styles.proof}><span aria-hidden="true">✓</span><div><strong>Lägsta pris före kampanj: {format(snapshot.previous30d)} kr</strong><small>Butikens uppgift för de föregående 30 dagarna.</small></div></div><p className={styles.merchant}><b>Vid kontroll:</b> {snapshot.stock} · {snapshot.shipping} · {snapshot.delivery}</p><p className={styles.source}>Kontrollerat {time(snapshot.checkedAt)}. {snapshot.campaignText} {preview?"Historisk förhandsvisning, inte ett aktuellt erbjudande.":"Kontrollera dagens totalpris före köp."}</p></div>;
}
