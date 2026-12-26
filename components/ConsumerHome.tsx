import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HomeProductCard } from "@/components/HomeProductCard";
import { curatedHomeProducts, newHomeOffers, selectHomeProducts } from "@/lib/home-products";

const decisionShortcuts = [
  { title: "Airwrap eller varmluftsborste?", detail: "Välj efter hur du vill forma håret.", href: "/guider/dyson-airwrap-eller-varmluftsborste" },
  { title: "Billiga eller dyra träningsband?", detail: "Jämför motstånd, material och användning.", href: "/guider/traningsband-dyrt-vs-billigt" },
  { title: "Behöver du en bagagevåg?", detail: "Kontrollera vad biljetten tillåter först.", href: "/guider/bagagevag-vart-det" },
] as const;

function DecisionShortcuts({ embedded }: { embedded: boolean }) {
  const Heading = embedded ? "h2" : "h1";
  return (
    <section aria-labelledby="decision-shortcuts-title" className="mb-8 rounded-xl border border-[#d6e0ef] bg-[#f2f6fc] px-4 py-4 text-[#091934] sm:px-6 sm:py-5 md:mb-10">
      <Heading id="decision-shortcuts-title" className="text-xl font-bold tracking-tight sm:text-2xl">Är det värt att köpa nytt?</Heading>
      <p className="mt-1 text-sm leading-relaxed text-[#465875]">Börja med det du behöver, innan du betalar för en dyrare produkt.</p>
      <ul className="mt-3 grid gap-0 border-t border-[#d6e0ef] sm:grid-cols-3 sm:gap-4">
        {decisionShortcuts.map(({ title, detail, href }) => (
          <li key={href} className="border-b border-[#d6e0ef] last:border-b-0 sm:border-b-0 sm:border-r sm:pr-4 sm:last:border-r-0 sm:last:pr-0">
            <Link href={href} className="group block min-h-11 rounded-sm py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0645db]">
              <span className="block font-semibold leading-snug text-[#0645db] underline underline-offset-4 group-hover:text-[#123b9e]">{title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-[#465875]">{detail}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}


const comparisons = [
  {
    category: "Skönhet",
    title: "CeraVe eller Cetaphil – vad behöver din rengöring göra?",
    description: "Börja med din hud och din nuvarande rutin när du jämför de två rengöringarna.",
    href: "/skonhet/cerave-eller-cetaphil",
  },
  {
    category: "Hälsa & vardag",
    title: "Kindle eller Kobo – hur vill du läsa?",
    description: "Utgå från böckerna och tjänsterna du använder innan du väljer läsplatta.",
    href: "/halsa/kindle-eller-kobo",
  },
  {
    category: "Träning",
    title: "Hantlar eller miniband – vad kräver dina övningar?",
    description: "Tänk igenom övningar, utrymme och utrustningen du redan har.",
    href: "/traning/hantlar-eller-gummiband",
  },
] as const;

export function ConsumerHome({embedded=false}:{embedded?:boolean}={}) {
  const { curated, recent } = selectHomeProducts(curatedHomeProducts, newHomeOffers);
  const Container=embedded?"section":"main";
  return (
    <Container id={embedded?undefined:"content"} tabIndex={embedded?undefined:-1} className={embedded?"bg-bg text-ink":"min-h-screen bg-bg text-ink"}>
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-6 md:px-8 md:pt-14">
        <p className="mb-6 text-xs leading-relaxed text-ink-soft">Annons / Reklam för KICKS, NordicFeel och Kjell & Company. Som Amazon-associates tjänar vi pengar på kvalificerade köp.</p>
        {!embedded&&<p className="mb-8 font-display text-xl font-bold md:hidden">Elins val</p>}
        <DecisionShortcuts embedded={embedded} />

        {curated.length + recent.length > 0 ? <section id="utvalda-produkter" aria-labelledby="products-title" className="mb-12 scroll-mt-28 border-t border-line pt-8 md:mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-wine">Bilden, modellen och det viktiga före köp</p>
            <h2 id="products-title" className="mt-3 font-display text-3xl font-bold sm:text-4xl">Utvalda produkter att läsa mer om</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">Se vem produkten kan passa och vad du behöver tänka på. Välj butik för samma modell och storlek, och kontrollera pris och frakt före köp.</p>
            <p className="mt-4 text-xs leading-relaxed text-ink-soft">Annonsinformation: Produkterna länkar till anslutna butiker. Elins val kan få ersättning när du handlar via länkarna.</p>
          </div>
          <div className="mt-7 grid items-stretch gap-5 md:grid-cols-2">
            {curated.map((product) => <HomeProductCard key={product.offer.productSlug} product={product} />)}
            {recent.map((product) => <HomeProductCard key={product.offer.productSlug} product={product} recent />)}
          </div>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          <Link href="/produkter#lyko" className="inline-flex min-h-12 items-center gap-2 font-bold text-wine underline underline-offset-4">Fem nya produktval från Lyko <ArrowRight size={18} aria-hidden="true" /></Link>
          <Link href="/produkter" className="inline-flex min-h-12 items-center gap-2 font-bold text-wine underline underline-offset-4">Utforska alla våra produktval <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        </section> : null}

        <section id="valj-jamforelse" aria-labelledby="comparison-title" className="scroll-mt-28 border-t border-line pt-8">
          <h2 id="comparison-title" className="font-display text-2xl font-bold sm:text-3xl">Vilket beslut står du inför?</h2>
          <p className="mt-3 text-ink-soft">Tre frågor att börja med. Du behöver inte använda chatten.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {comparisons.map((comparison) => (
              <article key={comparison.href} className="flex flex-col rounded-2xl border border-line bg-surface p-6">
                <p className="text-sm font-bold text-wine">{comparison.category}</p>
                <h3 className="mt-3 font-display text-xl font-bold leading-snug">
                  <Link href={comparison.href} className="underline decoration-line underline-offset-4 hover:decoration-wine">{comparison.title}</Link>
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{comparison.description}</p>
              </article>
            ))}
          </div>
          <Link href="/jamforelser" className="mt-6 inline-flex min-h-11 items-center font-bold text-wine underline underline-offset-4">Se alla jämförelser →</Link>
        </section>

        <section aria-labelledby="before-buying" className="mt-12 rounded-2xl border border-line p-6 md:p-8">
          <h2 id="before-buying" className="font-display text-2xl font-bold">Börja med behovet, innan du köper</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">Vad fungerar inte med det du använder i dag? Vilken konkret skillnad behöver ett nytt köp göra? Om du inte kan peka ut den skillnaden kan det vara klokt att vänta.</p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-wine">
            <Link href="/om-oss" className="underline underline-offset-4">Om redaktionen</Link>
            <Link href="/elins-poang" className="underline underline-offset-4">Om bedömningar och underlag</Link>
            <Link href="/fraga-elin" className="underline underline-offset-4">Fråga Elin – valfri AI-hjälp</Link>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink-soft">Annonsinformation: Webbplatsen innehåller affiliatelänkar. Elins val kan få ersättning när du handlar via dem. Elin är en AI-assistent och kan göra fel.</p>
        </section>
      </div>
    </Container>
  );
}
