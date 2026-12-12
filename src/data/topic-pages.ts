import type { Section } from "./place-content";
import {
  ARV_MAX,
  ARV_MIN,
  CONDITION_TIERS,
  OFFER_RATES,
  calculateAsIsListing,
  calculateListing,
  calculateOffer,
  formatUsd as usd,
  type ConditionKey,
} from "../lib/offer-math";

/**
 * TOPIC PAGES — the BOFU and MOFU layers of the funnel.
 *
 *   situation (BOFU) — "Who buys property like mine, here?" One page per seller
 *     situation, at county/state level. Doctrine (docs/seo/query-intent-map.md):
 *     a city+situation page is the SAME intent as the city page, so these are
 *     never multiplied by city.
 *   decision (MOFU) — "Is a direct sale right for me, and how does it work?"
 *
 * Each situation page has a matching TOFU guide. The guide owns the law and
 * explains it in full; the situation page owns the transaction and summarises
 * the law in a sentence or two with a link down. Titles are deliberately
 * different in intent ("We buy…" vs "Selling … in Idaho") so the two do not
 * compete for the same query.
 *
 * Same evidence regime as every other page: each section lists the claim ids
 * it rests on, any figure in prose must come from one of them, and the ONLY
 * business facts allowed are the owner-confirmed ones (2026-09-13): own
 * capital · closes through a local title company · seller chooses the date ·
 * any condition · a three-week close is realistic.
 */
export interface TopicPage {
  slug: string;
  kind: "situation" | "decision";
  /** Search title. */
  title: string;
  h1: string;
  eyebrow: string;
  description: string;
  published: string;
  updated: string;
  intro: string[];
  sections: Section[];
  /** Guides this page summarises and links down to. */
  guides: string[];
  /** An interactive tool rendered after the article. */
  tool?: "offer-math";
}

/**
 * OFFER-MODEL PROSE IS GENERATED, NOT TYPED.
 *
 * Every rate and dollar figure the decision pages state about our own offer
 * model comes from src/lib/offer-math.ts, the same file the worksheet runs on.
 * If the owner changes a rate there, these sentences change with it.
 */
const monthsWord = (n: number) => (["zero", "one", "two", "three", "four", "five", "six"][n] ?? String(n));

export const EXAMPLE_ARV = 400_000;
const pct = (r: number) => `${+(r * 100).toFixed(2)}%`;
const tier = (k: ConditionKey) => CONDITION_TIERS.find((t) => t.key === k)!;
const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
const tierRates = () => list(CONDITION_TIERS.map((t) => `${t.label.toLowerCase()} ${pct(t.repairRate)}`));
const tierMonths = () => list(CONDITION_TIERS.map((t) => `${t.months} months for ${t.label.toLowerCase()}`));
const asIsDiscounts = () => list(CONDITION_TIERS.map((t) => `${pct(t.asIsDiscount)} ${t.label.toLowerCase()}`));

/** The three routes for one example house. Exported so tests can hold the prose to it. */
export function exampleRoutes(k: ConditionKey, arv = EXAMPLE_ARV) {
  return { offer: calculateOffer(arv, k), asIs: calculateAsIsListing(arv, k), reno: calculateListing(arv, k) };
}

function exampleLine(k: ConditionKey): string {
  const { offer, asIs, reno } = exampleRoutes(k);
  const vs = (net: number) =>
    net > offer.offer ? `about ${usd(net - offer.offer)} more than our offer` : `about ${usd(offer.offer - net)} less than our offer`;
  return `${tier(k).label}: our worksheet offer is ${usd(offer.offer)}. Listing it as it stands nets about ${usd(asIs.net)}, ${vs(asIs.net)}. Paying ${usd(reno.repairs)} for the work first and then listing nets about ${usd(reno.net)}, ${vs(reno.net)}, over roughly ${reno.months} months and only if you can fund the work and the wait.`;
}

function worksheetExample(): string {
  const k: ConditionKey = "significant";
  const o = calculateOffer(EXAMPLE_ARV, k);
  return `For a house needing ${tier(k).label.toLowerCase()}, worth ${usd(EXAMPLE_ARV)} once they are done, that is ${usd(o.arv)} minus ${usd(o.repairs)} for the work, minus ${usd(o.holding)} for ${o.months} months of holding and the resale, minus ${usd(o.margin)} of margin: ${usd(o.offer)}.`;
}

const NOT_ADVICE =
  "Where this page describes Idaho law it says what the statute says, with the source at the foot of the page. It is not legal advice and is not applied to your situation.";

