import {
  Calendar,
  Cpu,
  Download,
  KeyRound,
  Mail,
  Music2,
  Pause,
  Search,
  Timer,
  X,
} from "lucide-react";
import { GenieCard } from "@/motion/GenieCard";
import { GhostCursorDemo } from "@/motion/GhostCursor";
import { MediaPlaceholder } from "./MediaPlaceholder";
import { DOCK_PANELS, LOCAL_PROVIDERS } from "./siteConfig";

interface FeatureGridProps {
  mediaAvailability: {
    loop1: boolean;
    loop2: boolean;
    loop3: boolean;
  };
}

function IslandAndTimerPoster() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-between bg-[#090a0e] p-4">
      <div className="flex w-full items-center justify-between font-mono text-[10px] text-q-subtle">
        <span>island.py · split_pill.py</span>
        <span>60 Hz spring</span>
      </div>

      {/* StatusIsland + detached mitosis Split Pill mockup */}
      <div className="flex w-full flex-col items-center gap-4 py-4">
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Main StatusIsland pill */}
          <div className="flex items-center gap-2.5 rounded-pill border border-q-border bg-[rgba(13,13,13,0.95)] px-4 py-2 shadow-glass-pill">
            <span className="h-2 w-2 rounded-full bg-q-accent" aria-hidden="true" />
            <span className="text-xs font-medium text-q-text">Speaking</span>
            <span className="flex items-center gap-0.5" aria-hidden="true">
              <span className="h-2 w-0.5 rounded-full bg-q-accent-soft/80" />
              <span className="h-3.5 w-0.5 rounded-full bg-q-accent-soft" />
              <span className="h-2.5 w-0.5 rounded-full bg-q-accent-soft/75" />
            </span>
          </div>

          {/* Subtle mitosis bridge */}
          <span
            aria-hidden="true"
            className="h-px w-3 bg-gradient-to-r from-q-border-strong to-q-warning/60"
          />

          {/* Detached Split Pill timer */}
          <div className="flex items-center gap-2 rounded-pill border border-[rgba(255,197,51,0.36)] bg-[rgba(13,13,13,0.95)] px-3.5 py-2 shadow-[0_0_24px_-8px_rgba(255,197,51,0.28)]">
            <Timer className="h-3.5 w-3.5 text-q-warning" aria-hidden="true" />
            <span className="font-mono text-xs font-medium tabular-nums text-q-text">
              04:32
            </span>
            <span className="hidden items-center gap-1 border-l border-q-border-subtle pl-2 text-q-muted sm:flex">
              <Pause className="h-3 w-3" aria-hidden="true" />
              <X className="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
        </div>

        <code className="rounded-md border border-q-border-subtle bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-q-muted">
          /timer 5m Tea · pause · resume · stop
        </code>
      </div>

      <div className="flex w-full items-center justify-between font-mono text-[10px] text-q-muted">
        <span>Welcome 50px · Normal 34–40px</span>
        <span className="text-q-warning">timer_done chime</span>
      </div>
    </div>
  );
}

const PANEL_ICONS = [Music2, Mail, Calendar, Download, KeyRound] as const;

function DockV2Poster() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#090a0e] p-4">
      <div className="flex items-center justify-between font-mono text-[10px] text-q-subtle">
        <span>text_feed.py — Dock v2</span>
        <span>3+2 panels</span>
      </div>

      <div className="grid grid-cols-1 gap-1.5 py-2 sm:grid-cols-2">
        {DOCK_PANELS.map((panel, index) => {
          const Icon = PANEL_ICONS[index] ?? Cpu;
          return (
            <div
              key={panel.name}
              className={`flex items-start gap-2.5 rounded-lg border border-q-border-subtle bg-white/[0.025] px-2.5 py-2 ${
                index === 4 ? "sm:col-span-2" : ""
              }`}
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-q-border-hairline bg-q-bg text-q-text">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-q-text">{panel.name}</p>
                <p className="truncate text-[10px] text-q-muted">{panel.detail}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-q-muted">
        <span>+ Embedded Debug PowerShell</span>
        <span>Left Shift pull-lip</span>
      </div>
    </div>
  );
}

function LlmBackendPoster() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#090a0e] p-4">
      <div className="flex items-center justify-between font-mono text-[10px] text-q-subtle">
        <span>llm_backend.py</span>
        <span className="text-q-success">hot-swap · no restart</span>
      </div>

      <div className="space-y-3 py-2">
        {/* OpenAI / Local toggle mirroring Dock Config */}
        <div className="flex items-center justify-between rounded-lg border border-q-border-hairline bg-white/[0.025] p-2">
          <span className="pl-1 text-xs font-medium text-q-text">LLM Engine</span>
          <div className="flex items-center gap-1 rounded-md border border-q-border-subtle bg-q-bg p-0.5 text-[11px]">
            <span className="rounded px-2.5 py-1 text-q-muted">OpenAI</span>
            <span className="rounded bg-white/[0.1] px-2.5 py-1 font-medium text-q-text">
              Local
            </span>
          </div>
        </div>

        {/* Provider chips */}
        <div className="flex flex-wrap gap-1.5">
          {LOCAL_PROVIDERS.map((provider, i) => (
            <span
              key={provider}
              className={`rounded-pill border px-2.5 py-1 font-mono text-[10px] ${
                i === 0
                  ? "border-[rgba(255,97,97,0.38)] bg-[rgba(255,97,97,0.12)] text-[#ffd5d5]"
                  : "border-q-border-subtle bg-white/[0.02] text-q-muted"
              }`}
            >
              {provider}
            </span>
          ))}
        </div>

        {/* Local search row */}
        <div className="flex items-center justify-between rounded-lg border border-q-border-subtle bg-white/[0.02] px-3 py-2">
          <span className="flex items-center gap-2 text-[11px] text-q-text">
            <Search className="h-3.5 w-3.5 text-q-muted" aria-hidden="true" />
            <span>tools/local_search.py</span>
          </span>
          <span className="font-mono text-[10px] text-q-muted">
            SearXNG / DDG Lite
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-q-muted">
        <span>gpt-6-luna / gpt-6.1-terra router</span>
        <span>0 extra deps</span>
      </div>
    </div>
  );
}

