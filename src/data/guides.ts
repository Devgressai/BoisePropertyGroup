/**
 * Knowledge pillars.
 *
 * These exist because the evidence supports them, not because a keyword grid
 * has a cell. Each is promoted from the opportunity map's HIGH-evidence
 * clusters, and each rests on statute or an Ada County primary source.
 *
 * Ordering matters: on Boise Bath — same metro, comparable domain age — 356
 * guide pages earned 208 clicks over 28 days while 110 commercial local pages
 * earned zero. Informational depth is what a new domain can actually win.
 */
export interface Guide {
  slug: string;
  title: string;
  h1: string;
  description: string;
  cluster:
    | "estate" | "distress" | "tenants" | "land" | "disclosure" | "manufactured"
    | "probate" | "divorce" | "liens" | "closing" | "property-tax" | "well-septic";
  /**
   * ISO dates, taken from git history. `updated` moves ONLY when the guide's
   * substance changes — never to look fresh. Rendered visibly on the page and
   * in its Article schema, and the two must always agree.
   */
  published: string;
  updated: string;
  /**
   * The BOFU selling pages this guide hands its reader to, most relevant
   * first (topic-page slugs). Guides are where search traffic lands (GSC,
   * 2026-11-18: guides rank 6-10, selling pages 25-72), so the next step is
   * stated per guide rather than inferred. The first entry is the guide's
   * primary selling page everywhere: the as-is block, "Ready to sell?" and
   * NextSteps. A test asserts every entry is a published situation page.
   */
  sell: string[];
  /**
   * One plain sentence opening the "sell as-is" block, written for this
   * guide's reader. Plain text (no links: the block renders its own), and
   * no business promise beyond the owner-confirmed facts.
   */
  handoff?: string;
}

/**
 * The fixed half of the as-is block on every guide. Owner-confirmed facts
 * only (own capital, any condition, local title company, seller's date,
 * three-week close), plus the honest case for listing.
 */
export const AS_IS_FACTS =
  "We buy in any condition with our own capital. The sale closes through a local title company on the date you choose, and a three-week close is realistic. If the property is ready for the market and you have time, listing it will usually net more.";

/** Used when a guide has no `handoff` sentence of its own. */
export const DEFAULT_HANDOFF =
  "If you would rather not work through all of this before you sell, a direct sale is one option.";

