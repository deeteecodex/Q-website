"use client";

import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "./siteConfig";

export function NavIsland() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4 sm:top-5">
      <nav
        aria-label="Primary navigation"
        className="glass-pill pointer-events-auto flex w-full max-w-2xl items-center justify-between gap-1 px-2 py-1.5 sm:w-auto sm:gap-5 sm:px-3 sm:py-2"
      >
        {/* Q mark mimicking StatusIsland identity dot */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-1.5 rounded-pill px-1 py-0.5 text-sm font-medium tracking-tight text-q-text transition-opacity hover:opacity-90 sm:gap-2 sm:px-2 sm:py-1"
        >
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center rounded-full border border-q-border-strong bg-q-bg text-xs font-semibold text-q-text shadow-[0_0_0_1px_rgba(255,97,97,0.22)]"
          >
            Q
          </span>
          <span className="hidden text-xs text-q-muted sm:inline">
            Windows 11
          </span>
        </a>

        {/* Anchor links */}
        <div className="flex min-w-0 items-center gap-0 sm:gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-pill px-2 py-1 text-[11px] font-medium text-q-muted transition-colors hover:bg-white/[0.06] hover:text-q-text sm:px-3 sm:py-1.5 sm:text-xs"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* GitHub action */}
        <a
          href={SITE_CONFIG.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-button-primary shrink-0 whitespace-nowrap rounded-pill px-2.5 py-1 text-[11px] font-medium sm:px-3.5 sm:py-1.5 sm:text-xs"
        >
          <span className="hidden sm:inline">View on GitHub</span>
          <span className="sm:hidden">GitHub</span>
          <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
