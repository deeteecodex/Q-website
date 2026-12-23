// Central site configuration — update GITHUB_REPO_URL before publishing.
export const SITE_CONFIG = {
  brand: "Q",
  tagline: "Omni-Desktop Voice Assistant for Windows 11",
  pitch:
    "The open-source, Windows-first desktop assistant that controls your PC via UIA text instead of streaming your screen—bring your own local Ollama model or cloud API.",
  // Placeholder repository URL: swap with your published GitHub URL.
  githubUrl: "https://github.com/deeteecodex/Q",
  cloneCommand: "git clone https://github.com/deeteecodex/Q.git",
  licenseLabel: "MIT License",
  copyrightLine: "Copyright (c) 2026 Q",
} as const;

export const CREATOR_INFO = {
  credit: "Built by Dwij Tiwari",
  bio: "Solo builder crafting local-first desktop software.",
  githubUrl: SITE_CONFIG.githubUrl,
  xUrl: "https://x.com/DwijWarrior",
  xHandle: "@DwijWarrior",
  instagramUrl: "https://instagram.com/deetee08_",
  instagramHandle: "@deetee08_",
  email: "tiwarientbusiness@gmail.com",
  emailHref: "mailto:tiwarientbusiness@gmail.com",
} as const;

export interface HeroPreviewElement {
  id: string;
  type: "ComboBox" | "Button" | "ListItem";
  name: string;
  humanCallout: string;
  coords: string;
  /** Exact percentage geometry shared by human desktop layer & Q UIA layer */
  top: number;
  left: number;
  width: number;
  height: number;
  variant: "address" | "primary" | "secondary" | "sidebar";
}

// Single source of truth so human-eye controls and UIA bounding boxes align 1:1.
export const HERO_PREVIEW_ELEMENTS: HeroPreviewElement[] = [
  {
    id: "e_01",
    type: "ComboBox",
    name: "brave://research-notes",
    humanCallout: "Address bar",
    coords: "[346, 137, 870, 209]",
    top: 19,
    left: 27,
    width: 41,
    height: 10,
    variant: "address",
  },
  {
    id: "b_01",
    type: "Button",
    name: "New note",
    humanCallout: "New note button",
    coords: "[909, 137, 1178, 209]",
    top: 19,
    left: 71,
    width: 20,
    height: 10,
    variant: "secondary",
  },
  {
    id: "l_01",
    type: "ListItem",
    name: "Weekly Roadmap",
    humanCallout: "Sidebar item",
    coords: "[102, 281, 346, 367]",
    top: 39,
    left: 8,
    width: 19,
    height: 12,
    variant: "sidebar",
  },
  {
    id: "b_02",
    type: "Button",
    name: "Save summary",
    humanCallout: "Primary action",
    coords: "[704, 461, 1024, 540]",
    top: 64,
    left: 55,
    width: 25,
    height: 11,
    variant: "primary",
  },
];

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Privacy", href: "#privacy" },
  { label: "Architecture", href: "#architecture" },
] as const;

export interface UiaNode {
  id: string;
  type: "Window" | "Button" | "ComboBox" | "Edit" | "TabItem" | "ListItem" | "Text" | "Group";
  name: string;
  bounds: string;
  depth: number;
  interactive?: boolean;
}

// Structured UIA element snapshot (id / type / name only — zero pixels).
export const HERO_UIA_TREE: UiaNode[] = [
  { id: "w_01", type: "Window", name: "Brave — Research Notes", bounds: "[0, 0, 1280, 720]", depth: 0 },
  { id: "t_01", type: "TabItem", name: "Overview", bounds: "[24, 52, 118, 80]", depth: 1, interactive: true },
  { id: "t_02", type: "TabItem", name: "Architecture", bounds: "[126, 52, 232, 80]", depth: 1, interactive: true },
  { id: "e_01", type: "ComboBox", name: "Address and search bar", bounds: "[256, 48, 860, 84]", depth: 1, interactive: true },
  { id: "b_01", type: "Button", name: "New note", bounds: "[880, 50, 968, 82]", depth: 1, interactive: true },
  { id: "b_02", type: "Button", name: "Share draft", bounds: "[978, 50, 1076, 82]", depth: 1, interactive: true },
  { id: "g_01", type: "Group", name: "Workspace sidebar", bounds: "[24, 104, 244, 672]", depth: 1 },
  { id: "l_01", type: "ListItem", name: "Weekly Roadmap", bounds: "[36, 148, 228, 180]", depth: 2, interactive: true },
  { id: "l_02", type: "ListItem", name: "Model Benchmarks", bounds: "[36, 188, 228, 220]", depth: 2, interactive: true },
  { id: "l_03", type: "ListItem", name: "Release Checklist", bounds: "[36, 228, 228, 260]", depth: 2, interactive: true },
  { id: "g_02", type: "Group", name: "Document canvas", bounds: "[268, 104, 1076, 672]", depth: 1 },
  { id: "x_01", type: "Text", name: "Local-first UIA automation", bounds: "[296, 136, 680, 172]", depth: 2 },
  { id: "e_02", type: "Edit", name: "Search notes", bounds: "[296, 200, 620, 236]", depth: 2, interactive: true },
  { id: "b_03", type: "Button", name: "Run check", bounds: "[636, 200, 744, 236]", depth: 2, interactive: true },
  { id: "b_04", type: "Button", name: "Save summary", bounds: "[756, 200, 888, 236]", depth: 2, interactive: true },
];

