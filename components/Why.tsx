"use client";
import { useStore } from "../lib/store";
import type { Key } from "../lib/i18n";
import { Container, Reveal, SectionHead } from "./ui";
import { I } from "./icons";

const ITEMS: [keyof typeof I, Key, Key][] = [
  ["Quality", "why.q.t", "why.q.d"],
  ["Leaf", "why.f.t", "why.f.d"],
  ["Scale", "why.w.t", "why.w.d"],
  ["Boxes", "why.b.t", "why.b.d"],
  ["Truck", "why.d.t", "why.d.d"],
  ["Family", "why.t.t", "why.t.d"],
];

export default function Why() {
  const { t } = useStore();
  return (
    <section id="why" className="bg-ivory py-24 sm:py-32">
      <Container>
        <SectionHead center eyebrow={t("why.eyebrow")} title={t("why.title")} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(([icon, title, desc], i) => {
            const Icon = I[icon];
            return (
              <Reveal key={title} delay={(i % 3) * 0.08}
                className="group relative overflow-hidden rounded-[1.75rem] bg-white p-7 ring-1 ring-navy-800/8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(7,29,64,.4)]">
                <span className="font-display absolute -top-4 right-4 text-[6.5rem] leading-none font-bold text-cream transition-colors duration-500 group-hover:text-gold/15">0{i + 1}</span>
                <span className="relative grid size-14 place-items-center rounded-2xl bg-navy-800 text-gold-light transition-all duration-500 group-hover:rotate-6 group-hover:bg-gold group-hover:text-navy-950">
                  <Icon className="size-7" />
                </span>
                <h3 className="font-display relative mt-6 text-2xl font-semibold text-navy-800">{t(title)}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-ink/60">{t(desc)}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
