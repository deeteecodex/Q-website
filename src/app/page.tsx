import fs from "node:fs";
import path from "node:path";
import { ArchitectureStrip } from "@/components/ArchitectureStrip";
import { FeatureGrid } from "@/components/FeatureGrid";
import { FeatureShowcases } from "@/components/FeatureShowcases";
import { FooterCTA } from "@/components/FooterCTA";
import { HeroSection } from "@/components/HeroSection";
import { NavIsland } from "@/components/NavIsland";
import { PrivacyTable } from "@/components/PrivacyTable";
import { ClickPathReveal } from "@/motion/ClickPathReveal";
import { GenieScroll } from "@/motion/GenieScroll";
import { GhostCursorOverlay } from "@/motion/GhostCursor";
import { SectionReveal } from "@/motion/SectionReveal";

function hasPublicMedia(relativePath: string): boolean {
  const fullPath = path.join(process.cwd(), "public", "media", relativePath);
  return fs.existsSync(fullPath);
}

export default function HomePage() {
  const hasHeroHuman = hasPublicMedia("hero-human.png");
  const hasHeroQVision = hasPublicMedia("hero-q-vision.png");

  return (
    <>
      <ClickPathReveal className="relative min-h-screen bg-q-bg text-q-text">
        {/* Subtle fixed ambient aurora wash — calm, restrained, zero clutter */}
        <div
          aria-hidden="true"
          className="aurora-wash animate-aurora-breathe pointer-events-none fixed inset-x-0 top-0 -z-10 h-[760px]"
        />

        <NavIsland />

        <GenieScroll>
          <main className="relative">
            <SectionReveal immediate>
              <HeroSection
                hasHeroHuman={hasHeroHuman}
                hasHeroQVision={hasHeroQVision}
              />
            </SectionReveal>
            <div className="glass-divider mx-auto max-w-5xl" aria-hidden="true" />
            <FeatureGrid />
            <FeatureShowcases />
            <div className="glass-divider mx-auto max-w-5xl" aria-hidden="true" />
            <SectionReveal>
              <PrivacyTable />
            </SectionReveal>
            <div className="glass-divider mx-auto max-w-5xl" aria-hidden="true" />
            <SectionReveal>
              <ArchitectureStrip />
            </SectionReveal>
          </main>

          <SectionReveal>
            <FooterCTA />
          </SectionReveal>
        </GenieScroll>
      </ClickPathReveal>

      {/* Kept outside ClickPathReveal so the custom cursor is never clipped */}
      <GhostCursorOverlay enabled />
    </>
  );
}
