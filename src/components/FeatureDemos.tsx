import {
  ArrowLeft,
  Calendar,
  CircleDot,
  ClipboardList,
  Cloud,
  KeyRound,
  Mail,
  Mic,
  Monitor,
  Music2,
  Pause,
  Search,
  Timer,
  X,
} from "lucide-react";
import type { ReactNode } from "react";

function SpotifyMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="currentColor" />
      <g stroke="#101510" strokeLinecap="round">
        <path d="M10 18c9-3 20-2.6 28 2.4" strokeWidth="4" />
        <path d="M12.7 25c7.7-2.4 16.5-1.7 23 2.2" strokeWidth="3.3" />
        <path d="M15 31.4c6-1.8 12.7-1.3 18 1.8" strokeWidth="2.8" />
      </g>
    </svg>
  );
}

function DesktopDemo({
  className,
  label,
  children,
}: {
  className: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className={`q-demo ${className}`} role="img" aria-label={label}>
      <div className="q-demo-wallpaper" aria-hidden="true" />
      <div className="q-demo-content" aria-hidden="true">{children}</div>
    </div>
  );
}

function Waveform() {
  return (
    <span className="q-demo-waveform">
      {Array.from({ length: 7 }, (_, index) => <i key={index} />)}
    </span>
  );
}

function DemoIsland({ command, reply }: { command?: string; reply?: string }) {
  return (
    <div className={`q-demo-island${command ? " q-demo-island-dialog" : ""}`}>
      <div className="q-demo-island-header">
        <div className="q-demo-status">
          <span className="q-demo-status-ready"><span className="q-demo-ready-dot" />Ready</span>
          {command && (
            <>
              <span className="q-demo-status-listening"><Waveform />Listening</span>
              <span className="q-demo-status-thinking"><span className="q-demo-thinking-dot" />Thinking</span>
              <span className="q-demo-status-speaking"><Waveform />Speaking</span>
            </>
          )}
        </div>
        <span className="q-demo-island-controls">
          <span><Mic /></span>
          <span><CircleDot /></span>
          <span><Pause /></span>
        </span>
      </div>
      {command && (
        <div className="q-demo-transcript">
          <p>{command}</p>
          {reply && <p className="q-demo-reply">{reply}</p>}
        </div>
      )}
    </div>
  );
}

function DemoCursor({ className }: { className: string }) {
  return (
    <svg className={`q-demo-cursor ${className}`} viewBox="-1.5 -1.5 16 18" aria-hidden="true">
      {/* Same tip-aligned dart geometry as Arthur/ghost_cursor.py. */}
      <path d="M0 0 1.8 15 5.8 10.6 12 10.2Z" fill="#121216" stroke="#ffffff" strokeOpacity=".92" strokeWidth="1.05" strokeLinejoin="round" />
    </svg>
  );
}

export function EyesHandsDemo() {
  return (
    <DesktopDemo
      className="q-eyes-demo"
      label="Illustration: Q listens to a command, opens Spotify with its Ghost Cursor, and searches for Eminem."
    >
      <DemoIsland command="Open Spotify and search Eminem." reply="Opening Spotify." />

      <div className="q-spotify-launch">
        <SpotifyMark className="q-spotify-launch-mark" />
        <span>Spotify</span>
      </div>

      <div className="q-search-window">
        <div className="q-search-window-header">
          <SpotifyMark className="q-search-brand" />
          <span>Spotify</span>
          <span className="q-search-window-close"><X /></span>
        </div>
        <div className="q-search-field">
          <Search />
          <div className="q-search-words">
            <span className="q-search-placeholder">Search</span>
            <span className="q-search-query">Eminem</span>
          </div>
        </div>
        <div className="q-search-result">
          <span className="q-search-avatar"><Music2 /></span>
          <div><strong>Eminem</strong><small>Artist</small></div>
        </div>
      </div>

      <span className="q-demo-click-ring q-spotify-click" />
      <span className="q-demo-click-ring q-search-click" />
      <DemoCursor className="q-eyes-cursor" />
    </DesktopDemo>
  );
}

function Countdown() {
  return (
    <span className="q-demo-countdown">
      <span className="q-demo-countdown-strip">
        {Array.from({ length: 31 }, (_, index) => (
          <span key={index}>00:{String(30 - index).padStart(2, "0")}</span>
        ))}
      </span>
    </span>
  );
}

