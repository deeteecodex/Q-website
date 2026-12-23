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
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.14em] text-q-muted">
            Architecture
          </p>
          <h2
            id="architecture-heading"
            className="text-2xl font-medium tracking-tight text-q-text sm:text-3xl"
          >
            Minimal pipeline,{" "}
            <span className="rounded-[6px] bg-[rgba(255,97,97,0.28)] px-1.5 pb-[0.04em] text-white box-decoration-clone">
              local by default
            </span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-q-muted">
          Every allow-list, permission gate, and confirmation rule runs in
          readable Python you own.
        </p>
      </div>

      <div className="glass-panel p-4 sm:p-6">
        <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:gap-2">
          {ARCHITECTURE_STEPS.map((item, idx) => (
            <Fragment key={item.id}>
              <div className="glass-inset flex flex-1 flex-col justify-between gap-2.5 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-q-accent-soft">
                    {item.step}
                  </span>
                  <span className="truncate font-mono text-[10px] text-q-subtle">
                    {item.module}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-q-text">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-q-muted">
                    {item.detail}
                  </p>
                </div>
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

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-q-border-subtle pt-4 text-xs text-q-muted">
          <span>
            Permission gates in Python:{" "}
            <code className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[11px] text-q-text">
              read
            </code>{" "}
            <code className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[11px] text-q-text">
              safe
            </code>{" "}
            <code className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[11px] text-q-text">
              risky
            </code>
          </span>
          <span className="font-mono text-[11px] text-q-subtle">
            mss screenshots in memory only when asked · store=False
          </span>
        </div>
      </div>
    </section>
  );
}
