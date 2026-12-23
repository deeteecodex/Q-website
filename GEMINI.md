# GEMINI.md — Q Showcase Website

## Core Identity & Positioning
- **Brand:** Q — Omni-Desktop Voice Assistant for Windows 11.
- **One-line pitch:** The open-source, Windows-first desktop assistant that controls your PC via UIA text instead of streaming your screen—bring your own local Ollama model or cloud API.
- **Design North Star:** This site must NOT feel like a generic template stacked with random effects. Every visual and interactive choice replicates Q's actual desktop behavior. Visitors should immediately feel: *"I'm viewing Q."*
- **Visual Theme:** Raycast-inspired smoked/frosted glass (`WA_TranslucentBackground` dark-mode vibe), `Google Sans` + `Google Sans Code` typography, crisp borders, subtle ambient accent glow.
- **Interaction Feel:** Claude.com's calm, tactile, responsive pacing—no chaotic 3D tunnels, no gimmicky particle explosions.

## Visual Guardrails (STRICT — DO NOT USE)
- **No spy/hacker tropes:** Never use James Bond, sci-fi HUD, cyberpunk, matrix green, terminal-glitch, or "digital" display fonts.
- **Minimal & professional only:** Think Linear, Raycast, and Claude.com—clean typography, generous whitespace, subtle glass borders, and restrained motion.

## Signature Q Interactions (ONLY These)
1. **Ghost Cursor (Exact Replica of `ghost_cursor.py`):**
   - Replace/overlay the interactive cue with Q's sleek dark-mode dart (`ARROW = [(0.0, 0.0), (1.8, 15.0), (5.8, 10.6), (12.0, 10.2)]`, dark fill `#121216`, white rim `#FFFFFF` at ~92% alpha, subtle drop shadow).
   - Include the hairline accent motion trail (8 points fading via `f^2`), smoothstep quadratic Bezier flight when demoing autonomous clicks, 20% squash on landing, and a single tight accent ripple ring (`max R = 24px`)[cite: 3].
   - Keep `prefers-reduced-motion` and touch devices gracefully falling back to standard behavior.
2. **Liquid Cursor Reveal (Hero Privacy Metaphor):**
   - Hovering the hero visual reveals the local UIA element tree/text layer beneath the clean desktop view—visually explaining "zero live screen streaming."
3. **Genie Scroll (Feature Cards / Dock v2):**
   - Cards subtly pinch on scroll and spring-snap back into place, echoing Q's damped Dynamic Island and mitosis Split Pill physics.

## Page Architecture (Single Scrollable Vercel Site)
1. **Top Nav (Floating Frosted Pill):** Mimics `StatusIsland`. Logo `Q`, anchor links (`Features`, `Privacy`, `Architecture`), and `View on GitHub` button.
2. **Hero:** One-line pitch, primary `View on GitHub` CTA, secondary `Watch Demo` anchor, and the main 1080p/60fps demo video slot (`public/media/hero-demo.mp4`) with Liquid Cursor Reveal.
3. **Feature Grid (Muted Looping Cards):**
   - Eyes & Hands (Ghost Cursor flight loop)
   - Dynamic Island & Mitosis Split Pill timers
   - Dock v2 (`Spotify`, `Gmail`, `GCal & Tasks`, `CTA`, `Keys`)
   - Swappable `llm_backend.py` (Ollama / LM Studio / BYO Cloud API)
4. **Privacy Comparison (`Q vs. OpenAI Skydive`):** Clean side-by-side table (Platform, Screen Privacy, Pricing/Region, Model Choice, Daily-Driver UI).
5. **Architecture Strip:** Minimal one-line flow showing local Whisper/Silero → UIA Text Tree → On-demand `llm_backend.py` → Ghost Cursor.
6. **Footer CTA:** MIT License badge, quickstart clone command (`git clone ...`), and GitHub link.

## Tech Stack
- Static Next.js (App Router) + Tailwind CSS + Framer Motion (lightweight, zero backend, deploys cleanly on free `*.vercel.app`).

## /swarm File Ownership Rules (STRICT — NO COLLISIONS)
| Agent | Owns (Read/Write) | Forbidden (Read-Only) |
|---|---|---|
| `@design` | `src/app/globals.css`, `tailwind.config.*`, `src/styles/*` | `src/components/*`, `src/motion/*`, `src/app/page.tsx` |
| `@sections` | `src/components/*`, `src/app/page.tsx`, `src/app/layout.tsx` | `src/app/globals.css`, `src/motion/*` |
| `@motion` | `src/motion/*` (`GhostCursor.tsx`, `LiquidReveal.tsx`, `GenieCard.tsx`) | `src/app/globals.css`, `src/components/*` |
| `@verifier` | None (read-only + runs `npm run build` / lint checks) | All source files |

- **Execution Order:** `@design` creates tokens first → `@sections` builds layout using those tokens → `@motion` builds interaction wrappers → `@sections` wires imports only → `@verifier` validates build, mobile breakpoints, and console cleanliness.
- **Cross-agent rule:** If an agent needs a change outside its owned folder, leave a short request on the Board for the owning agent instead of editing the file directly.