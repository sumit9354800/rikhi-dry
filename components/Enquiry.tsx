"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { waLink } from "../config/site";
import { useStore } from "../lib/store";
import { Container, Eyebrow, Reveal } from "./ui";
import { I } from "./icons";

const TYPES = [["Bulk order", "form.t1"], ["Wholesale", "form.t2"], ["Corporate gifting", "form.t3"], ["Wedding / festive trays", "form.t4"]] as const;

export default function Enquiry() {
  const { t } = useStore();
  const [type, setType] = useState<string>(TYPES[0][0]);
  const [req, setReq] = useState("");
  const [err, setErr] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  // "Customise your gift tray" buttons pre-fill this form
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ type: string; text: string }>).detail;
      setType(d.type); setReq((r) => r || d.text);
      setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 800);
    };
    window.addEventListener("rikhi:enquire", on);
    return () => window.removeEventListener("rikhi:enquire", on);
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim(), phone = String(f.get("phone") || "").trim();
    if (!name || !req.trim() || phone.replace(/\D/g, "").length < 10) { setErr(true); return; }
    setErr(false);
    const msg = `Hello Rikhi Dry Fruits, I have a ${type} enquiry.\n\nName: ${name}\nPhone: ${phone}\nRequirement: ${req.trim()}`;
    (window as any).gtag?.("event", "generate_lead", { enquiry_type: type });
    window.open(waLink(msg), "_blank", "noopener");
  };

  const field = "h-13 w-full rounded-2xl border border-navy-800/15 bg-white px-4 text-ink outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/20";

  return (
    <section id="enquiry" className="bg-ivory pb-24 sm:pb-32">
      <Container>
        <div className="grain relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-navy-950 via-navy-900 to-navy-700 p-6 text-white sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-gold/25 blur-[100px]" />
          <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Eyebrow light>{t("bulk.eyebrow")}</Eyebrow>
              <h2 className="font-display mt-4 text-5xl leading-[1.02] font-semibold sm:text-6xl">{t("bulk.title")}</h2>
              <p className="mt-5 max-w-md leading-relaxed text-white/70">{t("bulk.sub")}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {(["bulk.p1", "bulk.p2", "bulk.p3", "bulk.p4"] as const).map((k) => (
                  <li key={k} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm backdrop-blur">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold text-navy-950"><I.Check className="size-3.5" /></span>{t(k)}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <form onSubmit={submit} noValidate className="rounded-[2rem] bg-ivory p-6 text-ink shadow-2xl sm:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-sm font-medium text-navy-800">{t("form.name")}
                    <input ref={nameRef} name="name" autoComplete="name" required className={field} />
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium text-navy-800">{t("form.phone")}
                    <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required className={field} />
                  </label>
                </div>
                <label className="mt-4 grid gap-1.5 text-sm font-medium text-navy-800">{t("form.type")}
                  <select value={type} onChange={(e) => setType(e.target.value)} className={field}>
                    {TYPES.map(([v, k]) => <option key={v} value={v}>{t(k)}</option>)}
                  </select>
                </label>
                <label className="mt-4 grid gap-1.5 text-sm font-medium text-navy-800">{t("form.req")}
                  <textarea value={req} onChange={(e) => setReq(e.target.value)} rows={4} placeholder={t("form.req.ph")} required
                    className="w-full rounded-2xl border border-navy-800/15 bg-white p-4 outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/20" />
                </label>
                {err && <p role="alert" className="mt-3 text-sm text-red-700">{t("form.err")}</p>}
                <button type="submit" className="btn-gold mt-6 flex h-14 w-full items-center justify-center gap-2.5 rounded-full font-semibold">
                  <I.WhatsApp className="size-5" />{t("form.send")}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