export const DOCK_PANELS = [
  { name: "Spotify", detail: "GSMTC cover art & ambient player" },
  { name: "Gmail", detail: "48h unread, odometer, drafts & @ contacts" },
  { name: "GCal & Tasks", detail: "Unified timeline & zero-AI task entry" },
  { name: "CTA", detail: "Clipboard to Action (yt-dlp / ffmpeg)" },
  { name: "Keys", detail: "Atomic .env vault with masked toggles" },
] as const;

export const LOCAL_PROVIDERS = [
  "Ollama",
  "LM Studio",
  "vLLM",
  "Groq",
  "OpenRouter",
  "OpenAI",
] as const;

export interface PrivacyRow {
  criterion: string;
  qValue: string;
  qNote?: string;
  otherValue: string;
  otherNote?: string;
}

// Grounded strictly in ref/Q.md Pitch section — zero invented pricing, benchmarks, or regions.
export const PRIVACY_ROWS: PrivacyRow[] = [
  {
    criterion: "Platform",
    qValue: "Windows 11 desktop native",
    qNote: "PySide6 overlay, Direct3D 11 GPU aurora, global hotkeys.",
    otherValue: "Cloud computer-use agent",
    otherNote: "Runs through remote desktop streaming sessions.",
  },
  {
    criterion: "Screen Privacy",
    qValue: "Zero continuous screen streaming",
    qNote: "Reads UIA element text (id / type / name) only. In-memory screenshots happen only when you ask.",
    otherValue: "Continuous live video feed",
    otherNote: "Streams your full desktop and raw audio tokens to remote servers.",
  },
  {
    criterion: "Pricing / Region",
    qValue: "Open-source (MIT)",
    qNote: "Free source code. Bring your own local model or API key directly.",
    otherValue: "Closed-source subscription",
    otherNote: "Gated behind Pro / Business tiers.",
  },
  {
    criterion: "Model Choice",
    qValue: "Swappable via llm_backend.py",
    qNote: "Run Ollama, LM Studio, or vLLM locally, or plug in Groq, OpenRouter, or OpenAI.",
    otherValue: "Fixed hosted stack",
    otherNote: "No self-hosted or bring-your-own local model adapter.",
  },
  {
    criterion: "Daily-Driver UI",
    qValue: "StatusIsland, Split Pill & Dock v2",
    qNote: "Dynamic Island, mitosis timers, Spotify, Gmail, GCal & Tasks, CTA, Keys vault.",
    otherValue: "Chat-first cloud session",
    otherNote: "Not built as a modular local Windows overlay with personal panels.",
  },
];

export interface ArchitectureStep {
  id: string;
  step: string;
  title: string;
  module: string;
  detail: string;
}

export const ARCHITECTURE_STEPS: ArchitectureStep[] = [
  {
    id: "audio",
    step: "01",
    title: "Local Whisper + Silero VAD",
    module: "distil-large-v3 · vad.py",
    detail: "On-device voice capture, loudness gate, and GPU transcription.",
  },
  {
    id: "uia",
    step: "02",
    title: "UIA Text Tree",
    module: "eyes.py",
    detail: "Reads visible control id, type, and name only—zero pixels sent.",
  },
  {
    id: "brain",
    step: "03",
    title: "On-demand llm_backend.py",
    module: "Ollama / OpenAI-compat / OpenAI",
    detail: "Swappable router with local SearXNG / DDG Lite web search.",
  },
  {
    id: "cursor",
    step: "04",
    title: "Ghost Cursor",
    module: "ghost_cursor.py",
    detail: "Curved Bezier flight, live bounds verification, ripple click.",
  },
];
