"use client";

import type { CSSProperties } from "react";

import Image from "next/image";

import { motion } from "framer-motion";

import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import type { ScreenImageProps } from "@/types/download";

// PhoneFrame is 295:640. App screenshots are full-length pages, so they are
// shown at frame width and slid up to reveal more of the screen.
const FRAME_RATIO = 640 / 295;
const MAX_TRAVEL_IN_FRAMES = 0.9;

const travelFraction = (width: number, height: number) => {
  const imageRatio = height / width;
  const overflow = imageRatio - FRAME_RATIO;
  if (overflow <= 0) return 0;
  return Math.min(overflow, MAX_TRAVEL_IN_FRAMES * FRAME_RATIO) / imageRatio;
};

export const ScreenImage = ({
  screen,
  mode,
  priority = false,
  sizes,
}: ScreenImageProps) => {
  const reduced = usePrefersReducedMotion();
  const travel = `-${(travelFraction(screen.width, screen.height) * 100).toFixed(2)}%`;

  const image = (
    <Image
      src={screen.src}
      alt={screen.alt}
      width={screen.width}
      height={screen.height}
      priority={priority}
      sizes={sizes}
      className="block h-auto w-full"
    />
  );

  if (mode === "hover") {
    return (
      <div
        style={{ "--travel": travel } as CSSProperties}
        className="motion-safe:transition-transform motion-safe:duration-[4000ms] motion-safe:ease-in-out motion-safe:group-hover:[transform:translateY(var(--travel))]"
      >
        {image}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ y: "0%" }}
      animate={{ y: reduced ? "0%" : travel }}
      transition={{ duration: 5.5, delay: 0.9, ease: "easeInOut" }}
    >
      {image}
    </motion.div>
  );
};
