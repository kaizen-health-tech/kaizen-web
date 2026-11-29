"use client";

import { useEffect, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const WORDS = [
  "medications.",
  "lab results.",
  "doctor visits.",
  "health records.",
];

/**
 * Cycles the last word of the headline. The parent heading carries the full
 * sentence for screen readers, so this stays aria-hidden.
 */
export const RotatingWord = () => {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(
      () => setIndex((current) => (current + 1) % WORDS.length),
      2600,
    );
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <span
      aria-hidden="true"
      className="relative block h-[1.12em] overflow-hidden"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={WORDS[index]}
          initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="block pb-[0.1em] text-aquamarine"
        >
          {WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
