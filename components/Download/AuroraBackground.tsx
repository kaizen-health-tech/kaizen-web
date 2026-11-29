"use client";

import { motion } from "framer-motion";

import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const BLOBS = [
  {
    className: "left-[-10%] top-[-20%] h-[38rem] w-[38rem] bg-violet/60",
    x: [0, 120, -40, 0],
    y: [0, 80, 140, 0],
    duration: 22,
  },
  {
    className: "right-[-12%] top-[10%] h-[34rem] w-[34rem] bg-aquamarine/25",
    x: [0, -140, 30, 0],
    y: [0, 120, -60, 0],
    duration: 26,
  },
  {
    className: "bottom-[-25%] left-[25%] h-[32rem] w-[32rem] bg-light-plum/70",
    x: [0, 100, -80, 0],
    y: [0, -90, 40, 0],
    duration: 30,
  },
];

/** Slow-drifting colour fields plus a faint grid. Decorative only. */
export const AuroraBackground = () => {
  const reduced = usePrefersReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {BLOBS.map((blob) => (
        <motion.div
          key={blob.className}
          className={`absolute rounded-full blur-[120px] ${blob.className}`}
          animate={reduced ? undefined : { x: blob.x, y: blob.y }}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      <div
        className="absolute inset-0 opacity-[0.07] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
    </div>
  );
};
