/**
 * SINGLE SOURCE OF BUSINESS IDENTITY.
 *
 * Every unset field is an EMPTY STRING, never a plausible-looking placeholder.
 * Components must check `isSet()` and render nothing rather than a fake. A
 * phone number that looks real but isn't is worse than no phone number: it
 * costs a seller a call and costs us the lead.
 *
 * Sierra ships `trust.ts` with empty arrays for the same reason.
 */
export const site = {
  name: "Boise Property Group",
  /**
   * Legal entity, owner-supplied 2026-12-17: "for now just DBA Boise Property
   * Group Trust". Boise Property Group is the trade name. No Secretary of State
   * filing number was given, so none is shown or claimed.
   */
  legalEntity: "Boise Property Group Trust",
  domain: "boisepropertygroup.com",
  url: "https://boisepropertygroup.com",

  /** Phone supplied by the owner 2026-11-13. Email and address still BLOCKED. Do not invent. */
  phone: "(208) 779-4247",
  phoneHref: "tel:+12087794247",
  email: "",
  address: { street: "", city: "", state: "ID", zip: "" },
  /**
   * Owner-supplied 2026-12-18. Shown in the FOOTER ONLY, on the owner's
   * instruction: not on /contact and not in schema (site.address stays empty)
   * until the Google Business Profile is set up.
   */
  footerAddress: { street: "9201 W State St, Suite 110", city: "Boise", state: "ID", zip: "83714" },

  market: {
    county: "Ada County",
    region: "Treasure Valley",
    state: "Idaho",
    cities: ["Boise", "Meridian", "Eagle", "Kuna", "Star", "Garden City"],
  },

  /**
   * Trust data ships EMPTY. No review counts, no years in business, no
   * transaction volume, no awards, no BBB status — none of it exists yet and
   * none may be invented. See the honesty rule in docs/DECISIONS.md.
   */
  trust: {
    reviews: [] as { author: string; body: string; source: string }[],
    yearsInBusiness: null as number | null,
    transactionsClosed: null as number | null,
  },
} as const;

/** True when a business field has a real value. */
export function isSet(value: string | null | undefined): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export const hasPhone = isSet(site.phone);
export const hasEmail = isSet(site.email);
export const hasAddress = isSet(site.address.street) && isSet(site.address.city);
export const hasLegalEntity = isSet(site.legalEntity);
