/**
 * The evidence appendix, shared by every page type that cites claims.
 *
 * Verbatim primary-source text is the highest-value string in the registry:
 * a paraphrase competes with every other paraphrase, while the operative words
 * of an ordinance are the thing itself. All of it used to live only in the
 * JSON — place-content.ts and guide-content.ts both carried per-section claim
 * ids annotated "Kept for audit, not rendered", so 76 quoted Ada County claims
 * were fully cited internally and reached no page at all.
 *
 * Guides did quote statutes, but inline in prose with no blockquote, no link
 * and no date. The quote was there; the attribution structure was not, so a
 * reader saw an assertion rather than a citation.
 *
 * Written once and used by all three page types, because this was already
 * built twice and a third copy would drift.
 */
export interface AppendixClaim {
  id: string;
  claim: string;
  quote: string | null;
  verifiedOn: string;
  /**
   * CURRENT unless the claim describes a fixed past period. A claim that is
   * not CURRENT is labelled on the page, because llms.txt promises this site
   * carries no undated statistics and a dated figure rendered without its date
   * would make that untrue.
   */
  temporalStatus?: string | null;
  /**
   * The compiler's own history note for the statute, verbatim. Rendered once
   * per SOURCE rather than per claim — three claims citing Idaho Code 42-111
   * share one history, and printing it three times on a page would be padding.
   * Grouping by source already does that for free, because for these claims the
   * source IS the statute.
   */
  amendmentHistory?: string | null;
  jurisdiction?: string | null;
  sources: { title: string; url: string; publisher: string }[];
}

export default function EvidenceAppendix({
  claims,
  intro,
}: {
  claims: AppendixClaim[];
  intro?: string;
}) {
  // Grouped by first source, so a source cited by six claims appears once with
  // its six quotes beneath it rather than six times.
  const grouped: { source: AppendixClaim["sources"][number]; entries: AppendixClaim[] }[] = [];
  const byUrl = new Map<string, (typeof grouped)[number]>();
  for (const c of claims) {
    const src = c.sources[0];
    if (!src) continue;
    let g = byUrl.get(src.url);
    if (!g) {
      g = { source: src, entries: [] };
      byUrl.set(src.url, g);
      grouped.push(g);
    }
    g.entries.push(c);
  }

  if (grouped.length === 0) return null;

  return (
    <section
      className="border-t border-[var(--bpg-border)] bg-[var(--bpg-sand)] py-16"
      aria-labelledby="sources"
    >
      <div className="wrap max-w-[46rem]">
        <p className="eyebrow text-[var(--bpg-warm)]">Sources</p>
        <h2 id="sources" className="display-md mt-3 text-[var(--bpg-ink)]">
          Where this comes from
        </h2>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-[var(--bpg-muted)]">
          {intro ??
            "Every factual statement above is traced to a published source, quoted below in the source's own words. Statutes and county practice change; each entry carries the date we last checked it."}
        </p>

        <div className="mt-9 space-y-7">
          {grouped.map(({ source, entries }) => (
            <div key={source.url}>
              <h3 className="text-[1rem] font-semibold leading-snug text-[var(--bpg-ink)]">
                <a
                  href={source.url}
                  rel="noopener"
                  className="underline decoration-[var(--bpg-border-strong)] underline-offset-4 hover:decoration-[var(--bpg-accent)]"
                >
                  {source.title}
                </a>
              </h3>
              <p className="mt-1 text-[0.85rem] text-[var(--bpg-muted)]">{source.publisher}</p>
              {(() => {
                const history = entries.find((e) => e.amendmentHistory)?.amendmentHistory;
                if (!history) return null;
                /**
                 * Deliberately NOT deriving the year a statute was added. Idaho
                 * Code 42-111's note begins "[(42-111) 1899, p. 380, part of
                 * sec. 12; reen. R.C. & C.L., sec. 3250; …]" and a naive parse
                 * reads 3250 as a year. The verbatim note carries the whole
                 * story without us interpreting it.
                 */
                return (
                  <details className="mt-3">
                    <summary className="cursor-pointer text-[0.85rem] text-[var(--bpg-muted)] underline decoration-[var(--bpg-border-strong)] underline-offset-4">
                      Amendment history
                    </summary>
                    <p className="mt-2 font-mono text-[0.78rem] leading-relaxed text-[var(--bpg-muted)]">
                      {history}
                    </p>
                  </details>
                );
              })()}
              {/*
               * Collapsed per source (audit 2026-12-11). Expanded, the appendix
               * ran longer than the article on most guides (4,586 words against
               * 1,616 on one) and each entry re-stated the body. The verbatim
               * quotes stay in the HTML and one click away; the visible page is
               * the article plus a source list.
               */}
              <details className="mt-3">
                <summary className="cursor-pointer text-[0.85rem] text-[var(--bpg-muted)] underline decoration-[var(--bpg-border-strong)] underline-offset-4">
                  {entries.length === 1 ? "The quoted text" : `The quoted text (${entries.length} passages)`}
                </summary>
              <ul className="mt-4 space-y-5">
                {entries.map((c) => (
                  <li key={c.id}>
                    <p className="text-[0.95rem] leading-relaxed text-[var(--bpg-ink)]">{c.claim}</p>
                    {c.quote && (
                      <blockquote className="mt-2 border-l-2 border-[var(--bpg-accent)] pl-4 text-[0.92rem] leading-relaxed text-[var(--bpg-muted)]">
                        &ldquo;{c.quote}&rdquo;
                      </blockquote>
                    )}
                    <p className="mt-2 text-[0.8rem] text-[var(--bpg-muted)]">
                      Checked {c.verifiedOn}
                      {c.jurisdiction ? ` · ${c.jurisdiction}` : ""}
                    </p>
                    {c.temporalStatus && c.temporalStatus !== "CURRENT" && (
                      <p className="mt-1 text-[0.8rem] font-semibold text-[var(--bpg-accent-ink)]">
                        Describes a fixed past period — not a current figure.
                      </p>
                    )}
                  </li>
                ))}
              </ul>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
