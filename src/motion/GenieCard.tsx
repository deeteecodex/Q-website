"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export interface GenieCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  index?: number;
}

// 8-point polygons (matching vertex order so Framer Motion curves smoothly)
// Order: TL, TR, Upper-R, Lower-R, BR, BL, Lower-L, Upper-L
const CLIP_ENTER_BOTTOM =
  "polygon(4% 0%, 96% 0%, 97% 33%, 88% 67%, 70% 100%, 30% 100%, 12% 67%, 3% 33%)";
const CLIP_FLAT =
  "polygon(0% 0%, 100% 0%, 100% 33%, 100% 67%, 100% 100%, 0% 100%, 0% 67%, 0% 33%)";
const CLIP_EXIT_TOP =
  "polygon(26% 0%, 74% 0%, 89% 33%, 97% 67%, 96% 100%, 4% 100%, 3% 67%, 11% 33%)";

function GenieCardAnimated({
  children,
  className = "",
  delay = 0,
  index = 0,
}: GenieCardProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);

  // Subtle column stagger so side-by-side grid cards ripple naturally on scroll
  const stagger = Math.min((index % 3) * 0.035 + Math.min(delay, 0.2) * 0.1, 0.09);
  const enterMid = 0.1 + stagger * 0.4;
  const enterDone = 0.28 + stagger; // Flat & readable from ~28% to 76% of viewport travel
  const exitStart = 0.76;

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start 98%", "end 6%"],
  });

  // Damped liquid spring gives that tactile macOS catch-up settle when scrolling stops
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    mass: 0.45,
    restDelta: 0.001,
  });

  // Curved 8-point Genie funnel: pinches in from bottom, flattens to read, funnels into top island
  const clipPath = useTransform(
    smoothProgress,
    [0, enterDone, exitStart, 1],
    [CLIP_ENTER_BOTTOM, CLIP_FLAT, CLIP_FLAT, CLIP_EXIT_TOP]
  );

  const y = useTransform(
    smoothProgress,
    [0, enterDone, exitStart, 1],
    [64, 0, 0, -40]
  );

  const scaleX = useTransform(
    smoothProgress,
    [0, enterDone, exitStart, 1],
    [0.82, 1, 1, 0.86]
  );

  const scaleY = useTransform(
    smoothProgress,
    [0, enterDone, exitStart, 1],
    [0.86, 1, 1, 0.88]
  );

  const rotateX = useTransform(
    smoothProgress,
    [0, enterDone, exitStart, 1],
    [16, 0, 0, -12]
  );

  // Hit full opacity early so you ACTUALLY see the Genie funnel morphing open
  const opacity = useTransform(
    smoothProgress,
    [0, enterMid, enterDone, exitStart, 1],
    [0.2, 0.92, 1, 1, 0.28]
  );

  return (
    <div
      ref={outerRef}
      className={className}
      style={{ perspective: 1200 }}
    >
      <motion.div
        style={{
          clipPath,
          y,
          scaleX,
          scaleY,
          rotateX,
          opacity,
          transformOrigin: "50% 50%",
          willChange: "transform, clip-path, opacity",
        }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-scrubbed macOS Genie funnel with damped spring settle.
 * Cards pull cleanly out of the bottom edge, stay 100% crisp while reading,
 * and subtly funnel upward toward Q's StatusIsland when leaving the top.
 */
export function GenieCard(props: GenieCardProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (reducedMotion) {
    return <div className={props.className ?? ""}>{props.children}</div>;
  }

  return <GenieCardAnimated {...props} />;
}

export default GenieCard;