import { describe, it, expect } from "vitest";
import { site, isSet, hasPhone, hasLegalEntity } from "../src/data/site";
import { organizationSchema, graph } from "../src/lib/seo/schema";

describe("business identity honesty", () => {
  it("never contains a plausible-looking fake in any business field", () => {
    // The original version of this test compared each field to "" and was
    // tautological — every field IS "" today, so TypeScript narrowed the else
    // branch to `never` and CI rejected it. This is the test that actually
    // matters: it fails the build if someone later drops in a 555 number, a
    // lorem address or a TODO, which is exactly how fake NAP reaches
    // production.
    const PLACEHOLDER =
      /\b555[-.\s]?\d{4}\b|lorem|example\.com|\bTBD\b|\bTODO\b|\bXXX\b|123[-.\s]?4567/i;
    const fields: readonly string[] = [
      site.phone,
      site.email,
      site.legalEntity,
      site.address.street,
      site.address.city,
      site.address.zip,
    ];
    for (const value of fields) {
      expect(PLACEHOLDER.test(value)).toBe(false);
      expect(value).toBe(value.trim());
    }
  });

  it("isSet rejects blank and whitespace-only values", () => {
    expect(isSet("")).toBe(false);
    expect(isSet("   ")).toBe(false);
    expect(isSet(null)).toBe(false);
    expect(isSet("208-555-0100")).toBe(true);
  });

  it("omits telephone from schema entirely when unset, rather than emitting empty", () => {
    const org = organizationSchema();
    if (!hasPhone) expect(org).not.toHaveProperty("telephone");
    else expect(org.telephone).toBeTruthy();
  });

  it("omits legalName from schema when the entity is unknown", () => {
    const org = organizationSchema();
    if (!hasLegalEntity) expect(org).not.toHaveProperty("legalName");
  });

  it("never claims a rating, review count or award", () => {
    const json = JSON.stringify(graph(organizationSchema()));
    for (const banned of ["aggregateRating", "ratingValue", "reviewCount", "award"]) {
      expect(json).not.toContain(banned);
    }
  });

  it("serves every Ada County municipality", () => {
    expect(site.market.cities).toEqual(
      expect.arrayContaining(["Boise", "Meridian", "Eagle", "Kuna", "Star", "Garden City"])
    );
  });
});

describe("no broken internal links", () => {
  it("every href referenced in nav and footer has a route file", async () => {
    const { readdirSync, existsSync, readFileSync } = await import("node:fs");
    const routes = new Set<string>(["/"]);
    const walk = (dir: string, base = "") => {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        if (!e.isDirectory()) continue;
        const seg = e.name.startsWith("(") ? "" : `/${e.name}`;
        const next = `${base}${seg}`;
        if (existsSync(`${dir}/${e.name}/page.tsx`)) routes.add(next || "/");
        walk(`${dir}/${e.name}`, next);
      }
    };
    walk("src/app");

    const linked = new Set<string>();
    for (const f of ["src/components/Navbar.tsx", "src/components/Footer.tsx"]) {
      for (const m of readFileSync(f, "utf8").matchAll(/href="(\/[a-z0-9-/]*)"/g)) linked.add(m[1]);
    }
    const dynamic = [...routes].some((r) => r.includes("[")) ;
    const missing = [...linked].filter(
      (l) => l !== "/" && !routes.has(l) && !l.startsWith("#") && !(dynamic && false)
    );
    expect(missing).toEqual([]);
  });
});

import { parseDetails, normalizePhone, SITUATIONS, SITUATION_FROM_PATH } from "../src/lib/lead";
import { TOPIC_PAGES } from "../src/data/topic-pages";

describe("lead form step 2 (lib/lead.ts)", () => {
  const base = { name: "Pat Seller", address: "123 Main St, Boise", leadId: "ab12cd34", consentContact: true };

  it("requires address, name, and a phone number or an email (owner 2026-12-18)", () => {
    const ok = { ...base, phone: "208 555 0134" };
    expect(parseDetails(ok)).toMatchObject({ ok: true });
    expect(parseDetails({ ...ok, address: "" })).toMatchObject({ ok: false, error: /address/ });
    expect(parseDetails({ ...ok, name: "" })).toMatchObject({ ok: false, error: /name/ });
    expect(parseDetails({ ...base, email: "pat@example.com" })).toMatchObject({ ok: true });
    expect(parseDetails({ ...base })).toMatchObject({ ok: false, error: /phone number or an email/ });
    expect(parseDetails({ ...ok, email: "pat@example.com" })).toMatchObject({ ok: true });
  });

  it("accepts an international number written with + and the country code", () => {
    expect(parseDetails({ ...base, phone: "+44 20 7946 0958" })).toMatchObject({ ok: true, lead: { phone: "+442079460958" } });
    expect(parseDetails({ ...base, phone: "+1 208 555 0134" })).toMatchObject({ ok: true, lead: { phone: "(208) 555-0134" } });
    expect(parseDetails({ ...base, phone: "+44 12" })).toMatchObject({ ok: false });
  });

  it("treats call/text consent as optional and records only a real tick", () => {
    const ok = { ...base, phone: "208 555 0134" };
    expect(parseDetails({ ...ok, consentContact: false })).toMatchObject({ ok: true, lead: { consentContact: false } });
    expect(parseDetails({ ...ok, consentContact: "true" })).toMatchObject({ ok: true, lead: { consentContact: false } });
    expect(parseDetails({ ...ok, consentContact: true })).toMatchObject({ ok: true, lead: { consentContact: true } });
  });

  it("rejects a malformed phone or email rather than delivering a dead lead", () => {
    expect(parseDetails({ ...base, phone: "555-01" })).toMatchObject({ ok: false });
    expect(parseDetails({ ...base, phone: "2085550134", email: "pat@" })).toMatchObject({ ok: false });
  });

  it("normalises US phone numbers and drops unknown option values", () => {
    expect(normalizePhone("+1 (208) 555-0134")).toBe("(208) 555-0134");
    const r = parseDetails({ ...base, phone: "2085550134", situation: "<script>", timeline: "asap", leadId: "x<y>z" });
    expect(r.ok && r.lead.situation).toBe("");
    expect(r.ok && r.lead.timeline).toBe("asap");
    expect(r.ok && r.lead.leadId).toBe("xyz");
  });

  it("pre-selects only situations that exist, on pages that exist", () => {
    const all = new Set([...SITUATIONS.residential, ...SITUATIONS.commercial].map((o) => o.value));
    for (const v of Object.values(SITUATION_FROM_PATH)) expect(all.has(v), v).toBe(true);
    for (const t of TOPIC_PAGES.filter((p) => p.kind === "situation"))
      expect(SITUATION_FROM_PATH[`/${t.slug}`], `${t.slug} has no form preset`).toBeDefined();
  });
});
