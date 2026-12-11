import { describe, it, expect } from "vitest";
import { guides } from "../src/data/guides";
import { guideContentFor } from "../src/data/guide-content";
import { placeContent } from "../src/data/place-content";
import { TOPIC_PAGES } from "../src/data/topic-pages";
import { COMMERCIAL_PAGES } from "../src/data/commercial-content";
import { countWords } from "../src/lib/seo/indexation";

/**
 * OWNER RULE (2026-12-10): every indexable CONTENT page carries at least 1,300
 * words of hand-written body (intro + section headings + section bodies; link
 * markup stripped; tables, sources, link lists and the as-is block excluded).
 *
 * This is a loud CI failure on purpose. The indexation gates (600 words) stay
 * where they are: raising them would silently NOINDEX a page that slipped
 * under the floor, and a failing test is the better alarm.
 *
 * Out of scope: hubs (/guides, /locations, /commercial), the homepage and the
 * utility pages (/about, /contact, /how-it-works, /what-we-buy, /privacy-policy).
 * Those carry only owner-confirmed business facts, and padding them would be
 * the scripted copy this rule exists to prevent.
 */
export const CONTENT_MIN_WORDS = 1300;

type Body = { intro?: string[]; sections: { heading: string; body: string[] }[] };
const words = (c: Body) => countWords(...(c.intro ?? []), ...c.sections.flatMap((s) => [s.heading, ...s.body]));

describe(`every content page has at least ${CONTENT_MIN_WORDS} body words`, () => {
  for (const g of guides) {
    const c = guideContentFor(g.slug);
    if (c) it(`/guides/${g.slug}`, () => expect(words(c)).toBeGreaterThanOrEqual(CONTENT_MIN_WORDS));
  }
  for (const p of TOPIC_PAGES) it(`/${p.slug}`, () => expect(words(p)).toBeGreaterThanOrEqual(CONTENT_MIN_WORDS));
  for (const [slug, c] of Object.entries(placeContent)) it(`/${slug}`, () => expect(words(c)).toBeGreaterThanOrEqual(CONTENT_MIN_WORDS));
  for (const p of COMMERCIAL_PAGES) it(`/commercial/${p.slug}`, () => expect(words(p as Body)).toBeGreaterThanOrEqual(CONTENT_MIN_WORDS));
});
