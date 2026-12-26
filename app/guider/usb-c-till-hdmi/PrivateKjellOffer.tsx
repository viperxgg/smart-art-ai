"use client";
import {useEffect,useState} from "react";
import {validPublicPrivateState,type FreshPrivateOffer} from "@/lib/buying-pilot/kjell-offer-validation.mjs";
import styles from "./pilot.module.css";
const REFRESH_MS=30000;
const kr=new Intl.NumberFormat("sv-SE",{style:"currency",currency:"SEK"});
const clock=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false});
export function PrivateKjellOffer(){
 const [offer,setOffer]=useState<FreshPrivateOffer|null>(null);
 useEffect(()=>{
  let stopped=false,request:AbortController|null=null,refreshTimer:ReturnType<typeof setTimeout>|undefined,expiryTimer:ReturnType<typeof setTimeout>|undefined;
  const clear=()=>{clearTimeout(expiryTimer);if(!stopped)setOffer(null)};
  async function refresh(){
   clearTimeout(refreshTimer);request?.abort();const current=new AbortController();request=current;
   setOffer(old=>old&&validPublicPrivateState(old)?old:null);
   const timeout=setTimeout(()=>current.abort(),8000);
   try{
    const response=await fetch("/api/private-kjell-offer",{cache:"no-store",signal:current.signal,credentials:"same-origin"});
    const json:unknown=response.ok?await response.json():null;
    if(stopped||request!==current)return;
    clearTimeout(expiryTimer);
    if(validPublicPrivateState(json)){
     setOffer(json);const remaining=Date.parse(json.expires_utc)-Date.now();
     expiryTimer=setTimeout(clear,Math.max(0,remaining));
    }else clear();
   }catch{if(!stopped&&request===current)clear();}
   finally{clearTimeout(timeout);if(!stopped&&request===current)refreshTimer=setTimeout(refresh,REFRESH_MS);}
  }
  const visible=()=>{if(document.visibilityState==="visible")void refresh()};
  document.addEventListener("visibilitychange",visible);window.addEventListener("focus",visible);
  void refresh();
  return()=>{stopped=true;request?.abort();clearTimeout(refreshTimer);clearTimeout(expiryTimer);document.removeEventListener("visibilitychange",visible);window.removeEventListener("focus",visible)};
 },[]);
 const fresh=offer!==null&&validPublicPrivateState(offer);
 return <div className={styles.offer} data-kjell-offer-state={fresh?"fresh":"unavailable"} aria-live="polite">
  {fresh?<><strong>Privat källkontroll – inte ett publicerat butikserbjudande</strong><p><strong>{kr.format(offer.price_ore/100)}</strong> · I lager enligt Kjells produktflöde</p><p>Källa: Adtraction / Kjell &amp; Company, produktflöde. Uppdaterad: <time dateTime={offer.source_updated_utc}>{clock.format(new Date(offer.source_updated_utc))} svensk tid</time>.</p><p>Pris och lager enligt butikens produktflöde, inte kassan. Kontrollera aktuellt pris och frakt hos butiken.</p></>:<><strong>Pris ej verifierat</strong><p>Inga verifierade aktuella pris- eller lageruppgifter visas. Se aktuellt pris hos återförsäljaren.</p></>}
  <span>Köplänk ej tillgänglig</span><p>Ingen annonslänk finns här. Inget kassapris eller frakt har verifierats.</p>
 </div>;
}