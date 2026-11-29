"use client";

import { useEffect, useState } from "react";
import type { PointerEvent } from "react";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

import { PhoneFrame } from "./PhoneFrame";
import { ScreenImage } from "./ScreenImage";
import { HERO_SCREENS } from "./storeLinks";

const FLOATING_CARDS = [
  {
    label: "Medications",
    text: "Mom’s list is up to date",
    dot: "bg-aquamarine",
    position: "left-[-4.5rem] top-[14%] sm:left-[-7rem]",
    depth: 26,
    delay: 0,
  },
  {
    label: "Lab results",
    text: "2 new results added for Dad",
    dot: "bg-[#B7A6FF]",
    position: "right-[-4rem] top-[40%] sm:right-[-7.5rem]",
    depth: 40,
    delay: 0.9,
  },
  {
    label: "Kai",
    text: "Here’s a summary of last week’s visit",
    dot: "bg-violet",
    position: "bottom-[10%] left-[-3.5rem] sm:left-[-8rem]",
    depth: 18,
    delay: 1.7,
  },
];

const SCREEN_INTERVAL_MS = 7600;

/** Phone showing cycling app screens, with glass cards that drift and track the pointer. */
export const PhoneStage = () => {
  const reduced = usePrefersReducedMotion();
  const [screen, setScreen] = useState(0);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 18 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 18 });
  const tiltY = useTransform(smoothX, [-1, 1], [-8, 8]);
  const tiltX = useTransform(smoothY, [-1, 1], [6, -6]);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(
      () => setScreen((current) => (current + 1) % HERO_SCREENS.length),
      SCREEN_INTERVAL_MS,
    );
    return () => window.clearInterval(id);
  }, [reduced]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto w-[15.5rem] [perspective:1200px] sm:w-[17.5rem] lg:w-[19rem]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-[-18%] rounded-full bg-violet/40 blur-[90px]"
      />

      <motion.div
        style={reduced ? undefined : { rotateX: tiltX, rotateY: tiltY }}
        className="relative"
      >
        <PhoneFrame>
          <AnimatePresence initial={false}>
            <motion.div
              key={screen}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <ScreenImage
                screen={HERO_SCREENS[screen]}
                mode="play"
                priority={screen === 0}
                sizes="304px"
              />
            </motion.div>
          </AnimatePresence>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/0 via-white/0 to-white/15"
          />
        </PhoneFrame>
      </motion.div>

      {FLOATING_CARDS.map((card) => (
        <FloatingCard
          key={card.label}
          {...card}
          reduced={reduced}
          smoothX={smoothX}
          smoothY={smoothY}
        />
      ))}

      <div className="mt-6 flex justify-center gap-2" aria-hidden="true">
        {HERO_SCREENS.map((item, index) => (
          <span
            key={item.src}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              index === screen ? "w-8 bg-aquamarine" : "w-1.5 bg-white/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

type FloatingCardProps = (typeof FLOATING_CARDS)[number] & {
  reduced: boolean;
  smoothX: ReturnType<typeof useSpring>;
  smoothY: ReturnType<typeof useSpring>;
};

const FloatingCard = ({
  label,
  text,
  dot,
  position,
  depth,
  delay,
  reduced,
  smoothX,
  smoothY,
}: FloatingCardProps) => {
  const x = useTransform(smoothX, [-1, 1], [-depth, depth]);
  const y = useTransform(smoothY, [-1, 1], [-depth, depth]);

  return (
    <motion.div
      style={reduced ? undefined : { x, y }}
      className={`absolute ${position} z-10 hidden min-[420px]:block`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.92 }}
        animate={
          reduced
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 1, y: [0, -10, 0], scale: 1 }
        }
        transition={
          reduced
            ? { duration: 0 }
            : {
                opacity: { duration: 0.6, delay: 0.6 + delay },
                scale: { duration: 0.6, delay: 0.6 + delay },
                y: {
                  duration: 5 + delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6 + delay,
                },
              }
        }
        className="w-44 rounded-2xl border border-white/20 bg-dark-plum/75 p-3 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:w-52"
      >
        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-white/70">
          <span className={`h-2 w-2 rounded-full ${dot}`} />
          {label}
        </p>
        <p className="mt-1 text-sm font-medium leading-snug text-white">
          {text}
        </p>
      </motion.div>
    </motion.div>
  );
};
