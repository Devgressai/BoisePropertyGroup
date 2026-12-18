/**
 * Acquisition criteria, stated plainly.
 *
 * A seller of a single house and a broker with a 40-unit building both want the
 * same thing from this page: whether it is worth picking up the phone. Vague
 * criteria waste everyone's time, so these are specific about what we will look
 * at and honest about what we will not.
 *
 * The multifamily line deliberately shows where the break falls. Five units is
 * not a legal definition of "commercial" — six different systems put the
 * boundary in different places — but above four units the asset leaves
 * residential financing and residential comparable-sales appraisal and is
 * valued on its income, which is what actually changes for the seller.
 *
 * NOTHING here claims a track record, a fund size, assets under management or a
 * closed transaction. None of that exists yet and none may be implied.
 */
export interface Criterion {
  label: string;
  value: string;
  /** The page that sells this kind of property, shown after the value. */
  href?: string;
  cta?: string;
}

/**
 * Owner-confirmed 2026-12-18: no size ceiling on multifamily or commercial;
 * industrial yard and outdoor-storage ground with no building; large rural
 * acreage; Canyon County; manufactured homes on rented lots; sale-leaseback
 * and seller financing on commercial deals. Earlier (audit 2026-12-11)
 * capacity was unconfirmed. The owner scope is
 * "multifamily, five units and up" (2026-09-10). Condition covers any
 * condition and an occupant in place, the confirmed facts; title and
 * entitlement problems are not on the confirmed list.
 */
export const criteria: Criterion[] = [
  { label: "Geography", value: "Ada County, including unincorporated county, and Canyon County. Wider across the Treasure Valley as well.", href: "/locations", cta: "The cities and the county, one page each" },
  { label: "Houses", value: "Single-family, duplex, triplex and fourplex. Any condition, occupied or vacant.", href: "/sell-house-as-is-idaho", cta: "Selling a house as-is" },
  { label: "Manufactured homes", value: "On their own land or on a rented lot in a park, sold as they stand.", href: "/sell-manufactured-home-idaho", cta: "Selling a manufactured home" },
  { label: "Multifamily", value: "Five units and up, with no upper limit on size, priced on rent roll and NOI rather than comparable sales. Stabilised, partly vacant, or mid-turnaround. Fourplexes and below we handle as houses.", href: "/commercial/multifamily", cta: "Selling a building of five units or more" },
  { label: "Commercial", value: "Office and industrial of any size: single tenant, multi tenant, or empty. Flex, warehouse and shop, and yard or outdoor-storage ground with no building on it. Sale-leaseback and seller financing are on the table.", href: "/commercial", cta: "The commercial side" },
  { label: "Land", value: "Infill lots, large rural acreage, and ground with access, easement, irrigation ditch or floodplain questions.", href: "/sell-land-idaho", cta: "Selling land" },
  { label: "Condition", value: "Deferred maintenance is not a disqualifier, and neither is a tenant or other occupant in place.", href: "/sell-rental-property-idaho", cta: "Selling with a tenant in place" },
  { label: "Timeline", value: "Set by the seller. We can work to a fast close or wait months if that is what the situation needs.", href: "/how-it-works", cta: "How a sale with us runs" },
  { label: "Funding", value: "Our own capital, with the purchase closing through a local title company.", href: "/how-to-check-a-cash-buyer-in-idaho", cta: "How to check any cash buyer, us included" },
];
