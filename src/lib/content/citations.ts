import { CITATION_LINKS } from "@/data/citation-links";
import { INLINE_LINK } from "./inline-syntax";

/**
 * Links statute and regulation citations in body copy to the official text
 * (2026-12-11).
 *
 * Render-time only: the data files stay plain, so word counts, the inline-link
 * gate and the evidence gates see exactly what they saw before. Each citation
 * is linked once per page, at its first mention, and only when the source is
 * in the registry (src/data/citation-links.ts is generated from it).
 *
 * Output uses the same [label](url) markup as internal links; Inline renders an
 * https url as an external link.
 */
const PATTERNS: { re: RegExp; key: (m: RegExpExecArray) => string }[] = [
  { re: /\bIdaho Code(?: section| §)? (\d{1,2}-\d+(?:-\d+)?[A-Za-z]?)\b/g, key: (m) => m[1].toUpperCase() },
  { re: /\b(\d{1,2}) CFR (\d+\.\d+[a-z]?)(?:\([0-9a-z]+\))*/g, key: (m) => `${m[1]} CFR ${m[2]}` },
  { re: /\b(\d{1,2}) U\.S\.C\. (\d+[a-z]?(?:-\d+)?)/g, key: (m) => `${m[1]} U.S.C. ${m[2]}` },
];

function linkText(text: string, seen: Set<string>): string {
  // Split around existing links so a citation inside a link label is left alone.
  const parts: string[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE_LINK)) {
    const i = m.index ?? 0;
    parts.push(linkPlain(text.slice(last, i), seen), m[0]);
    last = i + m[0].length;
  }
  parts.push(linkPlain(text.slice(last), seen));
  return parts.join("");
}

function linkPlain(text: string, seen: Set<string>): string {
  const hits: { start: number; end: number; url: string; label: string }[] = [];
  for (const { re, key } of PATTERNS) {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
      const k = key(m);
      const url = CITATION_LINKS[k];
      if (!url || seen.has(k)) continue;
      if (hits.some((h) => m!.index < h.end && m!.index + m![0].length > h.start)) continue;
      seen.add(k);
      hits.push({ start: m.index, end: m.index + m[0].length, url, label: m[0] });
    }
  }
  hits.sort((a, b) => b.start - a.start);
  let out = text;
  for (const h of hits) out = out.slice(0, h.start) + `[${h.label}](${h.url})` + out.slice(h.end);
  return out;
}

export function linkCitations<S extends { body: string[] }>(sections: S[]): S[] {
  const seen = new Set<string>();
  return sections.map((s) => ({ ...s, body: s.body.map((p) => linkText(p, seen)) }));
}

/**
 * Every registered statute or regulation a page's body cites, for the page's
 * structured data (`mentions`). Same patterns and registry as the links, so
 * the JSON-LD can only name what the visible text names.
 */
export function legislationCited(texts: string[]): { name: string; url: string; jurisdiction: string }[] {
  const out = new Map<string, { name: string; url: string; jurisdiction: string }>();
  const text = texts.join("\n");
  for (const { re, key } of PATTERNS) {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
      const k = key(m);
      const url = CITATION_LINKS[k];
      if (!url || out.has(k)) continue;
      const idaho = /^\d/.test(k) && !/CFR|U\.S\.C\./.test(k);
      out.set(k, { name: idaho ? `Idaho Code § ${k}` : k, url, jurisdiction: idaho ? "US-ID" : "US" });
    }
  }
  return [...out.values()];
}
