"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Feather } from "./icons";

/** Short peacock-feather intro (about 1 second). A CSS fallback hides it even if JS is slow. */
export default function Intro() {
  const [show, setShow] = useState(true);
  useEffect(() => { const id = setTimeout(() => setShow(false), 1100); return () => clearTimeout(id); }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="intro" exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
          className="intro-fallback grain fixed inset-0 z-[100] grid place-content-center justify-items-center gap-5 bg-navy-950" aria-hidden="true">
          <motion.div initial={{ scale: 0.6, rotate: -30, opacity: 0 }} animate={{ scale: 1, rotate: -10, opacity: 1 }} transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}>
            <Feather className="h-36 w-auto" />
          </motion.div>
          <div className="flex overflow-hidden text-4xl tracking-[0.4em] text-gold-light" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
            {"RIKHI".split("").map((c, i) => (
              <motion.span key={i} initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ delay: 0.2 + i * 0.07, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}>{c}</motion.span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