export const guides: Guide[] = [
  {
    slug: "selling-an-inherited-house-in-idaho",
    title: "Selling an Inherited House in Idaho as an Heir",
    h1: "Selling an inherited Idaho house once the estate has passed it to you",
    description:
      "Selling a house you inherited in Idaho: the deed of distribution, buyer protection, the disclosure exemption, the homeowner's exemption and stepped-up basis.",
    cluster: "estate",
    published: "2026-09-10",
    updated: "2026-12-11",
    sell: ["sell-inherited-house-idaho"],
    handoff:
      "Once a recorded deed of distribution puts the house in your name, a direct sale is one way to sell it as it stands.",
  },
  {
    slug: "idaho-foreclosure-vs-property-tax-delinquency",
    title: "Idaho Tax Deed vs Foreclosure: Two Different Clocks",
    h1: "Two different clocks: foreclosure and tax delinquency in Idaho",
    description:
      "Unpaid Idaho property taxes can lead to a county tax deed after three years; a trustee's sale needs only 120 days' notice. Here is which clock you are on.",
    cluster: "distress",
    published: "2026-09-10",
    updated: "2026-12-18",
    sell: ["sell-house-delinquent-property-taxes-idaho", "sell-house-before-foreclosure-idaho"],
    handoff:
      "If you are behind on taxes or payments and would rather sell than wait on either clock, a direct sale is one option while you still hold title.",
  },
  {
    slug: "selling-a-rental-with-tenants-in-idaho",
    title: "Idaho Tenant Deposits and Leases When a Rental Is Sold",
    h1: "What happens to leases and deposits when an Idaho rental sells",
    description:
      "Selling an Idaho rental with tenants: who owes the deposit after a sale, whether an unrecorded lease binds the buyer, and notice to end a tenancy.",
    cluster: "tenants",
    published: "2026-09-10",
    updated: "2026-12-11",
    sell: ["sell-rental-property-idaho"],
    handoff:
      "If you would rather sell with the tenants still in place than wait for a lease to end, a direct sale is one option.",
  },
  {
    slug: "selling-a-manufactured-home-in-idaho",
    title: "Idaho Manufactured Home: Real or Personal Property?",
    h1: "Is an Idaho manufactured home real or personal property?",
    description:
      "Is your Idaho manufactured home real property or personal property? The answer decides title or deed, who will finance it, and whether it can be moved.",
    cluster: "manufactured",
    published: "2026-09-10",
    updated: "2026-12-11",
    sell: ["sell-manufactured-home-idaho"],
    handoff:
      "If the home sits on land you own and you would rather not wait on a buyer's financing, a direct sale is one option.",
  },
  {
    slug: "selling-land-or-acreage-in-ada-county",
    title: "Ada County Land Rules: Water, Access, Zoning and Splits",
    h1: "What decides what Ada County land can become",
    description:
      "What decides what Ada County land can become: domestic well limits, 27 irrigation entities, highway district access, who zones the parcel, and lot splits.",
    cluster: "land",
    published: "2026-09-11",
    updated: "2026-12-11",
    sell: ["sell-land-idaho"],
    handoff:
      "If you would rather sell the parcel than work through each of these questions first, a direct sale is one option.",
  },
  {
    slug: "idaho-seller-disclosure-when-selling-as-is",
    title: "Idaho Seller Disclosure Form: Who Must Fill It Out",
    h1: "Idaho's seller disclosure form: who must fill it out, and when",
    description:
      "Idaho's property condition disclosure form: which sellers must complete it, the 16 exempt transfers, the 10-day and 3-business-day deadlines, and lead paint.",
    cluster: "disclosure",
    published: "2026-09-12",
    updated: "2026-12-11",
    sell: ["sell-house-as-is-idaho"],
    handoff:
      "If the defects you are disclosing are ones you would rather not repair before a sale, a direct sale is one option, and the form is still owed.",
  },
  {
    slug: "selling-a-house-during-a-divorce-in-idaho",
    title: "Who Must Sign to Sell a House in an Idaho Divorce?",
    h1: "Selling a house during a divorce in Idaho: who has to sign",
    description:
      "Short answer: if the house is community property, Idaho Code 32-912 requires both spouses to sign. How temporary orders, injunctions and the decree fit in.",
    cluster: "divorce",
    published: "2026-11-12",
    updated: "2026-12-18",
    sell: ["sell-house-divorce-idaho"],
    handoff:
      "If you both want the house sold and are both ready to sign, a direct sale lets the two of you set one closing date together.",
  },
  {
    slug: "liens-and-judgments-when-selling-in-idaho",
    title: "Idaho Liens and Judgments: How Each One Ends at a Sale",
    h1: "Liens and judgments when you sell an Idaho house",
    description:
      "What Idaho Code and the IRS say about judgment, mechanic's, HOA, child-support, property-tax and federal tax liens on a house, and how each one ends.",
    cluster: "liens",
    published: "2026-11-12",
    updated: "2026-12-18",
    sell: ["sell-house-with-liens-idaho", "sell-house-delinquent-property-taxes-idaho"],
    handoff: "If a lien or judgment is recorded against the house, a direct sale pays it from the price at closing, the same way any sale would.",
  },

  {
    slug: "idaho-homestead-exemption-from-creditors",
    title: "Idaho Homestead Exemption From Creditors, Explained",
    h1: "Idaho's homestead exemption from creditors, and why it is not the property-tax exemption",
    description:
      "Idaho Code 55-1001 to 55-1011: what the $175,000 creditor homestead protects, how it starts and ends, and the 2025 rules for married owners.",
    cluster: "liens",
    published: "2026-12-18",
    updated: "2026-12-18",
    sell: ["sell-house-with-liens-idaho", "sell-house-divorce-idaho"],
    handoff:
      "If a creditor has recorded a judgment against the home you live in, a direct sale lets you set the closing date while you take advice on the exemption.",
  },
  {
    slug: "selling-a-house-in-probate-in-idaho",
    title: "Idaho Probate and the House: Letters, Creditors, Sale",
    h1: "How probate works when an Idaho estate owns a house",
    description:
      "How an Idaho estate gets a personal representative, what letters are, how the creditor clock runs, and when a house in probate can be sold in Ada County.",
    cluster: "probate",
    published: "2026-11-12",
    updated: "2026-12-11",
    sell: ["sell-probate-house-idaho", "sell-inherited-house-idaho"],
    handoff:
      "When a personal representative with letters decides the estate's house should be sold, a direct sale is one route to weigh against a listing.",
  },
  {
    slug: "how-a-property-sale-closes-in-idaho",
    title: "How a Property Sale Closes in Idaho",
    h1: "What actually happens at closing when you sell property in Idaho",
    description:
      "What Idaho law says a deed must contain, how it is notarised and recorded, who runs the closing, and the federal tax forms involved. Sourced to statute.",
    cluster: "closing",
    published: "2026-11-12",
    updated: "2026-12-11",
    sell: ["sell-house-as-is-idaho", "sell-house-with-liens-idaho"],
    handoff: "The closing steps on this page are the same whoever buys, so a direct sale is one more way to reach the same recorded deed.",
  },
  {
    slug: "selling-a-house-by-owner-in-idaho",
    title: "How to Sell a House by Owner in Idaho: Forms, Deed, Closing",
    h1: "How to sell a house by owner in Idaho",
    description:
      "Selling an Idaho house without an agent: the disclosure form deadlines, lead paint, earnest money, the deed, Ada County recording and who runs closing.",
    cluster: "closing",
    published: "2026-11-26",
    updated: "2026-12-11",
    sell: ["sell-house-as-is-idaho"],
    handoff: "If selling it yourself is more work than you want, a direct sale skips the listing, the showings and the buyer's financing.",
  },
  {
    slug: "utilities-when-you-sell-a-house-in-ada-county",
    title: "Utilities When You Sell a House in Ada County, City by City",
    h1: "What happens to water, sewer and trash when you sell a house in Ada County",
    description:
      "Who bills water and sewer in Boise, Meridian, Eagle, Kuna, Star and Garden City, whether unpaid bills follow the house, and how each moves at closing.",
    cluster: "closing",
    published: "2026-11-26",
    updated: "2026-12-11",
    sell: ["sell-house-as-is-idaho", "sell-rental-property-idaho"],
    handoff: "If an unpaid utility balance or a Boise sewer deferral is still on the house when you want to sell, a direct sale is one option.",
  },
  {
    slug: "selling-a-house-with-a-well-or-septic-in-ada-county",
    title: "Selling a House With a Well or Septic in Ada County, Idaho",
    h1: "Selling an Ada County house on a private well or septic system",
    description:
      "Who holds septic and well records in Ada County, when a lender asks for a CDH mortgage survey and what it costs, and the 120-day water-right ownership notice.",
    cluster: "well-septic",
    published: "2026-11-12",
    updated: "2026-12-11",
    sell: ["sell-house-as-is-idaho", "sell-land-idaho"],
    handoff:
      "If you would rather not schedule a survey, chase a septic file or line up repairs first, a direct sale is one option.",
  },
  {
    slug: "idaho-property-taxes-when-you-sell",
    title: "Idaho Property Taxes When You Sell a House",
    h1: "What happens to Idaho property taxes when you sell a house",
    description:
      "The January 1 lien, the December and June due dates, why the homeowner's exemption does not pass to a buyer, and what a sale does to tax relief and deferrals.",
    cluster: "property-tax",
    published: "2026-11-12",
    updated: "2026-12-18",
    sell: ["sell-house-delinquent-property-taxes-idaho"],
    handoff: "If a tax deferral or an unpaid installment has to be settled when you sell, a direct sale lets you set the closing date around it.",
  },
  {
    slug: "how-to-avoid-foreclosure-in-idaho",
    title: "How to Avoid Foreclosure in Idaho",
    h1: "How to avoid foreclosure in Idaho: the options, in order",
    description:
      "The options an Idaho homeowner has before a trustee's sale, in the order they open: servicer plans, modification, the 115-day cure right, sale, counseling.",
    cluster: "distress",
    published: "2026-11-13",
    updated: "2026-12-11",
    sell: ["sell-house-before-foreclosure-idaho"],
    handoff:
      "If you have weighed the options above and decided not to keep the house, a sale before the trustee's sale is one of them.",
  },
  {
    slug: "idaho-foreclosure-timeline",
    title: "Idaho Foreclosure Timeline: Earliest Sale 8+ Months Out",
    h1: "The Idaho foreclosure timeline, from the first missed payment to the trustee's deed",
    description:
      "Each step of an Idaho deed of trust foreclosure, who must act, and the minimum days between steps, quoted from Idaho Code and federal rules.",
    cluster: "distress",
    published: "2026-11-13",
    updated: "2026-12-17",
    sell: ["sell-house-before-foreclosure-idaho"],
    handoff:
      "If the date in your notice of sale still leaves room for a closing, a sale before it is one option.",
  },
  {
    slug: "short-sale-vs-deed-in-lieu-in-idaho",
    title: "Short Sale vs Deed in Lieu in Idaho",
    h1: "Short sale vs deed in lieu of foreclosure in Idaho",
    description:
      "How a short sale and a deed in lieu differ, why both need the lender's consent, what Idaho Code says on deficiencies, and what the IRS says on canceled debt.",
    cluster: "distress",
    published: "2026-11-13",
    updated: "2026-12-11",
    sell: ["sell-house-before-foreclosure-idaho"],
    handoff:
      "If the house is worth more than the loan, a direct sale is one way to pay it off without asking the lender for either option.",
  },
  {
    slug: "after-a-foreclosure-sale-in-idaho",
    title: "After a Foreclosure Sale in Idaho",
    h1: "What happens after a foreclosure sale in Idaho",
    description:
      "What Idaho Code says after a trustee's sale: no redemption, possession on the tenth day, who gets surplus money, deficiency limits, tenants, and credit reports.",
    cluster: "distress",
    published: "2026-11-13",
    updated: "2026-12-11",
    sell: ["sell-house-before-foreclosure-idaho"],
    handoff:
      "Once the trustee's sale has been held the former owner has no title left to sell, so a sale is an option only for a reader whose sale date has not yet come.",
  },
  {
    slug: "foreclosure-rescue-scams-in-idaho",
    title: "Foreclosure Rescue Scams in Idaho",
    h1: "Foreclosure rescue scams in Idaho: the warning signs and the laws that protect you",
    description:
      "How foreclosure rescue and mortgage relief scams work, what Idaho and federal law require of anyone who contracts with you in foreclosure, and where to report.",
    cluster: "distress",
    published: "2026-11-13",
    updated: "2026-12-11",
    sell: ["sell-house-before-foreclosure-idaho"],
    handoff:
      "If you decide to sell, Idaho's notice and five-business-day cancellation right apply to a contract with us as they do to any other buyer.",
  },
  {
    slug: "inheriting-a-house-with-a-mortgage-in-idaho",
    title: "Inheriting a House With a Mortgage in Idaho",
    h1: "Inheriting a house with a mortgage in Idaho: what happens to the loan",
    description:
      "What happens to the mortgage when an Idaho homeowner dies: the federal due-on-sale exemption, successor in interest rights, and the choices an heir has.",
    cluster: "estate",
    published: "2026-11-13",
    updated: "2026-12-11",
    sell: ["sell-inherited-house-idaho"],
    handoff:
      "If you would rather not keep making payments on a loan you inherited with the house, selling it and paying the loan off is one of your choices.",
  },
  {
    slug: "reverse-mortgage-after-the-borrower-dies-in-idaho",
    title: "Reverse Mortgage After Death in Idaho",
    h1: "What happens to a reverse mortgage when the borrower dies in Idaho",
    description:
      "What federal HECM rules say when the last reverse mortgage borrower dies: when the loan comes due, the 30-day notice, the 95 percent sale rule, Idaho probate.",
    cluster: "estate",
    published: "2026-11-13",
    updated: "2026-12-11",
    sell: ["sell-inherited-house-idaho"],
    handoff:
      "If the house is worth more than the reverse mortgage balance, a direct sale is one route to weigh while the notice period runs.",
  },
  {
    slug: "taxes-when-you-sell-a-house-in-idaho",
    title: "Capital Gains Tax When You Sell a House in Idaho",
    h1: "Capital gains and income tax when you sell an Idaho house",
    description:
      "What the IRS says about the home-sale exclusion, basis and Form 1099-S, and what Idaho Code 63-3022H and the Idaho State Tax Commission say about the gain.",
    cluster: "property-tax",
    published: "2026-11-13",
    updated: "2026-12-11",
    sell: ["sell-house-as-is-idaho"],
    handoff: "If your tax professional wants the sale to close on a particular day, a direct sale can be set for that date.",
  },
  {
    slug: "bankruptcy-and-foreclosure-in-idaho",
    title: "Bankruptcy and Foreclosure in Idaho",
    h1: "Bankruptcy and foreclosure in Idaho: what a filing does and does not do to a trustee's sale",
    description:
      "What federal law and the U.S. Courts say a bankruptcy filing does to a pending Idaho trustee's sale: the automatic stay, chapter 7, chapter 13, selling.",
    cluster: "distress",
    published: "2026-11-13",
    updated: "2026-12-18",
    sell: ["sell-house-before-foreclosure-idaho"],
    handoff:
      "If you have not filed and have decided to sell, a sale before the trustee's sale date is one option; once a case is open, any sale runs through the case.",
  },
  {
    slug: "selling-a-house-with-unpermitted-work-in-ada-county",
    title: "Unpermitted Work and Code Cases: Ada County Permit Offices",
    h1: "Unpermitted work and open code cases in Ada County: what the form asks and which office handles it",
    description:
      "What Idaho's disclosure form asks about permits, which Ada County office handles permits and code cases for your address, and what an as-is sale changes.",
    cluster: "disclosure",
    published: "2026-11-13",
    updated: "2026-12-11",
    sell: ["sell-house-code-violations-idaho", "sell-house-as-is-idaho"],
    handoff:
      "If the building department cannot permit the work as it was built, a direct sale with the work disclosed is one option.",
  },
  {
    slug: "selling-a-house-with-an-hoa-in-idaho",
    title: "Selling a House With an HOA in Idaho",
    h1: "Selling a house in a homeowners association in Idaho",
    description:
      "What Idaho's Homeowner's Association Act says about payoff statements, transfer fees, unpaid dues, liens and fines when you sell a house in an HOA.",
    cluster: "closing",
    published: "2026-11-26",
    updated: "2026-12-11",
    sell: ["sell-house-with-liens-idaho", "sell-house-as-is-idaho"],
    handoff: "If unpaid dues or an open violation with the association is part of why you want to sell, a direct sale is one option once you have the statement of account in hand.",
  },
  {
    slug: "squatters-and-unauthorized-occupants-in-idaho",
    title: "Squatters and Unauthorized Occupants in Idaho",
    h1: "Squatters and unauthorized occupants in an Idaho house",
    description:
      "What Idaho Code 6-310A lets an owner ask the sheriff to do, who it excludes, how it differs from eviction, and what adverse possession requires.",
    cluster: "tenants",
    published: "2026-11-26",
    updated: "2026-12-11",
    sell: ["sell-vacant-house-idaho", "sell-rental-property-idaho"],
    handoff: "If someone is living in a house you need to sell, a direct sale with the occupant still there is one option.",
  },
  {
    slug: "selling-a-house-after-a-spouse-dies-in-idaho",
    title: "Selling a House After a Spouse Dies",
    h1: "Selling a house after a spouse dies in Idaho",
    description:
      "How Idaho law passes a house to a surviving spouse, the summary court procedure in Idaho Code 15-3-1205, the homeowner's exemption, and the IRS rules.",
    cluster: "estate",
    published: "2026-11-26",
    updated: "2026-12-11",
    sell: ["sell-inherited-house-idaho", "sell-probate-house-idaho"],
    handoff:
      "If you decide not to stay in the home you shared, a direct sale can wait until the title or court step after your spouse's death is finished.",
  },
  {
    slug: "selling-a-house-in-a-living-trust-in-idaho",
    title: "Selling a House in a Living Trust in Idaho",
    h1: "Selling a house held in a living trust in Idaho",
    description:
      "Who signs when an Idaho house is in a revocable trust, what the trustee powers statute says, how a certification of trust works, and recording in Ada County.",
    cluster: "estate",
    published: "2026-11-26",
    updated: "2026-12-11",
    sell: ["sell-inherited-house-idaho", "sell-house-as-is-idaho"],
    handoff:
      "If you are the trustee and the trust allows a sale, a direct sale is one option to weigh against listing on the beneficiaries' behalf.",
  },
  {
    slug: "selling-a-house-with-title-problems-in-idaho",
    title: "Selling an Idaho House With Title Problems",
    h1: "Selling a house with title problems in Idaho",
    description:
      "What Idaho law says about quiet title actions, old deeds of trust that were never released, mechanic's liens, lis pendens and boundary issues when you sell.",
    cluster: "closing",
    published: "2026-11-26",
    updated: "2026-12-11",
    sell: ["sell-house-with-liens-idaho", "sell-house-as-is-idaho"],
    handoff: "If a title problem is holding up a sale, a direct sale can wait while it is cleared, because you choose the closing date.",
  },
  {
    slug: "selling-a-fire-damaged-house-in-ada-county",
    title: "Fire Damage, Insurance and Disclosure in Ada County",
    h1: "Fire and water damage in Ada County: disclosure, insurance and rebuild rules",
    description:
      "What Idaho's disclosure form asks, what the Department of Insurance says about claims, and the Boise and Star fee rules for rebuilding after a fire.",
    cluster: "disclosure",
    published: "2026-11-26",
    updated: "2026-12-11",
    sell: ["sell-fire-damaged-house-idaho", "sell-house-as-is-idaho"],
    handoff:
      "If the claim will not cover a rebuild, or you would rather not carry the house through one, a direct sale before repairs is one option.",
  },
  {
    slug: "selling-an-idaho-house-from-out-of-state",
    title: "Selling an Idaho House From Out of State",
    h1: "Selling an Idaho house while you live somewhere else",
    description:
      "What Idaho law says about signing a deed out of state, remote notarization, powers of attorney, Idaho income tax for nonresidents and the homeowner's exemption.",
    cluster: "closing",
    published: "2026-11-26",
    updated: "2026-12-11",
    sell: ["sell-vacant-house-idaho", "sell-inherited-house-idaho"],
    handoff:
      "If running a sale from another state is more than you want to take on, a direct sale is one option.",
  },
  {
    slug: "selling-a-house-in-a-flood-zone-in-ada-county",
    title: "Selling a House in a Flood Zone in Ada County",
    h1: "Selling a house in a FEMA flood zone in Ada County",
    description:
      "How to look up a flood zone in Ada County, what Idaho's disclosure form asks, when a buyer's lender must require flood insurance, and each city's rebuild rule.",
    cluster: "disclosure",
    published: "2026-11-26",
    updated: "2026-12-11",
    sell: ["sell-house-as-is-idaho", "sell-fire-damaged-house-idaho"],
    handoff:
      "If a buyer's lender and its flood insurance requirement are what stand between you and a sale, a direct sale does not depend on either.",
  },
  {
    slug: "selling-a-house-with-a-co-owner-in-idaho",
    title: "Selling a House With a Co-Owner in Idaho",
    h1: "Selling a house with a co-owner in Idaho, and what a partition action does",
    description:
      "When Idaho co-owners disagree about selling: tenancy in common, who can file for partition under Idaho Code 6-501, court-ordered sales, costs and proceeds.",
    cluster: "estate",
    published: "2026-12-10",
    updated: "2026-12-18",
    sell: ["sell-inherited-house-idaho", "sell-house-divorce-idaho"],
    handoff:
      "When every co-owner is ready to sign, a direct sale through a local title company is one option to compare with listing the house.",
  },
  {
    slug: "how-to-estimate-a-house-value-in-idaho",
    title: "How to Estimate a House Value in Idaho",
    h1: "How to estimate what an Idaho house is worth",
    description:
      "The price is not a required part of an Idaho deed. What the assessor's value, an agent's opinion, a broker price opinion and an appraisal each tell you.",
    cluster: "closing",
    published: "2026-12-10",
    updated: "2026-12-11",
    sell: ["sell-house-as-is-idaho"],
    handoff:
      "If you would rather have a buyer's price than build a value yourself, a direct offer gives you one to set beside your own estimate.",
  },
  {
    slug: "seller-closing-costs-in-idaho",
    title: "Seller Closing Costs in Idaho, Line by Line",
    h1: "What a seller pays at closing in Idaho, line by line",
    description:
      "The costs an Idaho seller sees at closing: the mortgage payoff, reconveyance and recording fees, filed title rates, commission, property tax and HOA balances.",
    cluster: "closing",
    published: "2026-12-10",
    updated: "2026-12-11",
    sell: ["sell-house-as-is-idaho"],
    handoff:
      "If you are adding up what a sale would leave you after these costs, a direct sale is one more net figure to compare.",
  },
];

