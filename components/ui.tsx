"use client";
import { motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";
import { Feather } from "./icons";

/** Fade-up when scrolled into view */
export function Reveal({ children, delay = 0, y = 28, className, ...rest }: { children: ReactNode; delay?: number; y?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.28em] ${light ? "text-gold-light" : "text-gold-deep"}`}>
      <Feather className="h-5 w-2 -rotate-12" />
      {children}
    </p>
  );
}

/** Section heading: eyebrow + big serif title (+ optional subtitle) */
export function SectionHead({ eyebrow, title, sub, light, center, html }: {
  eyebrow: string; title: string; sub?: string; light?: boolean; center?: boolean; html?: boolean;
}) {
  return (
    <Reveal className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      {html ? (
        <h2 className={`font-display mt-4 text-[2.6rem] leading-[1.02] font-semibold sm:text-6xl ${light ? "text-white" : "text-navy-800"} gold-em [&_em]:italic text-balance`}
          dangerouslySetInnerHTML={{ __html: title }} />
      ) : (
        <h2 className={`font-display mt-4 text-[2.6rem] leading-[1.02] font-semibold sm:text-6xl ${light ? "text-white" : "text-navy-800"}`}>{title}</h2>
      )}
      {sub && <p className={`mt-5 text-[0.98rem] leading-relaxed ${light ? "text-white/65" : "text-ink/65"}`}>{sub}</p>}
    </Reveal>
  );
}

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>
);
