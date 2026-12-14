"use client";
/* Shared state: language, WhatsApp order list (cart) and toast messages. */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DICT, type Key, type Lang } from "./i18n";
import data from "../data/products.json";

export type Localized = { en: string; hi: string; pa: string };
export type Product = {
  id: string; group: string; name: Localized; local: string; contains: string;
  image: string; alt: string; options: string[]; prices: Record<string, number | null>;
};
export const PRODUCTS = data.products as unknown as Product[];
export const GROUPS = data.groups as { id: string; name: Localized }[];
export const CURRENCY = data.currency;

export const img = (base: string, w: 480 | 800) => `${base}-${w}.webp`;
export const money = (n: number) => CURRENCY + n.toLocaleString("en-IN");
export const optionOf = (p: Product, o?: string) => o || (p.options[0] ?? "default");
export const priceOf = (p: Product, o?: string) => {
  const v = p.prices[optionOf(p, o)];
  return typeof v === "number" && v > 0 ? v : null;
};

type Line = { id: string; option: string; qty: number };

type Ctx = {
  lang: Lang; setLang: (l: Lang) => void;
  t: (k: Key) => string; tx: (o: Localized) => string;
  cart: Line[]; add: (id: string, option: string, qty: number) => void;
  setQty: (i: number, qty: number) => void; clear: () => void; count: number;
  cartOpen: boolean; setCartOpen: (b: boolean) => void;
  toast: string | null;
};

const StoreCtx = createContext<Ctx | null>(null);

const read = <T,>(k: string, d: T): T => {
  try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; }
};
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [cart, setCart] = useState<Line[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Restore saved language and order list
  useEffect(() => {
    const l = read<Lang>("rikhi_lang", "en");
    if (DICT[l]) setLangState(l);
    setCart(read<Line[]>("rikhi_cart", []).filter((x) => PRODUCTS.some((p) => p.id === x.id)));
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const setLang = useCallback((l: Lang) => { setLangState(l); write("rikhi_lang", l); }, []);
  const t = useCallback((k: Key) => DICT[lang][k] ?? DICT.en[k] ?? k, [lang]);
  const tx = useCallback((o: Localized) => o[lang] || o.en, [lang]);

  const save = (next: Line[]) => { const c = next.filter((l) => l.qty > 0); setCart(c); write("rikhi_cart", c); };

  const add = useCallback((id: string, option: string, qty: number) => {
    setCart((prev) => {
      const next = [...prev];
      const i = next.findIndex((l) => l.id === id && l.option === option);
      if (i >= 0) next[i] = { ...next[i], qty: next[i].qty + qty };
      else next.push({ id, option, qty });
      write("rikhi_cart", next);
      return next;
    });
    const p = PRODUCTS.find((x) => x.id === id);
    if (p) {
      setToast(`${p.name.en}${option !== "default" ? " · " + option : ""} ✓`);
      setTimeout(() => setToast(null), 2000);
    }
    if (typeof window !== "undefined" && typeof (window as any).gtag === "function")
      (window as any).gtag("event", "add_to_whatsapp_order", { item_id: id, variant: option, quantity: qty });
  }, []);

  const setQty = (i: number, qty: number) => { const n = [...cart]; n[i] = { ...n[i], qty }; save(n); };
  const clear = () => save([]);
  const count = cart.reduce((s, l) => s + l.qty, 0);

  const value = useMemo<Ctx>(() => ({ lang, setLang, t, tx, cart, add, setQty, clear, count, cartOpen, setCartOpen, toast }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang, t, tx, cart, count, cartOpen, toast]);

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export const useStore = () => {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore must be used inside StoreProvider");
  return c;
};
