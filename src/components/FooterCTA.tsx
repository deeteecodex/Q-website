"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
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
            <h2 className="text-2xl font-medium tracking-tight text-q-text sm:text-4xl">
              Get Q for Windows
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-q-muted sm:text-base">
              Requires Windows 11 and Python 3.12.
            </p>
          </div>

          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-button-primary whitespace-nowrap px-4 py-2.5 text-sm font-medium"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="glass-inset inline-flex min-h-11 items-center justify-center gap-2 px-4 text-sm text-q-text transition-colors hover:border-q-border-strong"
            >
              {copied ? (
                <Check size={15} className="text-q-success" aria-hidden="true" />
              ) : (
                <Copy size={15} aria-hidden="true" />
              )}
              <span aria-live="polite">{copied ? "Command copied" : "Copy clone command"}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-q-border-subtle pt-6 text-xs text-q-subtle sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-q-border-hairline bg-q-surface text-[10px] font-semibold text-q-text">
            Q
          </span>
          <span>Q for Windows 11</span>
        </div>
        <span>
          {SITE_CONFIG.copyrightLine} · {SITE_CONFIG.licenseLabel}
        </span>
      </div>
    </footer>
  );
}
