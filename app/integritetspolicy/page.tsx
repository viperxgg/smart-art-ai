import {publicRelease} from "@/lib/buying-pilot/private-gates";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import { createSeoMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createSeoMetadata({
  title: "Integritetspolicy | Elins val",
  description:
    "Hur Elins val hanterar personuppgifter, recensioner och affiliatelänkar, med Azzam Khalaf som ansvarig för webbplatsen.",
  url: `${siteConfig.url}/integritetspolicy`,
});

export default function PrivacyPolicyPage() {
  return (
    <main id="content" tabIndex={-1} className="min-h-screen bg-[#FFF9F7] px-4 py-8 text-[#3E2F3A]">
      <div className="mx-auto w-full max-w-3xl">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold text-[#6b4755] transition hover:text-[#B983A6]"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Tillbaka till Elins val
        </Link>

        <section className="mt-10 rounded-[2rem] border border-[#F1D8DD] bg-white/72 p-7 shadow-[0_30px_90px_rgba(185,131,166,0.1)] md:p-10">
          <p className="text-sm font-black uppercase tracking-[0.14em] text-rose">
            Integritet
          </p>
          <h1 className="editorial-color-kiss mt-4 break-words font-display text-3xl leading-none sm:text-5xl md:text-7xl">
            Integritetspolicy
          </h1>
          <p className="mt-6 text-lg leading-8 text-[#5f4a54]">
            Elins val drivs av {siteConfig.operatorName},{" "}
            {siteConfig.operatorLegalForm}, under studiovarumärket FRAMFORM.
            {" "}{siteConfig.operatorName} är personuppgiftsansvarig för
            webbplatsen. Kontakt för frågor om dina personuppgifter:{" "}
            <a href={`mailto:${siteConfig.email}`} className="font-black text-wine underline">
              {siteConfig.email}
            </a>
            . Läs mer om vem som driver webbplatsen på{" "}
            <Link href="/om-oss" className="font-black text-wine underline">
              Om oss
            </Link>
            .
          </p>

          <div className="mt-8 grid gap-5">
            <article className="rounded-3xl bg-[#FFF4F5] p-5">
              <h2 className="flex items-center gap-3 font-display text-2xl">
                <ShieldCheck className="text-[#B983A6]" size={24} aria-hidden="true" />
                <span className="editorial-color-kiss">Recensioner från besökare</span>
              </h2>
              <p className="mt-3 leading-7 text-[#6f5a64]">
                När du skickar en recension sparar vi ditt offentliga alias,
                betyg, rubrik och recensionstext. E-post är frivillig, lagras
                privat och visas aldrig offentligt. Alla recensioner sparas som
                pending och publiceras först efter manuell granskning.
              </p>
              <p className="mt-3 leading-7 text-[#6f5a64]">
                Du kan begära radering av dina uppgifter genom att kontakta oss
                på{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-black text-wine underline"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </article>

            <article className="rounded-3xl bg-[#FFF4F5] p-5">
              <h2 className="editorial-color-kiss font-display text-2xl">
                Kontakt och samarbete
              </h2>
              <p className="mt-3 leading-7 text-[#6f5a64]">
                Uppgifter som skickas via kontaktformulär, som e-post och
                meddelande, används endast för att svara på din förfrågan. De
                säljs aldrig vidare och raderas på begäran.
              </p>
            </article>

            <article className="rounded-3xl bg-[#FFF4F5] p-5">
              <h2 className="editorial-color-kiss font-display text-2xl">
                Sparade val i Elin-chatten
              </h2>
              <p className="mt-3 leading-7 text-[#6f5a64]">
                Om du frivilligt lämnar din mejladress i Elin-chatten sparar vi
                mejladressen, källan, det samtycke du godkände och enkel kontext
                som produktval eller sparade rutinsluggar. Syftet är att kunna
                spara dina val och senare tipsa om prisdroppar eller rutiner du
                bett om.
              </p>
              <p className="mt-3 leading-7 text-[#6f5a64]">
                Du kan när som helst begära radering eller avregistrera dig
                genom att mejla{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-black text-wine underline"
                >
                  {siteConfig.email}
                </a>
                . Vi använder inte uppgifterna för något annat och säljer dem
                inte vidare.
              </p>
            </article>

            <article className="rounded-3xl bg-[#FFF4F5] p-5">
              <h2 className="editorial-color-kiss font-display text-2xl">
                Formulärskydd och cookies
              </h2>
              <p className="mt-3 leading-7 text-[#6f5a64]">
                Vi använder inte annonseringspixlar. Om Cloudflare Turnstile är
                aktiverat laddas det på recensionsformulär som en strikt
                nödvändig anti-spam-tjänst för att minska spam och kontrollera
                att formuläret skickas av en människa — det är den enda
                tredjepartstjänsten som kan sätta en cookie utan ditt
                godkännande.
              </p>
              {publicRelease()?<p className="mt-3 leading-7 text-[#6f5a64]">Google Analytics är tillfälligt pausat och sökfrågor skickas inte till det verktyget. Webbservern kan behandla förfrågningar för att leverera sökresultat och skydda tjänsten. Skriv inte känsliga personuppgifter i sökfältet. Dina sparade köpbeslut stannar i webbläsaren. Tidigare statistiksamtycke kan återkallas på <Link href="/cookies" className="font-black text-wine underline">cookiesidan</Link>.</p>:              <p className="mt-3 leading-7 text-[#6f5a64]">
                Utöver det använder vi Google Analytics 4 för statistik, men
                bara om du godkänner det i cookiebannern som visas vid ditt
                första besök. Väljer du «Neka» sätts ingen analyscookie och
                ingen besöksstatistik sparas om dig. Google Analytics används
                enbart för att förstå vilka sidor som hjälper besökare — inte
                för annonsering eller personanpassning — och lagrar inte
                IP-adressen. Läs mer på{" "}
                <Link href="/cookies" className="font-black text-wine underline">
                  cookiesidan
                </Link>
                .
              </p>}
              <p className="mt-3 leading-7 text-[#6f5a64]">
                Vid recensioner kan IP-adressen behandlas tillfälligt för att
                skapa en hash som används för rate limiting. Vi sparar inte
                IP-adressen i klartext i recensionsraden.
              </p>
            </article>

            <article className="rounded-3xl bg-[#FFF4F5] p-5">
              <h2 className="editorial-color-kiss font-display text-2xl">
                Affiliatelänkar
              </h2>
              <p className="mt-3 leading-7 text-[#6f5a64]">
                Vissa länkar går till Amazon eller till anslutna butiker via Adtraction och kan ge oss provision
                om du handlar via länken. Detta påverkar inte priset för dig.
                {" "}Adtractions länkar går via en spårningsadress för att koppla
                ett eventuellt köp till Elins val. När du lämnar vår webbplats
                gäller tjänstens och butikens egna villkor och integritetsinformation.
              </p>
            </article>

            <article className="rounded-3xl bg-[#FFF4F5] p-5">
              <h2 className="editorial-color-kiss font-display text-2xl">
                Dina rättigheter
              </h2>
              <p className="mt-3 leading-7 text-[#6f5a64]">
                Du kan kontakta oss för att begära information, rättelse eller
                radering av uppgifter kopplade till en recension. Vi säljer inte
                dina uppgifter vidare.
              </p>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
