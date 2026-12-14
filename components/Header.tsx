"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { waLink } from "../config/site";
import { useStore } from "../lib/store";
import type { Key, Lang } from "../lib/i18n";
import { I } from "./icons";

const LINKS: [string, Key][] = [
  ["#home", "nav.home"], ["#shop", "nav.shop"], ["#gifting", "nav.gifts"],
  ["#story", "nav.about"], ["#reviews", "nav.reviews"], ["#visit", "nav.contact"],
];
const LANGS: [Lang, string][] = [["en", "EN"], ["hi", "हि"], ["pa", "ਪੰ"]];

export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useStore();
  return (
    <div role="group" aria-label="Language" className={`relative flex rounded-full border border-gold/40 bg-white/5 p-0.5 ${className}`}>
      {LANGS.map(([l, label]) => (
        <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l} lang={l}
          className={`relative z-10 h-8 min-w-9 rounded-full px-2 text-xs font-medium transition-colors ${lang === l ? "text-navy-950" : "text-white/75 hover:text-white"}`}>
          {lang === l && <motion.span layoutId="langpill" className="absolute inset-0 -z-10 rounded-full bg-gold" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
          {label}
        </button>
      ))}
    </div>
  );
}

export default function Header() {
  const { t, count, setCartOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <div className={`mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 rounded-full pr-2 pl-2.5 transition-all duration-500 sm:pl-3 ${scrolled ? "bg-navy-950/80 shadow-[0_20px_50px_-20px_rgba(0,0,0,.7)] ring-1 ring-gold/25 backdrop-blur-xl" : "bg-transparent"}`}>
          <a href="#home" className="flex min-w-0 items-center gap-2.5" aria-label="Rikhi Dry Fruits, home">
            {/* ✏️ LOGO: replace /public/images/brand/logo.jpg with a sharper version if you have one */}
            <img src="/images/brand/logo.jpg" alt="Rikhi Dry Fruits RDF peacock logo" width={44} height={44} className="size-11 rounded-full ring-1 ring-gold/60" />
            <span className="leading-none">
              <span className="block text-2xl font-bold tracking-wide text-gold-light" style={{ fontFamily: '"Cormorant Garamond", serif' }}>Rikhi</span>
              <span className="hidden text-[0.6rem] tracking-[0.22em] text-white/60 uppercase min-[400px]:block">Dry Fruits · Ludhiana</span>
            </span>
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {LINKS.map(([href, k]) => (
              <a key={href} href={href} className="group relative rounded-full px-3.5 py-2 text-sm text-white/80 transition-colors hover:text-white">
                {t(k)}
                <span className="absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <LangSwitch className="hidden sm:flex" />
            <a href={waLink()} target="_blank" rel="noopener" className="btn-gold hidden h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold xl:inline-flex">
              <I.WhatsApp className="size-4" />{t("cta.order")}
            </a>
            <button type="button" onClick={() => setCartOpen(true)} aria-label={`${t("cart.title")} (${count})`}
              className="relative grid size-11 place-items-center rounded-full text-white ring-1 ring-white/15 transition hover:bg-white/10">
              <I.Bag className="size-5" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span key={count} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[0.68rem] font-bold text-navy-950">
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={t("cta.menu")}
              className="grid size-11 place-items-center rounded-full text-gold-light ring-1 ring-white/15 lg:hidden">
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: "circle(0% at 92% 6%)" }} animate={{ clipPath: "circle(150% at 92% 6%)" }} exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
            className="grain fixed inset-0 z-40 flex flex-col bg-navy-950 px-7 pt-28 pb-10 lg:hidden">
            <nav aria-label="Mobile" className="flex flex-col">
              {LINKS.map(([href, k], i) => (
                <motion.a key={href} href={href} onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06 }}
                  className="font-display flex items-center justify-between border-b border-white/10 py-4 text-4xl text-white">
                  {t(k)} <I.ArrowUpRight className="size-6 text-gold" />
                </motion.a>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-4">
              <LangSwitch className="self-start" />
              <a href={waLink()} target="_blank" rel="noopener" className="btn-gold flex h-14 items-center justify-center gap-2 rounded-full font-semibold">
                <I.WhatsApp className="size-5" />{t("cta.order")}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
