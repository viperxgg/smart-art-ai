"use client";
import {useState} from "react";
import styles from "../../usb-c-till-hdmi/pilot.module.css";
export function NewGuideChoice({rows}:{rows:string[][]}){
 const [selected,setSelected]=useState("");
 const row=selected===""?undefined:rows[Number(selected)];
 return <section id="beslut" className={styles.tool} aria-labelledby="choice-title">
 <h2 id="choice-title">Vad stämmer bäst för dig?</h2>
 <div className={styles.journey}>
 <div className={styles.fields}><label htmlFor="guide-choice">Välj din situation</label><select id="guide-choice" value={selected} onChange={event=>setSelected(event.target.value)}><option value="">Välj ett alternativ</option>{rows.map((r,i)=><option key={r[0]} value={i}>{r[0]}</option>)}</select><small>Ditt val stannar på den här sidan. Ingen inloggning behövs.</small></div>
 <div className={styles.result} role="status" aria-live="polite"><span className={styles.status}>Ditt köpbeslut</span>{row?<><h3>{row[1]}</h3><p>{row[2]}</p><small>Villkorat av dina egna kontroller. Inget aktuellt butikserbjudande, pris eller lager visas.</small></>:<><h3>Välj din situation först</h3><p>Om du är osäker, kontrollera uppgifterna i guiden innan du köper.</p></>}</div>
 </div></section>;
}
