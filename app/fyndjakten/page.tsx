import Link from "next/link";
import {notFound} from "next/navigation";
import {privatePilot} from "@/lib/buying-pilot/private-gates";
import styles from "../guider/_components/buying-pilot/home.module.css";
export const metadata={title:"Fyndjakten – verifierade erbjudanden",description:"Rätt produkt först, bättre pris när det finns.",robots:{index:false,follow:false}};
export const dynamic="force-dynamic";
export default function Page(){if(!privatePilot())notFound();return <main id="content" className={styles.landing} tabIndex={-1}><article className={styles.secondary}><h1>Fyndjakten</h1><p>Rätt produkt först. Ett bättre pris när det verkligen finns.</p><h2>Inga aktuella verifierade erbjudanden ännu</h2><p>Vi visar inte erbjudanden utan verifierad produkt, pris och butikskälla. Du kan ändå jämföra dina egna totalpriser i köpguiderna.</p><p><Link href="/guider">Hitta rätt produkt</Link>{" · "}<Link href="/bevaka-pris">Läs om kommande prisbevakning</Link></p></article></main>}