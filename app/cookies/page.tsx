import {publicRelease} from "@/lib/buying-pilot/private-gates";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import { createSeoMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import { ConsentSettingsButton } from "@/components/ConsentSettingsButton";

export const metadata = createSeoMetadata({
  title: "Cookies | Elins val",
  description:
    "Hur Elins val använder nödvändiga funktioner, externa länkar och spamkontroll.",
  url: `${siteConfig.url}/cookies`,
});

export default function CookiesPage() {
  return (
    <main id="content" className="min-h-screen bg-bg px-4 py-8 text-ink">
      <div className="mx-auto w-full max-w-3xl">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold text-ink-soft transition hover:text-wine"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Tillbaka till Elins val
        </Link>

        <section className="mt-10 rounded-[2rem] border border-line bg-surface/72 p-7 shadow-[0_30px_90px_rgba(185,131,166,0.1)] md:p-10">
          <p className="text-sm font-black uppercase tracking-[0.14em] text-rose">
            Cookies
          </p>
          <h1 className="editorial-color-kiss mt-4 font-display text-5xl leading-none md:text-7xl">
            Enkel cookieinformation
          </h1>
          <p className="mt-6 text-lg leading-8 text-ink">
            Elins val försöker hålla webbplatsen lätt, tydlig och fri från
            onödig spårning. Vi använder inte annonseringspixlar och sätter
            {publicRelease()?"inga nya analyscookies medan Google Analytics är tillfälligt pausat.":"ingen analyscookie förrän du aktivt godkänner det i cookiebannern som visas första gången du besöker sidan."}
          </p>

          <div className="mt-8 grid gap-5">
            <article className="rounded-3xl bg-rose/8 p-5">
              <h2 className="flex items-center gap-3 font-display text-2xl">
                <ShieldCheck className="text-wine" size={24} aria-hidden="true" />
                <span className="editorial-color-kiss">Nödvändiga funktioner</span>
              </h2>
              <p className="mt-3 leading-7 text-ink-soft">
                Om Cloudflare Turnstile är aktiverat laddas det på
                recensionsformulär som en strikt nödvändig anti-spam-tjänst.
                Det är den enda tredjepartstjänst som kan sätta en cookie på
                sidan utan ditt godkännande. Kontrollen används för säkerhet
                och formulärskydd, inte för annonsering.
              </p>
            </article>

            <article className="rounded-3xl bg-rose/8 p-5">
              <h2 className="editorial-color-kiss font-display text-2xl">
                Statistik (Google Analytics)
              </h2>
              {publicRelease()?<p className="mt-3 leading-7 text-ink-soft">Google Analytics är tillfälligt pausat. Vi laddar inte analysverktyget eller sätter nya analyscookies. Tidigare cookies och samtycke kan finnas kvar i din webbläsare; använd återkallningsknappen nedan för att ta bort dem.</p>:<>              <p className="mt-3 leading-7 text-ink-soft">
                Om du klickar «Acceptera» i cookiebannern aktiverar vi Google
                Analytics 4 för att se vilka sidor som faktiskt hjälper besökare
                hitta rätt produkt. Godkänner du inte, eller stänger bannern
                utan att välja, sätts ingen analyscookie och ingen
                besöksstatistik sparas om dig.
              </p>
              <p className="mt-3 leading-7 text-ink-soft">
                Vi använder Google Analytics enbart för statistik — inte för
                annonsering eller personanpassade annonser. Google Analytics 4
                lagrar inte IP-adressen. Ditt val sparas i din webbläsare så du
                inte behöver ta ställning igen vid nästa besök.
              </p></>}

            </article>

            <article className="rounded-3xl bg-rose/8 p-5">
              <h2 className="editorial-color-kiss font-display text-2xl">
                Externa länkar
              </h2>
              <p className="mt-3 leading-7 text-ink-soft">
                När du klickar vidare via Adtraction eller till Amazon, andra butiker, Instagram eller TikTok gäller
                deras egna villkor och cookiehantering. Vi märker
                affiliatelänkar tydligt när de kan ge ersättning.
              </p>
            </article>

            <article className="rounded-3xl bg-rose/8 p-5">
              <h2 className="editorial-color-kiss font-display text-2xl">
                Frågor eller radering
              </h2>
              <p className="mt-3 leading-7 text-ink-soft">
                Kontakta oss på{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-black text-wine underline"
                >
                  {siteConfig.email}
                </a>{" "}
                om du har frågor om data, recensioner eller radering.
              </p>
              <p className="mt-4 leading-7 text-ink-soft">
                Du kan när som helst ändra eller ta tillbaka ditt val. Väljer du
                «Neka» tas de analyscookies som redan ligger i din webbläsare bort.
              </p>
              <ConsentSettingsButton analyticsPaused={publicRelease()} className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full border border-rose/45 bg-surface/60 px-6 text-sm font-black text-wine transition hover:-translate-y-0.5 hover:bg-rose/8" />
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