export function IslandMitosisDemo() {
  return (
    <DesktopDemo
      className="q-mitosis-demo"
      label="Illustration: Q listens to a 30-second timer request, splits off a timer pill, counts down, and merges the pill back. The countdown is condensed for the preview."
    >
      <DemoIsland command="Set a timer for 30 seconds." reply="Timer set." />

      {/* Liquid neck connects both rounded surfaces only during the split and merge. */}
      <svg className="q-mitosis-neck" viewBox="0 0 48 40" preserveAspectRatio="none">
        <path d="M0 1 C14 15 34 15 48 1 L48 39 C34 25 14 25 0 39Z" fill="#171113" stroke="#8b4548" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="q-mitosis-droplet" />

      <div className="q-mitosis-pill">
        <div className="q-mitosis-pill-content"><Timer /><Countdown /></div>
      </div>
    </DesktopDemo>
  );
}

const dockApps = [
  { label: "Spotify", tone: "spotify", icon: <SpotifyMark /> },
  { label: "Gmail", tone: "gmail", icon: <Mail /> },
  { label: "GCal", tone: "gcal", icon: <Calendar /> },
  { label: "CTA", tone: "cta", icon: <ClipboardList /> },
  { label: "Keys", tone: "keys", icon: <KeyRound /> },
];

export function DockDemo() {
  return (
    <DesktopDemo
      className="q-dock-demo"
      label="Illustration: holding Left Shift reveals the pull-lip behind Q's island; clicking it opens Dock v2 with Spotify, Gmail, GCal, CTA, and Keys."
    >
      <span className="q-dock-pull-lip"><i /><i /></span>

      <div className="q-dock-sheet">
        <div className="q-dock-top-row">
          <span className="q-dock-paused">Paused</span>
          <span className="q-dock-close"><X /></span>
        </div>
        <div className="q-dock-controls">
          <span>Hands</span><span>Voice</span><span className="q-dock-menu"><i /><i /><i />Menu</span>
        </div>
        <div className="q-dock-apps">
          {dockApps.map(({ label, tone, icon }) => (
            <div className={`q-dock-app q-dock-app-${tone}`} key={label}>
              {icon}<span>{label}</span>
            </div>
          ))}
        </div>
        <span className="q-dock-grab-bar" />
      </div>

      <DemoIsland />
      <kbd className="q-dock-shift-key">Left Shift</kbd>
      <span className="q-demo-click-ring q-dock-click" />
      <DemoCursor className="q-dock-cursor" />
    </DesktopDemo>
  );
}

export function ModelConfigDemo() {
  return (
    <DesktopDemo
      className="q-config-demo"
      label="Q's Dock Config menu with its LLM Engine setting. Choose OpenAI for a cloud model, or Local for models through Ollama or LM Studio."
    >
      <div className="q-dock-sheet q-config-sheet">
        <div className="q-dock-top-row q-config-top-row">
          <span className="q-dock-paused">Ready</span>
          <span className="q-config-greeting">Good Afternoon.</span>
          <span className="q-dock-close"><X /></span>
        </div>

        <div className="q-config-navigation">
          <span className="q-config-back"><ArrowLeft /></span>
          <div className="q-config-tabs">
            <span>Chat</span><span>Debug</span><span className="q-config-tab-active">Config</span>
          </div>
        </div>

        <div className="q-config-settings">
          <div className="q-config-setting"><span>Pull-Lip Season Effect</span><span className="q-config-setting-value">Auto</span></div>
          <div className="q-config-setting"><span>Event &amp; Task Notifications</span><span className="q-config-setting-value q-config-setting-on">On</span></div>

          <div className="q-config-engine">
            <div className="q-config-engine-heading">
              <span>LLM Engine</span>
              <span className="q-config-engine-toggle"><span className="q-config-mode-active">OpenAI</span><span>Local</span></span>
            </div>
            <div className="q-config-models">
              <div><Cloud /><span><strong>Cloud</strong><small>OpenAI API</small></span></div>
              <div><Monitor /><span><strong>Local</strong><small>Ollama / LM Studio</small></span></div>
            </div>
          </div>
        </div>

        <span className="q-dock-grab-bar" />
      </div>
    </DesktopDemo>
  );
}
