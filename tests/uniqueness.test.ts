import { describe, it, expect } from "vitest";
import { guides } from "../src/data/guides";
import { guideContentFor } from "../src/data/guide-content";
import { placeContent } from "../src/data/place-content";
import { TOPIC_PAGES } from "../src/data/topic-pages";
import { COMMERCIAL_PAGES } from "../src/data/commercial-content";

/**
 * OWNER RULE (2026-12-11 page-by-page audit): no duplicate pages, no scripted
 * or templated content. These are the patterns the audit found and removed;
 * each one fails CI if it comes back.
 *
 * Shared, intentional chrome (the NOT_ADVICE line, the as-is facts block, CTAs)
 * is rendered by templates and is NOT page prose, so it is out of scope here.
 */
type Body = { intro?: string[]; sections: { heading: string; body: string[] }[] };
const pages: [string, Body][] = [
  ...guides.flatMap((g) => { const c = guideContentFor(g.slug); return c ? [[`/guides/${g.slug}`, c] as [string, Body]] : []; }),
  ...TOPIC_PAGES.map((p) => [`/${p.slug}`, p] as [string, Body]),
  ...Object.entries(placeContent).map(([k, v]) => [`/${k}`, v] as [string, Body]),
  ...COMMERCIAL_PAGES.map((p) => [`/commercial/${p.slug}`, p as unknown as Body] as [string, Body]),
];
const norm = (t: string) =>
  t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const PLACES = /\b(boise|meridian|eagle|kuna|star|garden city|ada county|idaho)\b/g;

describe("no scripted or duplicated page prose", () => {
  it("no section heading is reused on two pages, even with the place name swapped", () => {
    const seen = new Map<string, string>();
    for (const [path, c] of pages)
      for (const s of c.sections) {
        const h = norm(s.heading).replace(PLACES, "<x>");
        const prev = seen.get(h);
        expect(prev && prev !== path ? `"${s.heading}" on ${prev} and ${path}` : "").toBe("");
        seen.set(h, path);
      }
  });

  it("no sentence of ten words or more appears on two pages", () => {
    const seen = new Map<string, string>();
    const dups: string[] = [];
    for (const [path, c] of pages)
      for (const para of [...(c.intro ?? []), ...c.sections.flatMap((s) => s.body)])
        for (const sent of para.split(/(?<=[.!?])\s+/)) {
          const n = norm(sent);
          if (n.split(" ").length < 10) continue;
          const prev = seen.get(n);
          if (prev && prev !== path) dups.push(`${prev} + ${path}: ${sent.slice(0, 90)}`);
          seen.set(n, path);
        }
    expect(dups).toEqual([]);
  });

  it("the retired formula closers stay retired", () => {
    for (const [path, c] of pages)
      for (const s of c.sections)
        expect(s.heading, path).not.toMatch(/^where we fit|looks like with us/i);
  });

  it("every guide hands off with its own sentence", () => {
    const h = guides.map((g) => g.handoff ?? "");
    for (const g of guides) expect(g.handoff, g.slug).toBeTruthy();
    expect(new Set(h).size).toBe(h.length);
  });
});
