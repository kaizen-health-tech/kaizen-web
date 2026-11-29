"use client";

import { motion } from "framer-motion";

import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

import { KAI_PROMPTS } from "./storeLinks";

type RowProps = {
  prompts: string[];
  direction: 1 | -1;
  duration: number;
  reduced: boolean;
};

const Row = ({ prompts, direction, duration, reduced }: RowProps) => {
  const items = reduced ? prompts : [...prompts, ...prompts];

  return (
    <div
      className={`overflow-hidden ${
        reduced
          ? ""
          : "[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      }`}
    >
      <motion.ul
        className={`flex gap-3 ${reduced ? "flex-wrap justify-center" : "w-max"}`}
        animate={
          reduced ? undefined : { x: direction === 1 ? ["0%", "-50%"] : ["-50%", "0%"] }
        }
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {items.map((prompt, index) => (
          <li
            key={`${prompt}-${index}`}
            // The duplicated half only exists to loop the animation.
            aria-hidden={index >= prompts.length ? true : undefined}
            className="shrink-0 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm text-white/90 backdrop-blur sm:text-base"
          >
            {prompt}
          </li>
        ))}
      </motion.ul>
    </div>
  );
};

export const PromptMarquee = () => {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="space-y-3">
      <Row prompts={KAI_PROMPTS.top} direction={1} duration={38} reduced={reduced} />
      <Row prompts={KAI_PROMPTS.bottom} direction={-1} duration={44} reduced={reduced} />
    </div>
  );
};