export function FeatureGrid({ mediaAvailability }: FeatureGridProps) {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-10 max-w-2xl">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.14em] text-q-muted">
          Core Surface
        </p>
        <h2
          id="features-heading"
          className="text-2xl font-medium tracking-tight text-q-text sm:text-4xl"
        >
          Built as a{" "}
          <span className="rounded-[6px] bg-[rgba(255,97,97,0.28)] px-1.5 pb-[0.04em] text-white box-decoration-clone">
            daily-driver
          </span>{" "}
          Windows overlay
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-q-muted sm:text-base">
          Ambient when idle, responsive on hotkey. Every module mirrors how Q
          actually behaves on desktop.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {/* Card 1: Eyes & Hands */}
        <GenieCard index={0} className="h-full">
          <article className="glass-card flex h-full flex-col p-4 sm:p-5">
            <div className="glass-inset aspect-[16/10] w-full overflow-hidden">
              <MediaPlaceholder
                src="/media/loop-1.mp4"
                hasVideo={mediaAvailability.loop1}
                label="Eyes and Hands Ghost Cursor flight loop"
                className="h-full w-full"
                poster={
                  <GhostCursorDemo
                    className="h-full w-full rounded-none"
                    targetLabels={[
                      "Open Spotify",
                      "Search notes",
                      "Draft reply",
                      "Confirm click",
                    ]}
                  />
                }
              />
            </div>
            <div className="mt-4 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-medium text-q-text sm:text-lg">
                  Eyes &amp; Hands
                </h3>
                <span className="font-mono text-[11px] text-q-subtle">
                  eyes.py
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-q-muted">
                Reads visible UIA element text (id, type, name only), launches
                apps through a dynamic 147-app Start Menu scanner, and flies the
                Ghost Cursor along a curved Bezier path with live bounds checks.
              </p>
            </div>
          </article>
        </GenieCard>

        {/* Card 2: Dynamic Island & Mitosis Split Pill */}
        <GenieCard index={1} className="h-full">
          <article className="glass-card flex h-full flex-col p-4 sm:p-5">
            <div className="glass-inset aspect-[16/10] w-full overflow-hidden">
              <MediaPlaceholder
                src="/media/loop-2.mp4"
                hasVideo={mediaAvailability.loop2}
                label="Dynamic Island and mitosis Split Pill timer preview"
                className="h-full w-full"
                poster={<IslandAndTimerPoster />}
              />
            </div>
            <div className="mt-4 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-medium text-q-text sm:text-lg">
                  Dynamic Island &amp; Mitosis Split Pill
                </h3>
                <span className="font-mono text-[11px] text-q-subtle">
                  split_pill.py
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-q-muted">
                60 Hz damped springs drive Q&apos;s click-through StatusIsland.
                Run <code className="text-xs text-q-text">/timer</code> to detach
                a companion Split Pill matched to the island&apos;s exact height,
                complete with hover controls and a double glass chime.
              </p>
            </div>
          </article>
        </GenieCard>

        {/* Card 3: Dock v2 */}
        <GenieCard index={2} className="h-full">
          <article className="glass-card flex h-full flex-col p-4 sm:p-5">
            <div className="glass-inset aspect-[16/10] w-full overflow-hidden">
              <MediaPlaceholder
                src="/media/loop-3.mp4"
                hasVideo={mediaAvailability.loop3}
                label="Dock v2 modular desktop panels preview"
                className="h-full w-full"
                poster={<DockV2Poster />}
              />
            </div>
            <div className="mt-4 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-medium text-q-text sm:text-lg">
                  Dock v2
                </h3>
                <span className="font-mono text-[11px] text-q-subtle">
                  text_feed.py
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-q-muted">
                Five reorderable smoked-glass panels—Spotify, Gmail, GCal &amp;
                Tasks, CTA (Clipboard to Action), and Keys (.env vault)—plus an
                embedded Debug PowerShell pane.
              </p>
            </div>
          </article>
        </GenieCard>

        {/* Card 4: Swappable llm_backend.py */}
        <GenieCard index={3} className="h-full">
          <article className="glass-card flex h-full flex-col p-4 sm:p-5">
            <div className="glass-inset aspect-[16/10] w-full overflow-hidden">
              <LlmBackendPoster />
            </div>
            <div className="mt-4 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-medium text-q-text sm:text-lg">
                  Swappable llm_backend.py
                </h3>
                <span className="font-mono text-[11px] text-q-subtle">
                  Config
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-q-muted">
                Auto-discovers local Ollama and LM Studio models or routes through
                vLLM, Groq, OpenRouter, or OpenAI hybrid reasoning—with
                zero-dependency SearXNG / DuckDuckGo Lite local web search.
              </p>
            </div>
          </article>
        </GenieCard>
      </div>
    </section>
  );
}
