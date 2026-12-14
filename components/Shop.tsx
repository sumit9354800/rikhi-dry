"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { GROUPS, PRODUCTS, img, money, optionOf, priceOf, useStore, type Product } from "../lib/store";
import { Container, SectionHead } from "./ui";
import { I } from "./icons";

function ProductCard({ p, highlight }: { p: Product; highlight: boolean }) {
  const { t, tx, add } = useStore();
  const [opt, setOpt] = useState(optionOf(p));
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const price = priceOf(p, opt);

  const onAdd = () => {
    add(p.id, opt, qty);
    setQty(1); setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <motion.article
      id={`p-${p.id}`} layout
      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
      className={`group flex flex-col rounded-[1.4rem] bg-white p-1.5 sm:rounded-[1.75rem] sm:p-2 shadow-[0_2px_30px_-18px_rgba(7,29,64,.35)] ring-1 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(7,29,64,.45)] ${highlight ? "ring-2 ring-gold" : "ring-navy-800/8"}`}
    >
      <div className="relative aspect-square overflow-hidden rounded-[1.35rem] bg-cream">
        <img src={img(p.image, 480)} srcSet={`${img(p.image, 480)} 480w, ${img(p.image, 800)} 800w`} sizes="(max-width:640px) 92vw, 320px"
          alt={p.alt} width={480} height={480} loading="lazy" decoding="async"
          className="size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]" />
        <span className="absolute top-2 left-2 rounded-full bg-navy-950/70 px-2.5 py-1 text-[0.6rem] sm:top-3 sm:left-3 sm:text-[0.68rem] font-semibold tracking-wider text-gold-light uppercase backdrop-blur">{p.local}</span>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 px-1.5 pt-3 pb-1.5 sm:gap-3 sm:px-3 sm:pt-4 sm:pb-3">
        <div>
          <h3 className="font-display text-[1.2rem] leading-tight font-semibold text-navy-800 sm:text-[1.7rem]">{tx(p.name)}</h3>
          {p.contains && <p className="mt-1 hidden text-xs leading-relaxed text-ink/55 sm:block">{p.contains}</p>}
        </div>

        {p.options.length > 0 && (
          <div role="radiogroup" aria-label={t("shop.size")} className="flex flex-wrap gap-1.5">
            {p.options.map((o) => (
              <button key={o} type="button" role="radio" aria-checked={opt === o} onClick={() => setOpt(o)}
                className={`h-7 rounded-full px-2.5 text-[0.7rem] font-medium sm:h-8 sm:px-3.5 sm:text-xs transition-all ${opt === o ? "bg-navy-800 text-gold-light" : "bg-cream/70 text-ink/70 hover:bg-cream"}`}>
                {o}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          {/* ✏️ Prices come from data/products.json */}
          <p className={price ? "font-display text-xl font-bold text-navy-800 sm:text-2xl" : "text-xs font-medium text-gold-deep sm:text-sm"}>
            {price ? money(price) : t("shop.ask")}
          </p>
          <div className="hidden h-10 items-center rounded-full ring-1 ring-navy-800/15 sm:flex" aria-label="Quantity">
            <button type="button" aria-label="Decrease" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-10 place-items-center text-navy-800"><I.Minus className="size-3.5" /></button>
            <output className="w-5 text-center text-sm font-semibold">{qty}</output>
            <button type="button" aria-label="Increase" onClick={() => setQty((q) => Math.min(99, q + 1))} className="grid size-10 place-items-center text-navy-800"><I.Plus className="size-3.5" /></button>
          </div>
        </div>

        <button type="button" onClick={onAdd}
          className={`relative flex h-10 items-center justify-center gap-1.5 overflow-hidden rounded-full text-xs font-semibold sm:h-12 sm:gap-2 sm:text-sm transition-colors duration-300 ${added ? "btn-gold" : "bg-navy-800 text-white hover:bg-navy-700"}`}>
          <AnimatePresence mode="wait" initial={false}>
            {added ? (
              <motion.span key="a" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="flex items-center gap-2"><I.Check className="size-4" />{t("shop.added")}</motion.span>
            ) : (
              <motion.span key="b" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="flex items-center gap-2"><I.Plus className="size-4" />{t("shop.add")}</motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.article>
  );
}

export default function Shop() {
  const { t, tx } = useStore();
  const [filter, setFilter] = useState("all");
  const [highlight, setHighlight] = useState<string | null>(null);

  // Collection tiles send us here
  useEffect(() => {
    const on = (e: Event) => {
      const { group, id } = (e as CustomEvent<{ group: string; id?: string }>).detail;
      setFilter(group);
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
      if (id) {
        setHighlight(id);
        setTimeout(() => document.getElementById(`p-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 650);
        setTimeout(() => setHighlight(null), 3000);
      }
    };
    window.addEventListener("rikhi:shop", on);
    return () => window.removeEventListener("rikhi:shop", on);
  }, []);

  const tabs = [{ id: "all", label: t("shop.all") }, ...GROUPS.map((g) => ({ id: g.id, label: tx(g.name) }))];
  const list = PRODUCTS.filter((p) => filter === "all" || p.group === filter);

  return (
    <section id="shop" className="relative bg-gradient-to-b from-cream/60 to-ivory py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
          <SectionHead eyebrow={t("shop.eyebrow")} title={t("shop.title")} sub={t("shop.sub")} />
          <div role="tablist" aria-label="Filter" className="no-scrollbar -mx-5 mb-12 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <div className="flex shrink-0 gap-1 rounded-full bg-white p-1 ring-1 ring-navy-800/10">
              {tabs.map((tab) => (
                <button key={tab.id} type="button" role="tab" aria-selected={filter === tab.id} onClick={() => setFilter(tab.id)}
                  className={`relative h-10 shrink-0 rounded-full px-5 text-sm font-medium transition-colors ${filter === tab.id ? "text-gold-light" : "text-navy-800/70 hover:text-navy-800"}`}>
                  {filter === tab.id && <motion.span layoutId="shoptab" className="absolute inset-0 -z-0 rounded-full bg-navy-800" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p) => <ProductCard key={p.id} p={p} highlight={highlight === p.id} />)}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
