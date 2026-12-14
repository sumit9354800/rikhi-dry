"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import data from "../data/products.json";
import { SITE } from "../config/site";
import { img, useStore } from "../lib/store";
import { Container, Eyebrow, Reveal, SectionHead } from "./ui";
import { Feather, I } from "./icons";

/* ===================== ABOUT ===================== */
export function About() {
  const { t } = useStore();
  return (
    <section id="story" className="overflow-hidden bg-cream/50 py-24 sm:py-32">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <Reveal className="relative mx-auto w-full max-w-lg pr-10 pb-14">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.2rem] shadow-[0_40px_80px_-40px_rgba(7,29,64,.6)] ring-1 ring-gold/40">
            <img src={img("/images/products/store", 800)} alt="Inside Rikhi Dry Fruits store, Civil Lines, Ludhiana" loading="lazy" width={800} height={800}
              className="size-full origin-bottom scale-[1.45] object-cover" />
          </div>
          {/* ✏️ OWNER PHOTO: replace this card with
              <img src="/images/brand/owner.webp" alt="Owner of Rikhi Dry Fruits" className="size-full object-cover" /> */}
          <div className="grain absolute right-0 bottom-0 grid aspect-square w-[45%] place-content-center justify-items-center gap-3 rounded-[1.75rem] bg-navy-900 text-center text-gold-light shadow-2xl ring-4 ring-ivory">
            <Feather className="h-20 w-auto" />
            <span className="px-3 text-xs tracking-widest uppercase">{t("about.owner")}</span>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>{t("about.eyebrow")}</Eyebrow>
            <h2 className="font-display mt-4 text-5xl leading-[1.02] font-semibold text-navy-800 sm:text-6xl">{t("about.title")}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <blockquote className="font-display relative mt-8 border-l-2 border-gold pl-6 text-3xl leading-snug text-navy-700 italic">
              “{t("about.quote")}”
            </blockquote>
          </Reveal>
          {/* ✏️ About text: edit in lib/i18n.ts (about.p1 / about.p2). Add your founding year or family story there. */}
          <Reveal delay={0.15}>
            <p className="mt-8 leading-relaxed text-ink/70">{t("about.p1")}</p>
            <p className="mt-4 leading-relaxed text-ink/70">{t("about.p2")}</p>
            <p className="font-display mt-8 text-2xl text-gold-deep italic">— {t("about.sign")}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ===================== REVIEWS ===================== */
export function Reviews() {
  const { t } = useStore();
  const reviews = data.reviews;
  const [i, setI] = useState(0);
  const go = (n: number) => setI((n + reviews.length) % reviews.length);

  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % reviews.length), 7000);
    return () => clearInterval(id);
  }, [reviews.length, i]);

  if (!reviews.length) return null;
  const r = reviews[i];

  return (
    <section id="reviews" className="bg-ivory py-24 sm:py-32">
      <Container>
        <SectionHead center eyebrow={t("rev.eyebrow")} title={t("rev.title")} />
        <Reveal className="relative mx-auto max-w-3xl rounded-[2.5rem] bg-white px-6 py-14 text-center ring-1 ring-navy-800/8 sm:px-16">
          <span className="font-display pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 text-[9rem] leading-none text-gold/20">“</span>
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.5 }}
              className="relative"
              onTouchStart={(e) => ((e.currentTarget as any)._x = e.touches[0].clientX)}
              onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - ((e.currentTarget as any)._x ?? 0); if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); }}>
              <div className="flex justify-center gap-1 text-gold" role="img" aria-label={`${r.rating} out of 5`}>
                {Array.from({ length: 5 }, (_, k) => <I.Star key={k} className={`size-5 ${k < r.rating ? "" : "text-cream"}`} />)}
              </div>
              <blockquote className="font-display mt-6 text-2xl leading-snug text-navy-800 sm:text-3xl">{r.text}</blockquote>
              <figcaption className="mt-7">
                <span className="block font-semibold">{r.name}</span>
                <span className="text-sm text-ink/50">{r.area}</span>
                {r.sample && <span className="mx-auto mt-3 block w-fit rounded-full border border-dashed border-gold px-3 py-1 text-[0.65rem] tracking-widest text-gold-deep uppercase">{t("rev.sample")}</span>}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          <div className="mt-10 flex items-center justify-center gap-4">
            <button type="button" onClick={() => go(i - 1)} aria-label="Previous review" className="grid size-11 place-items-center rounded-full ring-1 ring-gold/60 transition hover:bg-gold/10"><I.Arrow className="size-4 rotate-180" /></button>
            <div className="flex gap-1.5">
              {reviews.map((_, k) => (
                <button key={k} type="button" onClick={() => go(k)} aria-label={`Review ${k + 1}`} aria-current={k === i}
                  className={`h-2 rounded-full transition-all duration-500 ${k === i ? "w-8 bg-gold" : "w-2 bg-navy-800/20"}`} />
              ))}
            </div>
            <button type="button" onClick={() => go(i + 1)} aria-label="Next review" className="grid size-11 place-items-center rounded-full ring-1 ring-gold/60 transition hover:bg-gold/10"><I.Arrow className="size-4" /></button>
          </div>
        </Reveal>
        <div className="mt-8 text-center">
          <a href={SITE.googleMapsUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-sm font-medium text-navy-800 underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-deep">
            <I.Star className="size-4 text-gold" />{t("rev.google")}
          </a>
        </div>
      </Container>
    </section>
  );
}

/* ===================== GALLERY (masonry) ===================== */
const SHAPES = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]", "aspect-[5/4]"];

export function Gallery() {
  const { t } = useStore();
  return (
    <section id="gallery" className="bg-ivory pb-24 sm:pb-32">
      <Container>
        <SectionHead eyebrow={t("gal.eyebrow")} title={t("gal.title")} />
        <div className="columns-2 gap-3 sm:gap-4 lg:columns-4">
          {data.gallery.map((g, i) => (
            <Reveal key={g.image} delay={(i % 4) * 0.06} className="mb-3 break-inside-avoid sm:mb-4">
              <figure className={`group relative overflow-hidden rounded-[1.5rem] bg-cream ${SHAPES[i % SHAPES.length]}`}>
                <img src={img(g.image, 800)} alt={g.alt} loading="lazy" width={800} height={800}
                  className="size-full origin-bottom scale-[1.4] object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.5]" />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-navy-950/85 to-transparent p-4 pt-10 text-xs text-white transition-transform duration-500 group-hover:translate-y-0">{g.alt}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
