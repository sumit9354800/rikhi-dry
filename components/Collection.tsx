"use client";
import { motion } from "motion/react";
import { GROUPS, PRODUCTS, img, useStore, type Localized } from "../lib/store";
import { Container, SectionHead } from "./ui";
import { I } from "./icons";

/** Ask the Shop section to show a group (and highlight one product) */
export const showInShop = (group: string, id?: string) =>
  window.dispatchEvent(new CustomEvent("rikhi:shop", { detail: { group, id } }));

/* Bento tiles: product id or group id. Layout classes control the grid shape. */
const TILES: { pid?: string; group?: string; image?: string; cls: string }[] = [
  { pid: "almonds", cls: "col-span-2 row-span-2" },
  { pid: "cashews", cls: "" },
  { pid: "walnut-giri", cls: "" },
  { pid: "jumbo-pista", cls: "" },
  { pid: "celebrations-pack", cls: "" },
  { group: "gift-trays", image: "/images/products/golden-tray-mix", cls: "col-span-2" },
  { pid: "chocolate-almonds", cls: "" },
  { group: "gift-sets", image: "/images/products/jar-set", cls: "" },
];

const MARQUEE = ["Badam", "Kaju", "Akhrot Giri", "Jumbo Pista", "Khubani", "Chocolate Badam", "Gift Trays", "Shagun Thaal", "Jar Sets", "Diwali Hampers"];

export function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="relative z-10 -mt-6 -rotate-[1.5deg] overflow-hidden border-y border-gold-deep/40 bg-gradient-to-r from-gold-deep via-gold to-gold-deep py-4 shadow-[0_20px_40px_-20px_rgba(0,0,0,.5)]">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 text-2xl font-semibold text-navy-950 italic" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
            {w}<span className="text-base not-italic">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Collection() {
  const { t, tx } = useStore();

  return (
    <section id="collection" className="relative bg-ivory pt-24 pb-24 sm:pt-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead eyebrow={t("col.eyebrow")} title={t("col.title")} sub={t("col.sub")} />
        </div>

        <div className="grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[230px] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[250px]">
          {TILES.map((tile, i) => {
            const p = tile.pid ? PRODUCTS.find((x) => x.id === tile.pid)! : undefined;
            const g = tile.group ? GROUPS.find((x) => x.id === tile.group)! : undefined;
            const name: Localized = p ? p.name : g!.name;
            const local = p ? p.local : `${PRODUCTS.filter((x) => x.group === tile.group).length}+ designs`;
            const image = p ? p.image : tile.image!;
            const big = tile.cls.includes("row-span-2");
            return (
              <motion.button
                type="button" key={i}
                onClick={() => showInShop(p ? p.group : tile.group!, p?.id)}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
                className={`group gold-ring relative overflow-hidden rounded-[1.75rem] bg-cream text-left ${tile.cls}`}
              >
                <img src={img(image, big || tile.cls.includes("col-span-2") ? 800 : 480)} alt={p?.alt || tx(name)} loading="lazy" decoding="async"
                  width={800} height={800}
                  className="absolute inset-0 size-full origin-bottom scale-[1.3] object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.4]" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-navy-950">
                  <I.ArrowUpRight className="size-4" />
                </span>
                <span className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
                  <span className="block text-[0.65rem] font-semibold tracking-[0.22em] text-gold-light uppercase">{local}</span>
                  <span className={`font-display mt-1 block leading-none font-semibold text-white ${big ? "text-4xl sm:text-6xl" : "text-xl sm:text-3xl"}`}>{tx(name)}</span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
