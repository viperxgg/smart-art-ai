import {notFound} from "next/navigation";
import {privatePilot} from "@/lib/buying-pilot/private-gates";
import {MinaVal} from "./MinaVal";
import styles from "../guider/_components/buying-pilot/home.module.css";
export const metadata={title:"Mina val",description:"Dina lokalt sparade köpbeslut.",robots:{index:false,follow:false}};
export const dynamic="force-dynamic";
export default function Page(){if(!privatePilot())notFound();return <main id="content" className={styles.landing} tabIndex={-1}><article className={styles.secondary}><h1>Mina val</h1><p>Spara det du vill jämföra senare. Dina val stannar i den här webbläsaren. Ingen inloggning behövs.</p><MinaVal/></article></main>}