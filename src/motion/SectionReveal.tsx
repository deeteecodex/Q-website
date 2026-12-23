"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}

/**
 * Clean, calm scroll-in reveal (opacity, subtle lift, scale, gentle blur clear)
 * echoing Q's damped spring pacing. Falls back to a static container under
 * prefers-reduced-motion.
 */
export function SectionReveal({
  children,
  className = "",
  delay = 0,
  y = 28,
  immediate = false,
}: SectionRevealProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialState = {
    opacity: 0,
    y,
    scale: 0.975,
    filter: "blur(6px)",
  };

  const targetState = {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
  };

  const transition = {
    duration: 0.65,
    delay,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  if (immediate) {
    return (
      <motion.div
        initial={initialState}
        animate={targetState}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initialState}
      whileInView={targetState}
      viewport={{ once: true, amount: "some" }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default SectionReveal;
