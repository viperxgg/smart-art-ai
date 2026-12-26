import Link from "next/link";
import { deal, dealsMode, publicPhotoAllowed } from "@/lib/deals/release";
import { DealPriceBlock } from "./DealPriceBlock";
import { DealSaveButton } from "./DealSave";
import styles from "./deals.module.css";
import { AdditionalDealCards } from "./AdditionalDeal";

export function DealsShowcase({home=false}:{home?:boolean}) {
  const mode=dealsMode();
  const preview=mode==="preview";
  if(mode==="off")return null;
  const photo=preview||publicPhotoAllowed();
  return <section className={styles.deals} data-deals-showcase aria-labelledby="deals-title"><div className={styles.shell}>
    {preview&&<p className={styles.preview}>Privat förhandsvisning · historisk ögonblicksbild · 26 dec 2026</p>}
    <div className={styles.head}><div><h1 id="deals-title">Erbjudanden värda en titt.</h1><p>Vi granskar produkt och pris, så du slipper gissa.</p></div><p className={styles.status}>{preview?"1 kontrollerat erbjudande":"Källgranskade produktval"}</p></div>
    <article className={styles.deal} data-deal-product={deal.slug}>
      <div className={styles.visual}>{photo?<><span className={styles.visualLabel}>TEKNIK / LJUD</span><img src={deal.image} width={848} height={848} alt={deal.imageAlt} fetchPriority="high" decoding="async"/><span className={styles.credit}>Produktbild: Kjell &amp; Company.</span></>:<div className={styles.editorial}><p>TEKNIK / LJUD</p><h2>{deal.name}</h2><p>Se exakt modellbild i den befintliga produktguiden.</p><Link href={deal.guide}>Öppna produktguiden</Link></div>}</div>
      <div className={styles.info}><p className={styles.eyebrow}>Kjell &amp; Company · produktval</p><h2>{deal.name}</h2><p className={styles.variant}>{deal.variant}</p>
      <DealPriceBlock preview={preview} historical={preview?{...deal.observed,saving:400,percent:31}:undefined}/>
      <p className={styles.reason}><b>Varför värd en titt?</b> {deal.reason}</p>
      <div className={styles.btns}><Link className={styles.primary} href={deal.guideCta}>Se pris och butik <span aria-hidden="true">→</span></Link><DealSaveButton/></div>
      <p className={styles.source}><strong>Reklam:</strong> Produktguiden innehåller annonslänkar. Elins val kan få ersättning om du handlar.</p>
      <details className={styles.details}><summary>Vad har vi kontrollerat?</summary><p>{deal.caveat} Inga egna prestandatester.</p><p><a href={deal.source} rel="noopener noreferrer">Källa: Kjells produktsida</a>. Kontrollera alltid aktuellt pris, lager och totalpris inklusive frakt hos butiken.</p>{preview&&<p>Historisk kontroll 26 dec 2026 kl. 22.32. Referens: butikens föregående 30 dagar, inte ett garanterat marknadsminimum.</p>}</details>
      </div>
    </article>
    {!home&&<AdditionalDealCards/>}
    <div className={styles.bottom}><div><h3>Fler fynd? Vi kontrollerar dem först.</h3><p>Nya erbjudanden visas först när vi kan styrka priset.</p></div>{home?<Link href="/erbjudanden">Alla granskade erbjudanden →</Link>:<Link href="/sok">Sök produkter →</Link>}</div>
  </div></section>;
}
