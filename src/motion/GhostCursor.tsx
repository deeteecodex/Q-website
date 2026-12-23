"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Exact dart polygon from Q's ghost_cursor.py.
 * Tip sits at (0, 0) for pinpoint landing alignment.
 */
const ARROW_POINTS: ReadonlyArray<readonly [number, number]> = [
  [0.0, 0.0],
  [1.8, 15.0],
  [5.8, 10.6],
  [12.0, 10.2],
];

const ARROW_PATH = `M ${ARROW_POINTS.map(([x, y]) => `${x} ${y}`).join(" L ")} Z`;

const CURSOR_FILL = "#121216";
const CURSOR_RIM = "rgba(255, 255, 255, 0.92)";
const ACCENT = "#ff6161";

const TRAIL_LEN = 8;
const RIPPLE_MAX_R = 24;
const RIPPLE_MIN_R = 2.5;
const RIPPLE_DURATION_MS = 420;
const SQUASH_DURATION_MS = 340;
const SQUASH_AMOUNT = 0.2; // 20% squash on landing/click

const DEFAULT_TARGETS: readonly string[] = [
  "Search",
  "Focus Brave",
  "Draft Reply",
  "Run Task",
];

const DEFAULT_TARGET_META: readonly string[] = [
  "ComboBox",
  "Window",
  "Button",
  "ListItem",
];

interface Point {
  x: number;
  y: number;
}

interface RippleState {
  x: number;
  y: number;
  startTime: number;
  active: boolean;
}

interface MotionPrefs {
  reducedMotion: boolean;
  coarsePointer: boolean;
  ready: boolean;
}

