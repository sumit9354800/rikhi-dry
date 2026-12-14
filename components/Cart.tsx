"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SITE, waLink } from "../config/site";
import { PRODUCTS, img, money, priceOf, useStore } from "../lib/store";
import { I } from "./icons";

/* ===================== WHATSAPP ORDER DRAWER ===================== */
export function CartDrawer() {
  const { t, tx, cart, setQty, clear, cartOpen, setCartOpen, count } = useStore();
  const [name, setName] = useState("");
  const [addr, setAddr] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    if (cartOpen) setTimeout(() => closeRef.current?.focus(), 100);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [cartOpen, setCartOpen]);

  const lines = cart.map((l) => ({ ...l, p: PRODUCTS.find((x) => x.id === l.id)! })).filter((l) => l.p);
  const allPriced = lines.length > 0 && lines.every((l) => priceOf(l.p, l.option));
  const total = allPriced ? lines.reduce((s, l) => s + priceOf(l.p, l.option)! * l.qty, 0) : 0;

  /** The ready-to-send WhatsApp message (kept in English for the store) */
  const message = () => {
    const items = lines.map((l, i) => {
      const pr = priceOf(l.p, l.option);
      const opt = l.option !== "default" ? ` (${l.option})` : "";
      return `${i + 1}. ${l.p.name.en}${opt} x ${l.qty}${pr ? ` = ${money(pr * l.qty)}` : ""}`;
    });
    let m = `Hello Rikhi Dry Fruits, I would like to place an order:\n\n${items.join("\n")}`;
    if (allPriced) m += `\n\nEstimated total: ${money(total)}`;
    m += "\n\nPlease confirm the price and availability.";
    if (name.trim()) m += `\n\nName: ${name.trim()}`;
    if (addr.trim()) m += `\nDelivery address: ${addr.trim()}`;
    return m;
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div key="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)} className="fixed inset-0 z-[60] bg-navy-950/60 backdrop-blur-sm" />
          <motion.aside key="cart" role="dialog" aria-modal="true" aria-label={t("cart.title")}
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 320, damping: 36 }}
            className="fixed top-0 right-0 bottom-0 z-[70] flex w-full max-w-md flex-col bg-ivory shadow-2xl">
            <div className="grain flex items-center justify-between bg-navy-950 px-6 py-5 text-white">
              <div>
                <h2 className="font-display text-3xl font-semibold text-gold-light">{t("cart.title")}</h2>
                <p className="text-xs text-white/50">{count} {t("cart.items")}</p>
              </div>
              <button ref={closeRef} type="button" onClick={() => setCartOpen(false)} aria-label="Close" className="grid size-11 place-items-center rounded-full ring-1 ring-white/20 hover:bg-white/10"><I.Close className="size-5" /></button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              {lines.length === 0 ? (
                <div className="mt-16 text-center">
                  <span className="mx-auto grid size-20 place-items-center rounded-full bg-cream text-gold-deep"><I.Bag className="size-9" /></span>
                  <p className="mx-auto mt-5 max-w-xs text-sm text-ink/60">{t("cart.empty")}</p>
                  <a href="#shop" onClick={() => setCartOpen(false)} className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-navy-800 px-6 text-sm font-semibold text-white">{t("cta.shop")}<I.Arrow className="size-4" /></a>
                </div>
              ) : (
                <ul className="grid gap-3">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => {
                      const idx = cart.findIndex((c) => c.id === l.id && c.option === l.option);
                      const pr = priceOf(l.p, l.option);
                      return (
                        <motion.li key={l.id + l.option} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30, height: 0 }}
                          className="flex items-center gap-3 rounded-2xl bg-white p-2.5 ring-1 ring-navy-800/8">
                          <img src={img(l.p.image, 480)} alt="" width={64} height={64} className="size-16 shrink-0 rounded-xl object-cover" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-navy-800">{tx(l.p.name)}</p>
                            <p className="text-xs text-ink/50">{l.option !== "default" ? l.option : l.p.local}{pr ? ` · ${money(pr * l.qty)}` : ""}</p>
                          </div>
                          <div className="flex h-9 items-center rounded-full ring-1 ring-navy-800/15">
                            <button type="button" aria-label="Decrease" onClick={() => setQty(idx, l.qty - 1)} className="grid size-9 place-items-center"><I.Minus className="size-3.5" /></button>
                            <span className="w-5 text-center text-sm font-semibold">{l.qty}</span>
                            <button type="button" aria-label="Increase" onClick={() => setQty(idx, l.qty + 1)} className="grid size-9 place-items-center"><I.Plus className="size-3.5" /></button>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="grid gap-3 border-t border-navy-800/10 bg-white px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                {allPriced && <p className="flex justify-between font-semibold text-navy-800"><span>{t("cart.total")}</span><span>{money(total)}</span></p>}
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t("cart.name")} aria-label={t("cart.name")} autoComplete="name"
                  className="h-12 rounded-2xl border border-navy-800/15 px-4 outline-none focus:border-gold focus:ring-4 focus:ring-gold/20" />
                <textarea value={addr} onChange={(e) => setAddr(e.target.value)} placeholder={t("cart.addr")} aria-label={t("cart.addr")} rows={2} autoComplete="street-address"
                  className="rounded-2xl border border-navy-800/15 p-4 outline-none focus:border-gold focus:ring-4 focus:ring-gold/20" />
                <p className="text-xs text-ink/50">{t("cart.note")}</p>
                <button type="button" onClick={() => { (window as any).gtag?.("event", "send_whatsapp_order", { items: lines.length }); window.open(waLink(message()), "_blank", "noopener"); }}
                  className="btn-gold flex h-14 items-center justify-center gap-2.5 rounded-full font-semibold">
                  <I.WhatsApp className="size-5" />{t("cart.send")}
                </button>
                <button type="button" onClick={clear} className="text-xs text-ink/50 underline underline-offset-4">{t("cart.clear")}</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/* ===================== MOBILE BOTTOM BAR + DESKTOP WHATSAPP BUTTON + TOAST ===================== */
export function FloatingActions() {
  const { t, count, setCartOpen, toast } = useStore();
  return (
    <>
      {/* Mobile: app-style bottom bar with Call / WhatsApp / Order */}
      <nav aria-label="Quick actions" className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 lg:hidden">
        <div className="grid grid-cols-3 items-center gap-1 rounded-full bg-navy-950/90 p-1.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,.7)] ring-1 ring-gold/30 backdrop-blur-xl">
          <a href={`tel:${SITE.phoneTel}`} className="flex h-12 items-center justify-center gap-2 rounded-full text-sm text-white/85">
            <I.Phone className="size-4 text-gold" />{t("mob.call")}
          </a>
          <a href={waLink()} target="_blank" rel="noopener" className="btn-gold flex h-12 items-center justify-center gap-2 rounded-full text-sm font-semibold">
            <I.WhatsApp className="size-4" />{t("mob.wa")}
          </a>
          <button type="button" onClick={() => setCartOpen(true)} className="relative flex h-12 items-center justify-center gap-2 rounded-full text-sm text-white/85">
            <I.Bag className="size-4 text-gold" />{t("mob.order")}
            {count > 0 && <span className="absolute top-1 right-3 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[0.65rem] font-bold text-navy-950">{count}</span>}
          </button>
        </div>
      </nav>

      {/* Desktop: floating WhatsApp button */}
      <a href={waLink()} target="_blank" rel="noopener" aria-label={t("cta.order")}
        className="group fixed right-6 bottom-6 z-40 hidden size-16 place-items-center rounded-full bg-[#1faf55] text-white shadow-[0_15px_40px_-10px_rgba(31,175,85,.8)] transition-transform hover:scale-105 lg:grid">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#1faf55] opacity-30 [animation-duration:2.5s]" />
        <I.WhatsApp className="relative size-8" />
      </a>

      {/* Toast when an item is added */}
      <AnimatePresence>
        {toast && (
          <motion.div role="status" initial={{ opacity: 0, y: -20, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={{ opacity: 0, y: -20, x: "-50%" }}
            className="fixed top-24 left-1/2 z-[80] flex max-w-[90vw] items-center gap-3 rounded-full bg-navy-950 py-2 pr-5 pl-2 text-sm text-white shadow-2xl ring-1 ring-gold/50">
            <span className="grid size-8 place-items-center rounded-full bg-gold text-navy-950"><I.Check className="size-4" /></span>
            <span className="truncate">{toast}</span>
            <button type="button" onClick={() => setCartOpen(true)} className="ml-1 shrink-0 font-semibold text-gold-light underline-offset-4 hover:underline">{t("mob.order")} →</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