export const TOPIC_PAGES: TopicPage[] = [
  // ───────────────────────────── BOFU ─────────────────────────────
  {
    slug: "sell-inherited-house-idaho",
    kind: "situation",
    title: "Sell an Inherited House in Boise, Idaho",
    h1: "We buy inherited houses in Boise and Ada County",
    eyebrow: "Inherited property",
    description:
      "Selling an inherited house in Boise or Ada County: after distribution, with a mortgage or reverse mortgage, taxes, and several heirs. Any condition, your date.",
    published: "2026-11-12",
    updated: "2026-12-10",
    guides: ["selling-an-inherited-house-in-idaho", "selling-a-house-in-probate-in-idaho", "inheriting-a-house-with-a-mortgage-in-idaho", "reverse-mortgage-after-the-borrower-dies-in-idaho"],
    intro: [
      "Yes. We buy inherited houses in Boise and across Ada County in whatever condition the estate finds them, and whoever is selling sets the closing date. The first question is not the price but who has authority to sign: the personal representative while the estate is open, or the heir once the house has been distributed. Which questions follow, from a mortgage still on the house to heirs who want different things, is what this page covers.",
      NOT_ADVICE,
    ],
    sections: [
      {
        heading: "If the estate is still open",
        body: [
          "While the house is still in the estate, the seller is the appointed personal representative, acting under letters, and being named executor in a will is not enough on its own. That process, from where an Ada County probate is opened to what the Recorder needs, is on [selling a house in probate in Boise](/sell-probate-house-idaho).",
        ],
        claims: ["pb-letters-required"],
      },
      {
        heading: "Selling after the estate hands the house to an heir",
        body: [
          "An estate does not have to sell the house itself. When property is distributed in kind, the personal representative signs a deed of distribution as evidence of the heir's title, and the heir can then sell it.",
          "A buyer from that heir takes title free of the rights of anyone else interested in the estate, whether or not the distribution was proper. That protects the buyer. It does not settle what the heir may still owe other heirs or the estate's creditors, and it is not a way around the estate's debts.",
        ],
        claims: ["pb-deed-of-distribution", "pb-purchaser-from-distributee-protected"],
      },
      {
        heading: "What an heir sells under if nobody opened an estate",
        body: [
          "Idaho's small estate affidavit does not give an heir anything to sell a house under. Idaho Code 15-3-1201 lets a successor collect debts owed to the person who died, tangible personal property and instruments such as stock, 30 days after the death, where the estate subject to probate, \"less liens and encumbrances, does not exceed one hundred thousand dollars ($100,000).\" Ada County's Court Assistance Office says the affidavit may be used if the person \"did not own real estate.\"",
          "So an heir's title to the house usually comes from an estate: a deed of distribution from the personal representative, as above. Where a surviving spouse is the sole devisee or heir, 15-3-1205 offers a court decree that has the same effect as a formal decree of distribution, and the spouse who chooses it takes on the estate's debts. A house held in survivorship or in a trust passes another way, through the guides linked further down.",
        ],
        claims: ["pb-small-estate-affidavit-conditions", "pb-ada-small-estate-affidavit-no-real-estate", "pb-deed-of-distribution", "pb-surviving-spouse-summary"],
      },
      {
        heading: "If there is a mortgage or a reverse mortgage",
        body: [
          "For a residential loan on property of less than five dwelling units, federal law bars a lender from using its due-on-sale clause because of a transfer to a relative resulting from the borrower's death. That stops the loan being called because of the inheritance. It does not stop a foreclosure for missed payments, which is why the payments matter while the estate is open. Our guide to [inheriting a house with a mortgage](/guides/inheriting-a-house-with-a-mortgage-in-idaho) covers the servicer side.",
          "A reverse mortgage runs on a different clock. The CFPB says heirs who receive a due and payable notice on a HECM have 30 days to buy, sell or turn the home over, and that it might be possible to extend that up to six months to sell. If that notice has arrived, the date on it is the one to plan the sale around. See [a reverse mortgage after the borrower dies](/guides/reverse-mortgage-after-the-borrower-dies-in-idaho).",
        ],
        claims: ["im-garn-exempt-transfers-on-death", "rv-cfpb-heirs-30-days-up-to-six-months"],
      },
      {
        heading: "Property tax and income tax after a death",
        body: [
          "An Idaho homestead that qualified the year before keeps its exemption through the year of the owner's death and the following tax year, as long as it stays part of the estate. After that the next owner has to qualify in their own right. If the estate has stopped paying the tax, Idaho issues a tax deed to the county when a delinquency is not redeemed within three years; our guide on [foreclosure and tax delinquency](/guides/idaho-foreclosure-vs-property-tax-delinquency) sets out that clock.",
          "For income tax, IRS Publication 523 says the basis of an inherited home is generally its fair market value on the date of death, or on the alternate valuation date if the personal representative chooses it. That can be higher or lower than what the owner paid. A tax professional should apply it to the estate.",
        ],
        claims: ["pt-homestead-death-carryover", "id-tax-deed-three-year-delinquency", "cg-irs-inherited-home-basis-pub523"],
      },
      {
        heading: "When several heirs want different things",
        body: [
          "If the house was held with a spouse who has died, [selling a house after a spouse dies in Idaho](/guides/selling-a-house-after-a-spouse-dies-in-idaho) covers community property and survivorship first, and a house titled in a trust is sold by the trustee, as [selling a house in a living trust](/guides/selling-a-house-in-a-living-trust-in-idaho) explains. A house cannot be split five ways; money can. That is often the whole reason an estate sells. What helps most at that stage is one number every heir can check, with the arithmetic laid out, and a closing date that suits the estate rather than the buyer.",
          "We deal with the personal representative, because that is who signs. If heirs want to see how the number was built, we will walk through it with them too.",
        ],
      },
      {
        heading: "When the deed of distribution names several heirs",
        body: [
          "A house distributed to several heirs is owned by all of them together, so a sale of the whole house is a sale of every heir's share. Idaho Code 55-508 says every interest in real estate \"granted or devised to two (2) or more persons, other than executors or trustees, as such constitutes a tenancy in common, unless expressly declared in the grant or devise to be otherwise.\" Read the deed of distribution itself for how it vests title.",
          "Idaho has a court route for heirs who cannot agree, and its timing matters. Before the estate is closed, 15-3-911 lets the personal representative or any one of the heirs ask the probate court to partition property in which several heirs are entitled to undivided interests. The court \"may direct the personal representative to sell any property which cannot be partitioned without prejudice to the owners and which cannot conveniently be allotted to any one party.\"",
          "After distribution the heirs are co-owners like any others. Idaho Code 6-501 lets one or more co-tenants bring an action for partition, and for a sale \"if it appears that a partition cannot be made without great prejudice to the owners.\" Both are lawsuits. An Idaho attorney should weigh either one against simply agreeing a sale, and the [probate guide](/guides/selling-a-house-in-probate-in-idaho) explains how the estate stage works.",
        ],
        claims: ["sv-cointerests-in-common-unless-declared", "ih-partition-for-distribution", "ih-cotenant-partition-action"],
      },
      {
        heading: "Each heir who sells gets a Form 1099-S",
        body: [
          "The title company closing the sale reports it to the IRS on Form 1099-S, and with several heirs it files one for each of them. IRS instructions say that for multiple transferors of the same real estate the filer \"must file a separate Form 1099-S for each transferor,\" and must ask the transferors, at or before closing, how the gross proceeds are split among them. That request and the answer do not have to be in writing.",
          "The split the heirs give is the one reported. If no allocation comes back, or the heirs give conflicting ones, the instructions say to report the total unallocated gross proceeds on each heir's form. The filer must also ask each seller for a taxpayer identification number no later than closing. Agreeing the split before the closing date keeps each heir's form matched to what that heir received. What each heir then owes, if anything, starts from the date-of-death basis above and is a question for a tax professional.",
        ],
        claims: ["cl-1099s-reports-real-estate-sales", "ih-1099s-multiple-transferors-allocation", "ih-1099s-unallocated-proceeds-each-form", "cl-1099s-tin-requested-at-closing", "cg-irs-inherited-home-basis-pub523"],
      },
      {
        heading: "Selling an inherited house with someone still living in it",
        body: [
          "Nobody has to move out before you ask us for a number. We buy inherited houses with an occupant still in them, whether that is a relative who lived with the person who died, a tenant or someone with no right to be there.",
          "While the estate is open, Idaho lets the personal representative leave real property with the person presumptively entitled to it until the representative judges that possession is needed for administration. The same section requires the personal representative to pay taxes on, and take reasonable steps to manage, protect and preserve, the estate in their possession.",
          "Who the occupant is decides which rules apply. A tenant with a lease is covered in [selling a rental with tenants](/guides/selling-a-rental-with-tenants-in-idaho). Someone living there without permission is covered in [squatters and unauthorized occupants](/guides/squatters-and-unauthorized-occupants-in-idaho), which sets out the sheriff's process and the cases that have to go through the courts instead. An heir who co-owns the house is in neither group, which is where the partition rules above apply.",
        ],
        claims: ["pb-pr-possession-and-taxes"],
      },
      {
        heading: "What selling an inherited house to us looks like",
        body: [
          "Whoever holds title sends the address or calls (208) 779-4247: the heir, every heir together if the house was distributed to several, or the personal representative if the estate is still open. We come back with a number and the working behind it, with any mortgage or reverse mortgage paid from the proceeds at closing. Nothing has to be cleared, cleaned or repaired, and the sale closes through a local title company on the date you choose. The steps are on [how it works](/how-it-works).",
        ],
      },
      {
        heading: "When you should list it instead",
        body: [
          "If the heirs agree, the house is tidy and nobody needs the money quickly, listing it will usually net more, even after commission. If one heir wants to keep the house and buy the others out, that can be cheaper for everyone than any sale. A direct sale suits heirs who want one checkable number and a fixed date. We would rather say so than let you find out afterwards.",
        ],
      },
    ],
  },

  {
    slug: "sell-probate-house-idaho",
    kind: "situation",
    title: "We Buy Probate Houses in Boise, Idaho",
    h1: "We buy probate houses in Boise and Ada County",
    eyebrow: "Probate",
    description:
      "We buy probate houses in Boise and Ada County, in any condition, with our own capital. The personal representative signs; the estate picks the closing date.",
    published: "2026-11-26",
    updated: "2026-12-10",
    guides: ["selling-a-house-in-probate-in-idaho", "selling-an-inherited-house-in-idaho", "inheriting-a-house-with-a-mortgage-in-idaho"],
    intro: [
      "Yes, a house can be sold while it is in probate in Idaho, and we buy probate houses in Boise and across Ada County in whatever condition the estate finds them. The person who signs is the appointed personal representative, once letters have issued, and in most estates that person can sell without a court order unless the will or a formal proceeding says otherwise. The estate sets the closing date.",
      NOT_ADVICE,
    ],
    sections: [
      {
        heading: "Who can sell a house in probate in Idaho",
        body: [
          "Idaho gives an appointed personal representative the same power over the title to estate property that an absolute owner would have, held in trust for creditors and others interested in the estate, and says that power may be used without notice, hearing or court order. The transactions Idaho Code 15-3-715 authorises include selling real property of the estate for cash or credit.",
          "Three limits travel with that. The power belongs to an appointed personal representative: to acquire it a person must be appointed, qualify and be issued letters, so being named executor in a will is not enough on its own. It is subject to any restriction in the will or an order in a formal proceeding, and to the statutory priorities for claims. And it is a power held for the benefit of the people interested in the estate. Our guide to [selling a house in probate in Idaho](/guides/selling-a-house-in-probate-in-idaho) sets out the statutes.",
        ],
        claims: ["id-pr-power-over-title", "pb-pr-may-sell-real-property", "pb-letters-required", "id-pr-powers-limited-by-will"],
      },
      {
        heading: "Can the personal representative buy the house from the estate?",
        body: [
          "It can, but the sale is open to challenge by the other people interested in the estate. Idaho Code 15-3-713 says \"Any sale or encumbrance to the personal representative, his spouse, agent or attorney, or any corporation or trust in which he has a substantial beneficial interest, or any transaction which is affected by a substantial conflict of interest on the part of the personal representative, is voidable by any person interested in the estate except one (1) who has consented after fair disclosure.\"",
          "The section names two further exits: the will or a contract the person who died signed \"expressly authorized the transaction,\" or \"the transaction is approved by the court after notice to interested persons.\" This comes up most often when the sibling serving as personal representative wants to keep the house and buy out the others. Which exit fits, and how to document it, is for the estate's attorney.",
          "Under 15-3-712, a personal representative who exercises a power improperly is liable to interested persons for the resulting loss, to the same extent as a trustee of an express trust, and a purchaser's rights are decided under 15-3-713 and 15-3-714.",
        ],
        claims: ["ps-conflict-sale-to-pr-voidable", "ps-improper-exercise-liability", "pb-good-faith-buyer-protected"],
      },
      {
        heading: "Where an Ada County probate is opened",
        body: [
          "Probate is opened in the county where the person who died lived, not where the house is, so a Boise house owned by someone who lived in Canyon County is probated there. Ada County probates are heard by magistrate judges in the Fourth Judicial District.",
        ],
        claims: ["pb-venue-domicile-county", "pb-ada-magistrates-hear-probates", "pb-fourth-district-ada"],
      },
      {
        heading: "Which family member gets appointed",
        body: [
          "Idaho Code 15-3-203 sets who has priority to be appointed, starting with the person named in a probated will. Where several heirs share a priority, they must agree on one person to act, and that is the person who signs our purchase agreement. The full order is in our [Idaho probate guide](/guides/selling-a-house-in-probate-in-idaho).",
        ],
        claims: ["pb-appointment-priority"],
      },
      {
        heading: "When two or more personal representatives serve together",
        body: [
          "Siblings are sometimes appointed jointly, and then a majority has to agree to the sale. Idaho Code 15-3-717 says that, unless the will provides otherwise, \"the concurrence of a majority is required on all acts connected with the administration and distribution of the estate.\" Idaho's text says a majority, so with two corepresentatives that means both.",
          "The section lists exceptions: receiving property due the estate, emergency action to preserve the estate when everyone cannot be reached in time, and a corepresentative delegated to act for the others. It also protects a person dealing with a corepresentative who is \"actually unaware that another has been appointed to serve with him,\" or who is told that the representative may act alone for one of those reasons. Which of them signs the purchase agreement and the deed is worth settling with the title company before the contract, not at closing.",
        ],
        claims: ["ps-corepresentatives-majority", "ps-corepresentative-dealer-protected"],
      },
      {
        heading: "Selling before the creditor period ends",
        body: [
          "The sale does not have to wait for the creditor period to run out: the power to sell is not written as conditional on it, though that period controls when the estate can close. When to sell relative to it is a decision for the personal representative and the estate's attorney, and the [probate guide](/guides/selling-a-house-in-probate-in-idaho) sets out the clock.",
        ],
        claims: ["pb-creditor-notice-four-months", "pb-close-no-earlier-six-months"],
      },
      {
        heading: "What the personal representative owes the heirs on the sale",
        body: [
          "The personal representative sells as a fiduciary for everyone interested in the estate. Idaho Code 15-3-703 says a personal representative \"shall observe the standards of care applicable to trustees as described by section 15-7-302,\" and must settle the estate \"as expeditiously and efficiently as is consistent with the best interests of the estate.\" Section 15-7-302 sets that standard as what \"would be observed by a prudent man dealing with the property of another.\"",
          "Neither section names a price, requires an appraisal or requires the house to be listed. They set the standard the sale is measured against, which is one reason we show the arithmetic behind our number. Whether a given price meets the standard is a question for the estate's attorney, and listing is weighed against a direct sale at the foot of this page.",
        ],
        claims: ["ps-pr-fiduciary-trustee-standard", "ps-trustee-prudent-man-standard"],
      },
      {
        heading: "What the Ada County Recorder needs from an estate sale",
        body: [
          "A sale by an estate ends with a deed signed by the personal representative, recorded with the Ada County Recorder. Idaho lets letters of a personal representative, and any deed the representative signs, be recorded in the county where the property is, and from filing they give notice of their contents to everyone. Before any instrument can be recorded, the signature must be acknowledged before a notary. The court clerk issues certified copies of letters, and the certificate shows the date of appointment.",
          "The Recorder's Office does not carry blank deed forms, but it can notarise documents that will be recorded with it. Its fee schedule lists probate deeds and decrees of distribution in the same deed category as warranty and quitclaim deeds. A buyer who deals in good faith with a personal representative is protected as if the power were properly used, unless a restriction on a supervised representative is endorsed on the letters, which is one reason the letters matter at closing.",
        ],
        claims: [
          "pb-letters-recordable",
          "cl-acknowledgment-required-to-record",
          "pb-certified-letters-date",
          "sp-rec-ada-notary-and-deed-category",
          "pb-good-faith-buyer-protected",
        ],
      },
      {
        heading: "If the estate is under supervised administration",
        body: [
          "A supervised personal representative can usually still sell without a separate order. Idaho Code 15-3-504 says that, unless restricted by the court, a supervised personal representative has \"without interim orders approving exercise of a power, all powers of personal representatives,\" but \"shall not exercise his power to make any distribution of the estate without prior order of the court.\"",
          "Any other restriction the court orders \"must be indorsed on his letters of appointment and, unless so indorsed, is ineffective as to persons dealing in good faith with the personal representative.\" An endorsed restriction does bind a buyer, so what is written on the face of the letters matters, not only the appointment date.",
          "Supervision is not the default. Under 15-3-502 an interested person or the personal representative may ask for it at any time. The court orders it if the will directs it, unless circumstances have changed and there is no necessity. If the will directs unsupervised administration, the court orders supervision only on a finding that it is necessary to protect the people interested in the estate.",
        ],
        claims: ["ps-supervised-powers-and-endorsed-restrictions", "ps-supervised-when-ordered", "pb-supervised-administration", "pb-good-faith-buyer-protected"],
      },
      {
        heading: "The small estate affidavit does not reach the house",
        body: [
          "Idaho's small estate affidavit collects debts and personal property, and Ada County says it does not transfer real estate. If a house is in the estate, plan on an appointment, and open it within three years of the death.",
        ],
        claims: ["pb-ada-small-estate-affidavit-no-real-estate", "pb-probate-three-year-limit"],
      },
      {
        heading: "The disclosure form does not apply to the estate's sale",
        body: [
          "A transfer by a fiduciary administering an estate is exempt from Idaho's disclosure form, though the act keeps every other duty to disclose. The heir's side of that rule is in [selling an inherited house in Idaho](/guides/selling-an-inherited-house-in-idaho).",
        ],
        claims: ["id-disclosure-exempt-estate-fiduciary", "id-disclosure-other-duties-preserved"],
      },
      {
        heading: "If nobody is administering the estate",
        body: [
          "Sometimes an owner dies and no family member steps forward. The Ada County Treasurer serves as ex officio public administrator, responsible for administering the estates of decedents with no one else to administer them. That is the office the question ultimately reaches.",
        ],
        claims: ["ada-treasurer-ex-officio-public-administrator"],
      },
      {
        heading: "If an heir asks the court to stop the sale",
        body: [
          "An heir who objects can go to the court, and two Idaho sections can pause a sale that is under way. Under 15-3-607, anyone who appears to have an interest in the estate can petition for a temporary order restraining the personal representative from specified acts. The court can grant it if the representative \"may take some action which would jeopardize unreasonably the interest\" of an interested person. \"Persons with whom the personal representative may transact business may be made parties,\" and the hearing is set within ten days unless the parties agree otherwise.",
          "Under 15-3-611, an interested person may petition at any time to remove the personal representative for cause. Once the representative receives notice of removal proceedings, unless the court orders otherwise under 15-3-607, the representative \"shall not act except to account, to correct maladministration or preserve the estate.\" If either petition is filed after a purchase agreement is signed, the timing of the closing becomes a question for the court and the estate's attorney.",
        ],
        claims: ["ps-restraining-order-on-pr", "ps-removal-petition-limits-pr-acts"],
      },
      {
        heading: "What a probate sale looks like with us",
        body: [
          "Once letters have issued, the personal representative sends the address or calls (208) 779-4247, and we come back with a number and the working behind it. We buy with our own capital, so the estate is not waiting on a buyer's lender while the creditor period runs. The deed the personal representative signs is recorded through a local title company on the date the estate chooses, and three weeks is realistic once the paperwork is in hand.",
        ],
      },
      {
        heading: "When you should list it instead",
        body: [
          "If the estate has months left in its creditor period anyway, and the house is tidy enough to finance, listing it will usually net the estate more, even after commission. A direct sale is worth its discount when the estate needs certainty or the house needs work nobody wants to fund. We will say which we think it is.",
        ],
      },
    ],
  },

  {
    slug: "sell-house-as-is-idaho",
    kind: "situation",
    title: "Sell My House As-Is in Boise, Idaho (No Repairs)",
    h1: "Sell your Boise house as-is: no repairs",
    eyebrow: "As-is sale",
    description:
      "Selling a house as-is in Idaho? We buy in Boise and across Ada County with no repairs. What Idaho disclosure still asks of you, and how condition is priced.",
    published: "2026-11-12",
    updated: "2026-12-10",
    guides: ["idaho-seller-disclosure-when-selling-as-is", "selling-a-house-with-unpermitted-work-in-ada-county", "selling-a-house-with-a-well-or-septic-in-ada-county", "how-a-property-sale-closes-in-idaho", "taxes-when-you-sell-a-house-in-idaho"],
    intro: [
      "Yes. You can sell a house as-is in Idaho, and we buy houses in Boise and the rest of Ada County in any condition without asking for a single repair. As-is decides who fixes the house: nobody. It does not switch off Idaho's disclosure law. The seller of a one-to-four unit home still owes the property condition disclosure form unless the transfer is one of the statutory exemptions. A house damaged by fire or water is covered in [selling a fire-damaged house in Ada County](/guides/selling-a-fire-damaged-house-in-ada-county).",
      NOT_ADVICE,
    ],
    sections: [
      {
        heading: "As-is is about repairs, not about disclosure",
        body: [
          "Idaho requires the seller of residential real property of one to four dwelling units, including non-owner-occupied rentals, to complete a property condition disclosure form unless the transfer is exempt. Idaho Code 55-2505 lists sixteen kinds of exempt transfer. Selling as-is, or selling for cash, is not one of them.",
          "The full rules and every exemption are in our guide to [Idaho seller disclosure when selling as-is](/guides/idaho-seller-disclosure-when-selling-as-is). This page is about what that means for a sale of your house, to us or to anyone.",
        ],
        claims: ["id-disclosure-required-1-to-4-units", "id-disclosure-sixteen-exemptions"],
      },
      {
        heading: "When the form is due in an as-is sale",
        body: [
          "The form goes to the buyer within ten days of accepting the offer, and a buyer who receives it after signing may rescind within three business days on a specific objection. In practice an honest, early form is what keeps an as-is sale on its date.",
        ],
        claims: ["id-disclosure-deliver-within-ten-days", "id-disclosure-rescission-three-days"],
      },
      {
        heading: "What you disclose is what you actually know",
        body: [
          "The form records what the seller actually knows; it is not a warranty and not a substitute for an inspection. That matters for the houses people most often sell as-is: [a rental you never lived in](/sell-rental-property-idaho), a parent's house, [a property you inherited](/sell-inherited-house-idaho). You disclose what you know, and you are not expected to describe a crawlspace you have never been in.",
        ],
        claims: ["id-disclosure-actual-knowledge-not-warranty"],
      },
      {
        heading: "What an as-is clause leaves in place",
        body: [
          "Idaho's disclosure duties stay in place under an as-is clause: the act preserves any duty to disclose that arises elsewhere in the Idaho Code or under Idaho common law, and it requires every disclosure to be made in good faith, which it defines as honesty in fact. A person who willfully or negligently fails to perform the act's duties is liable for the buyer's actual damages. The [disclosure guide](/guides/idaho-seller-disclosure-when-selling-as-is) covers the rest, and an Idaho attorney can say what a particular as-is clause does.",
        ],
        claims: ["id-disclosure-other-duties-preserved", "id-disclosure-good-faith-honesty-in-fact", "id-disclosure-failure-actual-damages"],
      },
      {
        heading: "Houses built before 1978",
        body: [
          "For housing built before 1978, federal rules require the seller to give the buyer an EPA-approved lead hazard pamphlet and disclose any known lead-based paint before the buyer is obligated. The buyer also gets a 10-day period to have the property assessed or inspected unless the parties agree otherwise in writing, and the buyer may waive it in writing. Expect that paperwork from any buyer, us included.",
        ],
        claims: ["fed-lead-paint-pre-1978-seller-disclosure", "fed-lead-paint-ten-day-evaluation"],
      },
      {
        heading: "Unpermitted work in an as-is sale",
        body: [
          "The disclosure form asks, at question 8, whether substantial additions or alterations were made without a building permit, and an old garage conversion counts if you know about it. What happens next depends on [who issues permits for the parcel](/sell-house-code-violations-idaho). For us, unpermitted work is a line in the arithmetic, not a reason to walk away.",
        ],
        claims: ["cv-form-q8-additions-without-permit"],
      },
      {
        heading: "Wells, septic and the lender problem",
        body: [
          "If the house is on a private well or a septic system, the lender question gets sharper. Central District Health describes a mortgage survey, which locates the well or septic system and checks it before a sale, as something a lender often requests. That is one more step a financed buyer can fail on an as-is house.",
          "If you have a well, IDWR's online well construction search holds most driller's reports from July 1987 on, and the tag number on the casing is the quickest way to find yours. We buy with our own capital, so there is no lender in our purchase to ask for a survey. What the rules say about each system is in our guide to [selling a house with a well or septic in Ada County](/guides/selling-a-house-with-a-well-or-septic-in-ada-county).",
        ],
        claims: ["ws-cdh-mortgage-survey-lender-request", "ws-idwr-well-construction-search"],
      },
      {
        heading: "Why does condition shrink the pool of buyers for an as-is house?",
        body: [
          "Because a buyer who borrows through FHA, VA or a loan sold to Fannie Mae needs the house itself to qualify. HUD's Handbook 4000.1 says FHA's Minimum Property Requirements are general requirements that all homes insured by FHA be safe, sound, and secure. When the appraiser finds a house falls short, the appraiser must note all repairs needed to bring it into line, together with the estimated cost to cure.",
          "The lender then has two outcomes under the handbook. Where defective conditions exist and correction is not feasible, the lender must reject the property. Otherwise it may approve the property only after confirming that every defect the appraiser reported has been corrected. HUD defines defective conditions as defective construction, evidence of continuing settlement, excessive dampness, leakage, decay, termites, environmental hazards, or other conditions affecting the health and safety of occupants, collateral security or structural soundness.",
          "So if an FHA appraiser reports defects on a house the seller has decided not to repair, someone still has to correct them before that buyer's lender can approve the house.",
        ],
        claims: ["ai-fha-mpr-safe-sound-secure", "ai-fha-reject-or-correct-before-approval", "ai-fha-defective-conditions-defined"],
      },
      {
        heading: "What does a VA appraisal require of a house sold as-is?",
        body: [
          "It requires the house to meet VA's Minimum Property Requirements before VA guarantees the loan. VA's Lenders Handbook says those requirements help ensure a property is safe, structurally sound and sanitary, and the appraiser prepares the appraisal subject to the completion of any MPR repairs that appear to be needed.",
          "Chapter 12 of the handbook says conditions that impair the safety, sanitation or structural soundness of the dwelling make the property unacceptable until they have been remedied. Its examples are defective construction, poor workmanship, evidence of continuing settlement, excessive dampness, leakage, decay and termites. The same chapter tells appraisers not to recommend repairs of cosmetic items, minor deferred maintenance or normal wear and tear,.",
          "There is a narrow exception. After the Notice of Value is issued, VA will consider waiving MPR repairs only if the Veteran signs the request, the lender concurs, and the property is habitable from the standpoint of safety, structural soundness and sanitation.",
        ],
        claims: ["ai-va-mprs-before-guaranty", "ai-va-defective-conditions-unacceptable", "ai-va-no-cosmetic-repairs", "ai-va-waiver-of-mpr-repairs"],
      },
      {
        heading: "How do conventional loans treat a house in poor condition?",
        body: [
          "Fannie Mae's Selling Guide sorts houses by condition rating, C1 through C6, and C6 is the line. The guide defines C6 as improvements with substantial damage or deferred maintenance, with deficiencies or defects severe enough to affect safety, soundness or structural integrity. If any portion of the dwelling is rated C6, the whole dwelling must be. Loans secured by C6 properties are not eligible for sale to Fannie Mae until those deficiencies are repaired to at least a C5 rating.",
          "C5 is treated differently. The guide describes it as obvious deferred maintenance and a need for some significant repairs, and it lists C1 through C5 as eligible in as-is condition. A worn house can still carry a loan sold to Fannie Mae. A house with a defect that goes to safety or structure cannot, until someone repairs it.",
        ],
        claims: ["ai-fnm-c6-definition", "ai-fnm-c6-repair-to-c5", "ai-fnm-c1-to-c5-eligible-as-is"],
      },
      {
        heading: "Who do those lender rules bind, and who do they not?",
        body: [
          "They bind loans. The FHA requirements apply to homes insured by FHA, the VA requirements apply before VA guarantees a loan, and the Fannie Mae ratings decide which loans Fannie Mae will buy. We buy with our own capital, so our purchase carries no FHA, VA or Fannie Mae loan for the house to qualify for.",
          "A financed buyer is still possible for a house that needs work. HUD's handbook provides for 203(k) mortgages, where the lender confirms that the property will meet FHA's criteria upon completion of repairs and improvements. If a buyer with that kind of loan is interested and you can wait while the work is planned, listing may serve you better than a direct sale.",
        ],
        claims: ["ai-fha-mpr-safe-sound-secure", "ai-va-mprs-before-guaranty", "ai-fnm-c6-repair-to-c5", "ai-fha-203k-after-repairs"],
      },
      {
        heading: "How we price a house that needs work",
        body: [
          "Our offer is built from four numbers, and we show you all of them: what the house would be worth after the work, what the work costs, what it costs us to hold and resell it, and the margin we run on. Condition moves the second number. It does not change the method.",
          "You see the same arithmetic we use, so you can check it, argue with a line of it, or set it beside what listing would net. More detail is on [how we calculate an offer](/how-we-calculate-an-offer).",
        ],
      },
      {
        heading: "Title, closing and tax on an as-is sale",
        body: [
          "Idaho bars a title insurer from issuing a policy until the title has been searched and examined, so the title company runs that search before any closing we are part of. How the money and documents move is in our guide to [how a property sale closes in Idaho](/guides/how-a-property-sale-closes-in-idaho).",
          "Tax does not care whether the house was sold as-is. IRS Topic 701 says a seller may qualify to exclude up to $250,000 of gain on a main home, or $500,000 on a joint return, if the ownership and use tests are met: in general, owning and living in it for at least 24 months of the 5 years before the sale. Our guide to [taxes when you sell a house in Idaho](/guides/taxes-when-you-sell-a-house-in-idaho) sets out the federal and Idaho rules; a tax professional applies them.",
        ],
        claims: ["cl-title-search-before-policy", "cg-irs-exclusion-250k-500k", "cg-irs-ownership-and-use-tests"],
      },
      {
        heading: "What an as-is sale looks like with us",
        body: [
          "No repairs, no cleaning, no showings. Send the address or call (208) 779-4247; we come back with a number and the working behind it. We buy with our own capital, so there is no lender inspection or appraisal for the house to fail. If you accept, the sale closes through a local title company on the date you choose. Three weeks is realistic when you need speed, and later is fine.",
        ],
      },
      {
        heading: "When as-is is the wrong move",
        body: [
          "If the house needs only light cosmetic work, you have a few months, and you can face the showings, listing it, even as-is, will usually net more. A direct sale buys certainty and time back, and it costs some of the price. We will tell you plainly if we think the trade is wrong for you.",
        ],
      },
    ],
  },

  {
    slug: "sell-rental-property-idaho",
    kind: "situation",
    title: "Sell a Rental Property With Tenants in Boise, Idaho",
    h1: "Sell a Boise rental property with tenants in place",
    eyebrow: "Rental property",
    description:
      "We buy rentals with tenants in place in Boise and across Ada County, up to a fourplex. What Idaho law says happens to the lease, the deposit and notice.",
    published: "2026-11-12",
    updated: "2026-12-10",
    guides: ["selling-a-rental-with-tenants-in-idaho"],
    intro: [
      "Yes. You can sell an Idaho rental with the tenants still living in it, and we buy occupied and vacant rentals up to a fourplex in Boise and across Ada County. A sale does not end a tenancy by itself. When an Idaho rental changes hands during a tenancy, the new owner becomes liable for refunding the tenants' security deposits, so the deposits are part of the deal rather than an afterthought.",
      NOT_ADVICE,
    ],
    sections: [
      {
        heading: "The deposit follows the property",
        body: [
          "Idaho Code 6-321 makes the new owner liable for refunding tenants' security deposits when a rental changes ownership during a tenancy. In a sale that means the deposits are a closing item, accounted for between seller and buyer, rather than something left to sort out later with the tenant.",
          "The refund rules do not change with the owner. If no time is fixed by agreement a refund is due within 21 days, and in any case within 30 days of the tenant surrendering the premises. Normal wear and tear cannot be charged against it, and any refund of less than the full deposit must come with a signed, itemised statement of what was kept, why, and what it was spent on. That is the reason a buyer asks for the deposit ledger: the new owner is the one who will have to write that statement.",
        ],
        claims: ["id-deposit-liability-transfers-on-sale", "id-deposit-refund-timing", "id-deposit-no-normal-wear-and-tear", "sp-rt-deposit-itemized-statement"],
      },
      {
        heading: "If a property manager holds the deposits",
        body: [
          "Idaho requires deposits for a residential rental managed by a landlord's third-party manager to be kept in a separate account at a federally insured institution, apart from the manager's operating account. The rule does not apply to an owner managing their own property or to a real estate licensee, among other exemptions. Either way, before closing it helps to know exactly where each tenant's deposit sits and who will release it to the title company.",
        ],
        claims: ["sp-rt-deposit-third-party-manager-account"],
      },
      {
        heading: "Does Idaho law say the tenants must be told about the sale?",
        body: [
          "The deposit statute does not. Idaho Code 6-321(3) reads, in full: \"If security deposits have been made as to a particular rental or lease property, and the property changes ownership during a tenancy, the new owner shall be liable for refund of the deposits.\" It settles who owes the refund. It says nothing about notifying the tenants, moving the money, or when either happens.",
          "The details a tenant relies on sit in the lease. The Idaho Attorney General's Landlord and Tenant Manual says a written lease should give the names, addresses and phone numbers of the landlord or management company, and of the owner where a manager is involved. It should also name the financial institution that holds the deposit. A sale changes some of those facts. How the tenants hear about it, and how the deposit money moves at closing, are written into the purchase contract. An attorney can help if a lease is unusual.",
        ],
        claims: ["id-deposit-liability-transfers-on-sale", "rs-ag-lease-contact-and-deposit-bank"],
      },
      {
        heading: "Leases, notice and the recording act",
        body: [
          "Idaho's recording act makes most unrecorded conveyances of real property void against a later good-faith purchaser, but it carves out a lease for a term not exceeding one year. A tenancy at will is different again: Idaho Code 55-208 says the landlord may end it with written notice to leave within a period of not less than one month, and the tenant may end it with the same notice. Which kind of tenancy you have, and whether a sale changes anything about it, is a question for an attorney.",
          "Our guide to [selling a rental with tenants in Idaho](/guides/selling-a-rental-with-tenants-in-idaho) sets out what each statute says. What it means for a sale to us is simpler: we want to see every lease, and we price the property with the tenancy as it actually is.",
        ],
        claims: ["id-recording-act-lease-one-year-carveout", "sp-rt-tenancy-at-will-one-month"],
      },
      {
        heading: "Disclosure still applies to a rental",
        body: [
          "Idaho's property condition disclosure covers residential property of one to four units, expressly including non-owner-occupied rentals. Owning it as an investment does not exempt the sale, although what you disclose is what you actually know, which for a house you have never lived in may be not much.",
        ],
        claims: ["id-disclosure-required-1-to-4-units", "id-disclosure-actual-knowledge-not-warranty"],
      },
      {
        heading: "Occupants who are not tenants",
        body: [
          "Idaho has a limited alternative remedy that lets a residential owner ask the county sheriff to remove people unlawfully occupying a dwelling, subject to a list of conditions that, among other things, excludes current and former tenants and immediate family members. Ada County's court-assistance eviction forms, by contrast, are written only for a tenant who has not paid rent. Which route applies depends on who the occupant is, and that is a legal question.",
          "We buy with occupants in place. The property does not need to be empty before we make an offer.",
        ],
        claims: ["id-6-310a-remove-unauthorized-persons", "ada-eviction-forms-nonpayment-only"],
      },
      {
        heading: "Boise and Meridian rules that follow a rental",
        body: [
          "Some obligations attach to the property rather than the person. [In Meridian](/sell-my-house-fast-meridian-id), city utility accounts stay with the property and any debt for city services is the owner's responsibility regardless of who used them, so a tenant's unpaid balance is the owner's to settle. [In Boise](/sell-my-house-fast-boise-id), the short-term rental license was repealed in 2026, though the city still enforces its nuisance, noise, parking, safety and occupancy rules.",
        ],
        claims: ["meridian-utility-debt-stays-with-property", "boise-str-license-repealed-2026"],
      },
      {
        heading: "Tax on selling a former home you rented out",
        body: [
          "IRS Publication 523 (2025) says gain is not excludable to the extent it is allocable to periods of nonqualified use after 2008, with exceptions, and that the part of the gain equal to depreciation allowed or allowable on rental use after May 6, 1997 cannot be excluded. If the rental was once your home, those two rules affect how much of the main-home exclusion survives. A tax professional should run the numbers before you sign anything.",
        ],
        claims: ["cg-irs-nonqualified-use", "cg-irs-depreciation-not-excludable"],
      },
      {
        heading: "Can selling the rental be part of a 1031 exchange?",
        body: [
          "It can, if you set one up before closing, and the rules are the IRS's. The IRS describes a like-kind exchange as trading real property used for business or held as an investment for other business or investment property of the same type. Generally no gain or loss is recognized under Section 1031, but money or other property received in the exchange is taxed as gain to that extent. Under the Tax Cuts and Jobs Act, Section 1031 covers only real property, and property held primarily for sale does not qualify. Improved and unimproved real property are generally like-kind to each other, though U.S. property is not like-kind to property abroad.",
          "Two deadlines start the day you transfer the property you give up, which in a sale is the closing. IRS Publication 544 says the replacement must be identified within 45 days. It must be received by the 180th day or the due date of that year's tax return with extensions, whichever comes first. If you actually or constructively receive the sale money before you receive the replacement, the IRS treats the deal as a sale, not an exchange. A transfer made through a qualified intermediary is treated as an exchange.",
          "You choose the closing date in a sale to us, so both clocks start on a day you pick. Whether an exchange suits you, and who acts as intermediary, are questions for a tax professional before you sign.",
        ],
        claims: ["rs-irs-like-kind-exchange-defined", "rs-irs-1031-real-property-only", "rs-pub544-45-and-180-days", "rs-pub544-receipt-of-money-ends-exchange"],
      },
      {
        heading: "What is depreciation recapture when an Idaho rental sells?",
        body: [
          "It is the part of the gain the IRS taxes differently because the building was depreciated. Publication 544 says that when depreciable property is sold at a gain, part or all of the gain may have to be treated as ordinary income. A rental building is section 1250 property; the land under it is not, because land is not depreciable. Gain on section 1250 property is ordinary income to the extent of additional depreciation, which for property held over a year means depreciation above the straight-line amount. Straight-line depreciation on property held longer than a year leaves no additional depreciation, subject to the publication's other conditions.",
          "The remaining depreciation still counts. IRS Topic 409 says the portion of any unrecaptured section 1250 gain from selling section 1250 real property is taxed at a maximum 25% rate. Publication 544 tells owners to keep permanent records of the depreciation \"allowed or allowable\" on the property, because recapture is figured from them. Idaho's own treatment of the gain is covered in [taxes when you sell a house in Idaho](/guides/taxes-when-you-sell-a-house-in-idaho).",
        ],
        claims: ["rs-pub544-recapture-records", "rs-pub544-section-1250-recapture", "cg-irs-capital-gain-rates-ty2025"],
      },
      {
        heading: "Do suspended rental losses come back when you sell?",
        body: [
          "Generally yes, when the whole rental is sold. IRS Publication 925 says passive activity losses not yet allowed, including the current year's, are generally allowed in full in the year you dispose of your entire interest in the activity. The sale has to be one in which all realized gain or loss is recognized, and the buyer must not be related to you.",
          "Publication 527 adds a point for a rental that sits empty while it is for sale. The ordinary and necessary costs of managing, conserving or maintaining a property held for rental are deductible until it sells. If it is not held out and available for rent while listed, those costs are not deductible rental expenses. A tax professional can say how either rule applies to your return.",
        ],
        claims: ["rs-pub925-losses-allowed-on-full-disposition", "rs-pub527-vacant-while-listed"],
      },
      {
        heading: "Up to four units here; five and up is commercial",
        body: [
          "Ada County's residential appraisers value multi-family residential up to four units; apartments and higher-density residential go to commercial appraisers. We draw the same line. Duplexes, triplexes and fourplexes are bought as residential, on this page. Five units and up is priced on rent roll and income; see [multifamily](/commercial/multifamily).",
        ],
        claims: ["ada-residential-appraisal-scope"],
      },
      {
        heading: "What selling a rental to us looks like",
        body: [
          "Send the address, and if you have them, the leases, the rent roll and the deposit figures, or call (208) 779-4247. We come back with a number and how we built it. We buy with our own capital, so the deal does not depend on a lender's view of the tenancy, and we buy in any condition, including a unit that needs work between tenants. The sale closes through a local title company on the date you choose; three weeks is realistic.",
          "If the rental is in good shape, fully let and you have time, listing it to another investor may well net more. We will say so if we think that is your better route.",
        ],
      },
    ],
  },

  {
    slug: "sell-house-before-foreclosure-idaho",
    kind: "situation",
    title: "Sell Your House Before Foreclosure in Boise, Idaho",
    h1: "Sell your Boise house before the foreclosure sale",
    eyebrow: "Facing foreclosure",
    description:
      "Behind on payments in Boise or Ada County? We buy before the trustee's sale, the loan is paid off at closing, and you pick the date. Any condition.",
    published: "2026-11-12",
    updated: "2026-12-10",
    guides: ["how-to-avoid-foreclosure-in-idaho", "idaho-foreclosure-timeline", "short-sale-vs-deed-in-lieu-in-idaho", "after-a-foreclosure-sale-in-idaho", "foreclosure-rescue-scams-in-idaho", "bankruptcy-and-foreclosure-in-idaho", "idaho-foreclosure-vs-property-tax-delinquency"],
    intro: [
      "If a house in Boise or elsewhere in Ada County is heading toward a trustee's sale, selling it before the sale date is one option the owner still has. If the property is worth more than what is owed, it is the option that can leave the difference with the owner rather than at the auction. Idaho requires notice of a trustee's sale at least 120 days before the sale, so the clock is real but not instant.",
      NOT_ADVICE,
    ],
    sections: [
      {
        heading: "Three Idaho foreclosure dates that look alike",
        body: [
          "Most Idaho home loans are secured by a deed of trust, foreclosed by a trustee's sale rather than a lawsuit. Three different periods are involved, they run from different starting points, and they must not be added together or swapped.",
          "First, a federal rule: for a principal residence, a servicer may not make the first notice or filing for a foreclosure unless the loan is more than 120 days delinquent, with narrow exceptions. Second, Idaho's cure right: the notice of default is recorded with the recorder of the county where the property sits, in Ada County the Ada County Recorder, and within 115 days of that recording the owner may cure by paying the amount then due plus costs and fees, which reinstates the loan. Third, Idaho's notice of sale, which must be given at least 120 days before the day fixed for the sale.",
          "Our guide to [the Idaho foreclosure timeline](/guides/idaho-foreclosure-timeline) sets them out step by step. If a notice has arrived, the date printed on it is the one to plan around.",
        ],
        claims: [
          "ft-federal-120-day-delinquency",
          "ft-federal-principal-residence-scope",
          "ft-notice-of-default-recorded-and-mailed",
          "ft-cure-within-115-days",
          "id-trustee-sale-120-day-notice",
        ],
      },
      {
        heading: "What the notice of sale tells you",
        body: [
          "The notice of sale states the default, the sum owing, and the date, time and place of the sale. Plan around that date. Each step leading up to it is set out in our [Idaho foreclosure timeline](/guides/idaho-foreclosure-timeline).",
        ],
        claims: ["ft-notice-of-sale-contents"],
      },
      {
        heading: "Why a purchase contract signed now comes with an Idaho notice",
        body: [
          "Idaho Code 45-1602 covers any contract with the owner of record that transfers an interest in a home during the foreclosure period. The contract must be in writing, and it must come with a printed notice in at least 12-point boldface type. A purchase agreement is that kind of contract, and that includes one with us.",
          "The notice is headed \"NOTICE REQUIRED BY IDAHO LAW\". It warns that some individuals or businesses may say they can \"save\" a home from foreclosure, and that a plan to \"rescue\" the owner may cost valuable equity. It tells the owner to consult an attorney or financial professional, and it points to HUD's list of approved housing counselors.",
          "Section 45-1604 excludes regulated lenders, banks and credit unions, licensed mortgage lenders and brokers, and the owner's family from the Act. We are none of those, and we hold no mortgage lender or broker license. Under 45-1603 the owner may cancel within five business days of signing, by written notice in any form. Neither funds nor an interest in the property may be transferred until those days have passed. The rest of the Act is in [foreclosure rescue scams in Idaho](/guides/foreclosure-rescue-scams-in-idaho).",
        ],
        claims: ["vb-cfpa-written-notice-required", "fs-cfpa-notice-heading-and-rescission-line", "vb-cfpa-exclusions", "vb-cfpa-five-business-day-rescission"],
      },
      {
        heading: "The payoff figure is not your balance",
        body: [
          "Any sale pays the loan off at closing, so the number that matters is the payoff, which the CFPB says includes interest through the payoff day and may include unpaid fees. Weighing that figure against keeping the house is covered in [how to avoid foreclosure in Idaho](/guides/how-to-avoid-foreclosure-in-idaho).",
        ],
        claims: ["sk-cfpb-payoff-differs-from-balance"],
      },
      {
        heading: "How do I get the payoff figure for a closing date?",
        body: [
          "Ask the servicer in writing for a payoff statement as of the planned closing date. Under Regulation Z, 12 CFR 1026.36(c)(3), the servicer of a loan secured by a dwelling must give an accurate statement of the total needed to pay the loan in full as of a specified date. It is due within a reasonable time and no more than seven business days after a written request. A request from any person acting on your behalf counts too.",
          "The same rule relaxes that limit in foreclosure. If the servicer cannot provide the statement within seven business days because the loan is in foreclosure, it must provide it within a reasonable time. Make the request as soon as a closing date is in view.",
          "The payoff and the amount to cure are different figures. Idaho Code 45-1506(12) lets an owner cure within 115 days of the recording of the notice of default by paying the entire amount then due, with costs, a trustee's fee and attorney's fees as the note provides. The cure leaves out principal that would not yet be due without the default. The supplemental notice Idaho Code 45-1506C requires for some home loans states the amount needed to bring the loan current as of a stated date. A sale pays off the whole loan, so the figure the price has to cover is the payoff.",
        ],
        claims: ["sk-payoff-statement-seven-business-days", "sk-cure-right-115-days", "ft-loan-mod-form-thirty-days"],
      },
      {
        heading: "How the closing date has to fit before the sale date",
        body: [
          "Work back from the date in the notice of sale. Under Idaho Code 45-1506(8) a postponement happens only at the beneficiary's request, for no more than 30 days at a time, so an owner or a buyer cannot count on one. The [Idaho foreclosure timeline](/guides/idaho-foreclosure-timeline) has the full rule.",
          "Three steps then have to fit in front of that date. The purchase contract is signed, and Idaho's five business days pass before any money or title can move. The servicer sends its payoff statement, and the federal rule lets that take longer than seven business days when a loan is in foreclosure. Then the title company closes the sale and pays the loan from the price.",
          "You choose the closing date with us, and a three-week close is realistic. If the date in the notice is closer than that, say so first. The honest answer may be that a direct sale cannot fit, and another route has to come first.",
        ],
        claims: ["ft-postponement-thirty-days", "vb-cfpa-five-business-day-rescission", "sk-payoff-statement-seven-business-days"],
      },
      {
        heading: "What happens to the escrow balance and the deed of trust after the payoff?",
        body: [
          "Any balance left in an escrow account comes back from the servicer. Regulation X, 12 CFR 1024.34(b), requires a servicer to return to the borrower any amount remaining in an escrow account within its control within 20 days of the loan being paid in full. Legal public holidays, Saturdays and Sundays do not count toward the 20 days. The duty sits with the servicer, so ask it where the refund will be sent once you have moved.",
          "Paying the loan also starts the release of the deed of trust. Idaho Code 45-1514 has the trustee reconvey it on the beneficiary's written request. What to do if that never happens is in [selling a house with title problems in Idaho](/guides/selling-a-house-with-title-problems-in-idaho).",
        ],
        claims: ["fx-escrow-balance-returned-20-days", "sk-reconveyance-on-performance"],
      },
      {
        heading: "If the sale goes ahead",
        body: [
          "A trustee's sale ends the interest of everyone who was given notice, and they have no right to redeem from the purchaser. The purchaser is entitled to possession on the tenth day after the sale. The proceeds go first to the costs of the sale, then to the loan, then to later recorded liens, and only after that, if anything is left, to the former owner. Within 3 months of the sale the lender may also seek a money judgment for any balance still due.",
          "That order is the whole case for selling first when there is equity: in a sale you arrange, what is left after the payoff and any other liens comes to you at closing, rather than depending on what an auction brings. What follows a completed sale is in our guide to [what happens after a foreclosure sale](/guides/after-a-foreclosure-sale-in-idaho).",
        ],
        claims: ["ft-sale-final-no-redemption", "ft-possession-tenth-day", "as-proceeds-order-and-surplus", "ss-trustee-sale-deficiency-three-months"],
      },
      {
        heading: "Behind on property tax is a different, slower clock",
        body: [
          "A property tax delinquency does not lead to a trustee's sale; Idaho issues a tax deed only after a delinquency goes unredeemed for three years. If that is the problem, [selling a house with delinquent property taxes](/sell-house-delinquent-property-taxes-idaho) is the page for it.",
        ],
        claims: ["id-tax-deed-three-year-delinquency"],
      },
      {
        heading: "A sale before the date is still an ordinary sale",
        body: [
          "Idaho exempts the foreclosure sale itself from the property condition disclosure form, but a sale by the owner before that date is an ordinary sale. What the form asks is in our [seller disclosure guide](/guides/idaho-seller-disclosure-when-selling-as-is).",
        ],
        claims: ["id-disclosure-exempt-foreclosure"],
      },
      {
        heading: "What we can do, and what we cannot",
        body: [
          "We cannot stop a foreclosure, negotiate with your lender, or promise any outcome but our own purchase. The routes for keeping the house, and how a sale compares with them, are in [how to avoid foreclosure in Idaho](/guides/how-to-avoid-foreclosure-in-idaho). Bankruptcy changes the picture in its own way; see [bankruptcy and foreclosure in Idaho](/guides/bankruptcy-and-foreclosure-in-idaho) and talk to a bankruptcy attorney.",
          "Be wary of anyone who asks for money up front, asks you to sign over the title, or tells you to stop paying your lender. Those are among the warning signs the CFPB lists for foreclosure rescue scams, and our guide to [foreclosure rescue scams in Idaho](/guides/foreclosure-rescue-scams-in-idaho) covers the rest. A HUD-approved housing counselor provides foreclosure prevention counseling free of charge, though no counselor can promise you will keep the home.",
        ],
        claims: ["fs-cfpb-scam-warning-signs", "af-cfpb-housing-counselor-what-they-do"],
      },
      {
        heading: "When selling to us will not help",
        body: [
          "If you owe more than the house would bring, a quick sale to us does not fix that, and we will tell you so rather than use up the time you have. A short sale or a deed in lieu needs the lender's agreement; our guide to [short sales and deeds in lieu](/guides/short-sale-vs-deed-in-lieu-in-idaho) explains each. And if you have equity and enough runway to list, listing will usually net more than we can pay.",
        ],
      },
      {
        heading: "What a sale before the date looks like with us",
        body: [
          "Send the address, the sale date on any notice you have, and roughly what is owed, or call (208) 779-4247. We will tell you quickly whether a direct sale is workable before the date, and if it is, what we would pay and why. We buy with our own capital, so there is no loan of ours to approve, and we buy the house in any condition. The sale closes through a local title company on a date you choose; three weeks is realistic, which matters when a notice period is counting down. The title company pays the loan from the price at closing. The steps are on [how it works](/how-it-works).",
        ],
      },
    ],
  },

  {
    slug: "sell-land-idaho",
    kind: "situation",
    title: "Sell Land or Acreage in Ada County, Idaho",
    h1: "Sell land or acreage in Ada County",
    eyebrow: "Land & acreage",
    description:
      "We buy raw land, acreage, rural parcels and infill lots across Ada County. What we look at first — water, access, irrigation and who governs the parcel.",
    published: "2026-11-12",
    updated: "2026-12-08",
    guides: ["selling-land-or-acreage-in-ada-county", "selling-a-house-with-a-well-or-septic-in-ada-county"],
    intro: [
      "We buy land across Ada County — raw ground, rural acreage with a well and septic, infill lots and parcels with access, easement, water or floodplain complications. Size matters less than four things: whether the parcel has water, legal access, irrigation rights, and which government decides what can be built on it. This page is about selling the parcel to us. What each of those rules says, with the statutes, is in our guide to [what decides what Ada County land can become](/guides/selling-land-or-acreage-in-ada-county).",
      NOT_ADVICE,
    ],
    sections: [
      {
        heading: "What we check first: who governs the parcel",
        body: [
          "Unincorporated Ada County is not one regime. Much of it lies inside Areas of City Impact — land planned jointly with the adjacent city. 78.8% of unincorporated residents, about 50,143 people, live inside one. Which side of that line a parcel sits on changes the rules for dividing and building on it.",
          "We start every land offer by establishing that, from the county's own maps. The Ada County Assessor maintains the parcel boundaries, road rights-of-way and city limits that tell you which regime applies.",
        ],
        claims: ["ada-area-of-city-impact", "ada-assessor-maintains-parcel-gis"],
      },
      {
        heading: "What we check on water",
        body: [
          "Idaho treats domestic water use — a home, with irrigation of up to half an acre — as a defined use capped at 13,000 gallons a day. For Idaho's domestic water statutes a subdivision is five or more lots, which is one reason a parcel that looks dividable on paper may not be on water. If there is a well, its driller's report or tag number helps us price the parcel.",
        ],
        claims: ["id-domestic-water-13000-gpd", "id-water-subdivision-five-lots"],
      },
      {
        heading: "Does the water right go with the land when I sell?",
        body: [
          "Often, according to IDWR, and the deed is the document to read. IDWR's instructions for its ownership form say water rights are often conveyed as an appurtenance to the land where they are used, and that a deed often says nothing specific about them. Where the deed does not address water rights, IDWR assumes they are split in proportion to the land acquired.",
          "After closing, the filing is IDWR's Notice of Change in Water Right Ownership. One of the new owners signs it, and IDWR cannot process it without a conveyance document such as a deed or court decree. A purchase and sale agreement does not count. The 120-day deadline and the fees are in our [well and septic guide](/guides/selling-a-house-with-a-well-or-septic-in-ada-county).",
          "If an irrigation district or another delivery organization holds the rights, IDWR says to ask that organization instead. Moving a right to a new place of use takes a separate Application for Transfer. IDWR has no jurisdiction over easements or rights-of-way, so the buyer and seller must provide for those. How a deed should treat a water right is a question for an Idaho attorney.",
        ],
        claims: ["ld2-idwr-appurtenance-proportionate-split", "ld2-idwr-form-signer-and-conveyance-documents", "ws-water-right-ownership-notice-120-days", "ld2-idwr-district-held-rights-not-this-form", "ld2-idwr-transfer-application-and-no-easement-jurisdiction"],
      },
      {
        heading: "What we check on irrigation",
        body: [
          "Ada County's irrigation districts map identifies 27 separate irrigation entities in the county — districts, ditch companies, lateral associations and others. Who delivers water to a parcel, and on what terms, is a question about that map rather than about the city. An irrigation assessment bill, if you have one, tells us which entity it is.",
        ],
        claims: ["ada-27-irrigation-entities"],
      },
      {
        heading: "Do unpaid irrigation district assessments follow the land?",
        body: [
          "Idaho Code 43-706 makes an irrigation district's assessments a lien on the assessed property from the first Monday in March of each year. The statute calls it a first lien, superior to any mortgage or deed of trust, and it stays until the assessments are paid, the property is sold for payment, or they are cancelled. How that lien applies to a particular sale, and who ends up paying it, is a question for the title company or an attorney; in practice an unpaid assessment is normally settled at closing.",
          "That statute covers irrigation districts. The 27 irrigation entities on Ada County's map also include ditch companies and lateral associations, which 43-706 does not address. If you have an assessment bill, send it with the parcel number so the entity can be identified.",
        ],
        claims: ["ld2-irrigation-district-assessment-first-lien", "ada-27-irrigation-entities"],
      },
      {
        heading: "Access, septic and floodplain",
        body: [
          "A single countywide highway district is responsible for public rights-of-way inside every Ada County city, which is where road access questions start. Central District Health permits septic systems and reviews land development applications. Any development within the floodplain in Ada County needs a Floodplain Development Permit.",
          "None of these is a reason we will not buy. Each is a line in what the land is worth to a buyer, and the [Ada County land guide](/guides/selling-land-or-acreage-in-ada-county) explains how each one binds, including who decides a lot split.",
        ],
        claims: ["achd-responsibility-within-cities", "ada-septic-authority-cdh", "ada-floodplain-development-permit"],
      },
      {
        heading: "Homestead acreage and property tax",
        body: [
          "For Idaho property tax a homestead is the owner-occupied dwelling plus no more than one acre of surrounding land. On a rural parcel with a house, the rest of the acreage is assessed differently from the home site — worth knowing before you compare a tax bill with an offer.",
        ],
        claims: ["id-homestead-one-acre-limit"],
      },
      {
        heading: "What happens to an agricultural tax valuation when farmland sells?",
        body: [
          "Idaho ties it to how the land is used each year. Under Idaho Code 63-604, land actively devoted to agriculture can be taxed as agricultural property each year it qualifies. Over five contiguous acres, homesite included, the land must grow crops or nursery stock, be grazed for profit or leased for grazing, or sit in a cropland retirement or rotation program. Five acres or less is presumed nonagricultural unless it was farmed for the last three growing seasons and produced 15% or more of the owner's or lessee's gross income, or $1,000 or more in gross revenue the year before. Grazing a horse kept for pleasure does not count.",
          "Ada County's form for parcels over five acres says that if the Assessor does not receive it by April 15, the land is assumed not to qualify and is valued at non-agricultural market value. On five acres or less, the owner must prove the income annually by the same date. Idaho Code 63-205C values qualifying land at its actual use value, not its speculative value as development property, until the use has changed.",
          "Tax Commission rule text on the Ada form says the homesite and its improvements are assessed at market value each year, separately from the rest. What a change in use means for a tax bill is a question for a tax professional.",
        ],
        claims: ["ld2-ag-land-qualification-tests", "ld2-ag-land-exclusions-and-platting", "ld2-ada-ag-form-april-15-presumption", "ld2-ada-ag-proof-annually-april-15", "ld2-ag-actual-use-value-until-use-changes", "ld2-ag-homesite-market-value"],
      },
      {
        heading: "Where the boundary actually is",
        body: [
          "Fences and curbs are not boundaries. [Kuna's own guidance](/sell-my-house-fast-kuna-id) is that the best way to determine property lines is a professional survey, that owners should look for existing corner pins, and that fence lines and street curbs should not be assumed to follow the property line. The Ada County Assessor's Office may hold a copy showing the parcel's size and the lots around it.",
          "If you have a survey, a well log, a septic permit, an irrigation assessment bill or a recorded easement, send it with the parcel number. None of it is required before we make an offer, but each one can remove a guess from our arithmetic — and a guess on land is usually priced conservatively.",
        ],
        claims: ["kuna-property-lines-survey-guidance"],
      },
      {
        heading: "Can I sell part of my parcel instead of the whole thing?",
        body: [
          "A split goes through whichever authority governs the parcel, and it ends with a recorded deed. The Ada County Assessor sends owners to the city's Planning and Zoning Division or Ada County Development Services for the procedure. The Assessor then needs a new deed recorded with the new legal description. Recording a survey alone does not convey ownership, change boundaries or create new tax parcel numbers.",
          "Idaho's platting statute sets a default. A subdivision is five or more lots, and whoever creates one must have it surveyed and record a plat. Idaho Code 50-1316 sets a $100 forfeit for each lot offered or sold before its plat is acknowledged and recorded. The statute also lets cities and counties adopt their own definition. Ada County's zoning ordinance, which governs unincorporated land, defines a subdivision as a division into two or more lots for conveyance or building development.",
          "Ada County Code 8-6-21 offers one exception: a one-time division into two parcels outside the subdivision rules, for lots created before September 29, 1959 or parcels of record before January 1, 1985 whose boundaries have not changed except as the code lists. After tentative approval the owner has one year to survey, record and get new parcel numbers. Inside a city, the city's own code applies; Star's rule is in the [land guide](/guides/selling-land-or-acreage-in-ada-county).",
        ],
        claims: ["ld2-ada-assessor-split-needs-recorded-deed", "ld2-plat-statute-subdivision-definition", "ld2-plat-duty-to-survey-and-record", "ld2-unplatted-lot-sale-penalty", "ld2-ada-subdivision-two-lots", "ada-planning-unincorporated-only", "ld2-ada-one-time-division", "ada-cities-administer-own-land-use"],
      },
      {
        heading: "Development ground and commercial land",
        body: [
          "Larger parcels and land zoned for commercial or industrial use are valued on what can legally be built, and the district letters do not mean the same thing from one city to the next. Our page on [commercial districts](/commercial/commercial-districts) explains why. We look at that land too; the arithmetic is different from a residential lot.",
        ],
      },
      {
        heading: "How a land sale to us works",
        body: [
          "Send the parcel number or address. We look at the parcel record, the zoning and the constraints above, then come back with a number and the working behind it — including which constraint moved it. We buy with our own capital, so there is no land loan to arrange, and the sale closes through a local title company on the date you choose.",
          "If the parcel is clean, buildable and in demand, a listing may reach a builder who will pay more than we can. We would rather say so than buy it from you cheaply.",
        ],
      },
      {
        heading: "How is a land sale recorded, and is there a disclosure form for vacant land?",
        body: [
          "The deed is recorded with the Ada County Recorder whichever city the land is in, because Idaho Code 55-808 requires recording in the county where the property sits. Under 55-811 a recorded deed is, in the statute's phrase, constructive notice of its contents to later purchasers and mortgagees. Ada County's current fee schedule puts a deed in a $15.00 category covering the first 30 pages.",
          "Idaho's disclosure act defines residential real property as property improved by a building with one to four dwelling units, plus individually owned units and combined residential and commercial use. Our [disclosure guide](/guides/idaho-seller-disclosure-when-selling-as-is) covers when it applies. The act also says it does not limit any duty to disclose that arises elsewhere in Idaho law. Whether a parcel needs the form, and what to disclose about it, are questions for an Idaho attorney.",
        ],
        claims: ["cl-record-in-county-where-situated", "cl-recorded-conveyance-constructive-notice", "cl-ada-deed-recording-fee", "id-disclosure-residential-definition", "id-disclosure-other-duties-preserved"],
      },
    ],
  },

  {
    slug: "sell-manufactured-home-idaho",
    kind: "situation",
    title: "Sell a Manufactured Home on Land in Boise, Idaho",
    h1: "Sell a manufactured home on its land",
    eyebrow: "Manufactured homes",
    description:
      "We buy manufactured homes on their own land in Boise and Ada County. Real or personal property, where the title went, and what to check before you sell.",
    published: "2026-11-12",
    updated: "2026-12-10",
    guides: ["selling-a-manufactured-home-in-idaho"],
    intro: [
      "We buy manufactured homes on their own land in Boise and across Ada County, in any condition. The first thing to establish is whether the home has been converted to real property, because in Idaho that decides how it is sold, how it is assessed, where its title went, and whether it can legally be moved.",
      NOT_ADVICE,
    ],
    sections: [
      {
        heading: "Real property or personal property",
        body: [
          "An Idaho manufactured home can become real property only if the running gear is removed, it is permanently affixed to a foundation on land the owner owns or is buying, and the owner records a statement of intent to declare it real property with the county recorder. All three are required. Once it is declared real property, county assessors must treat it like any other site-built house, and lenders may treat it as real property.",
          "If nothing was ever recorded, the home and the land may be two different things in law, even with the axles long gone. Our guide to [selling a manufactured home in Idaho](/guides/selling-a-manufactured-home-in-idaho) sets out the test and the process.",
        ],
        claims: ["id-manufactured-home-becomes-real-property", "id-manufactured-home-treated-as-site-built"],
      },
      {
        heading: "Where the home's title went",
        body: [
          "Before it is converted, a manufactured home has a certificate of origin or a title of its own. Idaho Code 63-304 says the declaration converting it to real property must have the certificate of origin or the original title attached, so that the conversion can be reversed later. So in a converted home the statute puts that title with the declaration, not in a drawer.",
          "The reverse also works. If a converted home is removed, the owner must apply for a certificate of title within five days, the declaration of reversal must be recorded before it issues, and once it issues the home is personal property again for financing and tax. So the question for a sale is which of the two the record shows today, and the county record is where we start.",
        ],
        claims: ["sp-mh-declaration-attaches-title", "sp-mh-reversal-certificate-of-title"],
      },
      {
        heading: "A converted home is part of the land",
        body: [
          "Once converted, the home is a fixture and an improvement to the land, and it cannot be physically removed without the consent of everyone holding an interest in the land. The owner has to obtain a title report from a title insurance company to identify who those people are, and give the county assessor at least thirty days' written notice. Removal is prohibited until the county tax collector certifies in writing that all property taxes due and payable have been paid; in Ada County the tax collector is the Treasurer.",
          "For a sale, that usually means the home and the ground are sold together, and moving the home is a project of its own.",
        ],
        claims: [
          "id-manufactured-home-removal-requires-consent",
          "sp-mh-removal-title-report-and-tax-approval",
          "id-manufactured-home-removal-notice-and-taxes",
          "ada-treasurer-ex-officio-tax-collector",
        ],
      },
      {
        heading: "Why can so few buyers finance a manufactured home?",
        body: [
          "Because each loan program sets its own test for the home, and a home that fails one loses every buyer who depends on that program. For an FHA Title II mortgage, HUD's Handbook 4000.1 says manufactured housing must have a floor area of at least 400 square feet, be classified as real estate, be designed for a permanent foundation built to HUD's Permanent Foundations Guide for Manufactured Housing, and have been transported directly from the manufacturer or dealership to the site. It must also carry the HUD Certification Label, or a label verification letter issued on behalf of HUD, showing it was built on or after June 15, 1976.",
          "That date is a hard line. The handbook says manufactured homes produced before it are ineligible for insured financing, and Idaho law calls a factory-built structure generally constructed before that date a mobile home rather than a manufactured home. Where the label and data plate sit on the home is covered in our [manufactured home guide](/guides/selling-a-manufactured-home-in-idaho).",
          "The foundation needs paper too. The FHA lender must obtain a certification from an engineer or architect licensed or registered in the state where the home sits, attesting that the foundation complies with HUD's guide. A certification from an earlier FHA loan can be reused only if the foundation has had no alterations or observable damage since, and any addition the appraiser notes must be addressed in the certification.",
        ],
        claims: ["ms-fha-title-ii-manufactured-eligibility", "ms-fha-pre-1976-ineligible", "mh2-manufactured-vs-mobile-home-1976", "ms-fha-foundation-certification"],
      },
      {
        heading: "What VA and conventional lenders ask of a manufactured home",
        body: [
          "VA's Lenders Handbook requires the home and its site to be a real estate entity under state law, the home to sit on a permanent foundation that meets state and local requirements, and the home to be built to HUD's construction and safety standards. Its minimum floor area is 400 square feet for a single-wide and 700 square feet for a double-wide.",
          "Fannie Mae's Selling Guide requires both the home and the land to be legally classified as real property, the towing hitch, wheels and axles to be removed, and the home to be at least 12 feet wide with at least 400 square feet of above-grade finished area. Compliance with HUD's standards is shown by the HUD Data Plate or the HUD Certification Labels. Failing those, the lender needs a label verification letter or duplicate data plate from the Institute for Building Technology and Safety, and if neither can be obtained the loan is not eligible for sale to Fannie Mae.",
          "FHA works the same way on a missing label: HUD's handbook sends FHA lenders to that institute for label verification when the appraisal shows the label missing.",
        ],
        claims: ["ms-va-manufactured-real-estate-foundation-size", "ms-fnm-home-and-land-real-property", "ms-fnm-label-axles-width-area", "ms-fha-missing-label-ibts"],
      },
      {
        heading: "What a buyer's lender looks for on a converted home",
        body: [
          "Proof that the home and the land are now one piece of real property. Fannie Mae's Selling Guide says that where state law permits, any certificate of title to the home must be surrendered to the appropriate state authority, and the lender keeps evidence of the surrender. The mortgage must be recorded in the land records and describe the property as including both the home and the land. The title policy must insure the home as part of the real property, with an ALTA 7, 7.1 or 7.2 endorsement or whatever endorsement the jurisdiction requires.",
          "Idaho's statute deals with the title at conversion. Idaho Code 63-304 requires the declaration that makes the home real property to have the certificate of origin or the original title attached. Fannie Mae does not require a new Affidavit of Affixture for a home already converted under applicable law, unless that law requires one. How a particular Idaho declaration satisfies a buyer's lender is a question for the title company, which is why the recorded declaration is the first document we look for.",
        ],
        claims: ["ms-fnm-title-surrender-and-title-insurance", "sp-mh-declaration-attaches-title", "ms-fnm-affixture-affidavit-converted-home"],
      },
      {
        heading: "Fixtures, sheds and additions",
        body: [
          "Whether a porch, carport, shed or skirting goes with the land is decided in Idaho by a three-factor test of annexation, adaptation and intent. We price the property as it actually stands on the ground, including what is attached to it.",
        ],
        claims: ["ada-fixture-three-factor-test"],
      },
      {
        heading: "Replacing the home on a Boise lot",
        body: [
          "Many buyers of manufactured-home lots are thinking about what replaces the home. [In Boise](/sell-my-house-fast-boise-id), replacing a residential unit, a manufactured home included, with another on the same lot is exempt from impact fees where the number of service units does not increase. That is part of what the land is worth, and part of why we look at the lot as well as the home.",
        ],
        claims: ["boise-impact-fee-replacement-exemption"],
      },
      {
        heading: "Assessment and disclosure",
        body: [
          "Idaho requires manufactured homes to be assessed as other residential housing, and Ada County's residential appraisers value manufactured homes along with houses, townhomes and condominiums. So the tax bill on a converted home on its own land looks much like a site-built house's.",
          "Idaho's disclosure act defines residential real property as real property improved by a building or structure with one to four dwelling units. Whether that reaches a particular manufactured home depends on how it is held, which is one more reason to settle the real-or-personal question first, with the title company or an attorney.",
        ],
        claims: ["id-manufactured-homes-assessed-as-residential", "ada-residential-appraisal-scope", "id-disclosure-residential-definition"],
      },
      {
        heading: "Paperwork worth finding before you call",
        body: [
          "Anything that shows how the home is held: a certificate of title, a recorded declaration converting it to real property, the deed to the land, and the most recent property tax statement. If you cannot find them, that is fine. We can start from the county record, but each one shortens the time to a firm number.",
        ],
      },
      {
        heading: "Why is a home on a rented lot harder still to finance?",
        body: [
          "Because fewer loan programs reach it. Fannie Mae treats a manufactured home on leased land subject to a ground lease as ineligible unless it sits in a Fannie Mae-approved condo or PUD project. FHA's Title I program covers a home without land: HUD's handbook describes a Manufactured Home Purchase Loan for a home exclusive of any lot or site, and says the home may be treated as personal property while it keeps its certificate of title.",
          "Even then the lease is tested. For a leased site in a community of three or more homes on adjacent lots owned by one entity, the lender must verify that the lease runs at least three years, renews for terms of one year or more, and requires at least 180 days' written notice if the community is closing. The park's own rights when a home on a rented lot is sold are in our [manufactured home guide](/guides/selling-a-manufactured-home-in-idaho).",
        ],
        claims: ["ms-fnm-home-and-land-real-property", "ms-fha-title-i-home-only-loan", "ms-fha-title-i-site-lease"],
      },
      {
        heading: "What selling a manufactured home to us looks like",
        body: [
          "Send the address or call (208) 779-4247. We confirm from the county record how the home is held, then come back with a number and how we got there. Condition does not disqualify a home. We buy with our own capital, which matters here: no lender of ours has to accept how the home is held. The purchase closes through a local title company on a date you choose, and three weeks is realistic.",
          "If the home sits in a park on a rented space, that is a different kind of sale. Ask us, and we will tell you straight whether it is something we can help with.",
        ],
      },
    ],
  },

  {
    slug: "sell-house-divorce-idaho",
    kind: "situation",
    title: "Sell Your House in a Divorce in Boise, Idaho",
    h1: "Sell the house in a Boise or Ada County divorce",
    eyebrow: "Divorce",
    description:
      "We buy houses in a Boise or Ada County divorce, in any condition, with one closing date both spouses set at a local title company. Both must sign.",
    published: "2026-11-12",
    updated: "2026-12-10",
    guides: ["selling-a-house-during-a-divorce-in-idaho"],
    intro: [
      "When both spouses agree to sell, we buy the house directly, in any condition, with a closing date you both set, through a local title company. If the house is community real estate, Idaho requires both spouses to join in the sale agreement and the deed, so [in Boise](/sell-my-house-fast-boise-id) or anywhere else in the state a sale only works when you are both ready to sign.",
      NOT_ADVICE,
    ],
    sections: [
      {
        heading: "Both signatures, on the contract and the deed",
        body: [
          "Idaho Code 32-912 lets either spouse manage community property, but says neither may sell, convey or encumber community real estate unless the other joins in executing the sale agreement, deed or other instrument. It names the sale agreement, so the requirement starts with the purchase contract, not just at closing.",
          "The same section lets one spouse give the other complete power to sell community property by an express power of attorney. Whether that route fits your situation is a question for your attorney. Our guide to [selling a house during a divorce in Idaho](/guides/selling-a-house-during-a-divorce-in-idaho) sets out the statutes in full.",
        ],
        claims: ["dv-both-spouses-join-community-real-estate", "dv-power-of-attorney-exception"],
      },
      {
        heading: "Community or separate: the first question",
        body: [
          "The two-signature rule is written for community real estate. Idaho treats property owned before marriage, or acquired by gift or inheritance, or with the proceeds of separate property, as separate; all other property acquired after marriage is community. A deed from one spouse to the other is presumed to make the house the receiving spouse's separate property.",
          "Which of those your house is can be obvious or genuinely disputed. If it is disputed, settle it with your attorneys first. We can make an offer while you do, but we cannot close until the people who must sign are ready to.",
        ],
        claims: ["dv-separate-property-defined", "dv-community-property-default", "dv-interspouse-deed-presumed-separate"],
      },
      {
        heading: "Where an Ada County divorce runs",
        body: [
          "Ada County's courts are part of Idaho's Fourth Judicial District. The Ada County Court Assistance Office publishes the paperwork for filing a divorce, with separate sets for couples with and without children, response paperwork, and an online questionnaire. The forms help with filing; they are not legal advice about the house.",
        ],
        claims: ["pb-fourth-district-ada", "sp-dv-ada-court-assistance-divorce-forms"],
      },
      {
        heading: "What the court can order while the case is open",
        body: [
          "Once a case is filed, the Idaho Rules of Family Law Procedure let a party ask the court for a temporary order, including one to divide community property or exclude a party from the residence, and set out when an injunction may stop a party disposing of property. In a contested case each party must also hand over the deeds, deeds of trust and settlement sheets for real property.",
          "If any order touches the house, it governs the sale, and the title company will need to see it. Tell us at the start so the closing date we agree is one the court will allow.",
        ],
        claims: ["dv-irflp-temporary-order-divide-property", "dv-irflp-injunction-dispose-property", "dv-irflp-401-disclose-deeds"],
      },
      {
        heading: "Who an order about the house reaches besides the two of you",
        body: [
          "An injunction or restraining order in an Idaho family case can reach people other than the spouses. Rule 506 of the Idaho Rules of Family Law Procedure says it binds the parties, their agents, employees and attorneys, and other persons in active concert or participation with them, once they receive actual notice of it.",
          "A motion for temporary orders can name the house too. Where monthly expenses exceed the couple's combined net income, Rule 504 requires the motion to identify each community asset available to sell or borrow against, with its fair market value. If a motion or order in your case names the house, the title company should have a copy before anyone signs a contract.",
        ],
        claims: ["ds-irflp-506-persons-bound", "ds-irflp-504-assets-available-to-sell"],
      },
      {
        heading: "Selling now, or letting the decree decide",
        body: [
          "If the house is not sold first, the decree deals with it. Idaho Code 32-712 directs a substantially equal division in value of community property, considering debts, unless there are compelling reasons otherwise, and allows a homestead from community property to be assigned to one spouse, divided, or sold and the proceeds divided.",
          "A decree can also reach the house in another way. A recorded decree that provides for periodic child support or alimony is a lien, but only for payments that are delinquent or not made when due. And the Ada County Recorder's fee schedule lists a divorce decree with property in its deed category, which is a reminder that the decree itself can end up in the title record. Many couples prefer to sell before the decree so that what is divided is money rather than a house and a mortgage. That is a decision for the two of you and your attorneys.",
        ],
        claims: ["dv-decree-substantially-equal-division", "dv-decree-homestead-assign-or-sell", "ln-judgment-lien-child-support", "sp-rec-ada-notary-and-deed-category"],
      },
      {
        heading: "Selling to a buyer or one spouse buying the other out: the tax difference",
        body: [
          "IRS Publication 504 (2025) says that generally no gain or loss is recognized on a transfer of property to a spouse, or to a former spouse if the transfer is incident to the divorce, even when it is made for cash or the assumption of liabilities. A transfer is incident to the divorce if it occurs within 1 year after the marriage ends, or is made under the divorce or separation instrument within 6 years; outside those limits it is presumed not to be. The rule does not apply where the spouse is a nonresident alien.",
          "The spouse who keeps the house keeps its tax history as well. Publication 504 says the receiving spouse's basis is the transferring spouse's adjusted basis, and Publication 523 says the spouse who transfers a home or a share of one in a divorce settlement generally has nothing to report.",
          "A sale to an outside buyer works differently. Publication 504 says spouses who sell jointly owned property each report their share of the recognized gain or loss, with the share set by state property law. A tax professional can compare both routes.",
        ],
        claims: ["ds-irs-pub504-transfer-incident-no-gain", "ds-irs-pub504-incident-to-divorce-defined", "ds-irs-pub504-basis-carries-over", "ds-irs-pub523-transfer-to-spouse-nothing-to-report", "ds-irs-pub504-joint-sale-share-state-law"],
      },
      {
        heading: "What a buyout does to the mortgage, and what it leaves in place",
        body: [
          "Under 12 U.S.C. 1701j-3(d), on a loan secured by residential property of less than five dwelling units, a lender may not exercise a due-on-sale clause on a transfer resulting from a divorce decree, legal separation agreement or incidental property settlement agreement by which the borrower's spouse becomes an owner. That stops the loan being called because of the transfer. It does not change who signed the note.",
          "Releasing the departing spouse is a separate step from the deed. The CFPB says a homeowner who wants the original borrower released from liability, as courts often order in divorces, will generally need to assume the mortgage after meeting the lender or investor's underwriting standards, and generally does not need to refinance to do it. A sale to an outside buyer pays the loan off from the price at closing instead.",
        ],
        claims: ["ds-garn-divorce-decree-transfer-exempt", "ds-cfpb-release-requires-assumption"],
      },
      {
        heading: "If one of you has already moved away",
        body: [
          "A deed has to be acknowledged before a notary before it can be recorded, which is where a spouse in another city or state can slow a closing down. Idaho law allows the personal-appearance requirement to be met by appearing before a notary through communication technology that carries sight and sound at once, subject to identity and recording conditions. Whether a particular closing offers that is up to the title company handling it, so raise it early.",
        ],
        claims: ["cl-acknowledgment-required-to-record", "cl-remote-notarization-satisfies-appearance"],
      },
      {
        heading: "Disclosure and tax still apply",
        body: [
          "Idaho exempts a transfer between spouses under a decree or property settlement from the seller disclosure form. A sale by both spouses to an outside buyer is not that transfer, so the ordinary disclosure rules for one-to-four unit residential property apply.",
          "On tax, IRS Topic 701 says a seller may qualify to exclude up to $250,000 of gain on a main home, or up to $500,000 on a joint return. Publication 523 (2025) adds that on a joint return each spouse must meet the residence requirement for the couple to get the full exclusion. When the sale happens relative to the divorce can therefore matter. Ask a tax professional before you set the date.",
        ],
        claims: ["id-disclosure-exempt-divorce", "id-disclosure-required-1-to-4-units", "cg-irs-exclusion-250k-500k", "cg-irs-pub523-joint-return-tests"],
      },
      {
        heading: "If one spouse moved out before the sale",
        body: [
          "Moving out does not always cost a spouse the residence test. Publication 523 (2025) says a seller who was separated or divorced before the sale can treat the home as their residence if they are a sole or joint owner and the spouse or former spouse is allowed to live there under a divorce or separation instrument and uses it as their main home. A decree, a written instrument incident to one, or a written separation agreement can qualify as that instrument.",
          "Publication 523 also lists a seller's, spouse's or co-owner's divorce or legal separation among the unforeseeable events that can support a partial exclusion. The IRS instructions for Form 1099-S treat sellers who are spouses at the time of closing as one transferor, and other co-sellers separately. These rules turn on dates, so have a tax professional check them before the closing date is fixed.",
        ],
        claims: ["ds-irs-pub523-former-spouse-use", "ds-irs-pub523-divorce-unforeseeable-event", "cg-irs-partial-exclusion", "ds-1099s-spouses-single-transferor"],
      },
      {
        heading: "Is a spouse's share of the sale money protected from creditors?",
        body: [
          "Only on narrow terms. Idaho Code 55-1008 exempts the homestead from execution or forced sale for the owner's debts up to the amount in 55-1003, which caps it at $175,000. Proceeds of a voluntary sale made in good faith to acquire a new homestead are exempt up to that amount for one year from receipt.",
          "Under 55-1005 the homestead stays subject to forced sale on judgments for debts secured by a deed of trust signed by both spouses or recorded before the homestead took effect. This creditor exemption is a different statute from the property tax homeowner's exemption. Whether either applies to your share is a question for your attorney.",
        ],
        claims: ["bk-homestead-exempt-from-forced-sale", "id-homestead-creditor-175k", "bk-homestead-subject-to-deeds-of-trust"],
      },
      {
        heading: "What a sale looks like with us when you are separating",
        body: [
          "We send the same offer, with the same arithmetic, to both of you, and there are no side conversations. Either of you can call (208) 779-4247. Nothing needs fixing, cleaning or staging, and nobody has to keep the house show-ready while living through a separation. We buy with our own capital, so the date does not depend on a buyer's lender. The sale closes through a local title company, which pays off the mortgage and splits nothing itself: the proceeds go where your agreement or the court directs. Three weeks is realistic if you need it; later is fine.",
          "If the house is in good shape and you can cooperate through a listing, the open market will usually net more. We would rather say so than buy it from you cheaply.",
        ],
      },
    ],
  },

  {
    slug: "sell-house-with-liens-idaho",
    kind: "situation",
    title: "Sell a House With a Lien in Boise, Idaho",
    h1: "Sell a house with a lien or judgment on it",
    eyebrow: "Liens and judgments",
    description:
      "We buy Boise and Ada County houses with judgment, tax, HOA or mechanic's liens on title. How each lien is paid at closing and what the title search shows.",
    published: "2026-11-13",
    updated: "2026-12-10",
    guides: ["liens-and-judgments-when-selling-in-idaho", "how-a-property-sale-closes-in-idaho"],
    intro: [
      "Yes, we buy houses in Boise and across Ada County that have liens or judgments recorded against them. A lien is a claim against the property for a debt. In a sale it is paid out of the price at closing, so the first question is whether the price covers what is owed. Older problems, such as a loan paid off but never released, are covered in [selling a house with title problems in Idaho](/guides/selling-a-house-with-title-problems-in-idaho). We buy with our own capital, the purchase closes through a local title company, and you choose the date.",
      NOT_ADVICE,
    ],
    sections: [
      {
        heading: "Can you sell a house that has a lien on it",
        body: [
          "Nothing in the Idaho statutes this page draws on forbids selling a house that has a lien against it. Idaho Code 55-613 defines encumbrances to include taxes, assessments and all liens on real property. They are part of the title a buyer looks at, and they are dealt with as part of the sale.",
          "The Ada County Recorder's Office keeps the documents related to property ownership in the county, and recorded documents are open to public inspection. Some types, deeds among them, are currently blocked from viewing or downloading online and have to be requested from the office. A lien that has been recorded is in that record, where any title company will find it.",
        ],
        claims: ["cl-encumbrances-include-taxes-liens", "ada-recorder-maintains-ownership-documents", "cl-ada-deeds-blocked-online"],
      },
      {
        heading: "What the title search shows, and when",
        body: [
          "Idaho bars a title insurer from issuing a policy on Idaho real property until a search and examination of the title has been made. Because our purchases close through a local title company, that search happens before every closing we are part of.",
          "The result is a written list of what is recorded against the property, and you see it. Sellers are often surprised in both directions: a judgment they had forgotten, or a lien they feared that has already expired. Until that list exists, any figure for what you will keep is an estimate, and we will say so. How the title company then moves the money is in our guide to [how a property sale closes in Idaho](/guides/how-a-property-sale-closes-in-idaho).",
        ],
        claims: ["cl-title-search-before-policy"],
      },
      {
        heading: "Which liens are filed with the Secretary of State instead of the county?",
        body: [
          "Liens filed by three state agencies. The Idaho Secretary of State receives state liens under Title 45, chapter 19 of the Idaho Code from the Department of Labor, the Department of Health and Welfare and the State Tax Commission. It says Health and Welfare's liens are generally to recover unpaid child support, to recover Medicaid, or for estate recovery. The Tax Commission says its notice of lien is recorded at the Secretary of State's office and attaches to all property the debtor owns in Idaho, including land and a house.",
          "Those filings can be searched online at sosbiz.idaho.gov, separately from the Ada County record. A federal tax lien on real property is handled differently: Idaho Code 45-202 has notices of federal liens on real property, and the certificates affecting them, recorded with the recorder of the county where the property sits. The two separate tracks for child-support liens are in [liens and judgments when you sell in Idaho](/guides/liens-and-judgments-when-selling-in-idaho). If you know of a state agency debt, say so at the start, so the payoff can be requested in time.",
        ],
        claims: ["ls-sos-state-liens-three-agencies", "ls-istc-lien-filed-with-sos-attaches-to-house", "ls-federal-lien-real-property-county-recorder"],
      },
      {
        heading: "Judgment liens",
        body: [
          "A money judgment becomes a lien on Idaho real property only once it is recorded with the county recorder, and the lien generally lasts ten years from the date of the judgment. How each kind of lien attaches and ends is in [liens and judgments when you sell in Idaho](/guides/liens-and-judgments-when-selling-in-idaho).",
        ],
        claims: ["ln-judgment-lien-arises-on-recording", "ln-judgment-lien-ten-years"],
      },
      {
        heading: "What if a judgment creditor cannot be found to sign a release?",
        body: [
          "Idaho Code 10-1115 gives another way to satisfy a money judgment. Anyone against whom the judgment exists, or anyone interested in property on which it is a lien, may pay the amount due to the clerk of the court that rendered it. The clerk then releases and satisfies the judgment on the records of that court and the county, and the money goes to whoever the court determines is entitled to it.",
          "If the judgment was also recorded in another county, a certified copy of the release can be recorded there. The statute does not say how the amount due is calculated, and that is a question for an Idaho attorney before closing.",
        ],
        claims: ["ls-judgment-satisfied-by-paying-court-clerk"],
      },
      {
        heading: "Mechanic's liens from unpaid work",
        body: [
          "A mechanic's lien binds the property for no longer than six months after it is filed unless a suit to enforce it is started, or a payment or extension is endorsed on the record. Filing deadlines and priority are in the same [liens guide](/guides/liens-and-judgments-when-selling-in-idaho).",
        ],
        claims: ["ln-mechanics-lien-six-month-duration"],
      },
      {
        heading: "Homeowner's association liens",
        body: [
          "If the house is in an association, ask for a statement of your assessment account in writing ([selling a house with an HOA in Idaho](/guides/selling-a-house-with-an-hoa-in-idaho) covers the rest of the Act). An Idaho homeowner's association must provide it free within five business days, listing all outstanding assessments, charges and fees, and the association is bound by the amounts in that statement. It is the fastest way to turn a worry about dues into a number.",
        ],
        claims: ["ln-hoa-statement-of-account"],
      },
      {
        heading: "Tax, irrigation and utility charges that stay with the land",
        body: [
          "Idaho property taxes are a first and prior lien on the property, discharged only by payment or cancellation, so unpaid tax is settled ahead of everything else. If the tax has gone delinquent, a separate three-year clock is running; our page on [selling a house with delinquent property taxes](/sell-house-delinquent-property-taxes-idaho) covers it.",
          "Irrigation district assessments are also a first lien, superior to a mortgage, until they are paid, so an unpaid assessment is normally settled at closing. [In Meridian](/sell-my-house-fast-meridian-id), debt for city utility services is the property owner's responsibility regardless of who used them. Charges like these show up in the arithmetic even when nothing is recorded under your name.",
        ],
        claims: ["ln-property-tax-first-lien-perpetual", "id-tax-deed-three-year-delinquency", "id-irrigation-assessment-lien-survives-sale", "meridian-utility-debt-stays-with-property"],
      },
      {
        heading: "How is an Idaho state tax lien cleared when the house sells?",
        body: [
          "By payment, then a release filed with the Secretary of State. The State Tax Commission says that to sell or refinance, the owner must pay off the tax lien to get a clear title, and that when a lien is satisfied it records a Release of State Lien at the Secretary of State's office. Idaho Code 45-1908 gives the filing agency thirty days after satisfaction to file that release. The same thirty days applies to Health and Welfare once a child-support delinquency is satisfied.",
          "Full payment is not the only route the statute allows. Idaho Code 63-3055 lets the Tax Commission release all or any portion of the property from an income tax lien where, among other grounds, all or part of the tax has been paid, and its certificate of release is conclusive evidence of the release. Whether it will do that for a given sale is the Commission's decision.",
          "Two more points from the Commission. A tax lien is valid for five years unless a continuation is filed before it expires, and the continuation adds another five. When a married couple's tax debt is a joint liability, it records a lien against both spouses, and paying the one debt releases both.",
        ],
        claims: ["ls-istc-lien-filed-with-sos-attaches-to-house", "ls-istc-lien-five-years-and-release", "ls-state-lien-release-thirty-days", "ls-istc-partial-release-income-tax-lien", "ls-istc-joint-liability-both-spouses"],
      },
      {
        heading: "Federal tax liens need lead time",
        body: [
          "The IRS can remove its lien from one specific property with a Certificate of Discharge. IRS Publication 783 says the application is made on Form 14135 and should be submitted at least 45 days before the date the certificate is needed. Where the debt is paid in full instead, the IRS says it releases the lien within 30 days of payment.",
          "That lead time is the reason to mention a federal tax lien at the start. You set the closing date in a sale to us, so the date can be placed far enough out for the IRS to answer. A tax professional should handle the application.",
        ],
        claims: ["ln-irs-discharge-apply-45-days", "ln-irs-discharge-subordination-withdrawal", "ln-irs-release-thirty-days"],
      },
      {
        heading: "What the IRS asks to see before it discharges a lien for a sale",
        body: [
          "The sale itself, on paper. Publication 783's instructions for Form 14135 ask whether the proposed sales contract or purchase agreement, a title report and the proposed closing statement are attached, and ask for an appraisal by a disinterested third party. Without a title report, the applicant lists the encumbrances that have priority over the federal lien. Without a closing statement, the applicant itemizes the proposed costs, commissions and expenses of the sale.",
          "If the application is approved, the applicant receives a conditional commitment letter. Where part of the tax is to be paid from the sale, the publication says not to send payment with the application. The certificate then issues after the IRS receives the agreed payment, proof that the taxpayer has been divested of title, and a copy of the final settlement statement. Under Idaho Code 45-202, certificates affecting a federal lien on real property are recorded with the county recorder.",
        ],
        claims: ["ls-irs-discharge-application-attachments", "ls-irs-conditional-commitment-and-certificate", "ln-irs-discharge-partial-payment-or-no-value", "ls-federal-lien-real-property-county-recorder"],
      },
      {
        heading: "After the payoff: clearing the record",
        body: [
          "Once a loan is paid at closing, Idaho Code 45-1514 has the trustee reconvey the deed of trust, and the Ada County Recorder does not send a deed or title after a payoff. An old loan paid off but never released is a title problem rather than a lien.",
        ],
        claims: ["sk-reconveyance-on-performance", "sp-rec-ada-no-title-sent-after-payoff"],
      },
      {
        heading: "If the liens come to more than the house is worth",
        body: [
          "Then a sale at market price cannot pay them all, and we cannot make a lien go away. Whether a lienholder will accept less than it is owed is that lienholder's decision, and the conversation belongs with an Idaho attorney. Where the debt is the mortgage itself, our guide to [short sales and deeds in lieu](/guides/short-sale-vs-deed-in-lieu-in-idaho) explains what the lender has to agree to.",
          "We will tell you early if the numbers do not work. A clear no in the first week is worth more to you than a contract that falls apart in the fourth.",
        ],
      },
      {
        heading: "What a sale with liens looks like with us",
        body: [
          "Send the address and tell us what you know is recorded against it, or call (208) 779-4247. We come back with a number and the arithmetic behind it, in any condition and with nothing repaired first. If you accept, the title company runs its search, gathers the payoff figures and pays the liens from the price at closing. You receive what is left, and the closing statement shows each payment. Three weeks is realistic when the liens are simple; you pick the date, so it can be later when a lienholder needs time. The method behind the number is on [how we calculate an offer](/how-we-calculate-an-offer).",
        ],
      },
      {
        heading: "When you should list it instead",
        body: [
          "A lien does not lower what a house is worth. If the house is in good condition and the liens are small next to its value, listing it will usually leave you with more after they are paid, and we will say so.",
        ],
      },
    ],
  },

  {
    slug: "sell-house-delinquent-property-taxes-idaho",
    kind: "situation",
    title: "Sell a House With Delinquent Property Taxes in Boise",
    h1: "Sell a house with delinquent property taxes in Ada County",
    eyebrow: "Delinquent property taxes",
    description:
      "Behind on Ada County property taxes? We buy the house before a tax deed issues, the tax is paid from the proceeds at closing, and you choose the date.",
    published: "2026-11-13",
    updated: "2026-12-10",
    guides: ["idaho-property-taxes-when-you-sell", "idaho-foreclosure-vs-property-tax-delinquency"],
    intro: [
      "We buy Boise and Ada County houses with property taxes owing, in any condition. The delinquent tax is paid to the county out of the price at closing, and you keep what is left. Idaho gives an owner three years from the date of delinquency before the county can take a tax deed, so there is usually time to choose, and the choice gets more expensive each month.",
      NOT_ADVICE,
    ],
    sections: [
      {
        heading: "How long you have before a tax deed",
        body: [
          "If Idaho real property with a delinquency is not redeemed within three years from the date of delinquency, the county tax collector must issue a tax deed in favour of the county. That can happen only after a notice of pending issue of tax deed has been given, by certified mail to record owners and parties in interest, no more than five months and no less than two months before the deed is set to issue.",
          "The Ada County Treasurer describes its side of that: each January 1, real property with a three-year delinquency may be considered for tax deed. If you have received the certified letter, the three years are nearly spent and the date in it is the one that matters.",
        ],
        claims: ["id-tax-deed-three-year-delinquency", "id-tax-deed-notice-service", "sp-tx-ada-january-review-partial-payments"],
      },
      {
        heading: "The Ada County tax deed steps",
        body: [
          "The Treasurer's own summary runs: a notice of pending issue of tax deed by certified mail two to five months before a hearing; a hearing open to the public and entered into the county minutes, where record owners and parties in interest may give evidence and testify; then, if the statutory requirements are met, a tax deed recorded in favour of the county.",
          "One line on that page deserves attention. Partial payments are accepted before the hearing, but they do not stop the tax deed process. Paying part of the balance does not end it.",
        ],
        claims: ["sp-tx-ada-hearing-and-evidence", "sp-tx-ada-january-review-partial-payments"],
      },
      {
        heading: "Paying this year's bill does not pause an older year",
        body: [
          "Idaho law keeps a current bill and an older delinquency apart. Idaho Code 63-903(7) and 63-1002(3) both say that payment of current property taxes does not invalidate any proceeding in the collection of a delinquency. Section 63-903 also allows any portion of a tax to be paid at any time, but says that does not excuse costs, interest or late charges.",
          "The order of payment is fixed too. Under 63-1002, a payment is accepted only on the oldest delinquency on the county's records, unless a court authorizes otherwise. The second half of a year is not treated as current while the first half of that year is delinquent.",
          "The Ada County Treasurer mails delinquent notices in January for an unpaid first half, and in July for any taxes still unpaid. A second half missed on June 20 draws its late charge and interest calculated back to January 1.",
        ],
        claims: ["tx-current-payment-does-not-stop-collection", "tx-costs-defined-oldest-delinquency-first", "tx-ada-delinquent-notices-and-june-interest"],
      },
      {
        heading: "What waiting costs",
        body: [
          "Idaho property taxes are due by December 20, or in two halves with the second due by June 20. The Ada County Treasurer states that a missed December installment draws a 2% late charge plus interest at 1% per month from the following January 1.",
          "The Treasurer also applies payments to the oldest tax balance first. A partial payment therefore goes to the earliest delinquent year, which is the year the three-year clock is counting from. Our guide to [Idaho property taxes when you sell](/guides/idaho-property-taxes-when-you-sell) covers how the bill is split at a normal closing.",
        ],
        claims: ["pt-taxes-due-dec-20-two-halves", "pt-ada-late-charge-and-interest-rates", "id-tax-deed-three-year-delinquency"],
      },
      {
        heading: "What the county's delinquent tax figure is made of",
        body: [
          "The amount the county collects at closing is more than the old bills added up. Idaho Code 63-201 defines the late charge as 2% of the delinquency, and the Ada County Treasurer applies it to each delinquent half. Under 63-1001, interest runs at 1% per month from January 1 following the year the tax lien attached, and it is not charged on collection costs. The Treasurer's late payment calculator says that interest accrues daily.",
          "Costs come on top. Idaho Code 63-1002 says they include certified mailings, title searches, advertising and all other expenses of processing and collecting the delinquency. Once a tax deed notice goes out, 63-1005 makes the record owners and parties in interest liable for the costs of preparing, serving and publishing it and of the tax deed process. Those costs become a perpetual lien in favour of the county.",
        ],
        claims: ["tx-late-charge-two-percent-of-delinquency", "tx-ada-late-charge-each-half-daily-interest", "tx-interest-one-percent-not-on-collection-costs", "tx-costs-defined-oldest-delinquency-first", "tx-tax-deed-costs-and-itemized-notice"],
      },
      {
        heading: "Getting the delinquent tax amount for your closing date",
        body: [
          "A delinquent tax amount is right for one date only, because interest keeps running. The Ada County Treasurer asks owners to chat, call or email the office for the current amount due on a delinquent tax payment. Its calculator tells users to project a future date for when the payment will reach the office. In a sale, that date is the closing date.",
          "A notice of pending issue of tax deed must carry an itemized statement of the delinquency and all costs and fees up to the date of the notice. It must also give the time, date and place the deed will issue, and who will issue it. That itemized figure is a starting point. It is dated the day the notice was made, so the amount owed at a later closing will be higher. The title company pays the county from the price, and the closing statement shows what was paid.",
        ],
        claims: ["tx-ada-current-amount-ask-the-office", "tx-tax-deed-costs-and-itemized-notice", "tx-interest-one-percent-not-on-collection-costs"],
      },
      {
        heading: "The tax is a lien on the house",
        body: [
          "Idaho property tax is a first lien on the house, ahead of the mortgage, and it does not expire until it is paid. So a sale clears it at closing out of the proceeds. How property tax is handled at closing generally is in [Idaho property taxes when you sell](/guides/idaho-property-taxes-when-you-sell).",
        ],
        claims: ["ln-property-tax-first-lien-perpetual"],
      },
      {
        heading: "If the tax deed has already issued",
        body: [
          "The record owner may still redeem after a tax deed issues to the county, but only until the county commissioners enter a contract of sale or transfer the property by county deed, and in any event no later than fourteen months from the date the deed issued.",
          "The Treasurer says the public auction is held within 14 months of the tax deed, with a minimum bid that covers the delinquent taxes, late charges, interest and costs. Any excess goes first to parties in interest in lien priority, and what remains is returned to the record owners at the time the deed issued. That is a long way round compared with a sale you arrange. At that stage speak to an Idaho attorney before anything else.",
        ],
        claims: ["id-tax-deed-redemption-fourteen-months", "sp-tx-ada-auction-and-excess-proceeds"],
      },
      {
        heading: "What redeeming after a tax deed puts back in your name",
        body: [
          "Redemption ends the county's interest. Under Idaho Code 63-1007, once the delinquency, late charges, accrued interest and costs are paid, the county tax collector issues a redemption deed in the name of the person redeeming, and the rights, title and interest the county acquired cease. Section 63-1010 adds that the tax deed, the delinquency it rests on, and all delinquencies for prior years then become null and void.",
          "Taxes keep accruing while the county holds the deed. The statute has them extended on a valuation the assessor gives, including the current calendar year at the previous year's levies until the new levies are set. So the redemption figure covers the years since the deed as well. How a sale fits around a redemption is for an Idaho attorney and the title company to work out.",
        ],
        claims: ["tx-redemption-deed-and-later-taxes", "tx-redemption-deed-voids-tax-deed", "id-tax-deed-redemption-fourteen-months"],
      },
      {
        heading: "Tax delinquency and mortgage foreclosure run on different clocks",
        body: [
          "A tax delinquency and a mortgage foreclosure are separate processes on very different timetables. The two are compared side by side in [tax deed vs foreclosure in Idaho](/guides/idaho-foreclosure-vs-property-tax-delinquency).",
        ],
      },
      {
        heading: "Check the relief programs before you sell",
        body: [
          "If you want to stay in the house, look at Idaho's property tax reduction first. It ranges from $250 up to a maximum of $1,500 depending on income, and it is open to owners in listed categories such as being 65 or older, widowed, blind or disabled. The Ada County Assessor says applications must be received between January 1 and April 15, and that applicants must apply every year.",
          "Idaho also has a property tax deferral. It is not a way to hold the house and sell later without paying: a deferral ends on a sale, and the deferred tax and interest must be paid to the State Tax Commission within 180 days.",
        ],
        claims: ["pt-circuit-breaker-max-and-value-threshold", "pt-circuit-breaker-claimant-categories", "pt-ada-circuit-breaker-apply-each-year", "pt-deferral-ends-on-sale-180-days"],
      },
      {
        heading: "Can Ada County cancel delinquent taxes for hardship?",
        body: [
          "The county commissioners can, at their discretion. Idaho Code 63-711 says property taxes may be canceled for reason of undue hardship, for a specified time period. The applicant applies to the commissioners and gives a sworn statement with full and complete information about their finances. An application may be made at any time, and the burden of proving the right to cancellation rests on the applicant. A cancellation of delinquent taxes affects only the taxes it covers, with their interest and late charges.",
          "In Ada County the form is the Individual Property Tax Hardship Application, returned to Ada County Indigent Services. It asks which years the applicant wants cancelled. It asks for a list of assets, including all real property owned and any property sold in the past three years, and it is sworn before a notary. A commissioners' decision may be appealed to the district court within 30 days, and an appeal does not suspend payment of the taxes. If a sale is already likely, ask the county and an Idaho attorney how a pending application fits with it.",
        ],
        claims: ["tx-hardship-cancellation-discretionary", "tx-ada-hardship-application-form", "tx-hardship-appeal-thirty-days"],
      },
      {
        heading: "What a sale with back taxes looks like with us",
        body: [
          "Send the address, and the date on any Treasurer's notice, or call (208) 779-4247. We look at the parcel record and the house and come back with a number and the working behind it. We buy with our own capital and in any condition. If you accept, the purchase closes through a local title company on the date you choose. Three weeks is realistic, which can put the closing ahead of a hearing date. The title company pays the county from the price, and the closing statement shows the amount. The method is on [how we calculate an offer](/how-we-calculate-an-offer).",
        ],
      },
      {
        heading: "When selling to us is the wrong answer",
        body: [
          "If the only problem is the tax bill and the house is in good shape, paying the county or listing the house will usually leave you with more than our offer would. A direct sale earns its place when the house also needs work you cannot fund, or when the date on a notice is close. We will tell you which side of that line we think you are on.",
        ],
      },
    ],
  },

  // ───────────────────────────── MOFU ─────────────────────────────
  {
    slug: "sell-house-code-violations-idaho",
    kind: "situation",
    title: "Sell a House With Code Violations in Boise, Idaho",
    h1: "Sell a Boise house with code violations or unpermitted work",
    eyebrow: "Code violations and permits",
    description:
      "Selling a Boise or Ada County house with code violations or unpermitted work: what the disclosure form asks, who issues permits, and how a direct sale works.",
    published: "2026-11-26",
    updated: "2026-11-26",
    guides: ["selling-a-house-with-unpermitted-work-in-ada-county", "idaho-seller-disclosure-when-selling-as-is"],
    intro: [
      "Yes. You can sell a house in Boise or anywhere in Ada County with code violations or work that was done without a permit, and we buy those houses as they stand. Idaho's disclosure form asks the seller what they know about unpermitted additions and zoning violations, and the rules on work started without a permit are set by whichever city or county issued, or should have issued, the permit.",
      NOT_ADVICE,
    ],
    sections: [
      {
        heading: "Can you sell a house with code violations or unpermitted work in Idaho?",
        body: [
          "Yes. Nothing in the disclosure act stops the sale. What it does is make the seller say what they know. The statutory form asks, at question 8, whether any substantial additions or alterations have been made without a building permit. Question 6 asks about conditions that may affect clearing title and gives zoning violations as an example, and question 9 asks for any other legal or physical problem the seller knows of.",
          "The form records what the seller knows, as of the date signed. It does not ask the seller to inspect. What each question means is in our guide to [selling a house with unpermitted work in Ada County](/guides/selling-a-house-with-unpermitted-work-in-ada-county).",
        ],
        claims: ["cv-form-q8-additions-without-permit", "cv-form-q6-zoning-violations-title", "cv-form-q9-other-problems-legal", "cv-form-seller-certification-and-purpose"],
      },
      {
        heading: "Who issues the permit depends on the city limit",
        body: [
          "Idaho Code 39-4111 makes it unlawful to build, extend or alter a residence in a jurisdiction that enforces building codes without first getting a permit under that local government's ordinance. So the rule is statewide, and the office is local. Inside each of Ada County's six cities the city issues permits. Outside them, the county does.",
          "That matters for a sale because the consequence of work started without a permit is set by each jurisdiction, and they differ. The table sets out what each one publishes.",
        ],
        table: {"caption": "Who issues building permits, and what happens to work started without one", "columns": ["Where the property is", "Who issues building permits", "Work started before a permit"], "rows": [["Boise", "City of Boise Building Division", "Special investigation; a fee equal to the permit fee, charged in addition, whether or not a permit issues"], ["Meridian", "City of Meridian Building Services", "Handled by the city's Building Services and Code Enforcement"], ["Eagle", "City of Eagle Building Department", "Special investigation before a permit issues, with an investigation fee in addition to the permit fee"], ["Kuna", "City of Kuna Building Department", "Handled by the city's Building Department"], ["Star", "City of Star Building Department", "Handled by the city's Building Department"], ["Garden City", "Garden City Building Division (services contracted to SAFEbuilt)", "Possible discontinuance of utilities, an infraction of up to $100, and double permit fees"], ["Unincorporated Ada County", "Ada County building division", "An investigative fee equal to the permit fee before an application is accepted"]], "note": "Each row is the jurisdiction's own published rule. Never carry one across a city limit."},
        claims: ["cv-id-permit-required-local-jurisdiction", "cv-boise-building-division-issues-permits", "cv-meridian-building-services-scope", "cv-kuna-building-department-scope", "cv-star-building-department-scope", "cv-gardencity-building-services-contract", "cv-ada-building-code-applies-unincorporated", "cv-boise-special-investigation-fee", "cv-eagle-investigation-fee-work-before-permit", "gardencity-work-without-permit-consequences", "cv-ada-investigative-fee-work-without-permit"],
      },
      {
        heading: "What happens with an open code enforcement case?",
        body: [
          "Each jurisdiction runs its own process. In unincorporated Ada County a specialist who confirms a violation notifies the owner in writing and gives a time frame to cure it, and an owner who does not cure may face civil proceedings in District Court. In Star the owner or resident has fifteen days from receipt of the Zoning Administrator's letter to abate a nuisance before the matter can go to the City Council. Kuna's code enforcement is complaint-driven.",
          "Open cases can be hard for a buyer to see. Boise's public case lookup shows closed code compliance cases only, so an active case will not appear there. That is one more reason the disclosure form asks the seller.",
        ],
        claims: ["cv-ada-code-enforcement-notice-and-cure", "cv-star-code-enforcement-fifteen-days", "cv-kuna-code-enforcement-complaint-driven", "cv-boise-case-lookup-closed-cases-only"],
      },
      {
        heading: "Can the city charge cleanup costs to the property?",
        body: [
          "Yes, if the city does the cleanup itself. Idaho Code 50-334 lets a city declare what counts as a nuisance, abate it at the expense of whoever created or kept it, and levy a special assessment on the land to cover the cost. Under Idaho Code 50-1008, an assessment not paid within 30 days after the notice is mailed is declared delinquent, certified to the county tax collector by August 1, and collected like other city taxes, with the same penalties.",
          "Boise's development code says the city may recover abatement costs as a lien on the property or as a city tax. Boise's nuisance notice gives the owner no more than ten days to abate. If the owner does not, the city has the nuisance removed and the costs assessed as Idaho Code provides.",
          "In [Eagle](/sell-my-house-fast-eagle-id), the owner of record of a vacant or abandoned property is presumed responsible for a nuisance on it, and the owner can try to rebut that. An abatable nuisance must be dealt with within five calendar days of notice. If the city abates and is not paid, it may levy a special assessment. That assessment is certified with a 10% late fee, goes on the tax roll and becomes a lien until the City Clerk files a release.",
          "Garden City's code assesses abatement costs in the manner Idaho Code provides. Star says that in some cases it cleans up a property and charges the owner or resident the cost plus an administrative fee. Its page does not mention a lien. Meridian's weed brochure says abatement fees are billed to the owner with a $100.00 administrative fee. We did not find Kuna's rule.",
        ],
        claims: ["cv2-idcode-50-334-city-abatement-assessment", "cv2-idcode-50-1008-delinquent-to-tax-roll", "cv2-boise-abatement-cost-lien-or-tax", "cv2-boise-nuisance-notice-ten-days", "cv2-eagle-vacant-owner-of-record-presumed", "cv2-eagle-abatement-assessment-lien", "cv2-gardencity-abatement-costs-assessed", "cv2-star-cleanup-costs-admin-fee", "cv2-meridian-weed-abatement-billed"],
      },
      {
        heading: "Does a permit stay with the house when it sells?",
        body: [
          "In unincorporated Ada County, a building division permit is issued to the owner of the property and stays tied to that property as ownership changes. In Boise, a building permit can be transferred to another party who provides a document signed by the original permit holder consenting to the transfer, with a clerical fee.",
          "So an open permit on a half-finished project is something to raise early, with the buyer and the title company, rather than at closing.",
        ],
        claims: ["cv-ada-permit-required-tied-to-property", "cv-boise-permit-transfer"],
      },
      {
        heading: "Does a code violation get recorded against the house?",
        body: [
          "We found no ordinance that records the notice of violation itself. The cost of fixing a problem can attach to the property, though. In unincorporated Ada County, the county's nuisance ordinance charges abatement costs to the owner, occupant or person in charge, including county contractors and investigation costs. Unpaid costs attach as a lien on the property. The county's notice gives 15 days to abate, and the ordinance does not apply to property zoned in a rural area district.",
          "Eagle is the one code we read that sends a document to the Ada County Recorder. If the city restores or demolishes a damaged, dilapidated or unfinished building and the owner does not respond within 60 days, the city may file a certified copy of the assessment with the Recorder by August 1. Unpaid assessments then bear 10% interest a year. Boise files assessments for repairing or demolishing a dangerous building with the County Auditor by August 1, at the same rate. Garden City may file court-awarded costs on a chronic nuisance property as a lien with the Ada County assessor.",
          "If you have a bill or an assessment notice, ask the office that sent it for the amount owed in writing.",
        ],
        claims: ["cv2-ada-nuisance-costs-lien", "cv2-ada-nuisance-scope-and-fifteen-days", "cv2-eagle-restoration-assessment-recorded", "cv2-boise-dangerous-building-assessment", "cv2-gardencity-chronic-nuisance-lien"],
      },
      {
        heading: "Why buyers and insurers ask about it",
        body: [
          "The City of Eagle states that property insurers may not cover work completed without permits and inspections. A buyer financing the purchase, or insuring it, has a reason to ask about a converted garage or a finished basement with no record behind it. That question tends to arrive late in a listed sale, after an inspection.",
        ],
        claims: ["cv-eagle-building-department-permit-faq"],
      },
      {
        heading: "Can unpermitted work in Boise be approved before you sell?",
        body: [
          "Boise's code gives no promise that it can. Its development code says no building permit or final certificate of occupancy shall be issued for a building that does not fully comply with that code. Where violations relate to permits already granted, the city may withhold later permits until the violations are corrected, or issue them on condition that the violations are cured within a stated time.",
          "Boise's homeowner guide lists work that needs a permit today. The list includes finishing an attic, garage or basement to create living space, moving, removing or adding walls, re-roofing, a deck more than 12 inches high and a fence more than seven feet high. Removing wall coverings to expose the framing needs a permit too. The city says permits provide a permanent record of the work and the inspections done on it.",
          "That list is current. It does not show what was required in the year older work was done. No source we read, for Boise or anywhere else in Ada County, says whether walls must be opened or what an inspector will ask to see on finished work. The Building Division can answer that for a specific address.",
        ],
        claims: ["cv2-boise-permits-withheld-for-violations", "cv2-boise-permit-list-and-record"],
      },
      {
        heading: "How do you get a property's permit and case history?",
        body: [
          "Send a written public records request to the office that keeps the records. Idaho Code 74-103 says the request must clearly say it is a public records request. The agency must grant or deny a resident's request within three working days, or 21 days for a nonresident. If it needs longer to find the records, it must say so in writing and provide them within ten working days for a resident or 35 days for a nonresident. A request not answered in time is deemed denied.",
          "For unincorporated land, Ada County takes requests on an online General Request Form and lists development exhibits and plans among Development Services records. Its Permit Records page keeps building permit lists by year back to 2005. Garden City's City Clerk takes a request form by email at GCPIR@gardencityidaho.org, by mail or in person. Our city pages for [Boise](/sell-my-house-fast-boise-id), [Meridian](/sell-my-house-fast-meridian-id) and [Star](/sell-my-house-fast-star-id) set out where each city keeps its permit records.",
        ],
        claims: ["cv2-idcode-74-103-records-response-times", "cv2-ada-records-general-request-form", "cv2-ada-permit-records-archive", "cv2-gardencity-records-request-form", "boise-pds-records-center-permit-history", "meridian-permit-records-online", "star-permit-records-portal-and-retention"],
      },
      {
        heading: "What a sale looks like with us",
        body: [
          "We buy houses with unpermitted work and open code issues as they stand. Send the address or call (208) 779-4247 and tell us what you know; we come back with a number and the working behind it, with the cost of putting the work right counted in it. We buy with our own capital, so there is no lender inspection or appraisal for the house to fail. The sale closes through a local title company on the date you choose, and three weeks is realistic.",
        ],
      },
      {
        heading: "When fixing it first is the better move",
        body: [
          "If the unpermitted work is small, the city will permit it after the fact, and the house is otherwise ready for the market, sorting the permit out and then listing will usually net more. A direct sale buys certainty and time, and it costs some of the price. If that trade is wrong for you, we will say so.",
        ],
      },
    ],
  },

  {
    slug: "sell-vacant-house-idaho",
    kind: "situation",
    title: "Sell a Vacant House in Boise, Idaho",
    h1: "Sell a vacant house in Boise and Ada County",
    eyebrow: "Vacant property",
    description:
      "Selling an empty house in Boise or Ada County: the homeowner's exemption, utility bills that stay with the property, taxes, disclosure, and a direct sale.",
    published: "2026-11-26",
    updated: "2026-12-10",
    guides: ["utilities-when-you-sell-a-house-in-ada-county", "idaho-property-taxes-when-you-sell", "selling-an-inherited-house-in-idaho"],
    intro: [
      "Yes, we buy vacant houses in Boise and across Ada County as they stand, and you choose the closing date. An empty house keeps costing money while it waits: in Idaho the homeowner's exemption is tied to occupying the home, and in most Ada County cities an unpaid utility balance stays with the property rather than the person who used the service. This page sets out those rules before you decide how to sell.",
      NOT_ADVICE,
    ],
    sections: [
      {
        heading: "Does the homeowner's exemption end when the house is empty?",
        body: [
          "The exemption is tied to owning and occupying the home. Ada County says an owner must own and occupy the home on or before the last county business day in December to qualify for that tax year, and that once approved the application only needs re-filing on a move or a change of ownership. Under Idaho Code 63-602G(5) the exemption is not prorated: it applies as of January 1 of the year it is approved.",
          "The exemption itself is the lesser of the first $125,000 of the home's assessed market value or 50% of it. On a house nobody lives in, losing it raises the next year's tax bill, which is a holding cost worth counting. How property tax is settled at closing is in our guide to [Idaho property taxes when you sell](/guides/idaho-property-taxes-when-you-sell).",
        ],
        claims: ["ada-homeowners-exemption-deadline", "pt-homestead-exemption-not-prorated", "pt-homestead-exemption-cap-in-force-2026"],
      },
      {
        heading: "Can the county take back an exemption from the years the house sat empty?",
        body: [
          "It can, if the Assessor decides the exemption was claimed or approved improperly. Under Idaho Code 63-602G(6), the assessor then notifies the taxpayer in writing and assesses a recovery of the tax. The recovery covers each year the exemption was improperly claimed or approved, up to seven years, plus costs, late charges and interest at the rates for delinquent property tax.",
          "A recovery can reach the title. Thirty days after notifying the taxpayer, the assessor records a notice of intent to attach a lien. Recovered tax left unpaid becomes a lien on the property in the same manner as property taxes. The Ada County Assessor adds that, outside a recovery case, an exemption is not removed during the current assessment year if the owner met the requirements on January 1.",
          "Two empty-house situations are handled by separate rules. After an owner's death, the exemption continues through that year and the next tax year while the house remains part of the estate. For Idaho's property tax reduction program, a different benefit, a claimant living in a care facility still counts the house as a primary dwelling as long as nobody pays to live there. The homeowner's exemption section defines primary dwelling place for itself and borrows only the meaning of occupied from that program. It does not repeat the care-facility wording. Whether an exemption was proper on a particular house is a question for the Ada County Assessor or an attorney.",
        ],
        claims: ["vs-homestead-recovery-seven-years", "vs-homestead-recovery-lien", "vs-ada-exemption-not-removed-current-year", "pt-homestead-death-carryover", "vs-property-tax-reduction-care-facility", "vs-602g-borrows-only-occupied-definition"],
      },
      {
        heading: "Can you stop paying utilities on a vacant house in Boise?",
        body: [
          "Partly. Boise lets an owner put city utilities on vacancy status for up to six months when the property has been vacant at least 30 consecutive days with no sewer or trash service used, and lists a property for sale or rent as a qualifying reason. Vacancy status cannot be backdated. Base fees still apply; only usage fees stop. If the city finds service used during the vacancy, the owner pays occupied rates for the whole period.",
        ],
        claims: ["boise-utility-vacancy-six-months"],
      },
      {
        heading: "Who owes the utility bills on an empty house?",
        body: [
          "In most of Ada County, the owner does, whoever ran them up. Meridian says debt for city services is the property owner's regardless of who used them. Kuna keeps the owner responsible even when a tenant receives the bills and may record a lien after 90 days. Star's water and sewer district says a previous owner's unpaid final bill becomes the new owner's. Garden City says utility debts stay with the property.",
          "So an old balance on a house that has sat empty does not disappear at sale. It is settled at closing. The city-by-city detail is in [utilities when you sell a house in Ada County](/guides/utilities-when-you-sell-a-house-in-ada-county).",
        ],
        claims: ["meridian-utility-debt-stays-with-property", "kuna-utility-charges-lien-on-property", "star-sswd-charges-follow-property", "gardencity-utility-debt-stays-transfer-at-closing"],
      },
      {
        heading: "Does the city get involved with a vacant house?",
        body: [
          "It can. The City of Boise says its Code Compliance office enforces city code for sanitation and zoning, and lists abandoned or vacant buildings among the issues it handles. Elsewhere in the county the city, or for unincorporated land Ada County, runs its own process. An open case on a vacant house is something to disclose and price, as [selling a house with code violations](/sell-house-code-violations-idaho) explains.",
        ],
        claims: ["cv-boise-code-compliance-scope"],
      },
      {
        heading: "Who has to keep the weeds down on an empty lot?",
        body: [
          "The owner, everywhere we checked, though each city writes the rule its own way. Statewide, Idaho Code 22-2407 makes it the duty of every landowner to control noxious weeds and makes the cost the landowner's. A landowner who does not comply with a five-day notice reimburses the county control authority for the work.",
          "City rules reach ordinary overgrowth as well. Boise's nuisance chapter covers letting premises become unsanitary or a fire menace by allowing unsafe matter to grow or accumulate, and the city's Code Compliance office lists weeds and open areas of dry vegetation among its common complaints. Meridian's code enforcement brochure says city code prohibits weed growth over eight inches. Eagle's code defines nuisance weeds to include growth over eight inches or growth dry enough to be a fire hazard, and its officers may report noxious weeds to Ada County.",
          "Garden City requires every owner, tenant or occupant to keep weeds and grasses cut continuously, and when the city does the cutting it assesses the cost against the property as general taxes. In unincorporated Ada County, outside rural area zoning, the county's nuisance ordinance covers weeds over one foot tall that create a fire, sight-line or health hazard. We did not find a weed height rule for Kuna or Star.",
        ],
        claims: ["vs-idcode-22-2407-landowner-noxious-weeds", "vs-boise-nuisance-grow-accumulate", "vs-boise-compliance-weeds-dry-vegetation", "vs-meridian-weeds-eight-inches", "vs-eagle-nuisance-weeds-eight-inches", "vs-eagle-noxious-weeds-reported-to-county", "vs-gardencity-weeds-continuous-cutting", "vs-ada-weeds-over-one-foot", "cv2-ada-nuisance-scope-and-fifteen-days"],
      },
      {
        heading: "How does the city reach an owner who no longer lives there?",
        body: [
          "By mail, to the address on record rather than the empty house. Boise's nuisance code says that when a property is unoccupied and the owner lives elsewhere, the notice to abate goes by certified mail to the owner's last known address. Garden City's nuisance code has the same rule for an unoccupied property with a nonresident owner, and its weed chapter sends notice by certified mail to the last known address.",
          "The clock can start without the owner ever reading the letter. Under Garden City's weed chapter, if a properly addressed notice comes back undeliverable, the owner's ten days run from the date of the notice. Meridian's brochure says code enforcement identifies the owner from the Ada County Tax Assessor's records and mails the Notice of Violation and Order to Abate by U.S. Mail. An appeal to the Meridian City Council has to be filed in writing within five calendar days of the notice.",
        ],
        claims: ["vs-boise-unoccupied-nonresident-certified-mail", "vs-gardencity-unoccupied-nonresident-mail", "vs-gardencity-weeds-certified-mail-ten-days", "vs-meridian-weeds-notice-by-mail"],
      },
      {
        heading: "What can Boise do about an empty house that has become unsafe?",
        body: [
          "Boise can inspect it and, through a set process, require repairs. Under the city's amendments to the Uniform Housing Code, before entering an unoccupied building the Building Director must first make a reasonable effort to find the owner or whoever has charge of it and ask for entry. If entry is refused, the city has every remedy the law provides to secure it. The same provision keeps every owner responsible for keeping the building structurally sound.",
          "The housing code treats an attractive nuisance that may harm children as a nuisance, in a building or on an unoccupied lot. Its examples include an abandoned well, basement or excavation, an abandoned refrigerator, and a structurally unsound fence or structure. Boise's dangerous buildings chapter exists so that buildings endangering the public or their occupants may be required to be repaired, vacated or demolished. A decision under it can be appealed in writing to the City Council within ten calendar days. Civil penalties run up to $200 for a first offense and up to $1,000 for each one after.",
          "These are Boise rules. In [Eagle](/sell-my-house-fast-eagle-id), the nuisance code separately names a building so dilapidated that it menaces public health or safety through fire or other hazard. How cleanup costs and liens work in each city is on [selling a house with code violations](/sell-house-code-violations-idaho).",
          "An empty house can also draw people with no right to be there. Idaho Code 6-310A gives a residential owner a narrow route to ask the sheriff to remove unlawful occupants, and [squatters and unauthorized occupants in Idaho](/guides/squatters-and-unauthorized-occupants-in-idaho) sets out its conditions. We buy with an occupant still in the house, including one who is there without permission.",
        ],
        claims: ["vs-boise-housing-code-unoccupied-entry", "vs-boise-attractive-nuisance-unoccupied-lot", "vs-boise-dangerous-buildings-repair-vacate-demolish", "vs-eagle-dilapidated-building-nuisance", "id-6-310a-remove-unauthorized-persons"],
      },
      {
        heading: "Do you still fill out the disclosure form on an empty house?",
        body: [
          "Usually, yes. Idaho Code 55-2505 lists sixteen kinds of transfer exempt from the disclosure requirement, and a house being vacant is not one of them. One exemption does cover a common vacant-house case: a transfer of inherited property by a seller who has not lived there within the prior year. Our [as-is disclosure guide](/guides/idaho-seller-disclosure-when-selling-as-is) lists the others.",
        ],
        claims: ["id-disclosure-sixteen-exemptions"],
      },
      {
        heading: "What if the property taxes have stopped being paid?",
        body: [
          "A vacant house is often one where the tax bill has gone unpaid. In Idaho a delinquency not redeemed within three years lets the county issue a tax deed, and redemption after that ends within fourteen months, or sooner if the county contracts to sell. A delinquency does not stop a sale; it is paid from the proceeds at closing. [Selling a house with delinquent property taxes](/sell-house-delinquent-property-taxes-idaho) covers it.",
        ],
        claims: ["id-tax-deed-three-year-delinquency", "id-tax-deed-redemption-fourteen-months"],
      },
      {
        heading: "What a sale looks like with us",
        body: [
          "If you live outside Idaho, [selling an Idaho house from out of state](/guides/selling-an-idaho-house-from-out-of-state) covers powers of attorney and notarizing from elsewhere. If someone has moved into the empty house without permission, read [squatters and unauthorized occupants in Idaho](/guides/squatters-and-unauthorized-occupants-in-idaho) before anything else. We buy vacant houses in any condition, including ones that have sat empty for years with the contents still inside. Send the address or call (208) 779-4247. Nothing has to be cleared, cleaned or repaired. The sale closes through a local title company on the date you choose. We buy with our own capital, so there is no lender to wait on, and three weeks is realistic.",
        ],
      },
      {
        heading: "When listing it is the better move",
        body: [
          "If the house is in good order, you can keep it insured and maintained, and you have time, listing it will usually net more, even after commission. A direct sale buys certainty and ends the holding costs sooner, and it costs some of the price. We will tell you plainly if we think the trade is wrong for you.",
        ],
      },
    ],
  },

  {
    slug: "cash-offer-vs-listing-idaho",
    kind: "decision",
    tool: "offer-math",
    title: "Sell to a Cash Buyer or List? Boise Cash Offer vs Listing",
    h1: "Direct sale or listing: an honest comparison",
    eyebrow: "Deciding how to sell",
    description:
      "Cash offer vs listing in Boise and Ada County: Idaho disclosure duties, inspection and appraisal contingencies, the net arithmetic, and when listing wins.",
    published: "2026-11-12",
    updated: "2026-11-18",
    guides: ["idaho-seller-disclosure-when-selling-as-is", "how-a-property-sale-closes-in-idaho", "taxes-when-you-sell-a-house-in-idaho"],
    intro: [
      "Listing usually gets the highest price. A direct sale usually gets the most certainty. If your Boise or Ada County house is in good shape, a lender would finance it as it stands, and you have a few months, list it. If it needs work, carries a complication, or the date matters more than the last dollar, a cash offer is worth pricing next to the listing. Idaho's disclosure rules apply either way.",
      NOT_ADVICE,
    ],
    sections: [
      {
        heading: "What you are actually trading",
        body: [
          "A direct sale trades some of the price for three things: no repairs or preparation, no dependence on a buyer's lender, and a closing date you set. Listing trades time, preparation and uncertainty for exposure to every buyer in the market, which is how the highest price is found.",
          "Neither is the right answer in general. The question is which of those things you are short of: money, time, or the ability to manage the work.",
        ],
      },
      {
        heading: "The steps of a listed sale in Idaho",
        body: [
          "It starts with a listing agreement. Idaho Code 54-2050 requires every brokerage representation agreement to be in writing, with definite beginning and expiration dates, and a seller's agreement must state the price and terms and all fees or commissions. The section requires the commission to be written down. It does not set a rate.",
          "When you accept an offer, the disclosure clock starts. Idaho Code 55-2509 requires the seller to deliver a signed and dated copy of the completed property condition disclosure form to the buyer or the buyer's agent within ten days of accepting the offer. A buyer who receives the form after signing may rescind within three business days on a specific objection, and gets the deposit back. If the house was built before 1978, the federal lead-paint rules add a pamphlet, disclosure of any known lead hazards, and a 10-day window for the buyer to have the house assessed, which the buyer may waive in writing.",
          "Then come the buyer's contingencies, which are terms of the purchase contract rather than of Idaho law. The CFPB tells buyers that if a contract is contingent on a satisfactory inspection, the buyer can cancel without penalty if not satisfied with the results, and that the buyer may negotiate with the seller over who makes or pays for repairs.",
          "A financed buyer also brings a lender. The CFPB says a lender generally requires a form of appraisal, that some loan programs require the property to meet specified standards, and that where major repairs such as a new roof are needed the lender can require them before closing as a condition of the loan. If the appraisal comes in below the price, the CFPB says the buyer can often use it to negotiate the price down, and may want to cancel if the seller will not move.",
          "Each of those is a point where the price can change or the sale can end. None of them is a reason not to list. They are the reasons a listed sale takes longer and is less certain than the asking price suggests.",
        ],
        claims: [
          "dc-listing-agreement-in-writing",
          "dc-listing-agreement-fees-element",
          "id-disclosure-deliver-within-ten-days",
          "id-disclosure-rescission-three-days",
          "fed-lead-paint-pre-1978-seller-disclosure",
          "fed-lead-paint-ten-day-evaluation",
          "dc-cfpb-inspection-contingency-cancel",
          "dc-cfpb-lender-appraisal-and-repairs",
          "dc-cfpb-low-appraisal-renegotiate-or-cancel",
        ],
      },
      {
        heading: "The same steps in a direct sale",
        body: [
          "Disclosure does not go away. Idaho's property condition disclosure applies to one-to-four unit residential property whether you list it or sell it direct, and none of the sixteen exemptions in Idaho Code 55-2505 turns on the house being sold as-is or for cash. If the house was built before 1978, the federal lead-paint disclosure applies too. A direct buyer is not a way around disclosure, and anyone who suggests otherwise is telling you something Idaho law does not say.",
          "What changes is the lender. We buy with our own capital, so there is no lender's appraisal and no lender asking for repairs before closing. We buy in any condition. The purchase closes through a local title company, you choose the closing date, and a three-week close is realistic when you want one.",
          "Read any inspection or due-diligence period in a direct buyer's contract the same way you would read one in a listing offer: how long it lasts, and what lets the buyer walk away. That applies to ours as well.",
        ],
        claims: [
          "id-disclosure-required-1-to-4-units",
          "id-disclosure-sixteen-exemptions",
          "fed-lead-paint-pre-1978-seller-disclosure",
        ],
      },
      {
        heading: "The arithmetic on one example house",
        body: [
          `Take a house worth ${usd(EXAMPLE_ARV)} once the work is done, run through the same model as the worksheet below. These are our worksheet's assumptions, not market figures: a ${pct(OFFER_RATES.commission)} commission and ${pct(OFFER_RATES.sellerClosing)} of seller closing costs on a listing. Your listing agreement has to state the commission, so put your agent's figure in its place. The worksheet lets you change the value and the condition.`,
          exampleLine("cosmetic"),
          exampleLine("major"),
          "Each figure is before any mortgage payoff, liens and taxes on the sale, which come out of every route the same way. No listing commission appears in the direct-sale figure because no listing agent is involved, and any closing costs that fall to you in a sale to us are stated in the written offer.",
        ],
      },
      {
        heading: "When listing wins",
        body: [
          "On a sound house, listing usually wins on money, and the example above shows it on our own numbers. Even on the house needing major work, doing the work and then listing nets more on paper. The case for a direct sale there is not that it pays more. It is that the listing figure assumes you can fund the work, wait the months and absorb a contract that ends at the inspection or the appraisal.",
          "List it if any of these is true. The house is tidy and would get through a lender's appraisal and a buyer's inspection without a long repair list. You can live with showings, the disclosure and contingency steps, and a few months of uncertainty. You already have a strong offer from a financed buyer. In any of those cases, listing will usually net more even after commission, and we will tell you so.",
          "Listing also wins when the right buyer for the house is a household that will pay for its location or its finish. A single cash buyer prices the house as a project. The open market prices it as a home. If you want the open market without a commission, [selling a house by owner in Idaho](/guides/selling-a-house-by-owner-in-idaho) sets out the forms and steps you would handle yourself.",
        ],
      },
      {
        heading: "When a direct sale is worth pricing",
        body: [
          "The house needs work you cannot or do not want to fund, or work a lender would require before closing. It is inherited and the estate wants a clean exit. It has tenants, title or permit problems that make a financed buyer nervous. A foreclosure or another deadline sets the date. The property is land, a manufactured home or something else the open market finances badly.",
          "In those cases the asking price is not the number that matters. What matters is what you would actually clear, and when.",
        ],
      },
      {
        heading: "How to compare the two numbers honestly",
        body: [
          "Compare what you would clear, not the headline price. For a listing that means the expected sale price, minus the commission in your listing agreement, minus the repairs and preparation a financed buyer and the buyer's lender will want, minus the cost of carrying the house (mortgage, tax, insurance, utilities) for the months it is on the market, with some allowance for a contract that ends at the inspection or the appraisal.",
          "For a direct offer it is the offer, minus your share of closing costs. We show our arithmetic so you can put the two side by side. See [how we calculate an offer](/how-we-calculate-an-offer).",
        ],
      },
      {
        heading: "Questions to ask any direct buyer",
        body: [
          "Whose money is it? A buyer using its own capital does not need a lender to approve the deal. A buyer who needs to find funding or another buyer may not close on the date promised.",
          "Which title company, and when does earnest money go in? A purchase that closes through a local title company, with the deposit held there, is one you can check at every step.",
          "Can I see how you got to the number? A buyer who will not show the working is asking you to trust a figure you have no way to test.",
          "Who sets the date? If the closing date suits the buyer rather than you, you have traded the price for less certainty than you thought.",
          "Idaho gives you ways to check the answers: the Secretary of State's business records, the licensing rules for title and escrow, and a cancellation right on certain foreclosure-related contracts. They are set out in [how to check a cash buyer in Idaho](/how-to-check-a-cash-buyer-in-idaho).",
        ],
      },
      {
        heading: "Idaho does not publish sale prices",
        body: [
          "One thing makes the comparison harder here than in many states. Idaho is a non-disclosure state: recorded documents are open to anyone, but the sale price is not among the elements a deed must contain. So neither you nor a buyer can simply look up what the house next door sold for. That is a reason to ask any buyer, or any agent, to show the basis of their number.",
        ],
        claims: ["idaho-recorded-documents-are-public", "idaho-deed-content-requirement-omits-price"],
      },
    ],
  },

  {
    slug: "how-we-calculate-an-offer",
    kind: "decision",
    tool: "offer-math",
    title: "How Cash Home Buyers Calculate an Offer: Our Exact Formula",
    h1: "How we calculate an offer",
    eyebrow: "Our arithmetic",
    description:
      "The formula behind our Boise cash offers, line by line: repair cost by condition, holding and resale costs, our margin, and how it compares with listing.",
    published: "2026-11-12",
    updated: "2026-12-10",
    guides: ["how-a-property-sale-closes-in-idaho"],
    intro: [
      "Every offer we make on a house is built from four numbers: what the house would be worth after the work it needs, what that work costs, what it costs us to hold and resell the property, and the margin we run on. The offer is the first number minus the other three. We state the rates we use, you set the value and the condition in the worksheet on this page, and the arithmetic does the rest.",
      "This page describes our own method. It is not an appraisal, and nothing on it says what any particular property is worth. The worksheet is an illustration, not a quote for your house.",
    ],
    sections: [
      {
        heading: "The formula in one line",
        body: [
          `Offer = value after the work, minus the work, minus holding and reselling, minus our margin. Every rate below is a share of the value after the work, so the whole calculation scales with one number. ${worksheetExample()}`,
          "What we state is the rates. What you set is the value and the condition. A written offer for your address replaces both of those with the facts of your house.",
        ],
      },
      {
        heading: "1. The value after the work",
        body: [
          `We start with what the house would sell for once the work is done, the after-repair value. On a house that is how value is found: by comparison with similar houses that have sold nearby. On the worksheet you set it yourself, anywhere from ${usd(ARV_MIN)} to ${usd(ARV_MAX)}. Outside that range the model is not meant to be read.`,
          "In Idaho that is harder than it sounds. Recorded documents are open to the public, but the sale price is not among the elements a deed must contain, so comparable sales are not something you can read off the county record. In a written offer we tell you which sales we relied on and why, so you can push back if you know the street better than we do.",
        ],
        claims: ["idaho-recorded-documents-are-public", "idaho-deed-content-requirement-omits-price"],
      },
      {
        heading: "Which public records describe a house when the deed carries no price?",
        body: [
          "The county record describes the property even where it does not give a price. Recorded documents in Idaho are open to anyone during office hours without charge, and the Ada County Assessor keeps each parcel's ownership, land and improvement characteristics and boundaries, with Records of Survey and subdivision plats on its maps.",
          "How an owner can work toward a value from the same records, and what an assessment, a broker price opinion and an appraisal each are, is in [how to estimate a house value in Idaho](/guides/how-to-estimate-a-house-value-in-idaho).",
        ],
        claims: ["cl-recorder-records-open-without-charge", "ada-assessor-maintains-parcel-gis"],
      },
      {
        heading: "Which documents fix the legal description of what we are buying?",
        body: [
          "The recorded deed does, together with the plat or survey it refers to. The Ada County Assessor's glossary defines a legal description as a statement in words or codes identifying land for all purposes of law, and describes a lot as described by reference to a recorded plat or by definite boundaries. Idaho Code 50-1302 makes lots described by number on a recorded plat good and valid descriptions in conveyances and for taxation. Land outside a plat may be described by metes and bounds, which the glossary describes as a point of beginning, the intermediate points and the direction of each.",
          "The parcel number on a tax bill is a different thing. The Assessor's glossary calls it a code that serves as an abbreviation of, or replacement for, the legal description, used to store land data. The Assessor makes its subdivision and survey data available free online. Before a title company can insure the title, Idaho law requires the insurer or its agent to search and examine it. Our offer is for the property your deed describes, so a survey or plat you already hold is worth sending with the address.",
        ],
        claims: ["oc-ada-glossary-legal-description-and-lot", "ld2-plat-duty-to-survey-and-record", "oc-ada-glossary-metes-and-bounds", "oc-ada-glossary-parcel-number", "oc-ada-subdivisions-surveys-free", "cl-title-search-before-policy"],
      },
      {
        heading: "2. The work the house needs",
        body: [
          `On the worksheet the work is a share of the value after the work, set by the condition you pick: ${tierRates()}.`,
          "In a written offer the cost of the work is listed line by line: roof, systems, finishes, anything unpermitted that would need to be brought into compliance. If you think a line is wrong, that is the line to argue, and sometimes you will be right.",
        ],
      },
      {
        heading: "3. The cost of holding and reselling",
        body: [
          `From the day we buy until the day we sell, the house costs money: property tax, insurance, utilities and the cost of our own capital, plus title, escrow and the commission when we sell it again. The model puts reselling at ${pct(OFFER_RATES.resale)} of the value after the work, and holding at ${pct(OFFER_RATES.monthlyCarry)} of that value for each month we expect to own it: ${tierMonths()}.`,
        ],
      },
      {
        heading: "How taxes, utility balances and liens come off the seller's side",
        body: [
          "They are settled out of the price at closing, not subtracted inside the formula above. The federal Closing Disclosure rules, written for purchases made with a mortgage, show the pattern. The seller's side lists amounts due from the seller, including the payoff of any first mortgage, any other lien-related payoffs, and, under adjustments for items unpaid by seller, the prorated amount of any unpaid county taxes. We buy with our own capital, so there is no buyer's loan in our purchase, but the same items still have to be cleared.",
          "Property tax is the one every sale carries. Idaho makes it a first and prior lien that is perpetual until paid or cancelled, and Ada County bills each year's tax in November for payment in December. How the year's bill is handled at closing is covered in [Idaho property taxes when you sell](/guides/idaho-property-taxes-when-you-sell).",
          "Unpaid water and sewer charges follow the property in Meridian, Kuna and Garden City, and with Star's water and sewer district, under their own rules; [utilities when you sell](/guides/utilities-when-you-sell-a-house-in-ada-county) goes city by city. A recorded Idaho judgment becomes a lien from the time it is recorded, and a mortgage servicer must in most cases send a payoff statement within seven business days of a written request. [Liens and judgments when selling](/guides/liens-and-judgments-when-selling-in-idaho) covers the rest.",
        ],
        claims: ["oc-closing-disclosure-seller-side-items", "ln-property-tax-first-lien-perpetual", "pt-ada-billed-november-due-december", "meridian-utility-debt-stays-with-property", "kuna-utility-charges-lien-on-property", "gardencity-utility-debt-stays-transfer-at-closing", "star-sswd-charges-follow-property", "ln-judgment-lien-arises-on-recording", "sk-payoff-statement-seven-business-days"],
      },
      {
        heading: "4. Our margin",
        body: [
          `Finally, the spread we run on: ${pct(OFFER_RATES.margin)} of the value after the work. It pays for the risk that the work costs more, the market moves, or the house takes longer to sell. We do not hide it inside the other numbers. You see it as a line of its own, in dollars.`,
        ],
      },
      {
        heading: "How the worksheet sets this against listing",
        body: [
          `The worksheet also shows two listing routes for the same house, on stated assumptions: a ${pct(OFFER_RATES.commission)} commission and ${pct(OFFER_RATES.sellerClosing)} of seller closing costs. Those are the model's assumptions, not market rates. Your listing agreement states the commission you actually agree.`,
          `Listing as it stands prices the house below its finished value by the cost of the work and by a further discount for selling it unfinished (${asIsDiscounts()}), then takes off the commission, closing costs and ${monthsWord(OFFER_RATES.asIsListingMonths)} months of holding at the same monthly rate. Doing the work first and then listing takes off the work, the commission and closing costs on the full value, and holding for ${monthsWord(OFFER_RATES.listingExtraMonths)} months longer than our own estimate for that condition.`,
          `The worksheet shows what you keep on each route as a band of ${pct(OFFER_RATES.rangeBand)} either side, to avoid false precision. It is not a forecast. [Direct sale or listing](/cash-offer-vs-listing-idaho) runs the comparison on an example house and says when listing wins.`,
        ],
      },
      {
        heading: "Why we show the working",
        body: [
          "A number on its own invites only one response: higher. A number with its working lets you see where we might be wrong, a repair we have overestimated or a comparable sale that is not comparable, and that is a better conversation for both sides.",
          "It also lets you compare our offer properly with listing the house. If the arithmetic shows that listing would net you more, we would rather you saw that from our own numbers.",
        ],
      },
      {
        heading: "Commercial property is different",
        body: [
          "Above four units, and for office and industrial buildings, value comes from income rather than comparable sales, and the method changes. That is explained on [how commercial value is determined](/commercial/how-value-is-determined). Land is worked out differently too.",
        ],
      },
      {
        heading: "What can move the number",
        body: [
          "Information. A recent inspection report, receipts for a new roof or furnace, a survey, leases and rent figures on a rental: each one replaces an assumption with a fact. Our assumptions on unknowns are deliberately cautious, so facts usually move the number in the seller's favour.",
          "What does not move it is negotiation for its own sake. If a line is wrong, show us why and we will change it. If every line is right, the total is the total.",
        ],
      },
      {
        heading: "What changes after we have seen the house?",
        body: [
          "What we see replaces the condition you assumed on the worksheet. We buy in any condition, so condition alone does not rule a house out, and the written offer then lists the work line by line, as described above. Nothing on this page promises that a number given before we have seen a house will be the number in a signed agreement.",
          "Two things are worth knowing before you sign. Idaho's disclosure form records what a seller actually knows, and the statute says it is not a warranty and not a substitute for inspections; [seller disclosure when selling as-is](/guides/idaho-seller-disclosure-when-selling-as-is) covers the form and its exemptions. Whether either side can revisit the price after signing is a term of the purchase agreement itself. The Real Estate Commission says it cannot enforce, modify or cancel purchase and sale agreements, so a question about those terms is one for an Idaho attorney before you sign.",
          "One thing that does not stand between signing and closing is a lender's appraisal. The CFPB says a lender generally requires a form of appraisal when a buyer borrows to buy a home. We buy with our own capital, so our purchase has no lender.",
        ],
        claims: ["id-disclosure-actual-knowledge-not-warranty", "vb-irec-investigates-unlicensed-practice", "dc-cfpb-lender-appraisal-and-repairs"],
      },
      {
        heading: "What this number is not",
        body: [
          "It is not an appraisal and it is not an opinion of what your house is worth on the open market. It is what we would pay, and why. The offer carries no obligation: if listing would net you more, take the listing.",
        ],
      },
      {
        heading: "What happens after you see the number",
        body: [
          "If the number works, the purchase closes through a local title company on a date you choose, and three weeks is realistic. We buy with our own capital, so nothing waits on a lender. If it does not work, that is the end of it, with no obligation. Start with the [address](/contact).",
        ],
      },
    ],
  },
  {
    "slug": "how-to-check-a-cash-buyer-in-idaho",
    "kind": "decision",
    "title": "How to Check a Cash Home Buyer Is Legit in Idaho",
    "h1": "How to check that a cash buyer in Idaho is legitimate before you sign",
    "eyebrow": "Before you sign",
    "description": "Check any Idaho cash home buyer before you sign: business records, proof of funds, title company escrow, Real Estate Commission guidance and foreclosure rights.",
    "published": "2026-11-12",
    "updated": "2026-11-18",
    "guides": ["how-a-property-sale-closes-in-idaho", "foreclosure-rescue-scams-in-idaho"],
    "intro": [
      "Before you sign, look up the buyer's entity on the Idaho Secretary of State's free business search, confirm that the title or escrow company closing the sale holds an Idaho Department of Insurance or Department of Finance license, ask for proof of funds in the buyer's own name, and ask in writing whether the buyer is purchasing for its own account. Idaho's real estate license law, the Real Estate Commission's guidance and the Consumer Foreclosure Protection Act tell you what those answers mean.",
      "This page describes what those statutes, agency guidelines and consumer pages say. It is not legal advice and it is not applied to your situation. If you are deciding whether to sign a specific contract, an Idaho attorney should read it first."
    ],
    "sections": [
      {
        "heading": "Find out exactly who the buyer is",
        "body": [
          "If the offer comes from a company, the first check is free: the Idaho Secretary of State's Business Search at sosbiz.idaho.gov lets anyone look up business information and registered agents. Ask the buyer for the exact legal name that will appear on the purchase agreement and on the deed, then search for that name rather than for a brand or a website.",
          "The registered agent tells you something too. To serve as one in Idaho, a person or company must have a physical street address in Idaho, not a P.O. box, and must be either an Idaho resident or a business entity authorized to do business in Idaho.",
          "One thing not to ask for: the Secretary of State says a certificate of existence is not required to do business in Idaho, and warns about websites and mailings that suggest otherwise. The search is the check. A seller who cannot find the named buyer at all has a question to put to that buyer before going further."
        ],
        "claims": [
          "vb-sos-business-search",
          "vb-sos-certificate-not-required"
        ]
      },
      {
        "heading": "Ask for proof of funds, and where the money will sit",
        "body": [
          "Ask whose money pays for the house, and ask to see it. A buyer paying from its own funds can show a recent account statement or a letter from its bank. Check that the name on it matches the buyer named on the purchase agreement. A buyer that still needs a loan, an investor partner or another buyer before it can close has a condition on the sale, whether or not the contract spells it out, and it is better to know that before you sign.",
          "Proof of funds shows that money exists today. The closing company is what ties it to your sale. Idaho's license law treats earnest money that the parties have directed in writing to a title, escrow or trust company as held there rather than by a broker. Ask how much earnest money the buyer will deposit, with which company and by when, then call that company on a number you looked up yourself and confirm the deposit arrived."
        ],
        "claims": [
          "vb-earnest-money-at-title-not-entrusted"
        ]
      },
      {
        "heading": "When Idaho requires a real estate license",
        "body": [
          "Idaho Code 54-2002 bars anyone from acting as a real estate broker or salesperson in Idaho without an active Idaho license. Unless an exemption applies, a single act that fits the definition is enough to count as being in the business.",
          "The definition, in Idaho Code 54-2004, is broad. A real estate broker includes anyone who, acting for another for compensation or the expectation of it, sells, lists, buys or negotiates, or offers to, the purchase, sale, option or exchange of real estate for others. It also includes anyone who represents to the public that they do those things, and anyone who takes any part in procuring prospects or in negotiating or closing a transaction meant to result in them. A dealer in options, someone who takes or uses options to purchase property for another or others, is also included.",
          "The license law also says who is outside it. Idaho Code 54-2003 says no license is needed to buy, option, exchange or sell an interest in real property for a person's own account or use, or for an owner to dispose of its own property. The same section adds that these exceptions may not be used in any way to evade the chapter, and that an attempt to do so is treated as unlicensed practice.",
          "Unlicensed brokerage is a misdemeanor under Idaho Code 54-2065. On conviction, an individual faces a fine of up to $5,000, up to one year in county jail, or both, and an LLC or corporation a fine of up to $10,000. A court may also add civil penalties of up to $5,000 against an individual and up to $10,000 against a company. Those penalties fall on the person acting without a license, not on the seller."
        ],
        "claims": [
          "vb-license-required-single-act",
          "vb-broker-definition-acting-for-others",
          "vb-dealer-in-options-definition",
          "vb-own-account-exception-no-evasion",
          "vb-unlicensed-practice-penalty"
        ]
      },
      {
        "heading": "Wholesaling: what the Real Estate Commission's guidance says",
        "body": [
          "Sellers often hear the word wholesaling for a buyer who puts a house under contract and then markets the house, or the contract, to someone else before closing. The Idaho source that speaks to that practice most directly is the Real Estate Commission's guidance, and it is guidance, not statute.",
          "The Idaho Real Estate Commission publishes guidelines that explain how it reads the license law. Each one says it is not a new law but the agency's interpretation of existing law. That is the right weight to give them: they are not statutes, but they are the regulator's stated view.",
          "Guideline 18 deals with options and with investors. In the Commission's reading, an option holder is not an owner and may not list, sell, negotiate, procure buyers for or otherwise broker the property without a license. The guideline goes further: whether or not an investor holds an option, it says the investor may be engaged in unlicensed practice if they list, sell or negotiate the sale of property they do not own, or procure buyers for it.",
          "Guideline 2 adds that the Commission reads procuring prospects to include any marketing or advertising designed to attract the attention of buyers or sellers.",
          "None of this tells you whether a particular buyer is doing anything wrong. It does tell you what to ask any buyer, in writing, before you sign: Are you buying this house for your own account, and will you be the party that takes title at closing? Do you intend to offer the house, or your contract to buy it, to anyone else before closing? Whose money funds the purchase? Keep the answers with the contract, check that they match what the purchase agreement says, and show both to an attorney if you have the contract reviewed."
        ],
        "claims": [
          "vb-irec-guideline18-property-not-owned",
          "vb-irec-guideline2-procuring-prospects-marketing",
          "vb-broker-definition-acting-for-others"
        ]
      },
      {
        "heading": "If the buyer holds a real estate license, they have to tell you",
        "body": [
          "Some cash buyers are licensed agents investing for themselves. Idaho Code 54-2055 requires an active Idaho licensee who buys an interest in real property, for personal use or any other purpose, directly, indirectly or through a third party, to disclose in writing that they hold an active Idaho license. The disclosure has to come no later than when the purchase and sale agreement is presented.",
          "You can check a license yourself. The Real Estate Commission's License Lookup lets consumers confirm that an agent or brokerage is licensed in Idaho, and shows any formal disciplinary actions taken against an agent within the last five years.",
          "Know what the Commission can and cannot do. It investigates complaints involving, among other things, dishonest or dishonorable dealings, failure to account for money or property, misrepresentation and unlicensed practice. It cannot enforce or cancel a purchase and sale agreement, award damages or order earnest money returned. For those, you would need an attorney."
        ],
        "claims": [
          "vb-licensee-must-disclose-license",
          "vb-irec-license-lookup",
          "vb-irec-investigates-unlicensed-practice"
        ]
      },
      {
        "heading": "Check the title or escrow company yourself",
        "body": [
          "The company that closes the sale and holds the money can be checked independently of anything the buyer says about itself. Idaho licenses that work through two different agencies.",
          "Title companies answer to the Idaho Department of Insurance. Under Idaho Code 41-2710, no one may act in Idaho as an agent for a title insurer without a license from the Director of Insurance, and the license is issued for each county in which policies are written. The Department's title insurance page offers a Find a Title Agent / Company search and a title insurance specialist to contact.",
          "Escrow companies answer to the Idaho Department of Finance, which the Real Estate Commission names as having jurisdiction over them. Idaho Code 30-903 makes it unlawful to act as an escrow agency in or from Idaho without a license, and Idaho Code 30-913 makes doing so without an exemption a felony, with civil penalties of up to $5,000 per violation. Idaho Code 30-905 exempts several groups from the escrow license, including title insurance agents licensed by the Department of Insurance.",
          "So the practical check is short. Get the name of the closing company from the buyer, look it up with the Department of Insurance or the Department of Finance, and contact the company using a phone number you found yourself rather than one in an email. Call the closing company directly before you sign anything."
        ],
        "claims": [
          "vb-title-agent-license-by-county",
          "vb-doi-find-title-agent",
          "vb-irec-escrow-and-title-regulators",
          "vb-escrow-agency-license-required",
          "vb-escrow-unlicensed-felony",
          "vb-escrow-exempt-title-agents"
        ]
      },
      {
        "heading": "Earnest money: where it sits and who settles a dispute",
        "body": [
          "When a real estate broker or sales associate handles an offer, Idaho Code 54-2051 requires the offer to be in writing and to state the actual form and amount of the earnest money, along with a provision for dividing forfeited earnest money if the sale does not close. That duty sits with the licensee. If no licensee is involved in your sale, read what the purchase agreement itself says about the deposit.",
          "Idaho Code 54-2041 adds that money is not treated as entrusted to a broker once the parties have told the broker in writing to transfer it to a title, escrow or trust company and the broker no longer controls it. In other words, earnest money held at a title company sits with the title company.",
          "If the deposit becomes a dispute, the Real Estate Commission is plain: earnest money disputes are civil matters, the Commission cannot decide them or order the money released, and it points consumers to the Idaho State Bar to find an attorney. Before you sign, it is reasonable to ask how much earnest money the buyer will deposit, with which company, by when, and what the contract says happens to it if the buyer does not close."
        ],
        "claims": [
          "vb-offer-must-state-earnest-money",
          "vb-earnest-money-at-title-not-entrusted",
          "vb-irec-earnest-money-disputes-civil"
        ]
      },
      {
        "heading": "Wire instructions and upfront fees are where to slow down",
        "body": [
          "The Real Estate Commission warns that hackers try to divert closing payments to their own accounts by sending last-minute wiring instructions that differ from those the settlement agent or real estate agent provided. Confirm any change to wiring instructions by phone with the title company, using a number you looked up yourself.",
          "The Federal Trade Commission's guidance on mortgage relief scams adds two warnings that apply to anyone asking a homeowner for money. It says never to pay a company upfront for promises to help with mortgage relief, and that scammers may want payment only by cashier's check, wire transfer or a mobile payment app because those payments are hard to get back. If anyone on the buyer's side asks you to pay money before closing, get the reason in writing and run it past an attorney."
        ],
        "claims": [
          "vb-irec-wire-diversion-warning",
          "vb-ftc-upfront-payment-methods"
        ]
      },
      {
        "heading": "If the house is in foreclosure, Idaho adds a notice and a five-business-day cancellation right",
        "body": [
          "Idaho's Consumer Foreclosure Protection Act begins with a finding by the Legislature that some persons and businesses defraud homeowners of their title, equity or other value under the guise of stopping or postponing a foreclosure sale. It also directs that the Act not be read to inhibit transactions with legitimate lenders and investors.",
          "Under Idaho Code 45-1602, during the foreclosure period described in Idaho Code 45-1506, a contract with the record owner involving the transfer of an interest in residential property subject to foreclosure must be in writing and must come with a statutory notice in at least 12-point boldface type. The notice warns that some individuals or businesses may say they can save a home from foreclosure, that a rescue plan may cost the owner valuable equity, and that the owner should consult an attorney or financial professional.",
          "Idaho Code 45-1603 then gives an owner whose property is in foreclosure the right to cancel any contract relating to the property made during the foreclosure period within five business days of entering into it. The cancellation must be in writing to all other parties but need not take any particular form, and no funds or interest in the property may transfer until the five days have passed. The Act excludes banks and similar institutions, regulated lenders, licensed mortgage lenders and brokers, and close family members, and a violation exposes the violator to penalties and damages under the Idaho Consumer Protection Act.",
          "The FTC describes what these rules are aimed at. It warns that scammers may try to get a homeowner to transfer the deed, that a homeowner who does so is not likely to get it back, and that transferring the deed does not transfer the mortgage. It also describes equity-skimming schemes in which a homeowner is promised the home back later, or is tricked into selling for cash for much less than similar homes nearby, and the scammer rents the home out while the lender forecloses. The [Idaho foreclosure timeline](/guides/idaho-foreclosure-timeline) covers the steps to an Idaho trustee's sale, and [foreclosure rescue scams in Idaho](/guides/foreclosure-rescue-scams-in-idaho) covers the warning signs."
        ],
        "claims": [
          "vb-cfpa-legislative-findings",
          "vb-cfpa-written-notice-required",
          "vb-cfpa-five-business-day-rescission",
          "vb-cfpa-exclusions",
          "vb-cfpa-penalties-title-48",
          "vb-ftc-deed-transfer-warning",
          "vb-ftc-equity-skimming"
        ]
      },
      {
        "heading": "The checks in order",
        "body": [
          "1. Get the buyer's exact legal name and look it up on the Secretary of State's business search.",
          "2. Ask whether the buyer, or anyone on its side, holds an Idaho real estate license, and check the Commission's License Lookup.",
          "3. Ask in writing whether the buyer is buying for its own account and will take title at closing.",
          "4. Ask for proof of funds in the buyer's own name.",
          "5. Get the title or escrow company's name, look up its license, and call it on a number you found yourself.",
          "6. Confirm the earnest money amount, where it sits and the deadline.",
          "7. If the house is in foreclosure, look for the statutory notice and note your five-business-day cancellation window.",
          "8. Confirm any wiring instructions by phone with the title company before money moves."
        ],
        "claims": [
          "vb-sos-business-search",
          "vb-licensee-must-disclose-license",
          "vb-irec-license-lookup",
          "vb-earnest-money-at-title-not-entrusted",
          "vb-cfpa-written-notice-required",
          "vb-cfpa-five-business-day-rescission",
          "vb-irec-wire-diversion-warning"
        ]
      },
      {
        "heading": "Where we fit, and where we do not",
        "body": [
          "Every check on this page applies to us as much as to any other buyer, and we would rather you ran them. What we can show you is this: we buy with our own capital, our purchases close through a local title company you can look up and call yourself, you choose the closing date, and we buy in any condition. A three-week close is realistic when you want one. [How it works](/how-it-works) sets out the steps, and you can [contact us](/contact) with any of the questions above.",
          "A direct sale is not always the right route. If you want the widest pool of buyers competing on price, listing with a licensed Idaho agent is built for that, and no single cash offer, ours included, replaces it. If your house is in foreclosure or you are unsure about a contract you have already been handed, talk to an Idaho attorney or a HUD-approved housing counselor before you sign with anyone."
        ],
        "claims": [
          "vb-cfpa-written-notice-required"
        ]
      }
    ]
  },
  {
    "slug": "sell-fire-damaged-house-idaho",
    "kind": "situation",
    "title": "Sell a Fire-Damaged House in Boise, Idaho",
    "h1": "Sell a fire- or water-damaged house in Boise and Ada County",
    "eyebrow": "Fire or water damage",
    "description": "Selling a fire-, smoke- or water-damaged house in Boise or Ada County: the insurance money, your servicer, city repair orders and property tax relief.",
    "published": "2026-12-10",
    "updated": "2026-12-10",
    "guides": [
      "selling-a-fire-damaged-house-in-ada-county",
      "idaho-property-taxes-when-you-sell",
      "idaho-seller-disclosure-when-selling-as-is"
    ],
    "intro": [
      "Yes. You can sell a house in Boise or anywhere in Ada County after a fire, smoke or water loss, before or after the insurance claim is settled, and we buy those houses as they stand. The sale turns on things outside the walls: who is entitled to the insurance money, how the mortgage servicer releases repair funds, whether the city has ordered the building secured, restored or removed, and whether the year's property tax can be reduced. Disclosure, the claim process and rebuild permits are covered in our [guide to fire and water damage rules in Ada County](/guides/selling-a-fire-damaged-house-in-ada-county).",
      "Where this page describes Idaho law, a federal agency or a city code, it says what the source says, with the source at the foot of the page. It is not legal, tax or insurance advice and is not applied to your house, your policy or your loan. We cannot read your policy or deal with your insurer or your servicer. An Idaho attorney, your insurer and your servicer can."
    ],
    "sections": [
      {
        "heading": "Can you sell a fire-damaged house before the insurance claim is settled?",
        "body": [
          "Yes. None of the Idaho statutes read for this page bars a sale while a claim is open. What a sale changes is who stands where under the policy, and Idaho law answers that only in general terms.",
          "Idaho Code 41-1806 says a contract of property insurance is enforceable only for the benefit of persons having an insurable interest in the things insured as at the time of the loss. It defines an insurable interest as an actual, lawful and substantial economic interest in the safety or preservation of the property, measured by the extent to which the insured might be directly damnified by the loss.",
          "Idaho Code 41-1826 says a policy may be assignable or not assignable, as provided by its terms. Whether a seller can pass a claim, or the right to its proceeds, to a buyer is therefore a question about the policy itself, and this page does not answer it for any policy.",
          "Timing inside the claim matters as well. The Department of Insurance describes a depreciated amount that a Replacement Cost policy commonly pays only after repairs are completed, and the fire-damage guide explains it. No source read for that guide or this page says what happens to that payment when the house is sold first, so get the insurer's answer in writing before you sign a sale contract, and have an Idaho attorney read it."
        ],
        "claims": [
          "fsl-idcode-41-1806-insurable-interest-at-loss",
          "fsl-idcode-41-1826-assignability-by-policy-terms",
          "fd-doi-acv-first-then-depreciation-after-repairs"
        ]
      },
      {
        "heading": "Who controls the repair money when the house has a mortgage?",
        "body": [
          "Usually the servicer has a hand on it. How the check is made out is covered in the [fire-damage guide](/guides/selling-a-fire-damaged-house-in-ada-county). What matters for a sale is the end of the process: the CFPB says the servicer typically releases part of the settlement before work begins, more as the work progresses, and the rest once the job is finished and the home passes inspection. The last of the money is tied to finished repairs.",
          "The Office of the Comptroller of the Currency, which regulates national banks, says the loan documents a borrower signed at closing generally give the bank authority to monitor the work and verify that repairs are complete before it sends insurance funds to the borrower. It also says banks have different policies for releasing claim funds and points borrowers to their loan documents.",
          "Idaho's insurance code also fixes the mortgagee's place in the policy. Idaho Code 41-2401 says that a policy covering fire together with substantial coverage against other perils must incorporate the standard fire policy's provisions in relation to mortgagee interests and obligations without change."
        ],
        "claims": [
          "fsl-cfpb-settlement-check-staged-release",
          "fsl-occ-loan-documents-monitor-repairs",
          "fsl-idcode-41-2401-mortgagee-provisions-unchanged"
        ]
      },
      {
        "heading": "What does the servicer need to give you before a sale can close?",
        "body": [
          "A written payoff statement. The CFPB says the payoff amount differs from the current balance: it includes interest due through the day the loan is paid off and may include fees charged and not yet paid. For a loan secured by a dwelling, federal rules require the servicer to send an accurate payoff statement within a reasonable time and no more than seven business days after a written request, with exceptions such as a loan in bankruptcy or foreclosure.",
          "On a damaged house, put a second question in the same letter: how insurance money the servicer is holding, or has not yet released, will be handled if the house is sold before the repairs are made. Neither the CFPB page nor the OCC page read for this page answers that, and the OCC says banks' policies on releasing claim funds differ. A written reply is something you can hand to the title company and to any buyer.",
          "The CFPB also says that a homeowner with a mortgage is still responsible for the payments while an insurance claim is paid out. If payments fall behind while the house waits, the interest and any fees charged and not yet paid become part of the payoff figure the closing has to clear."
        ],
        "claims": [
          "sk-cfpb-payoff-differs-from-balance",
          "sk-payoff-statement-seven-business-days",
          "fsl-cfpb-settlement-check-staged-release"
        ]
      },
      {
        "heading": "Do you have to secure a fire-damaged house while it is for sale?",
        "body": [
          "It depends on which side of a city limit the house sits, and Eagle is the one code read for this page that says so outright. Eagle City Code 8-11-4 requires restoration of a damaged or dilapidated building to begin within six months of the damage, and lets the city require a damaged building that is also unoccupied to be secured, fenced or boarded up, during those six months. The zoning administrator may extend the deadline on documentation of insurance settlement delays or similar complications beyond the owner's control. Once restoration starts, it must be completed within one year.",
          "Boise's nuisance code includes permitting any premises to become unsanitary or a fire menace by allowing any unsafe matter to accumulate or remain on them. A Boise nuisance notice gives the owner or agent no more than ten days to abate, after which the city removes the nuisance and assesses the cost. The City of Boise lists abandoned or vacant buildings among the issues its Code Compliance office handles.",
          "In unincorporated Ada County, the county's nuisance ordinance counts a condition of property that creates a fire hazard or any safety hazard to the public as a public nuisance. The county's notice gives 15 days to abate, and the ordinance does not apply to property zoned in a rural area district.",
          "We did not find a securing or board-up rule for Meridian, Kuna, Star or Garden City in the sources read for this page. Ask the city before the house sits empty."
        ],
        "claims": [
          "fsl-eagle-restore-within-six-months-secure",
          "fsl-boise-nuisance-fire-menace",
          "cv2-boise-nuisance-notice-ten-days",
          "cv-boise-code-compliance-scope",
          "fsl-ada-public-nuisance-fire-hazard",
          "cv2-ada-nuisance-scope-and-fifteen-days"
        ]
      },
      {
        "heading": "Can the city order a damaged house restored or removed before you sell?",
        "body": [
          "In Eagle and Boise, yes, through a set process. Under Eagle City Code 8-11-5, if restoration has not begun within six months, or is not finished within a year of starting, the city orders the owner to a City Council meeting by certified mail. The Council may order the building removed only on findings that include the building having been damaged for at least six months and the owner having had written notice. It may then take bids to restore the building or clear the site, and the code says that the building not being a danger is no defense.",
          "Boise governs the repair, vacation or demolition of buildings endangering life, limb, health, property or safety under the 1997 edition of the Uniform Code for the Abatement of Dangerous Buildings, as the city has amended it. An owner aggrieved by a dangerous-building determination may appeal to the Boise City Council in writing, filed with the City Clerk within ten calendar days. An appeal does not stop the city from taking emergency action to protect life and safety.",
          "If either city does the work, the cost can come back to the property. Boise files an assessment for repairing or demolishing a dangerous building with the County Auditor, and Eagle may file a restoration or demolition assessment with the Ada County Recorder; [selling a house with code violations](/sell-house-code-violations-idaho) sets out both. Neither code says whether a sale restarts its time limits, so an open order is something to put in writing to any buyer early. Tearing the house down yourself takes a permit of its own, and the fire-damage guide lists each jurisdiction's demolition rules."
        ],
        "claims": [
          "fsl-eagle-council-removal-findings",
          "fsl-boise-dangerous-buildings-code-adopted",
          "fsl-boise-dangerous-building-appeal-ten-days",
          "cv2-boise-dangerous-building-assessment",
          "cv2-eagle-restoration-assessment-recorded"
        ]
      },
      {
        "heading": "Is the property tax reduced in the year of a fire?",
        "body": [
          "It can be, if someone applies. Idaho Code 63-602X exempts real property damaged by an event causing casualty loss to all or part of it, with the county board of equalization deciding each case. The written application, on the county's form, must identify the claimant, the date of the loss and the property, and must be filed by the end of business on the fourth Monday of June of the year of the loss. The board decides by the second Monday of July.",
          "If granted, the statute values the property for that year by the share of the year that passed before the loss: the days before the loss divided by the days in the year, multiplied by the January 1 market value less exemptions. The Ada County Assessor says property damaged by an event such as fire may qualify, and posts the application form.",
          "For a loss after the fourth Monday of June, or one whose amount cannot be known until later, Idaho Code 63-711 lets the county commissioners cancel taxes at their discretion. The applicant gives a sworn statement that includes financial status, and carries the burden of proof.",
          "This matters for a sale because Ada County's lien date for real property is January 1, so the year's tax sits on the house whoever owns it at closing. Neither statute says whether an owner who has sold, or a buyer, may claim for a loss that happened before the sale. Ask the Assessor before you set the closing date. How the year's tax is settled at closing is in [Idaho property taxes when you sell](/guides/idaho-property-taxes-when-you-sell)."
        ],
        "claims": [
          "fsl-idcode-63-602x-casualty-exemption",
          "fsl-idcode-63-602x-prorated-value",
          "fsl-ada-assessor-casualty-loss-fire",
          "fsl-idcode-63-711-casualty-cancellation",
          "pt-ada-lien-date-jan-1"
        ]
      },
      {
        "heading": "Why a buyer with a mortgage may not be able to buy it as it stands",
        "body": [
          "The buyer's lender looks at the house before it lends. The CFPB says a lender generally requires a form of appraisal, that some loan programs require the property to meet specified standards, and that where major repairs such as a new roof are needed the lender can require them before closing as a condition of the loan. That is the step a house with an open fire or water loss has to get past, and [cash offer vs listing](/cash-offer-vs-listing-idaho) sets out what it does to a listed sale."
        ],
        "claims": [
          "dc-cfpb-lender-appraisal-and-repairs"
        ]
      },
      {
        "heading": "Selling a fire-damaged house to us",
        "body": [
          "We buy fire-, smoke- and water-damaged houses in any condition, with our own capital, so there is no lender's appraisal or repair condition in our purchase. The sale closes through a local title company on the date you choose, and a three-week close is realistic. If someone is still living in the house, that does not stop a sale to us. Send the address, what you know about the claim and the loan, and any city notice through [contact](/contact).",
          "If the insurance claim will pay for the repairs, the servicer will release the money as the work is done, and you can carry the house for the months that takes, repairing and then listing will usually net more than selling it as it stands, to us or to anyone. A direct sale trades some of the price for a fixed end date. We cannot advise on the claim, deal with your insurer or your servicer, or tell you what a claim is worth."
        ],
        "claims": []
      }
    ]
  },
];

export function topicPage(slug: string): TopicPage | undefined {
  return TOPIC_PAGES.find((p) => p.slug === slug);
}