function useMotionPrefs(): MotionPrefs {
  const [prefs, setPrefs] = useState<MotionPrefs>({
    reducedMotion: false,
    coarsePointer: false,
    ready: false,
  });

  useEffect(() => {
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarseQuery = window.matchMedia("(pointer: coarse)");

    const update = () => {
      setPrefs({
        reducedMotion: reducedQuery.matches,
        coarsePointer: coarseQuery.matches,
        ready: true,
      });
    };

    update();
    reducedQuery.addEventListener("change", update);
    coarseQuery.addEventListener("change", update);
    return () => {
      reducedQuery.removeEventListener("change", update);
      coarseQuery.removeEventListener("change", update);
    };
  }, []);

  return prefs;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function evalQuadBezier(p0: Point, p1: Point, p2: Point, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

/**
 * Damped elastic return from a 20% squash on landing/click.
 * Returns [scaleX, scaleY].
 */
function computeSquash(elapsedMs: number): [number, number] {
  if (elapsedMs < 0 || elapsedMs >= SQUASH_DURATION_MS) return [1, 1];
  const progress = elapsedMs / SQUASH_DURATION_MS;
  const decay = Math.exp(-progress * 5.6);
  const pulse = Math.cos(progress * Math.PI * 2.2) * decay;
  const sy = 1 - SQUASH_AMOUNT * pulse;
  const sx = 1 + SQUASH_AMOUNT * 0.85 * pulse;
  return [sx, sy];
}

function computeControlPoint(from: Point, to: Point, arcDir: number): Point {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy);
  const mx = (from.x + to.x) * 0.5;
  const my = (from.y + to.y) * 0.5;
  if (dist < 1) return { x: mx, y: my };
  const nx = -dy / dist;
  const ny = dx / dist;
  const bend = Math.min(64, Math.max(22, dist * 0.28)) * arcDir;
  return { x: mx + nx * bend, y: my + ny * bend };
}

function applyTrailToDom(
  segments: (SVGLineElement | null)[],
  trail: Point[],
  globalAlpha: number
): void {
  const count = TRAIL_LEN - 1;
  for (let i = 0; i < count; i++) {
    const el = segments[i];
    if (!el) continue;
    const pA = trail[i];
    const pB = trail[i + 1];
    if (!pA || !pB) {
      el.setAttribute("stroke-opacity", "0");
      continue;
    }
    const dist = Math.hypot(pB.x - pA.x, pB.y - pA.y);
    if (dist < 0.35) {
      el.setAttribute("stroke-opacity", "0");
      continue;
    }
    const f = (i + 1) / count;
    const alpha = f * f * 0.72 * globalAlpha;
    el.setAttribute("x1", pA.x.toFixed(2));
    el.setAttribute("y1", pA.y.toFixed(2));
    el.setAttribute("x2", pB.x.toFixed(2));
    el.setAttribute("y2", pB.y.toFixed(2));
    el.setAttribute("stroke-width", (0.55 + f * 1.15).toFixed(2));
    el.setAttribute("stroke-opacity", alpha.toFixed(3));
  }
}

function applyRippleToDom(
  el: SVGCircleElement | null,
  ripple: RippleState,
  now: number
): void {
  if (!el) return;
  if (!ripple.active) {
    el.setAttribute("stroke-opacity", "0");
    return;
  }
  const elapsed = now - ripple.startTime;
  if (elapsed >= RIPPLE_DURATION_MS) {
    ripple.active = false;
    el.setAttribute("stroke-opacity", "0");
    return;
  }
  const t = Math.max(0, Math.min(1, elapsed / RIPPLE_DURATION_MS));
  const eased = 1 - Math.pow(1 - t, 3);
  const r = RIPPLE_MIN_R + (RIPPLE_MAX_R - RIPPLE_MIN_R) * eased;
  const opacity = (1 - t) * (1 - t) * 0.85;
  el.setAttribute("cx", ripple.x.toFixed(2));
  el.setAttribute("cy", ripple.y.toFixed(2));
  el.setAttribute("r", r.toFixed(2));
  el.setAttribute("stroke-width", (1.6 - 0.9 * t).toFixed(2));
  el.setAttribute("stroke-opacity", opacity.toFixed(3));
}

export interface GhostCursorOverlayProps {
  enabled?: boolean;
}

/**
 * Zero-lag single-cursor replacement mirroring Q's ghost_cursor.py dart.
 * Snaps directly to pointer coordinates via translate3d inside a single rAF
 * loop while drawing the 8-point hairline #ff6161 trail (f^2 fade) and tight
 * max-R=24px ripple on a DPR-scaled <canvas> for crisp 120Hz responsiveness.
 *
 * Automatically disables on touch (pointer: coarse) and prefers-reduced-motion.
 */
export function GhostCursorOverlay({ enabled = true }: GhostCursorOverlayProps) {
  const { reducedMotion, coarsePointer, ready } = useMotionPrefs();
  const active = ready && enabled && !reducedMotion && !coarsePointer;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dartWrapRef = useRef<HTMLDivElement | null>(null);
  const dartInnerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let viewW = window.innerWidth;
    let viewH = window.innerHeight;

    const resizeCanvas = () => {
      if (!canvas || !ctx) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const target: Point = { x: -100, y: -100 };
    const trail: Array<Point & { time: number }> = [];
    const ripple: RippleState = { x: 0, y: 0, startTime: -9999, active: false };

    let hasPointer = false;
    let pointerInside = false;
    let squashStartTime = -9999;
    let rafId: number | null = null;
    let lastTrailSample = 0;
    let lastMoveTime = 0;

    const TRAIL_FADE_MS = 240;

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      rafId = null;

      // Update dart immediately to exact pointer coordinate (zero lerp lag).
      const wrap = dartWrapRef.current;
      if (wrap) {
        wrap.style.transform = `translate3d(${target.x.toFixed(1)}px, ${target.y.toFixed(1)}px, 0)`;
        wrap.style.opacity = pointerInside && hasPointer ? "1" : "0";
      }

      // 20% damped elastic click squash anchored at tip (0,0).
      const squashElapsed = now - squashStartTime;
      const isSquashing = squashElapsed >= 0 && squashElapsed < SQUASH_DURATION_MS;
      const inner = dartInnerRef.current;
      if (inner) {
        const [sx, sy] = isSquashing ? computeSquash(squashElapsed) : [1, 1];
        inner.style.transform = `scale(${(sx * 1.18).toFixed(3)}, ${(sy * 1.18).toFixed(3)})`;
      }

      // Draw crisp DPR-scaled 8-point hairline #ff6161 trail (f^2 fade) & ripple.
      let hasTrail = false;
      if (ctx) {
        ctx.clearRect(0, 0, viewW, viewH);

        // Trim expired trail points so trail decays cleanly to nothing when stopped.
        while (trail.length > 0 && now - trail[0].time > TRAIL_FADE_MS) {
          trail.shift();
        }

        if (pointerInside && trail.length >= 2) {
          const segCount = TRAIL_LEN - 1;
          ctx.lineCap = "round";
          ctx.strokeStyle = ACCENT;
          for (let i = 0; i < trail.length - 1; i++) {
            const pA = trail[i];
            const pB = trail[i + 1];
            const dist = Math.hypot(pB.x - pA.x, pB.y - pA.y);
            if (dist < 0.35) continue;

            // Spatial index fade via f^2 combined with smooth age decay.
            const idxOffset = Math.max(0, segCount - (trail.length - 1) + i + 1);
            const f = idxOffset / segCount;
            const age = Math.max(0, 1 - (now - pB.time) / TRAIL_FADE_MS);
            const alpha = f * f * age * 0.78;
            if (alpha <= 0.01) continue;

            hasTrail = true;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 0.6 + f * 1.15;
            ctx.beginPath();
            ctx.moveTo(pA.x, pA.y);
            ctx.lineTo(pB.x, pB.y);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }

        // Single tight accent ripple ring (max R = 24px).
        if (ripple.active) {
          const elapsed = now - ripple.startTime;
          if (elapsed >= RIPPLE_DURATION_MS) {
            ripple.active = false;
          } else {
            const t = Math.max(0, Math.min(1, elapsed / RIPPLE_DURATION_MS));
            const eased = 1 - Math.pow(1 - t, 3);
            const r = RIPPLE_MIN_R + (RIPPLE_MAX_R - RIPPLE_MIN_R) * eased;
            const opacity = (1 - t) * (1 - t) * 0.88;
            ctx.beginPath();
            ctx.arc(ripple.x, ripple.y, r, 0, Math.PI * 2);
            ctx.strokeStyle = ACCENT;
            ctx.globalAlpha = opacity;
            ctx.lineWidth = 1.6 - 0.9 * t;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      const trailRecentlyMoved = now - lastMoveTime < TRAIL_FADE_MS + 32;
      if (isSquashing || ripple.active || hasTrail || trailRecentlyMoved) {
        scheduleTick();
      }
    };

    const pushTrailPoint = (x: number, y: number, now: number) => {
      const last = trail[trail.length - 1];
      if (!last || now - lastTrailSample >= 10 || Math.hypot(x - last.x, y - last.y) >= 8) {
        trail.push({ x, y, time: now });
        if (trail.length > TRAIL_LEN) {
          trail.shift();
        }
        lastTrailSample = now;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const now = performance.now();
      target.x = e.clientX;
      target.y = e.clientY;
      if (!hasPointer) {
        trail.length = 0;
        hasPointer = true;
      }
      pointerInside = true;
      lastMoveTime = now;
      pushTrailPoint(e.clientX, e.clientY, now);
      scheduleTick();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const now = performance.now();
      target.x = e.clientX;
      target.y = e.clientY;
      hasPointer = true;
      pointerInside = true;
      lastMoveTime = now;
      squashStartTime = now;
      ripple.x = e.clientX;
      ripple.y = e.clientY;
      ripple.startTime = now;
      ripple.active = true;
      pushTrailPoint(e.clientX, e.clientY, now);
      scheduleTick();
    };

    const onPointerLeave = () => {
      pointerInside = false;
      trail.length = 0;
      scheduleTick();
    };

    const onBlur = () => {
      pointerInside = false;
      trail.length = 0;
      scheduleTick();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("resize", resizeCanvas, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("blur", onBlur);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", resizeCanvas);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("blur", onBlur);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* DPR-scaled canvas for hairline trail + tight R=24px click ripple */}
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Direct translate3d dart layer (zero React re-renders, zero lag) */}
      <div
        ref={dartWrapRef}
        className="pointer-events-none fixed left-0 top-0 will-change-transform"
        style={{ opacity: 0, transform: "translate3d(-100px, -100px, 0)" }}
      >
        <div
          ref={dartInnerRef}
          className="origin-top-left will-change-transform"
          style={{
            transform: "scale(1.18, 1.18)",
            filter: "drop-shadow(0 2.5px 4.5px rgba(0, 0, 0, 0.58))",
          }}
        >
          <svg
            width="16"
            height="18"
            viewBox="-1.5 -1.5 16 18"
            className="block overflow-visible"
          >
            <path
              d={ARROW_PATH}
              fill={CURSOR_FILL}
              stroke={CURSOR_RIM}
              strokeWidth="1.05"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export interface GhostCursorDemoProps {
  className?: string;
  targetLabels?: string[];
}

/**
 * Self-contained autonomous Eyes & Hands card demo:
 * smoothstep quadratic Bezier flights between UI targets,
 * 8-point hairline #ff6161 trail fading via f^2, 20% squash on landing,
 * and a single tight accent ripple ring (max R = 24px).
 */
export function GhostCursorDemo({
  className = "",
  targetLabels,
}: GhostCursorDemoProps) {
  const { reducedMotion } = useMotionPrefs();
  const labels = (targetLabels && targetLabels.length >= 2
    ? targetLabels
    : DEFAULT_TARGETS
  ).slice(0, 4);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cursorGroupRef = useRef<SVGGElement | null>(null);
  const dartScaleRef = useRef<SVGGElement | null>(null);
  const rippleRef = useRef<SVGCircleElement | null>(null);
  const trailRefs = useRef<(SVGLineElement | null)[]>([]);
  const staticArcRef = useRef<SVGPathElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [pressedIndex, setPressedIndex] = useState<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const getNodeCenter = (idx: number): Point => {
      const el = nodeRefs.current[idx];
      if (!el) {
        const w = container.clientWidth || 320;
        const h = container.clientHeight || 180;
        const fallbackPositions: Point[] = [
          { x: w * 0.27, y: h * 0.34 },
          { x: w * 0.72, y: h * 0.31 },
          { x: w * 0.31, y: h * 0.72 },
          { x: w * 0.7, y: h * 0.69 },
        ];
        return fallbackPositions[idx % fallbackPositions.length];
      }
      const cRect = container.getBoundingClientRect();
      const nRect = el.getBoundingClientRect();
      return {
        x: nRect.left - cRect.left + nRect.width * 0.5,
        y: nRect.top - cRect.top + nRect.height * 0.5,
      };
    };

    const placeStatic = () => {
      const pStart = getNodeCenter(0);
      if (cursorGroupRef.current) {
        cursorGroupRef.current.setAttribute(
          "transform",
          `translate(${pStart.x.toFixed(2)}, ${pStart.y.toFixed(2)})`
        );
        cursorGroupRef.current.setAttribute("opacity", "1");
      }
      if (dartScaleRef.current) {
        dartScaleRef.current.setAttribute("transform", "scale(1.25)");
      }
      if (staticArcRef.current && labels.length >= 2) {
        const pEnd = getNodeCenter(1);
        const ctrl = computeControlPoint(pStart, pEnd, 1);
        staticArcRef.current.setAttribute(
          "d",
          `M ${pStart.x.toFixed(1)} ${pStart.y.toFixed(1)} Q ${ctrl.x.toFixed(1)} ${ctrl.y.toFixed(1)} ${pEnd.x.toFixed(1)} ${pEnd.y.toFixed(1)}`
        );
      }
    };

    if (reducedMotion) {
      placeStatic();
      const ro = new ResizeObserver(placeStatic);
      ro.observe(container);
      return () => ro.disconnect();
    }

    const FLIGHT_MS = 860;
    const DWELL_MS = 920;

    let currentIdx = 0;
    let nextIdx = 1 % labels.length;
    let phase: "flight" | "dwell" = "dwell";
    let phaseStart = performance.now();
    let p0 = getNodeCenter(0);
    let p2 = getNodeCenter(nextIdx);
    let p1 = computeControlPoint(p0, p2, 1);
    let arcFlip = 1;
    let squashStart = -9999;
    let lastSampleTime = 0;
    let isVisible = true;
    let rafId: number | null = null;
    let unmounted = false;

    const trail: Point[] = [];
    const ripple: RippleState = { x: p0.x, y: p0.y, startTime: -9999, active: false };

    const updateCentersOnResize = () => {
      if (phase === "dwell") {
        p0 = getNodeCenter(currentIdx);
      } else {
        p0 = getNodeCenter(currentIdx);
        p2 = getNodeCenter(nextIdx);
        p1 = computeControlPoint(p0, p2, arcFlip);
      }
    };

    const ro = new ResizeObserver(updateCentersOnResize);
    ro.observe(container);

    const startLoop = () => {
      if (rafId === null && !unmounted && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          phaseStart = performance.now();
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(container);

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        phaseStart = performance.now();
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const tick = (now: number) => {
      rafId = null;
      if (unmounted || !isVisible || document.hidden) return;

      let pos: Point;

      if (phase === "flight") {
        const rawT = Math.min(1, (now - phaseStart) / FLIGHT_MS);
        const t = smoothstep(rawT);
        pos = evalQuadBezier(p0, p1, p2, t);

        if (now - lastSampleTime >= 18) {
          trail.push({ x: pos.x, y: pos.y });
          if (trail.length > TRAIL_LEN) {
            trail.shift();
          }
          lastSampleTime = now;
        }

        if (rawT >= 1) {
          phase = "dwell";
          phaseStart = now;
          currentIdx = nextIdx;
          p0 = p2;
          squashStart = now;
          ripple.x = pos.x;
          ripple.y = pos.y;
          ripple.startTime = now;
          ripple.active = true;
          setActiveIndex(currentIdx);
          setPressedIndex(currentIdx);
        }
      } else {
        pos = p0;
        const dwellElapsed = now - phaseStart;

        if (trail.length > 0 && now - lastSampleTime >= 26) {
          trail.push({ x: pos.x, y: pos.y });
          if (trail.length > TRAIL_LEN) {
            trail.shift();
          }
          lastSampleTime = now;
        }

        if (dwellElapsed > 260) {
          setPressedIndex((prev) => (prev === null ? prev : null));
        }

        if (dwellElapsed >= DWELL_MS) {
          phase = "flight";
          phaseStart = now;
          nextIdx = (currentIdx + 1) % labels.length;
          arcFlip = -arcFlip;
          p0 = getNodeCenter(currentIdx);
          p2 = getNodeCenter(nextIdx);
          p1 = computeControlPoint(p0, p2, arcFlip);
          trail.length = 0;
          trail.push({ x: p0.x, y: p0.y });
          lastSampleTime = now;
        }
      }

      if (cursorGroupRef.current) {
        cursorGroupRef.current.setAttribute(
          "transform",
          `translate(${pos.x.toFixed(2)}, ${pos.y.toFixed(2)})`
        );
        cursorGroupRef.current.setAttribute("opacity", "1");
      }

      if (dartScaleRef.current) {
        const [sx, sy] = computeSquash(now - squashStart);
        dartScaleRef.current.setAttribute(
          "transform",
          `scale(1.25) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`
        );
      }

      applyTrailToDom(trailRefs.current, trail, 1);
      applyRippleToDom(rippleRef.current, ripple, now);

      startLoop();
    };

    placeStatic();
    startLoop();

    return () => {
      unmounted = true;
      stopLoop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [labels.length, reducedMotion]);

  const positions = [
    "left-[8%] top-[16%]",
    "right-[8%] top-[14%]",
    "left-[12%] bottom-[16%]",
    "right-[10%] bottom-[18%]",
  ];

  return (
    <div
      ref={containerRef}
      className={`relative h-full min-h-[188px] w-full select-none overflow-hidden rounded-[10px] bg-[#090a0d] ${className}`}
      aria-label="Ghost Cursor autonomous flight demo"
    >
      {/* Subtle architectural dot field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.22) 0.75px, transparent 0.75px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Quiet ambient top highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.03] to-transparent"
      />

      {/* UI target nodes */}
      {labels.map((label, idx) => {
        const isActive = activeIndex === idx;
        const isPressed = pressedIndex === idx;
        const meta = DEFAULT_TARGET_META[idx % DEFAULT_TARGET_META.length];

        return (
          <div
            key={`${label}-${idx}`}
            ref={(el) => {
              nodeRefs.current[idx] = el;
            }}
            className={`absolute ${positions[idx % positions.length]} flex items-center gap-2 rounded-[8px] border px-2.5 py-1.5 backdrop-blur-md transition-all duration-200 ${
              isActive
                ? "border-white/25 bg-white/[0.075] shadow-[0_6px_18px_-6px_rgba(0,0,0,0.6)]"
                : "border-white/[0.09] bg-[#0d0d10]/85"
            } ${isPressed ? "scale-[0.96]" : "scale-100"}`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                isActive ? "bg-[#ff6161]" : "bg-white/25"
              }`}
            />
            <span className="flex flex-col leading-none">
              <span className="text-[11px] font-medium tracking-[-0.01em] text-[#f4f4f6]">
                {label}
              </span>
              <span className="mt-0.5 font-mono text-[9px] text-[#9c9c9d]/80">
                {meta}
              </span>
            </span>
          </div>
        );
      })}

      {/* SVG cursor, 8-point f^2 hairline trail, and single tight ripple ring */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          <filter
            id="q-demo-ghost-shadow"
            x="-60%"
            y="-60%"
            width="240%"
            height="240%"
          >
            <feDropShadow
              dx="0"
              dy="2.5"
              stdDeviation="2.4"
              floodColor="#000000"
              floodOpacity="0.6"
            />
          </filter>
        </defs>

        {reducedMotion && (
          <path
            ref={staticArcRef}
            fill="none"
            stroke={ACCENT}
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        )}

        {Array.from({ length: TRAIL_LEN - 1 }).map((_, idx) => (
          <line
            key={idx}
            ref={(el) => {
              trailRefs.current[idx] = el;
            }}
            stroke={ACCENT}
            strokeLinecap="round"
            strokeOpacity="0"
          />
        ))}

        <circle
          ref={rippleRef}
          cx="0"
          cy="0"
          r={RIPPLE_MIN_R}
          fill="none"
          stroke={ACCENT}
          strokeOpacity="0"
        />

        <g ref={cursorGroupRef} opacity="0">
          <g ref={dartScaleRef} filter="url(#q-demo-ghost-shadow)">
            <path
              d={ARROW_PATH}
              fill={CURSOR_FILL}
              stroke={CURSOR_RIM}
              strokeWidth="1.05"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default GhostCursorOverlay;
