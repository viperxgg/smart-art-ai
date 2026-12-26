"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
const entries=[{key:"elins-private-usb-decision-v001",name:"USB-C till HDMI",href:"/guider/usb-c-till-hdmi"},{key:"elins-private-k18-v002",name:"K18 storleksval",href:"/guider/k18-storleksval"},{key:"elins-private-headset-v002",name:"Gamingheadset",href:"/guider/gamingheadset"}];
export function MinaVal(){
const [saved,setSaved]=useState<string[]>([]),[message,setMessage]=useState("");
useEffect(()=>{let found:string[]=[];try{found=entries.filter(e=>!!localStorage.getItem(e.key)).map(e=>e.key)}catch{}queueMicrotask(()=>setSaved(found));},[]);
return <><h2>Sparade köpbeslut</h2><p>Här visas dina sparade beslutsverktyg. Produkter du tidigare sparat finns separat under <Link href="/sparat">Sparade produkter</Link>. Listorna är inte synkroniserade.</p>{saved.length===0?<p>Inga sparade val ännu. <Link href="/guider">Hitta ett köpbeslut</Link>.</p>:<ul>{entries.filter(e=>saved.includes(e.key)).map(e=><li key={e.key}><div><strong>{e.name}</strong><p><Link href={e.href+"#beslut"}>Öppna och kontrollera igen</Link></p></div><button onClick={()=>{try{localStorage.removeItem(e.key);setSaved(s=>s.filter(k=>k!==e.key));setMessage("Valet togs bort.");}catch{setMessage("Det gick inte att radera lokalt.");}}}>Radera sparat</button></li>)}</ul>}<p role="status">{message}</p><h2>Bevaka pris</h2><p>Frivillig prisbevakning planeras men är inte aktiv. <Link href="/bevaka-pris">Så kommer prisbevakningen att fungera</Link>.</p></>
}