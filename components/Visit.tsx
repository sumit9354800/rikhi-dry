"use client";
import { SITE, waLink } from "../config/site";
import { useStore } from "../lib/store";
import { Container, Reveal, SectionHead } from "./ui";
import { Feather, I } from "./icons";

export default function Visit() {
  const { t } = useStore();
  const rows = [
    { icon: I.Pin, label: t("con.address"), body: <address className="not-italic">{SITE.address}</address> },
    { icon: I.Phone, label: t("con.phone"), body: <a href={`tel:${SITE.phoneTel}`} className="text-lg font-semibold hover:text-gold-deep">{SITE.phoneDisplay}</a> },
    {
      icon: I.Clock, label: t("con.hours"),
      body: (
        /* ✏️ Timings: edit in config/site.ts */
        <dl className="grid grid-cols-[auto_auto] justify-start gap-x-5 gap-y-1">
          {SITE.timings.map((r) => (
            <div key={r.days} className="contents">
              <dt className="font-medium">{r.days}</dt>
              <dd className={/add timings/i.test(r.hours) ? "text-gold-deep italic" : ""}>{r.hours}</dd>
            </div>
          ))}
        </dl>
      ),
    },
  ];

  return (
    <section id="visit" className="bg-cream/50 py-24 sm:py-32">
      <Container>
        <SectionHead eyebrow={t("con.eyebrow")} title={t("con.title")} />
        <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <Reveal className="flex flex-col gap-3">
            {rows.map(({ icon: Icon, label, body }) => (
              <div key={label} className="flex gap-4 rounded-[1.5rem] bg-white p-5 ring-1 ring-navy-800/8">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-800 text-gold-light"><Icon className="size-5" /></span>
                <div className="text-sm leading-relaxed text-ink/75">
                  <p className="font-display mb-1 text-xl font-semibold text-navy-800">{label}</p>{body}
                </div>
              </div>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-3">
              <a href={`tel:${SITE.phoneTel}`} className="flex h-14 items-center justify-center gap-2 rounded-full bg-navy-800 font-semibold text-white transition hover:bg-navy-700">
                <I.Phone className="size-4" />{t("con.call")}
              </a>
              <a href={waLink()} target="_blank" rel="noopener" className="btn-gold flex h-14 items-center justify-center gap-2 rounded-full font-semibold">
                <I.WhatsApp className="size-4" />{t("con.wa")}
              </a>
              <a href={SITE.googleMapsUrl} target="_blank" rel="noopener" className="col-span-2 flex h-14 items-center justify-center gap-2 rounded-full font-semibold text-navy-800 ring-1 ring-gold transition hover:bg-gold/10">
                <I.Pin className="size-4" />{t("con.dir")}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="relative min-h-[380px] overflow-hidden rounded-[2rem] bg-cream shadow-[0_40px_80px_-40px_rgba(7,29,64,.5)] ring-1 ring-gold/50">
            {/* Google Map of the "Rikhi Dry Fruit" listing (coordinates in config/site.ts) */}
            <iframe title="Map: Rikhi Dry Fruit, Civil Lines, Ludhiana" src={SITE.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0" allowFullScreen />
            <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full bg-navy-950/85 py-2 pr-4 pl-2 text-sm text-white shadow-lg backdrop-blur">
              <Feather className="h-7 w-auto" /> Rikhi Dry Fruit
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
