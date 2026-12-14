"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { PRODUCTS, img, useStore } from "../lib/store";
import type { Key } from "../lib/i18n";
import { Container, SectionHead } from "./ui";
import { Feather, I } from "./icons";

/** Ask the enquiry form to pre-fill itself */
export const enquire = (type: string, text: string) =>
  window.dispatchEvent(new CustomEvent("rikhi:enquire", { detail: { type, text } }));

const OCCASIONS: { t: Key; d: Key; image: string; type: string; label: string }[] = [
  { t: "gift.o1.t", d: "gift.o1.d", image: "/images/products/ornate-golden-tray", type: "Wedding / festive trays", label: "Diwali hampers" },
  { t: "gift.o2.t", d: "gift.o2.d", image: "/images/products/silver-four-heart-platter", type: "Wedding / festive trays", label: "Wedding & shagun platters" },
  { t: "gift.o3.t", d: "gift.o3.d", image: "/images/products/golden-round-platter", type: "Wedding / festive trays", label: "Festival trays" },
  { t: "gift.o4.t", d: "gift.o4.d", image: "/images/products/silver-four-tray", type: "Corporate gifting", label: "Corporate gifting" },
];

export default function Gifting() {
  const { t } = useStore();
  const [active, setActive] = useState(0);
  const trays = PRODUCTS.filter((p) => p.group !== "dry-fruits");
  const strip = [...trays, ...trays];

  return (
    <section id="gifting" className="grain relative overflow-hidden bg-navy-950 py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-20 -left-40 size-[34rem] rounded-full bg-navy-700/50 blur-[120px]" />
        <div className="absolute right-0 bottom-0 size-[28rem] rounded-full bg-gold/10 blur-[120px]" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead light html eyebrow={t("gift.eyebrow")} title={t("gift.title")} sub={t("gift.sub")} />
            <ul className="border-t border-white/10">
              {OCCASIONS.map((o, i) => (
                <li key={o.t} className="border-b border-white/10">
                  <button type="button" onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
                    className="group flex w-full items-start gap-5 py-5 text-left">
                    <span className={`mt-2 font-mono text-xs transition-colors ${active === i ? "text-gold" : "text-white/35"}`}>0{i + 1}</span>
                    <span className="flex-1">
                      <span className={`font-display block text-3xl font-semibold transition-colors sm:text-4xl ${active === i ? "text-gold-light" : "text-white/80 group-hover:text-white"}`}>{t(o.t)}</span>
                      <motion.span initial={false} animate={{ height: active === i ? "auto" : 0, opacity: active === i ? 1 : 0 }}
                        className="block overflow-hidden text-sm leading-relaxed text-white/60">
                        <span className="block pt-2">{t(o.d)}</span>
                      </motion.span>
                    </span>
                    <I.ArrowUpRight className={`mt-2 size-5 transition-all duration-500 ${active === i ? "rotate-45 text-gold" : "text-white/30"}`} />
                  </button>
                </li>
              ))}
            </ul>
            <a href="#enquiry" onClick={() => enquire(OCCASIONS[active].type, `${OCCASIONS[active].label}: quantity __, budget per tray ₹__, needed by __`)}
              className="btn-gold mt-10 inline-flex h-14 items-center gap-2.5 rounded-full px-8 font-semibold transition-transform hover:-translate-y-0.5">
              {t("gift.cta")}<I.Arrow className="size-4" />
            </a>
          </div>

          {/* Arch image that changes with the occasion */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-t-full rounded-b-[2.5rem] border border-gold/30" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-navy-900 ring-2 ring-gold/70 shadow-[0_50px_120px_-40px_rgba(212,160,42,.5)]">
              <AnimatePresence mode="popLayout">
                <motion.img key={active} src={img(OCCASIONS[active].image, 800)} alt={t(OCCASIONS[active].t)}
                  initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1.35 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
                  className="absolute inset-0 size-full origin-bottom object-cover" loading="lazy" />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
              <span className="font-display absolute inset-x-0 bottom-6 text-center text-2xl text-gold-light italic">{t(OCCASIONS[active].t)}</span>
            </div>
            <Feather className="animate-float absolute -right-6 -bottom-8 h-36 w-auto drop-shadow-2xl" style={{ ["--r" as string]: "18deg" }} />
          </div>
        </div>
      </Container>

      {/* Endless strip of every tray & jar set */}
      <div className="relative mt-24 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex w-max gap-5 [animation-duration:60s] hover:[animation-play-state:paused]">
          {strip.map((p, i) => (
            <figure key={i} className="w-44 shrink-0 sm:w-56">
              <div className="aspect-square overflow-hidden rounded-full ring-1 ring-gold/40">
                <img src={img(p.image, 480)} alt={p.alt} loading="lazy" width={480} height={480} className="size-full origin-bottom scale-[1.4] object-cover" />
              </div>
              <figcaption className="mt-3 text-center text-xs tracking-wide text-white/60">{p.name.en}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
