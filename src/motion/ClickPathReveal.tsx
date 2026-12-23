"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";

export interface ClickPathRevealProps {
  children: React.ReactNode;
  className?: string;
}

type Stage = "pill" | "line" | "open" | "done";

const EASE_CINEMATIC = [0.76, 0, 0.24, 1] as const;
const EASE_SETTLE = [0.16, 1, 0.3, 1] as const;

/**
 * True Clip-Path Reveal (~2.1s total).
 * 1. Smoked-glass StatusIsland pill wakes cleanly at center (no red dots, no HUD clutter).
 * 2. Pill compresses into a razor-thin horizontal light seam.
 * 3. Live page unveils via real `clip-path: inset(...)` expanding from that center seam
 *    to full viewport, with two subtle Q-aurora edges riding the opening lips.
 * 4. Clears clip-path & transform completely on finish so `position: fixed` (NavIsland,
 *    GhostCursor) never gets trapped in a containing block.
 */
export function ClickPathReveal({
  children,
  className = "",
}: ClickPathRevealProps) {
  const [stage, setStage] = useState<Stage>("pill");

  const finishImmediately = useCallback(() => {
    document.body.style.overflow = "";
    setStage("done");
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setStage("done");
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onReduceChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        document.body.style.overflow = prevOverflow;
        setStage("done");
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        document.body.style.overflow = prevOverflow;
        setStage("done");
      }
    };

    mq.addEventListener("change", onReduceChange);
    window.addEventListener("keydown", onKeyDown);

    // Tight, confident timing (~2.15s total)
    const tLine = window.setTimeout(() => setStage("line"), 780);
    const tOpen = window.setTimeout(() => setStage("open"), 1180);
    const tDone = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setStage("done");
    }, 2150);

    return () => {
      document.body.style.overflow = prevOverflow;
      mq.removeEventListener("change", onReduceChange);
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(tLine);
      window.clearTimeout(tOpen);
      window.clearTimeout(tDone);
    };
  }, []);

  const isDone = stage === "done";
  const isOpening = stage === "open";

  // Once done, render children cleanly with ZERO transform/clip-path wrapper
  // so fixed nav & GhostCursor stay locked to the true viewport.
  if (isDone) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      className={`relative min-h-screen bg-[#07080a] ${className}`}
      onClick={finishImmediately}
    >
      {/* Real live page unveiled through an expanding center clip-path */}
      <motion.div
        initial={{
          clipPath: "inset(50% 34% 50% 34% round 999px)",
          scale: 1.035,
          opacity: 0.4,
        }}
        animate={
          stage === "pill"
            ? {
                clipPath: "inset(50% 34% 50% 34% round 999px)",
                scale: 1.035,
                opacity: 0.4,
              }
            : stage === "line"
              ? {
                  clipPath: "inset(49.85% 4% 49.85% 4% round 999px)",
                  scale: 1.025,
                  opacity: 0.85,
                }
              : {
                  clipPath: "inset(0% 0% 0% 0% round 0px)",
                  scale: 1,
                  opacity: 1,
                }
        }
        transition={
          isOpening
            ? { duration: 0.92, ease: EASE_CINEMATIC }
            : { duration: 0.38, ease: EASE_SETTLE }
        }
        style={{ willChange: "clip-path, transform, opacity" }}
      >
        {children}
      </motion.div>

      {/* Top & bottom whisper-thin Q aurora lips riding the opening slit */}
      {(stage === "line" || isOpening) && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[101] overflow-hidden"
        >
          <motion.div
            initial={{ top: "50%", opacity: 0.9, scaleX: 0.25 }}
            animate={
              isOpening
                ? { top: "0%", opacity: 0, scaleX: 1 }
                : { top: "50%", opacity: 0.85, scaleX: 0.92 }
            }
            transition={
              isOpening
                ? { duration: 0.92, ease: EASE_CINEMATIC }
                : { duration: 0.38, ease: EASE_SETTLE }
            }
            className="absolute inset-x-0 h-[1.5px] -translate-y-1/2"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,97,97,0.35) 20%, rgba(255,255,255,0.75) 50%, rgba(255,97,97,0.35) 80%, transparent 100%)",
              boxShadow: "0 0 18px 1px rgba(255,97,97,0.28)",
            }}
          />
          <motion.div
            initial={{ bottom: "50%", opacity: 0.9, scaleX: 0.25 }}
            animate={
              isOpening
                ? { bottom: "0%", opacity: 0, scaleX: 1 }
                : { bottom: "50%", opacity: 0.85, scaleX: 0.92 }
            }
            transition={
              isOpening
                ? { duration: 0.92, ease: EASE_CINEMATIC }
                : { duration: 0.38, ease: EASE_SETTLE }
            }
            className="absolute inset-x-0 h-[1.5px] translate-y-1/2"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,97,97,0.35) 20%, rgba(255,255,255,0.75) 50%, rgba(255,97,97,0.35) 80%, transparent 100%)",
              boxShadow: "0 0 18px 1px rgba(255,97,97,0.28)",
            }}
          />
        </div>
      )}

      {/* Minimal Smoked-Glass StatusIsland Pill — compresses cleanly into the seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[102] flex items-center justify-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 6 }}
          animate={
            stage === "pill"
              ? { opacity: 1, scale: 1, y: 0, scaleY: 1 }
              : { opacity: 0, scale: 1.06, y: 0, scaleY: 0.08 }
          }
          transition={
            stage === "pill"
              ? { type: "spring", stiffness: 280, damping: 26, mass: 0.85 }
              : { duration: 0.34, ease: EASE_CINEMATIC }
          }
          className="flex items-center gap-3 rounded-full border border-white/15 bg-[#0e0f12]/90 px-4 py-2.5 backdrop-blur-xl"
          style={{
            boxShadow:
              "0 0 0 1px rgba(255,255,255,0.04) inset, 0 12px 40px -8px rgba(0,0,0,0.85), 0 0 36px -12px rgba(255,97,97,0.24)",
          }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] font-sans text-xs font-semibold tracking-tight text-[#f4f4f6]">
            Q
          </span>
          <span className="font-sans text-[13px] font-medium tracking-[-0.01em] text-[#f4f4f6]">
            Reads text, not your screen.
          </span>
        </motion.div>
      </div>
    </div>
  );
}

export default ClickPathReveal;