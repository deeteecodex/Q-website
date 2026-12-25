import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import { ARCHITECTURE_STEPS } from "./siteConfig";

export function ArchitectureStrip() {
  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6 sm:py-24"
    >
      <h2
        id="architecture-heading"
        className="mb-6 text-2xl font-medium tracking-tight text-q-text sm:text-3xl"
      >
        How Q works
      </h2>

      <div className="glass-panel p-4 sm:p-6">
        <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:gap-2">
          {ARCHITECTURE_STEPS.map((item, idx) => (
            <Fragment key={item.id}>
              <div className="glass-inset flex-1 p-4">
                <h3 className="text-sm font-medium text-q-text">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-q-muted">
                  {item.detail}
                </p>
              </div>

              {idx < ARCHITECTURE_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center py-0.5 text-q-subtle lg:px-1"
                >
                  <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
