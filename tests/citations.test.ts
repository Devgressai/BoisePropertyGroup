import { describe, it, expect } from "vitest";
import { linkCitations } from "../src/lib/content/citations";
import { CITATION_LINKS } from "../src/data/citation-links";
import { guides } from "../src/data/guides";
import { guideContentFor } from "../src/data/guide-content";
import { TOPIC_PAGES } from "../src/data/topic-pages";

describe("render-time citation links", () => {
  it("links the first mention only, and never inside an existing link", () => {
    const k = "45-1506";
    expect(CITATION_LINKS[k]).toMatch(/^https:\/\/legislature\.idaho\.gov\//);
    const out = linkCitations([
      { body: ["Under [Idaho Code 45-1506](/guides/idaho-foreclosure-timeline) the trustee waits.", "Idaho Code 45-1506 again.", "And Idaho Code 45-1506 a third time."] },
    ]);
    expect(out[0].body[0]).toBe("Under [Idaho Code 45-1506](/guides/idaho-foreclosure-timeline) the trustee waits.");
    expect(out[0].body[1]).toBe(`[Idaho Code 45-1506](${CITATION_LINKS[k]}) again.`);
    expect(out[0].body[2]).toBe("And Idaho Code 45-1506 a third time.");
  });

  it("only links citations that are in the source registry", () => {
    const out = linkCitations([{ body: ["Idaho Code 99-9999 is not a real section."] }]);
    expect(out[0].body[0]).toBe("Idaho Code 99-9999 is not a real section.");
  });

  it("every registry url is an official host", () => {
    for (const u of Object.values(CITATION_LINKS))
      expect(new URL(u).host).toMatch(/^(legislature\.idaho\.gov|www\.ecfr\.gov|www\.govinfo\.gov)$/);
  });

  it("reports coverage", () => {
    const pages = [
      ...guides.map((g) => guideContentFor(g.slug)).filter(Boolean),
      ...TOPIC_PAGES,
    ] as { sections: { body: string[] }[] }[];
    const n = pages.map((p) => linkCitations(p.sections).flatMap((s) => s.body).join(" ").match(/\]\(https:/g)?.length ?? 0);
    console.log(`citation links per page: total ${n.reduce((a, b) => a + b, 0)}, pages with none ${n.filter((x) => x === 0).length}/${n.length}, max ${Math.max(...n)}`);
    expect(n.reduce((a, b) => a + b, 0)).toBeGreaterThan(100);
  });
});
