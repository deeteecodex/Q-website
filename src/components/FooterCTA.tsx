"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Scale } from "lucide-react";
import { SITE_CONFIG } from "./siteConfig";

export function FooterCTA() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.cloneCommand);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = SITE_CONFIG.cloneCommand;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  }

  return (
    <footer className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24">
      <div className="glass-panel aurora-edge aurora-wash-subtle relative overflow-hidden p-6 sm:p-12">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <span className="glass-badge mb-4">
              <Scale className="h-3.5 w-3.5 text-q-success" aria-hidden="true" />
              <span>
                {SITE_CONFIG.licenseLabel} · {SITE_CONFIG.copyrightLine}
              </span>
            </span>

            <h2 className="text-2xl font-medium tracking-tight text-q-text sm:text-4xl">
              <span className="rounded-[6px] bg-[rgba(255,97,97,0.28)] px-1.5 pb-[0.04em] text-white box-decoration-clone">
                Own the assistant
              </span>{" "}
              on your desktop.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-q-muted sm:text-base">
              Clone the repository, pick a local Ollama model or bring your own
              API key, and inspect every tool call in plain Python.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[340px]">
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copy command: ${SITE_CONFIG.cloneCommand}`}
              className="glass-inset group flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left transition-colors hover:border-q-border-strong"
            >
              <code className="truncate font-mono text-xs text-q-text sm:text-[13px]">
                {SITE_CONFIG.cloneCommand}
              </code>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-q-border-hairline bg-white/[0.04] text-q-muted transition-colors group-hover:text-q-text">
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-q-success" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </span>
            </button>

            <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:gap-3">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-button-primary flex-1 whitespace-nowrap px-4 py-2.5 text-sm font-medium"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <span className="text-center font-mono text-[11px] text-q-subtle sm:text-left">
                {copied ? "Copied to clipboard" : "Windows 11 · Python 3.12"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-q-border-subtle pt-6 text-xs text-q-subtle sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-q-border-hairline bg-q-surface text-[10px] font-semibold text-q-text">
            Q
          </span>
          <span>{SITE_CONFIG.tagline}</span>
        </div>
        <span>
          {SITE_CONFIG.copyrightLine} · {SITE_CONFIG.licenseLabel}
        </span>
      </div>
    </footer>
  );
}
