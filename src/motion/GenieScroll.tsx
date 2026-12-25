"use client";

import { useEffect, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function GenieScroll({ children }: { children: ReactNode }) {
  const targetScale = useMotionValue(1);
  const scaleX = useSpring(targetScale, { stiffness: 260, damping: 28, mass: 0.65 });

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastY = window.scrollY;
    let lastTime = performance.now();
    let idleTimer: number | undefined;

    function settle() {
      window.clearTimeout(idleTimer);
      targetScale.set(1);
    }

    function onScroll() {
      const y = window.scrollY;
      const now = performance.now();
      const distance = Math.abs(y - lastY);
      const elapsed = now - lastTime;
      lastY = y;
      lastTime = now;
      if (reducedMotion.matches || distance === 0) return;

      const speed = distance / Math.max(8, Math.min(elapsed, 32));
      const squeeze = Math.min(0.065, 0.013 + speed * 0.017);
      targetScale.set(1 - squeeze);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(settle, 90);
    }

    function onMotionPreferenceChange() {
      settle();
      scaleX.jump(1);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    reducedMotion.addEventListener("change", onMotionPreferenceChange);
    return () => {
      window.removeEventListener("scroll", onScroll);
      reducedMotion.removeEventListener("change", onMotionPreferenceChange);
      settle();
    };
  }, [scaleX, targetScale]);

  return <motion.div style={{ scaleX }}>{children}</motion.div>;
}
