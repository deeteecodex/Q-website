import { Mail } from "lucide-react";
import { CREATOR_INFO } from "./siteConfig";

function GitHubIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function XIcon({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Minimal single-line creator strip placed calmly above the hero eyebrow badge. */
export function CreatorStrip() {
  return (
    <div
      aria-label="About the creator"
      className="mb-5 flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-pill border border-q-border-subtle bg-white/[0.025] px-3.5 py-1.5 text-xs backdrop-blur-md sm:flex-nowrap sm:gap-x-3.5"
    >
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-center sm:flex-nowrap">
        <span className="font-medium text-q-text">{CREATOR_INFO.credit}</span>
        <span
          aria-hidden="true"
          className="hidden h-3 w-px bg-q-border-hairline md:inline-block"
        />
        <span className="hidden text-q-muted md:inline">{CREATOR_INFO.bio}</span>
      </div>

      <span
        aria-hidden="true"
        className="hidden h-3 w-px bg-q-border-hairline sm:inline-block"
      />

      <div className="flex items-center gap-1">
        <a
          href={CREATOR_INFO.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className="inline-flex h-6 w-6 items-center justify-center rounded-full text-q-muted transition-colors hover:bg-white/[0.08] hover:text-q-text"
        >
          <GitHubIcon className="h-3.5 w-3.5" />
        </a>
        <a
          href={CREATOR_INFO.xUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`X ${CREATOR_INFO.xHandle}`}
          title={CREATOR_INFO.xHandle}
          className="inline-flex h-6 w-6 items-center justify-center rounded-full text-q-muted transition-colors hover:bg-white/[0.08] hover:text-q-text"
        >
          <XIcon className="h-3 w-3" />
        </a>
        <a
          href={CREATOR_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram ${CREATOR_INFO.instagramHandle}`}
          title={CREATOR_INFO.instagramHandle}
          className="inline-flex h-6 w-6 items-center justify-center rounded-full text-q-muted transition-colors hover:bg-white/[0.08] hover:text-q-text"
        >
          <InstagramIcon className="h-3.5 w-3.5" />
        </a>
        <a
          href={CREATOR_INFO.emailHref}
          aria-label={`Email ${CREATOR_INFO.email}`}
          title={CREATOR_INFO.email}
          className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] text-q-muted transition-colors hover:bg-white/[0.08] hover:text-q-text"
        >
          <Mail className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="hidden lg:inline">{CREATOR_INFO.email}</span>
          <span className="lg:hidden">Email</span>
        </a>
      </div>
    </div>
  );
}
