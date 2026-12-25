"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";

const recordingSrc = "/media/hero-demo.mp4";
const views = ["Interactive preview", "Screen recording"] as const;
type View = 0 | 1;

export function HeroDemo({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View>(0);
  const [unavailable, setUnavailable] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const swipeStart = useRef<{ id: number; x: number; y: number } | null>(null);

  function selectView(next: View) {
    if (next === view) return;
    setView(next);
    const video = videoRef.current;
    if (!video) return;

    if (next === 0) {
      video.pause();
      return;
    }

    if (video.error) {
      setUnavailable(false);
      video.load();
    }
    video.muted = true;
    void video.play().catch(() => {
      if (video.error) setUnavailable(true);
    });
  }

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    swipeStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function finishSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = swipeStart.current;
    if (start?.id !== event.pointerId) return;
    swipeStart.current = null;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
    selectView(dx < 0 ? 1 : 0);
  }

  const layer = "absolute inset-0 isolate transition-opacity duration-300 ease-out motion-reduce:transition-none";

  return (
    <div id="demo" className="mt-12 w-full scroll-mt-28 sm:mt-16">
      <div className="glass-panel aurora-edge relative p-1.5 sm:p-2">
        <div
          className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-q-border-subtle bg-q-bg [touch-action:pan-y_pinch-zoom] sm:aspect-[16/9]"
          onPointerDown={startSwipe}
          onPointerUp={finishSwipe}
          onPointerCancel={() => { swipeStart.current = null; }}
        >
          <div
            id="hero-preview-panel"
            inert={view !== 0}
            className={`${layer} ${view === 0 ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            {children}
          </div>
          <div
            id="hero-recording-panel"
            inert={view !== 1}
            className={`${layer} bg-q-bg ${view === 1 ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <video
              ref={videoRef}
              aria-label="Q screen recording"
              className="h-full w-full object-contain"
              src={recordingSrc}
              preload="none"
              muted
              playsInline
              controls={view === 1 && !unavailable}
              onError={() => setUnavailable(true)}
            />
            {unavailable && (
              <p role="status" className="absolute inset-0 grid place-items-center bg-q-bg p-6 text-center text-sm text-q-muted">
                Screen recording coming soon.
              </p>
            )}
          </div>
        </div>
      </div>
      <div role="group" aria-label="Demo view" className="mt-1 flex justify-center">
        {views.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            aria-pressed={view === index}
            aria-controls={index === 0 ? "hero-preview-panel" : "hero-recording-panel"}
            title={label}
            onClick={() => selectView(index === 0 ? 0 : 1)}
            className="group grid size-11 place-items-center rounded-full"
          >
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-white/35 transition-all group-hover:bg-white/75 group-aria-pressed:scale-125 group-aria-pressed:bg-q-accent group-aria-pressed:shadow-[0_0_12px_var(--q-accent-glow)] motion-reduce:transition-none"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
