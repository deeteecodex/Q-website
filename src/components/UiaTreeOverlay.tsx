import Image from "next/image";
import { HERO_PREVIEW_ELEMENTS } from "./siteConfig";

interface UiaTreeOverlayProps {
  /** True when `public/media/hero-q-vision.png` exists at build time. */
  hasHeroQVision?: boolean;
}

/**
 * Q-vision reveal layer aligned 1:1 with the human desktop preview.
 * Automatically displays `public/media/hero-q-vision.png` when provided;
 * otherwise renders crisp UIA bounding outlines, type, and coords only.
 */
export function UiaTreeOverlay({ hasHeroQVision = false }: UiaTreeOverlayProps) {
  if (hasHeroQVision) {
    return (
      <div className="relative h-full w-full bg-[#06070a]">
        <Image
          src="/media/hero-q-vision.png"
          alt="Q UIA bounding boxes and structured element metadata view"
          fill
          unoptimized
          priority
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#06070a]">
      {/* Quiet structural blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Quiet corner status tag */}
      <div className="absolute left-[6%] top-[5.5%] flex items-center gap-2 font-mono text-[10px] text-q-muted sm:text-[11px]">
        <span className="text-q-text">eyes.py</span>
        <span className="text-q-subtle">·</span>
        <span>UIA bounds · 0 pixels</span>
      </div>

      {/* Ghost window outline matching HeroDesktopPoster window frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-[10px] border border-dashed border-white/[0.16]"
        style={{ top: "16%", left: "6%", width: "88%", height: "74%" }}
      />

      {/* Exact pixel-for-pixel bounding outlines shared with HeroDesktopPoster */}
      {HERO_PREVIEW_ELEMENTS.map((el) => {
        const isPrimary = el.variant === "primary";
        const accentBorder = isPrimary
          ? "border-q-accent/70 bg-q-accent/[0.06]"
          : "border-white/35 bg-white/[0.025]";
        const cornerColor = isPrimary ? "border-q-accent" : "border-white/70";
        const typeColor = isPrimary ? "text-q-accent-soft" : "text-q-success";

        return (
          <div
            key={el.id}
            style={{
              top: `${el.top}%`,
              left: `${el.left}%`,
              width: `${el.width}%`,
              height: `${el.height}%`,
            }}
            className={`absolute rounded-[6px] border ${accentBorder}`}
          >
            {/* Minimal precision corner ticks */}
            <span
              aria-hidden="true"
              className={`absolute -left-px -top-px h-2 w-2 border-l border-t ${cornerColor}`}
            />
            <span
              aria-hidden="true"
              className={`absolute -right-px -top-px h-2 w-2 border-r border-t ${cornerColor}`}
            />
            <span
              aria-hidden="true"
              className={`absolute -bottom-px -left-px h-2 w-2 border-b border-l ${cornerColor}`}
            />
            <span
              aria-hidden="true"
              className={`absolute -bottom-px -right-px h-2 w-2 border-b border-r ${cornerColor}`}
            />

            {/* Type label floating cleanly above the bounding box */}
            <span
              className={`absolute -top-5 left-0 whitespace-nowrap font-mono text-[9.5px] font-medium sm:text-[10.5px] ${typeColor}`}
            >
              {el.type}
            </span>

            {/* Coordinates centered cleanly inside the bounding box */}
            <span className="flex h-full w-full items-center justify-center px-1.5 font-mono text-[8.5px] text-q-text/90 sm:text-[10.5px]">
              <span className="truncate">{el.coords}</span>
            </span>
          </div>
        );
      })}

      {/* Bottom coordinate summary */}
      <div className="absolute bottom-[3.5%] right-[6%] font-mono text-[10px] text-q-muted sm:text-[11px]">
        <span className="text-q-success">video stream: off</span>
      </div>
    </div>
  );
}
