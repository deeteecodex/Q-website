import Image from "next/image";
import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";
import { LiquidReveal } from "@/motion/LiquidReveal";
import { CreatorStrip } from "./CreatorStrip";
import { HERO_PREVIEW_ELEMENTS, SITE_CONFIG } from "./siteConfig";
import { UiaTreeOverlay } from "./UiaTreeOverlay";

interface HeroSectionProps {
  /** True when `public/media/hero-human.png` exists at build time. */
  hasHeroHuman: boolean;
  /** True when `public/media/hero-q-vision.png` exists at build time. */
  hasHeroQVision: boolean;
}

/**
 * Clean human-eye desktop preview aligned pixel-for-pixel with UiaTreeOverlay
 * using the shared `HERO_PREVIEW_ELEMENTS` geometry.
 */
function HeroDesktopPoster() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#090a0e]">
      {/* Subtle ambient Q aurora wash along top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[rgba(255,97,97,0.08)] via-[rgba(244,244,246,0.025)] to-transparent"
      />

      {/* Simulated floating StatusIsland pill */}
      <div className="absolute left-1/2 top-[4.5%] -translate-x-1/2">
        <div className="flex items-center gap-2 rounded-pill border border-q-border bg-[rgba(13,13,13,0.92)] px-3 py-1 shadow-glass-pill sm:gap-2.5 sm:px-4 sm:py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-q-accent sm:h-2 sm:w-2" aria-hidden="true" />
          <span className="whitespace-nowrap text-[10px] font-medium text-q-text sm:text-xs">
            Listening
          </span>
        </div>
      </div>

      {/* Clean smoked-glass window frame matching UiaTreeOverlay outline */}
      <div
        className="absolute overflow-hidden rounded-[10px] border border-q-border-hairline bg-[rgba(15,16,20,0.88)] shadow-glass-card"
        style={{ top: "16%", left: "6%", width: "88%", height: "74%" }}
      >
        {/* Subtle browser top chrome divider */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[21.5%] h-px bg-q-border-subtle"
        />
        {/* Subtle sidebar vertical divider */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[24%] top-[21.5%] w-px bg-q-border-subtle"
        />

        {/* Quiet window title controls */}
        <div
          aria-hidden="true"
          className="absolute left-[2.5%] top-[8.5%] flex items-center gap-1.5"
        >
          <span className="rounded-md bg-white/[0.08] px-2 py-0.5 text-[9px] font-medium text-q-text sm:px-2.5 sm:py-1 sm:text-[11px]">
            Overview
          </span>
          <span className="hidden px-2 py-1 text-[11px] text-q-muted md:inline">
            Notes
          </span>
        </div>

        {/* Quiet document heading lines inside main canvas */}
        <div
          aria-hidden="true"
          className="absolute left-[28.5%] right-[6%] top-[33%]"
        >
          <p className="text-xs font-medium tracking-tight text-q-text sm:text-lg">
            Local-first desktop control
          </p>
          <div className="mt-2 space-y-1.5 sm:mt-3 sm:space-y-2">
            <div className="h-1.5 w-[72%] rounded-full bg-white/[0.08] sm:h-2" />
            <div className="h-1.5 w-[52%] rounded-full bg-white/[0.05] sm:h-2" />
          </div>
        </div>
      </div>

      {/* Exact shared UI elements aligned 1:1 with UiaTreeOverlay */}
      {HERO_PREVIEW_ELEMENTS.map((el) => {
        const baseStyle = {
          top: `${el.top}%`,
          left: `${el.left}%`,
          width: `${el.width}%`,
          height: `${el.height}%`,
        };

        if (el.variant === "address") {
          return (
            <div
              key={el.id}
              style={baseStyle}
              className="absolute flex items-center rounded-[6px] border border-q-border-subtle bg-q-bg/80 px-2.5 font-mono text-[9px] text-q-muted sm:px-3 sm:text-[11px]"
            >
              <span className="truncate">{el.name}</span>
            </div>
          );
        }

        if (el.variant === "sidebar") {
          return (
            <div
              key={el.id}
              style={baseStyle}
              className="absolute flex items-center rounded-[6px] border border-white/[0.06] bg-white/[0.05] px-2 text-[9px] font-medium text-q-text sm:px-3 sm:text-xs"
            >
              <span className="truncate">{el.name}</span>
            </div>
          );
        }

        if (el.variant === "primary") {
          return (
            <div
              key={el.id}
              style={baseStyle}
              className="absolute flex items-center justify-center rounded-[6px] border border-[rgba(255,97,97,0.34)] bg-[rgba(255,97,97,0.14)] px-2 text-[9.5px] font-medium text-[#ffd5d5] sm:text-xs"
            >
              <span className="truncate">{el.name}</span>
            </div>
          );
        }

        return (
          <div
            key={el.id}
            style={baseStyle}
            className="absolute flex items-center justify-center rounded-[6px] border border-q-border-hairline bg-white/[0.05] px-2 text-[9.5px] font-medium text-q-text sm:text-xs"
          >
            <span className="truncate">{el.name}</span>
          </div>
        );
      })}

      {/* Minimal human-eye callout tags + gentle curved SVG arrows (desktop/tablet) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 562"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 hidden h-full w-full text-white/30 sm:block"
      >
        <path
          d="M 168 320 Q 154 306 150 290"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M 326 62 Q 332 84 344 103"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M 810 62 Q 810 83 810 103"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M 752 444 Q 742 434 732 424"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute hidden sm:block"
        style={{ top: "57%", left: "11%" }}
      >
        <span className="whitespace-nowrap rounded-pill border border-white/[0.1] bg-q-bg/85 px-2 py-0.5 text-[10px] text-q-muted">
          Sidebar item
        </span>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute hidden -translate-x-1/2 sm:block"
        style={{ top: "6.5%", left: "32.5%" }}
      >
        <span className="whitespace-nowrap rounded-pill border border-white/[0.1] bg-q-bg/85 px-2 py-0.5 text-[10px] text-q-muted">
          Address bar
        </span>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute hidden -translate-x-1/2 sm:block"
        style={{ top: "6.5%", left: "81%" }}
      >
        <span className="whitespace-nowrap rounded-pill border border-white/[0.1] bg-q-bg/85 px-2 py-0.5 text-[10px] text-q-muted">
          New note button
        </span>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute hidden -translate-x-1/2 sm:block"
        style={{ top: "79%", left: "77%" }}
      >
        <span className="whitespace-nowrap rounded-pill border border-white/[0.1] bg-q-bg/85 px-2 py-0.5 text-[10px] text-q-muted">
          Primary action
        </span>
      </div>
    </div>
  );
}

export function HeroSection({ hasHeroHuman, hasHeroQVision }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36"
    >
      {/* Minimal single-line creator strip */}
      <CreatorStrip />

      {/* Subtle eyebrow badge */}
      <span className="glass-badge mb-6">
        <ShieldCheck className="h-3.5 w-3.5 text-q-accent" aria-hidden="true" />
        <span>Open source · Windows 11 · Zero screen streaming</span>
      </span>

      {/* Primary display headline */}
      <h1 className="text-glass-gradient max-w-4xl text-center text-4xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-6xl lg:text-[64px]">
        <span className="rounded-[6px] bg-[rgba(255,97,97,0.28)] px-1.5 pb-[0.04em] text-white [-webkit-text-fill-color:#ffffff] box-decoration-clone">
          Desktop intelligence
        </span>{" "}
        that reads text, not your screen.
      </h1>

      {/* Exact one-line pitch */}
      <p className="mt-6 max-w-2xl text-center text-base leading-relaxed text-q-muted sm:text-lg">
        {SITE_CONFIG.pitch}
      </p>

      {/* Primary & secondary CTAs */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href={SITE_CONFIG.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-button-primary px-5 py-2.5 text-sm font-medium"
        >
          <span>View on GitHub</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href="#demo"
          className="glass-button px-5 py-2.5 text-sm font-medium"
        >
          <span>Watch Demo</span>
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Main 4K-ready two-layer reveal slot (human view <-> Q UIA vision) */}
      <div id="demo" className="mt-12 w-full scroll-mt-28 sm:mt-16">
        <div className="glass-panel aurora-edge relative p-1.5 sm:p-2">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-q-border-subtle bg-q-bg sm:aspect-[16/9]">
            <LiquidReveal
              revealLayer={<UiaTreeOverlay hasHeroQVision={hasHeroQVision} />}
              baseSrc={hasHeroHuman ? "/media/hero-human.png" : undefined}
              revealSrc={hasHeroQVision ? "/media/hero-q-vision.png" : undefined}
              radius={148}
              className="h-full w-full"
            >
              {hasHeroHuman ? (
                <div className="relative h-full w-full bg-[#090a0e]">
                  <Image
                    src="/media/hero-human.png"
                    alt="Clean Windows 11 desktop view as seen by a human"
                    fill
                    unoptimized
                    priority
                    sizes="(max-width: 1152px) 100vw, 1152px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <HeroDesktopPoster />
              )}
            </LiquidReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