export function guideBySlug(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

/**
 * How the guides are grouped for a reader, on the hub and the homepage. Every
 * cluster in the Guide type belongs to exactly one group, so a new guide
 * appears under a heading without an edit here.
 */
export const GUIDE_GROUPS: { id: string; h: string; intro: string; clusters: Guide["cluster"][] }[] = [
  {
    id: "distress",
    h: "Foreclosure and missed payments",
    intro: "Which guide you need depends on what was missed, the mortgage or the property tax, and how far the process has gone. The options narrow sharply once a trustee's sale has happened.",
    clusters: ["distress"],
  },
  {
    id: "estate",
    h: "Inherited property and probate",
    intro: "Start with how the property is leaving the owner's name: through the court, through a trust, by survivorship, or not yet at all. That decides who can sign the deed. A house shared with a living co-owner sits here too, because the same question of who signs applies.",
    clusters: ["estate", "probate"],
  },
  {
    id: "money",
    h: "Liens and taxes",
    intro: "These cover what comes out of the price before you see it and what the sale may cost afterwards: recorded liens and judgments, the year's property tax, and federal and state tax on the gain.",
    clusters: ["liens", "property-tax"],
  },
  {
    id: "condition",
    h: "Disclosure and property condition",
    intro: "Idaho's disclosure duty turns on who is selling and what kind of property it is. The condition guides cover problems with rules of their own in Ada County: work done without a permit, fire and water damage, and a flood zone.",
    clusters: ["disclosure"],
  },
  {
    id: "closing",
    h: "Closing, costs and title",
    intro: "The mechanics of the sale itself, from what the house might fetch to what is left after costs, and the title, HOA and utility steps that are cleared before the deed records. Selling without an agent, or from another state, changes who handles each step.",
    clusters: ["closing"],
  },
  {
    id: "people",
    h: "Divorce, tenants and occupants",
    intro: "Here the question is who else has a right to be in the house or on the deed: a spouse in a divorce, a tenant with a lease, or someone living there with no right at all.",
    clusters: ["divorce", "tenants"],
  },
  {
    id: "land",
    h: "Land, wells and manufactured homes",
    intro: "Property that is not a house on a city lot: raw land and acreage, a home on a private well or septic system, and a manufactured home that may count as real or personal property.",
    clusters: ["land", "well-septic", "manufactured"],
  },
];
