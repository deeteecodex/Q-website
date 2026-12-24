import type { ReactNode } from "react";
import { GenieCard } from "@/motion/GenieCard";
import { DockDemo, EyesHandsDemo, IslandMitosisDemo, ModelConfigDemo } from "./FeatureDemos";

interface FeatureCardProps {
  index: number;
  title: string;
  description: string;
  children: ReactNode;
}

function FeatureCard({ index, title, description, children }: FeatureCardProps) {
  return (
    <GenieCard index={index} className="h-full">
      <article className="glass-card flex h-full flex-col p-4 sm:p-5">
        <div className="glass-inset aspect-[16/10] w-full overflow-hidden">
          {children}
        </div>
        <div className="mt-4 flex-1">
          <h3 className="text-base font-medium text-q-text sm:text-lg">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-q-muted">{description}</p>
        </div>
      </article>
    </GenieCard>
  );
}

export function FeatureGrid() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-10 max-w-2xl">
        <h2
          id="features-heading"
          className="text-2xl font-medium tracking-tight text-q-text sm:text-4xl"
        >
          Q in action
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        <FeatureCard
          index={0}
          title="Eyes & Hands"
          description="Ask Q to open an app, search, click, or type. Its Ghost Cursor shows you where it's working."
        >
          <EyesHandsDemo />
        </FeatureCard>

        <FeatureCard
          index={1}
          title="Dynamic Island & Mitosis Split Pill"
          description="Speak to Q right from the Island. Timers split off into their own pill and merge back when dismissed."
        >
          <IslandMitosisDemo />
        </FeatureCard>

        <FeatureCard
          index={2}
          title="Dock v2"
          description="Hold Left Shift on your desktop and open the Dock to access Spotify, Gmail, Calendar, Clipboard to Action, and Keys."
        >
          <DockDemo />
        </FeatureCard>

        <FeatureCard
          index={3}
          title="Local or cloud models"
          description="Choose a local model through Ollama or LM Studio, or connect your own cloud API. Switch without restarting Q."
        >
          <ModelConfigDemo />
        </FeatureCard>
      </div>
    </section>
  );
}
