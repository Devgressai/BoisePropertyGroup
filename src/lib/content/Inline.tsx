import Link from "next/link";
/**
 * Internal [label](/path) links from the data, plus https links that only the
 * render-time citation linker (./citations.ts) adds. Data files can never carry
 * an external link: the inline-link gate still uses the internal-only pattern.
 */
const RENDER_LINK = /\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/g;

/** Renders a body string, turning [label](/path) into an internal link. */
export default function Inline({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(RENDER_LINK)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    if (m[2].startsWith("https://")) {
      out.push(
        <a
          key={`${i}-${m[2]}`}
          href={m[2]}
          target="_blank"
          rel="noopener noreferrer"
          title="Official text (opens in a new tab)"
          className="text-[var(--bpg-ink)] underline decoration-[var(--bpg-border)] decoration-1 underline-offset-4 hover:decoration-[var(--bpg-ink)]"
        >
          {m[1]}
        </a>,
      );
      last = i + m[0].length;
      continue;
    }
    out.push(
      <Link
        key={`${i}-${m[2]}`}
        href={m[2]}
        className="text-[var(--bpg-ink)] underline decoration-[var(--bpg-accent)] decoration-2 underline-offset-4 hover:decoration-[var(--bpg-ink)]"
      >
        {m[1]}
      </Link>,
    );
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
