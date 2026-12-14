"use client";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { MouseEvent } from "react";
import { waLink } from "../config/site";
import { useStore } from "../lib/store";
import { Feather, I } from "./icons";

const ease = [0.2, 0.7, 0.2, 1] as const;

export default function Hero() {
  const { t } = useStore();

  // Gentle mouse parallax on desktop
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 }), sy = useSpring(my, { stiffness: 60, damping: 18 });
  const layer = (d: number) => ({ x: useTransform(sx, (v) => v * d), y: useTransform(sy, (v) => v * d) });
  const L1 = layer(10), L2 = layer(-22), L3 = layer(28), L4 = layer(-14);
  const onMove = (e: MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section id="home" onMouseMove={onMove} className="grain relative overflow-hidden bg-navy-950 text-white">
      {/* Background glow + feather watermark */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-[-10%] size-[46rem] rounded-full bg-navy-700/60 blur-[120px]" />
        <div className="absolute top-1/3 right-[12%] size-[26rem] rounded-full bg-gold/20 blur-[110px]" />
        <div className="absolute bottom-0 left-[-10%] size-[30rem] rounded-full bg-peacock/20 blur-[120px]" />
        <Feather className="absolute -bottom-24 -left-10 h-[38rem] w-auto rotate-[24deg] opacity-[0.06]" />
      </div>

      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-12 px-5 pt-28 pb-16 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:pt-24">
        {/* Copy */}
        <div>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.7, ease }}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-white/5 px-4 py-2 text-xs tracking-wide text-gold-light backdrop-blur">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-gold" /></span>
            {t("hero.badge")}
          </motion.p>

          <h1 className="font-display mt-7 text-[3.3rem] leading-[0.98] font-semibold tracking-tight sm:text-7xl xl:text-[5.6rem]">
            <span className="block overflow-hidden pb-2">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 1.0, duration: 0.9, ease }}>{t("hero.l1")}</motion.span>
            </span>
            <span className="block overflow-hidden pb-3">
              <motion.em className="gold-text block italic" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 1.15, duration: 0.9, ease }}>{t("hero.l2")}</motion.em>
            </span>
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.8 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
            {t("hero.lead")}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.55, duration: 0.7, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={waLink()} target="_blank" rel="noopener" className="btn-gold inline-flex h-14 items-center justify-center gap-2.5 rounded-full px-8 font-semibold transition-transform hover:-translate-y-0.5">
              <I.WhatsApp className="size-5" />{t("cta.order")}
            </a>
            <a href="#shop" className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-8 font-medium backdrop-blur transition hover:border-gold/60 hover:bg-white/10">
              {t("cta.shop")}<I.Arrow className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.8 }}
            className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-white/75 sm:flex sm:flex-wrap">
            {(["hero.t1", "hero.t2", "hero.t3", "hero.t4"] as const).map((k) => (
              <li key={k} className="flex items-center gap-2"><I.Check className="size-4 text-gold" />{t(k)}</li>
            ))}
          </motion.ul>
        </div>

        {/* Visual composition */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9, duration: 1.2, ease }}
          className="relative mx-auto aspect-square w-full max-w-[540px]">
          <motion.div style={L1} className="absolute inset-0">
            <div className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-gold/40" />
            <div className="absolute inset-[5%] rounded-full border border-gold/15" />
            <div className="absolute inset-[10%] overflow-hidden rounded-full shadow-[0_40px_120px_-30px_rgba(212,160,42,.55)] ring-2 ring-gold/80">
              <img src="/images/products/ornate-golden-tray-800.webp" alt="Ornate golden tray of almonds, cashews, walnuts and raisins from Rikhi Dry Fruits"
                width={800} height={800} fetchPriority="high" className="size-full origin-[50%_85%] scale-[1.5] object-cover" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-navy-950/30 via-transparent to-transparent" />
            </div>
          </motion.div>

          <motion.div style={L2} className="absolute top-[2%] right-[-2%] w-[34%]">
            <div className="animate-float relative overflow-hidden rounded-3xl bg-cream shadow-2xl ring-1 ring-gold/60" style={{ ["--r" as string]: "7deg" }}>
              <img src="/images/products/jumbo-pista-480.webp" alt="Jumbo pistachios" width={480} height={480} className="aspect-[4/5] w-full scale-125 object-cover object-[50%_75%]" />
              <span className="absolute inset-x-2 bottom-2 rounded-full bg-navy-950/75 py-1.5 text-center text-xs font-medium text-gold-light backdrop-blur">Jumbo Pista</span>
            </div>
          </motion.div>

          <motion.div style={L3} className="absolute bottom-[3%] left-[-4%] w-[36%]">
            <div className="animate-float relative overflow-hidden rounded-3xl bg-cream shadow-2xl ring-1 ring-gold/60 [animation-delay:-3s]" style={{ ["--r" as string]: "-8deg" }}>
              <img src="/images/products/almonds-480.webp" alt="Premium almonds" width={480} height={480} className="aspect-[4/5] w-full scale-125 object-cover object-[50%_70%]" />
              <span className="absolute inset-x-2 bottom-2 rounded-full bg-navy-950/75 py-1.5 text-center text-xs font-medium text-gold-light backdrop-blur">Badam</span>
            </div>
          </motion.div>

          <motion.div style={L4} className="absolute right-[0%] bottom-[14%]">
            <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm shadow-xl backdrop-blur-md">
              <I.Sparkle className="size-4 text-gold" />
              <span className="leading-tight"><span className="block font-semibold text-white">Shagun Trays</span><span className="text-xs text-white/60">Diwali · Wedding · Corporate</span></span>
            </div>
          </motion.div>

          <Feather className="animate-float absolute top-[4%] left-[4%] h-32 w-auto drop-shadow-[0_10px_20px_rgba(0,0,0,.5)] sm:h-40" style={{ ["--r" as string]: "-24deg" }} />
        </motion.div>
      </div>

      <a href="#collection" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] tracking-[0.3em] text-white/50 uppercase lg:flex">
        {t("hero.scroll")}
        <span className="relative h-10 w-px overflow-hidden bg-white/15"><motion.span className="absolute inset-x-0 h-4 bg-gold" animate={{ y: [-16, 40] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }} /></span>
      </a>
    </section>
  );
}
