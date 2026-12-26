import {publicRelease} from "@/lib/buying-pilot/private-gates";
import Link from "next/link";

import { ConsentSettingsButton } from "@/components/ConsentSettingsButton";

import { siteConfig, socialProfiles } from "@/lib/site";

// "Elins val drivs av FRAMFORM (Azzam Khalaf, enskild näringsidkare), Backe"
const imprintLine = `${siteConfig.name} drivs av ${siteConfig.legalName} (${siteConfig.operatorName}, ${siteConfig.operatorLegalForm}), ${siteConfig.operatorCity}`;

export function SiteFooter() {
  return (
    <footer className="bg-bg px-4 pb-8 text-ink">
      <div className="mx-auto w-full max-w-5xl rounded-[2rem] border border-line bg-surface/70 p-6 shadow-[0_24px_70px_rgba(185,131,166,0.08)] md:p-8">
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-rose">
              Transparens
            </p>
            <p className="mt-3 max-w-3xl leading-7 text-ink-soft">
              Elins val innehåller redaktionella produkturval och reklamlänkar
              till Amazon och andra anslutna butiker. Recensioner från besökare modereras innan de
              publiceras. Vi använder inte annonseringspixlar, och sätter
              {publicRelease()?"inga nya analyscookies medan Google Analytics är pausat.":"ingen analyscookie förrän du godkänner det i cookiebannern."}
            </p>
            <p className="mt-3 max-w-3xl leading-7 text-ink-soft">
              Elins val är en deltagare i Amazon Associates-programmet. Som
              Amazon-partner tjänar vi på kvalificerade köp.
            </p>
            <p className="mt-3 max-w-3xl leading-7 text-ink-soft">
              Cloudflare Turnstile kan laddas på recensionsformulär när det är
              aktiverat, för att minska spam och skydda communityn.
            </p>
          </div>

          <nav aria-label="Sidfot" className="grid content-start gap-3">
            <Link
              href="/sok"
              className="link-underline w-fit font-bold text-ink-soft transition hover:text-wine"
            >
              Sök produkter
            </Link>
            <Link
              href="/om-oss"
              className="link-underline w-fit font-bold text-ink-soft transition hover:text-wine"
            >
              Om Elins val
            </Link>
            <Link
              href="/sa-gor-vi"
              className="link-underline w-fit font-bold text-ink-soft transition hover:text-wine"
            >
              Så gör vi våra köpguider
            </Link>
            <Link
              href="/jamforelser"
              className="link-underline w-fit font-bold text-ink-soft transition hover:text-wine"
            >
              Jämförelser
            </Link>
            <Link
              href="/fraga-elin"
              className="link-underline w-fit font-bold text-ink-soft transition hover:text-wine"
            >
              Fråga Elin
            </Link>
            <Link
              href="/elins-poang"
              className="link-underline w-fit font-bold text-ink-soft transition hover:text-wine"
            >
              Så sätter vi Elins poäng
            </Link>
            <Link
              href="/integritetspolicy"
              className="link-underline w-fit font-bold text-ink-soft transition hover:text-wine"
            >
              Integritetspolicy
            </Link>
            <Link
              href="/cookies"
              className="link-underline w-fit font-bold text-ink-soft transition hover:text-wine"
            >
              Cookies
            </Link>
            <ConsentSettingsButton analyticsPaused={publicRelease()} className="link-underline w-fit text-left font-bold text-ink-soft transition hover:text-wine" />
            <a
              href={`mailto:${siteConfig.email}`}
              className="link-underline w-fit font-bold text-ink-soft transition hover:text-wine"
            >
              Kontakt
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="link-underline w-fit font-bold text-ink-soft transition hover:text-wine"
            >
              {siteConfig.email}
            </a>
          </nav>
        </div>

        <div className="mt-6 border-t border-line pt-5">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-rose">
            Följ Elins val
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {socialProfiles.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline font-bold text-ink-soft transition hover:text-wine"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-line pt-5">
          <p className="text-sm leading-7 text-ink-soft">
            {`${imprintLine} · `}
            <a
              href={`mailto:${siteConfig.email}`}
              className="link-underline font-bold transition hover:text-wine"
            >
              {siteConfig.email}
            </a>
            {" · "}
            <a
              href={siteConfig.companyUrl}
              target="_blank"
              rel="noopener"
              className="link-underline font-bold transition hover:text-wine"
            >
              Företagsinformation
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
