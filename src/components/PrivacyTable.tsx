import { Check, Minus } from "lucide-react";
import { PRIVACY_ROWS } from "./siteConfig";

export function PrivacyTable() {
  return (
    <section
      id="privacy"
      aria-labelledby="privacy-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-10 max-w-2xl">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.14em] text-q-muted">
          Privacy
        </p>
        <h2
          id="privacy-heading"
          className="text-2xl font-medium tracking-tight text-q-text sm:text-4xl"
        >
          <span className="rounded-[6px] bg-[rgba(255,97,97,0.28)] px-2 pb-[0.04em] text-white box-decoration-clone">
            Q
          </span>{" "}
          vs. OpenAI Skydive
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-q-muted sm:text-base">
          Cloud computer-use agents stream your live desktop to remote servers.
          Q keeps audio, UI inspection, and safety rules local.
        </p>
      </div>

      {/* Desktop / tablet table */}
      <div className="glass-panel hidden overflow-hidden sm:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-q-border-hairline bg-white/[0.02]">
              <th className="w-[22%] px-5 py-4 text-xs font-medium uppercase tracking-wider text-q-muted">
                Dimension
              </th>
              <th className="w-[41%] border-x border-q-border-subtle bg-[rgba(255,97,97,0.04)] px-5 py-4 text-sm font-medium text-q-text">
                <span className="inline-flex items-center gap-2">
                  <span>Q (Open Source)</span>
                </span>
              </th>
              <th className="w-[37%] px-5 py-4 text-sm font-medium text-q-muted">
                OpenAI Skydive
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-q-border-subtle">
            {PRIVACY_ROWS.map((row) => (
              <tr
                key={row.criterion}
                className="transition-colors hover:bg-white/[0.015]"
              >
                <th
                  scope="row"
                  className="px-5 py-4 align-top text-sm font-medium text-q-text"
                >
                  {row.criterion}
                </th>
                <td className="border-x border-q-border-subtle bg-[rgba(255,97,97,0.025)] px-5 py-4 align-top">
                  <div className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-q-success"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-medium text-q-text">
                        {row.qValue}
                      </p>
                      {row.qNote && (
                        <p className="mt-1 text-xs leading-relaxed text-q-muted">
                          {row.qNote}
                        </p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 align-top">
                  <div className="flex items-start gap-2.5">
                    <Minus
                      className="mt-0.5 h-4 w-4 shrink-0 text-q-subtle"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm text-q-muted">{row.otherValue}</p>
                      {row.otherNote && (
                        <p className="mt-1 text-xs leading-relaxed text-q-subtle">
                          {row.otherNote}
                        </p>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked comparison cards (zero horizontal overflow) */}
      <div className="space-y-3 sm:hidden">
        {PRIVACY_ROWS.map((row) => (
          <div key={row.criterion} className="glass-card p-4">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-q-subtle">
              {row.criterion}
            </p>
            <div className="space-y-3">
              <div className="rounded-lg border border-[rgba(255,97,97,0.22)] bg-[rgba(255,97,97,0.04)] p-3">
                <p className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-q-accent-soft">
                  <Check className="h-3.5 w-3.5 text-q-success" aria-hidden="true" />
                  <span>Q</span>
                </p>
                <p className="text-sm font-medium text-q-text">{row.qValue}</p>
                {row.qNote && (
                  <p className="mt-1 text-xs leading-relaxed text-q-muted">
                    {row.qNote}
                  </p>
                )}
              </div>
              <div className="rounded-lg border border-q-border-subtle bg-white/[0.02] p-3">
                <p className="mb-1 text-[11px] font-medium text-q-subtle">
                  OpenAI Skydive
                </p>
                <p className="text-sm text-q-muted">{row.otherValue}</p>
                {row.otherNote && (
                  <p className="mt-1 text-xs leading-relaxed text-q-subtle">
                    {row.otherNote}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
