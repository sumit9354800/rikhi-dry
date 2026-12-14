"use client";
import { SITE, waLink } from "../config/site";
import { useStore } from "../lib/store";
import type { Key } from "../lib/i18n";
import { Feather, I } from "./icons";

const LINKS: [string, Key][] = [["#shop", "nav.shop"], ["#gifting", "nav.gifts"], ["#story", "nav.about"], ["#reviews", "nav.reviews"], ["#visit", "nav.contact"]];

export default function Footer() {
  const { t } = useStore();
  const socials = [
    { url: SITE.instagram, Icon: I.Insta, label: "Instagram" },
    { url: SITE.facebook, Icon: I.Fb, label: "Facebook" },
  ].filter((s) => s.url);

  return (
    <footer className="grain relative overflow-hidden bg-navy-950 pt-20 pb-28 text-white lg:pb-10">
      <Feather className="pointer-events-none absolute top-10 right-[6%] h-[26rem] w-auto rotate-[-16deg] opacity-[0.07]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <img src="/images/brand/logo.jpg" alt="Rikhi Dry Fruits logo" width={80} height={80} loading="lazy" className="size-20 rounded-2xl ring-1 ring-gold/60" />
            <p className="font-display mt-6 max-w-sm text-3xl leading-tight text-white italic">{t("foot.tag")}</p>
            <a href={waLink()} target="_blank" rel="noopener" className="btn-gold mt-8 inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold">
              <I.WhatsApp className="size-4" />{t("cta.order")}
            </a>
          </div>
          <div>
            <h3 className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">{t("foot.links")}</h3>
            <ul className="mt-5 grid gap-3">
              {LINKS.map(([h, k]) => <li key={h}><a href={h} className="text-white/70 transition hover:text-gold-light">{t(k)}</a></li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">{t("foot.reach")}</h3>
            <p className="mt-5 flex gap-3 text-sm leading-relaxed text-white/70"><I.Pin className="mt-0.5 size-4 shrink-0 text-gold" />{SITE.address}</p>
            <a href={`tel:${SITE.phoneTel}`} className="mt-3 flex gap-3 text-sm text-white/70 hover:text-gold-light"><I.Phone className="size-4 text-gold" />{SITE.phoneDisplay}</a>
            {socials.length > 0 && (
              <div className="mt-6 flex gap-2">
                {socials.map(({ url, Icon, label }) => (
                  <a key={label} href={url} target="_blank" rel="noopener" aria-label={label}
                    className="grid size-11 place-items-center rounded-full ring-1 ring-gold/50 transition hover:bg-gold hover:text-navy-950"><Icon className="size-5" /></a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Big wordmark */}
        <p aria-hidden="true" className="mt-16 text-center text-[24vw] leading-[0.8] font-bold tracking-tight text-transparent select-none lg:text-[15rem]"
          style={{ fontFamily: '"Cormorant Garamond", serif', WebkitTextStroke: "1px rgba(212,160,42,.45)" }}>
          Rikhi
        </p>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Rikhi Dry Fruits &amp; Karyana Store. {t("foot.rights")}</p>
          <p>Civil Lines · Green Park · Ludhiana</p>
        </div>
      </div>
    </footer>
  );
}
