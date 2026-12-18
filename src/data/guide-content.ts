import type { Section } from "./place-content";

/**
 * Hand-written guide content.
 *
 * Every factual assertion traces to a claim id in data/idaho/evidence/. These
 * pages state what a statute says, attributed and quoted, and direct the reader
 * to counsel. They are never applied to a reader's own facts.
 */
export interface GuideContent {
  intro: string[];
  sections: Section[];
}

export const guideContent: Record<string, GuideContent> = {
  "idaho-seller-disclosure-when-selling-as-is": {
    intro: [
      "Idaho's seller disclosure form is owed by most sellers of a home with one to four dwelling units, rentals included, unless the transfer is one of sixteen exempt kinds. It goes to the buyer within ten days of accepting the offer, and it records what the seller actually knows. The rules sit in the Idaho Property Condition Disclosure Act, Idaho Code 55-2501 onward, and a federal rule adds a lead-paint disclosure for older houses.",
      "This page describes what those statutes, and the federal lead-paint rule that sits beside them, say. If a disclosure question is live in your sale, an Idaho attorney should look at it.",
    ],
    sections: [
      {
        heading: "Who must complete the form",
        body: [
          "Idaho Code 55-2504 requires a seller of residential property with one to four dwelling units, including a rental the owner does not live in, to complete a property condition disclosure form. It applies to a sale, an exchange, an installment sale contract, a lease with an option to purchase, any other option to purchase, and a ground lease coupled with improvements.",
          "That list matters for less conventional deals. A seller-financed sale on an installment contract and a lease-option are both covered. The act asks what you know about the house; whether you will fix what you know about is a different conversation, and the act does not make it an excuse. The form's permit question has its own guide: [selling a house with unpermitted work in Ada County](/guides/selling-a-house-with-unpermitted-work-in-ada-county), and how a buyer prices condition in an as-is sale is on [selling your house as-is in Ada County](/sell-house-as-is-idaho).",
        ],
        claims: ["id-disclosure-required-1-to-4-units", "id-disclosure-applies-to-sale-contract-options"],
      },
      {
        heading: "What counts as residential property here",
        body: [
          "For this act, residential real property is real property improved by a building with one to four dwelling units, or an individually owned unit in a structure of any size. It also covers property with a combined residential and commercial use.",
          "Two consequences follow. A condominium unit in a large building is covered, because it is individually owned. A building of five or more units sold whole falls outside this definition. That is this act's line only. It says nothing about how lenders, the Census or other statutes classify the same building. Our [multifamily page](/commercial/multifamily) deals with where that line moves.",
        ],
        claims: ["id-disclosure-residential-definition"],
      },
      {
        heading: "The sixteen exempt transfers",
        body: [
          "Idaho Code 55-2505 lists sixteen kinds of transfer the act does not reach. They include court-ordered transfers, several foreclosure-related transfers, transfers by a fiduciary administering an estate, guardianship, conservatorship or trust, transfers from one co-owner to another, transfers to a spouse or lineal relatives, divorce transfers, transfers to or from a government body, relocation-company transfers within a year, and transfers from a decedent's estate.",
          "Three are easy to miss. A sale to a buyer who has lived in the property as a personal residence for a year or more is exempt, which can cover a long-term tenant buying the home they rent. Inherited property is exempt when the seller acquired it by inheritance or devise and has not lived there within the prior year. Both conditions must be met. And uninhabited new construction is exempt from the form, except that its sellers must still disclose annexation and city-service status.",
          "Nothing in the sixteen turns on the condition of the house, the price, a cash buyer or the words as-is. If your sale fits none of them, the form applies. The estate exemptions are covered in more depth in [the inherited-house guide](/guides/selling-an-inherited-house-in-idaho), and the foreclosure ones in [the foreclosure guide](/guides/idaho-foreclosure-vs-property-tax-delinquency).",
        ],
        claims: ["id-disclosure-sixteen-exemptions", "id-disclosure-exempt-divorce", "id-disclosure-exempt-foreclosure", "id-disclosure-exempt-estate-fiduciary", "id-disclosure-new-construction-annexation"],
      },
      {
        heading: "What the form asks, and what it is not",
        body: [
          "The form has to let the seller disclose material matters about the property's physical condition, including the source of the water supply, the nature of the sewer system, the condition of the structure including the roof, foundation, walls and floors, and the known presence of hazardous materials or substances.",
          "Water and sewer are not idle questions in Ada County, where the answer changes across a city limit: a private regulated utility in parts of [Boise](/sell-my-house-fast-boise-id), city wells in [Kuna](/sell-my-house-fast-kuna-id), and a separate sewer and water district in [Star](/sell-my-house-fast-star-id). A seller who does not know should say so rather than guess.",
          "The act also fixes what the form is. It has to state that it records conditions and information actually known by the seller, that it is not a warranty of any kind by the seller or the seller's agent, and that it is not a substitute for any inspections.",
        ],
        claims: ["id-disclosure-form-covers-water-sewer-structure", "id-disclosure-actual-knowledge-not-warranty", "boise-drinking-water-private-utilities", "kuna-city-owned-wells", "star-water-sewer-separate-district"],
      },
      {
        heading: "Ten days to deliver, three business days to object",
        body: [
          "The seller must deliver a signed and dated copy of the completed form to each prospective buyer, or the buyer's agent, within ten days of accepting the buyer's offer. The buyer acknowledges it by signing, dating and returning a copy.",
          "A buyer who receives the form after entering the purchase agreement may rescind, but only in a written, signed and dated notice delivered within three business days of receiving the form, and only on a specific objection to a disclosure that the notice identifies. A rescinding buyer gets their deposit back. If no signed notice arrives in that window, the right to rescind is waived. A general change of mind does not qualify.",
        ],
        claims: ["id-disclosure-deliver-within-ten-days", "id-disclosure-rescission-three-days"],
      },
      {
        heading: "When something changes before closing",
        body: [
          "A seller who discovers that information on the statement has changed must amend it before closing. If the statement is amended, the buyer's right to rescind is strictly limited to the amendments. The rest of the form is not reopened.",
          "Two provisions keep this workable. Information that becomes inaccurate because of something that happens after the disclosures were delivered is not a violation. And an item the seller cannot know may be given as an approximation, provided it is clearly marked as one, reasonable, based on the best information available and not used to get around the act.",
        ],
        claims: ["id-disclosure-amend-before-closing", "id-disclosure-later-inaccuracy-and-approximations"],
      },
      {
        heading: "Where a seller's liability sits",
        body: [
          "A seller and the seller's agents are not liable for an error, inaccuracy or omission that was not within the seller's personal knowledge, or that rested on information timely provided by a public agency or a hired inspector and passed on with ordinary care.",
          "That protection has edges. Every disclosure must be made in good faith, which the act defines as honesty in fact. A failure to comply does not by itself undo the sale, but a person who willfully or negligently fails to perform the act's duties is liable for the buyer's actual damages. And the act expressly does not limit any duty to disclose that arises elsewhere in the Idaho Code or under Idaho common law. Being exempt from the form is not permission to conceal a known defect.",
        ],
        claims: ["id-disclosure-no-liability-outside-personal-knowledge", "id-disclosure-good-faith-honesty-in-fact", "id-disclosure-failure-actual-damages", "id-disclosure-other-duties-preserved"],
      },
      {
        heading: "Deaths, crimes and neighbors",
        body: [
          "Idaho treats some facts as psychologically impacting a property rather than physically affecting it: a suspected or actual suicide, homicide or felony at the property that had no effect on its physical condition, an occupant's disease that is highly unlikely to be transmitted through living in the home, and a registered or suspected sex offender living at or near the property. No cause of action arises against an owner or the owner's representative for not disclosing those facts.",
          "The limit is in the definition. A felony that did affect the property's physical condition or environment is not inside it. And if a buyer making a bona fide offer says in writing that this information matters to the decision, the owner's representative must ask the owner and, with the owner's consent and consistent with privacy law, report what is found, or tell the buyer the information will not be disclosed.",
        ],
        claims: ["id-psych-impacted-no-cause-of-action", "id-psych-impacted-written-request"],
      },
      {
        heading: "Houses built before 1978: the federal lead-paint rule",
        body: [
          "A separate federal rule applies on top of the Idaho form. For housing built before 1978, the seller must, before the buyer is bound by the contract, give the buyer an EPA-approved lead hazard pamphlet and disclose any known lead-based paint or lead-based paint hazards, along with any records or reports the seller has. The rule does not require the seller to test or remove anything.",
          "The buyer must also be allowed 10 days to have a lead-based paint risk assessment or inspection done, unless both sides agree in writing to a different period, and the buyer can waive it in writing. The federal rule has its own exceptions: sales at foreclosure, housing for the elderly or people with disabilities, and 0-bedroom dwellings unless a child under six lives or is expected to live there. Idaho's exemptions for estates, inheritances or as-is sales do not carry over to it.",
        ],
        claims: ["fed-lead-paint-pre-1978-seller-disclosure", "fed-lead-paint-ten-day-evaluation"],
      },
      {
        heading: "A known defect, and which buyer to sell to",
        body: [
          "A defect you disclose is a cost a buyer can weigh before signing. One nobody mentioned is what the act's damages rule reaches, and it can surface after closing. When a modest repair would clear the defect and you have time, fixing it and selling on the open market usually returns more, with the same form handed to that buyer.",
          "When the defect is serious enough that a financed buyer's lender would hold up the loan, a cash sale is the other route, and the form is owed there too. How a disclosed defect shows up in our number is on [how we calculate an offer](/how-we-calculate-an-offer). What a particular fact requires you to disclose is a question for an Idaho attorney.",
        ],
        claims: ["id-disclosure-failure-actual-damages"],
      },
    ],
  },
  "selling-an-inherited-house-in-idaho": {
    intro: [
      "Once the personal representative signs a deed of distribution to you under Idaho Code 15-3-907, you sell the house in your own name, as its owner. A buyer from you takes title free of the other heirs' claims under 15-3-910, whether or not the distribution was proper. Until that deed exists, the estate's personal representative is the one who signs.",
      "This page describes what Idaho statutes say. An estate is specific, and yours should be looked at by an attorney.",
    ],
    sections: [
      {
        heading: "Before distribution, the personal representative signs",
        body: [
          "While an estate is open, Idaho Code 15-3-711 gives an appointed personal representative the same power over title that an absolute owner would have, usable without notice, hearing or court order, unless the will or an order in a formal proceeding restricts it under 15-3-715. Appointment, venue, letters and the creditor period belong to [selling a house in probate in Idaho](/guides/selling-a-house-in-probate-in-idaho); this page picks up with the heir.",
          "If the house still carries a loan, see [inheriting a house with a mortgage](/guides/inheriting-a-house-with-a-mortgage-in-idaho) and, for a reverse mortgage, [what happens when the borrower dies](/guides/reverse-mortgage-after-the-borrower-dies-in-idaho).",
        ],
        claims: ["id-pr-power-over-title", "id-pr-powers-limited-by-will"],
      },
      {
        heading: "Can an heir turn down an inherited house?",
        body: [
          "Yes. Idaho calls it renunciation, and Idaho Code 15-2-801 sets the form and the clock. An heir or devisee \"may renounce, in whole or in part,\" by filing a written instrument that must describe the property or interest renounced, be signed by the person renouncing, and declare the renunciation and its extent.",
          "The writing \"must be filed within nine (9) months after the transfer or the death of the decedent,\" whichever is later, in the court of the county where the estate proceedings are pending, or would be if commenced. Where an interest in real estate is renounced, a copy \"may also be recorded\" with the recorder of the county where the land lies, and a copy must be delivered in person or sent by registered or certified mail to the personal representative.",
          "Unless the person who died indicated otherwise, the renounced share \"passes as if the person renouncing had predeceased the decedent,\" and the renunciation relates back to the date of death. Who takes it next depends on the will or Idaho's intestacy rules.",
          "Order matters. The statute bars the right to renounce after an \"Assignment, conveyance, encumbrance, pledge or transfer of property therein or any contract therefor,\" after a written waiver, or after a sale under judicial process. An heir weighing renunciation should talk to an attorney, and to a tax adviser about its effect, before signing anything that transfers or contracts to transfer the property.",
        ],
        claims: ["ig-renunciation-written-instrument", "ig-renunciation-nine-months-where-filed", "ig-renunciation-passes-as-if-predeceased", "ig-renunciation-barred-by-transfer-or-contract"],
      },
      {
        heading: "The deed of distribution is the heir's evidence of title",
        body: [
          "When the estate hands the house to an heir rather than selling it, Idaho Code 15-3-907 sets the paperwork: \"If distribution in kind is made, the personal representative shall execute an instrument or deed of distribution assigning, transferring or releasing the assets to the distributee as evidence of the distributee's title to the property.\"",
          "That deed is what an heir later sells under. Idaho Code 15-1-305A lets any deed executed by an appointed personal representative be recorded in the county where the house is, and from filing it gives notice of its contents to everyone. Until the deed exists and is recorded, the heir holds an expectation, not a document a title company can insure from. An heir who wants to sell in their own name, rather than have the personal representative sell for the estate, should expect the deed of distribution to be the first thing anyone asks for.",
        ],
        claims: ["pb-deed-of-distribution", "pb-letters-recordable"],
      },
      {
        heading: "Why a buyer from an heir does not have to audit the estate",
        body: [
          "Idaho Code 15-3-910 is the provision that makes a sale by an heir workable. A purchaser for value from a distributee who has received a deed of distribution \"takes title free of rights of any interested person in the estate and incurs no personal liability to the estate, or to any interested person, whether or not the distribution was proper or supported by court order.\"",
          "Put plainly, the buyer does not have to second-guess whether the personal representative divided the estate correctly. If another heir later disputes the distribution, that dispute runs between the people interested in the estate; it does not reach back to undo the sale. The protection covers a purchaser or lender from the distributee and from a transferee of the distributee, which is why title companies treat a recorded deed of distribution as a clean link in the chain.",
          "The protection is for the buyer, not for the heir. An heir who received more than their share can still answer to the other heirs for it.",
        ],
        claims: ["pb-purchaser-from-distributee-protected"],
      },
      {
        heading: "The disclosure form, from the heir's side",
        body: [
          "Idaho requires a property condition disclosure on residential property of one to four dwelling units, including non-owner-occupied rentals. Idaho Code 55-2505 then lists sixteen kinds of transfer the requirement does not reach, and four of them can apply to an inherited house.",
          "While the estate is open, a sale by the personal representative is \"A transfer by a fiduciary in the course of the administration of a decedent's estate,\" and a sale ordered by a probate court is a transfer pursuant to court order. The list separately exempts \"A transfer from a decedent's estate.\"",
          "Once the house is distributed and the heir sells in their own name, those estate grounds no longer describe the seller. The heir's exemption is narrower: a transfer by someone who \"both has not occupied the property as a personal residence within one (1) year immediately prior to the transfer and has acquired the property through inheritance or devise.\" Both conditions, not either. An heir who moved into the house within that year does not fit it, and the form applies.",
          "An exemption from the statutory form is not a licence to conceal a known defect. The full set of rules is in [the guide to Idaho's seller disclosure form](/guides/idaho-seller-disclosure-when-selling-as-is).",
        ],
        claims: ["id-disclosure-required-1-to-4-units", "id-disclosure-exempt-estate-fiduciary", "id-disclosure-sixteen-exemptions"],
      },
      {
        heading: "Can Idaho Medicaid make a claim against an inherited house?",
        body: [
          "It can, if the person who died received Medicaid at 55 or older. Idaho Code 56-218 lets the state recover that medical assistance from the person's estate and the spouse's estate, but \"There shall be no adjustment or recovery until after the death of both the individual and the spouse, if any,\" and only when there is no surviving child under 21 or a child who is blind or permanently and totally disabled. The Idaho Department of Health and Welfare adds members who were permanently institutionalized, at any age, and says the care covered includes nursing home and in-home care services. Its page also says Idaho exempts property owned by an American Indian or Alaskan Native and located within the boundaries of a tribal reservation.",
          "The house does not escape the claim by passing outside probate. For recovery, 56-218 defines the estate to include property the person had an interest in at death, \"including such assets conveyed to a survivor, heir, or assign of the deceased individual through joint tenancy, tenancy in common, survivorship, life estate, [living trust](/guides/selling-a-house-in-a-living-trust-in-idaho) or other arrangement.\"",
          "Three provisions bear directly on a sale. The claim is paid as a debt with preference, and \"Any distribution or transfer of the estate prior to satisfying such claim is voidable and may be set aside by an action in the district court.\" The personal representative of an estate subject to a claim must give the department's director written notice of appointment within 30 days of appointment. And the department may file a notice of lien against estate property, and may foreclose it without probate in four listed cases, including where all interested parties consent.",
          "The statute also directs the department to adopt undue hardship waivers, including where the property is income-producing and the primary support of other family members. How a Medicaid claim interacts with the buyer protection in 15-3-910 is not something this page resolves. Ask the estate's attorney, or the department's Estate Recovery Office, before the house is distributed or sold.",
        ],
        claims: ["ig-medicaid-recovery-age-55-after-both-deaths", "ig-idhw-estate-recovery-who-and-what", "ig-idhw-estate-recovery-exemptions", "ig-medicaid-estate-includes-nonprobate-transfers", "ig-medicaid-claim-preference-transfer-voidable-pr-notice", "ig-medicaid-lien-and-foreclosure-without-probate", "ig-medicaid-undue-hardship-waiver-rules"],
      },
      {
        heading: "The homeowner's exemption carries over, then resets",
        body: [
          "A death does not end the property tax homeowner's exemption at once. Idaho Code 63-602G keeps a homestead that qualified the year before qualified through the year of the owner's death and the tax year immediately following, \"provided that the homestead continues to be a part of the owner's … estate.\" After that, the statute says, \"the new owner shall reapply to receive the exemption pursuant to this section and shall meet the qualification criteria.\"",
          "Ada County's own rule points the same way: once approved, you need only reapply \"if you move or if ownership of the property changes.\" An heir who moves in has to apply in their own right, and the county's filing deadline is in [Idaho property taxes when you sell](/guides/idaho-property-taxes-when-you-sell). An heir who sells instead should expect the buyer's title company to prorate taxes on a bill that may lose the exemption once the carryover ends.",
        ],
        claims: ["pt-homestead-death-carryover", "ada-homeowners-exemption-deadline"],
      },
      {
        heading: "An heir's tax basis starts at the date of death",
        body: [
          "For federal tax, an heir's gain is measured from the house's [fair market value](/guides/how-to-estimate-a-house-value-in-idaho) on the date of death, or a later alternate valuation date the personal representative chooses, not from what the person who died paid; [taxes when you sell a house in Idaho](/guides/taxes-when-you-sell-a-house-in-idaho) sets out that rule and the rest of the tax on a sale.",
        ],
        claims: ["cg-irs-inherited-home-basis-pub523"],
      },
      {
        heading: "Selling as an heir: when a direct sale fits and when it does not",
        body: [
          "A direct sale by an heir needs the recorded deed of distribution first, because until then the heir has no title to convey and the personal representative signs instead. Once that deed is on record, you can [sell an inherited house in Boise](/sell-inherited-house-idaho) to us in its present condition, once every heir named on the deed is ready to sign.",
          "Other routes suit some heirs better. A house that a lender would finance, with no one short of time, will usually bring more on the open market. One heir may prefer to buy the others out and keep it. An heir still deciding whether to renounce, or facing a possible Medicaid recovery claim, should speak to an attorney before signing any contract to sell.",
        ],
      },
    ],
  },

  "idaho-foreclosure-vs-property-tax-delinquency": {
    intro: [
      "A mortgage foreclosure and a property-tax delinquency in Idaho run on clocks that are nothing like each other. A trustee's sale needs notice at least 120 days before the sale date under Idaho Code 45-1506. Unpaid property tax must go unredeemed for three years before the county can take a tax deed under 63-1005, and redemption after that ends within fourteen months under 63-1007, or sooner if the county contracts to sell. An owner who knows which clock is running knows how much time is left to act.",
      "This page sets out what the statutes say. It is not legal advice.",
    ],
    sections: [
      {
        heading: "How much notice comes before an Idaho trustee's sale?",
        body: [
          "Where an Idaho home loan is secured by a deed of trust, it can be foreclosed by a trustee's sale without a court, and Idaho Code 45-1506 requires notice of the trustee's sale \"at least one hundred twenty (120) days before the day fixed by the trustee for the trustee's sale.\" The mailing, service, posting and newspaper steps that sit inside that period are laid out in order in the [Idaho foreclosure timeline](/guides/idaho-foreclosure-timeline).",
          "That 120 days is a statutory minimum within a longer process, not \"the foreclosure timeline\". It begins from the date fixed for the sale and works backwards. An owner who still holds title can sell before that date, and [selling your house before a foreclosure sale](/sell-house-before-foreclosure-idaho) covers how a direct sale fits inside the notice period. A sale by an owner who still holds title generally still needs the disclosure form, because Idaho's foreclosure-related exemptions cover transfers into or out of the foreclosure process, such as a deed in lieu or a trustee's sale; the form is covered in [Idaho's seller disclosure rules](/guides/idaho-seller-disclosure-when-selling-as-is).",
          "One detail matters in [Star, which sits in two counties](/sell-my-house-fast-star-id), and anywhere else straddling a county line: notice must be published in each county where the property sits.",
        ],
        table: {"caption": "Mortgage foreclosure and property-tax delinquency in Idaho: the two clocks", "columns": ["Step", "Idaho Code", "Period"], "rows": [["Notice of trustee's sale", "45-1506", "At least 120 days before the sale date"], ["Newspaper publication", "45-1506", "Once a week for 4 successive weeks, the last at least 30 days before the sale"], ["Tax deed to the county", "63-1005", "Delinquency not redeemed within 3 years"], ["Redemption after the tax deed", "63-1007", "Up to 14 months, ending sooner if the county contracts to sell or transfers by county deed"]], "note": "Statutory minimums and limits, not a timeline for any one property."},
        claims: ["id-trustee-sale-120-day-notice", "id-trustee-sale-publication", "id-tax-deed-three-year-delinquency", "id-tax-deed-redemption-fourteen-months", "id-disclosure-exempt-foreclosure"],
      },
      {
        heading: "How long can Idaho property taxes go unpaid before a tax deed?",
        body: [
          "Property tax delinquency runs on an entirely different scale. Idaho Code 63-1005: \"If real property on which there is a delinquency is not redeemed within three (3) years from the date of delinquency, the county tax collector … must make, in favor of said county, a tax deed for such property.\"",
          "Even then the county is not entitled to the deed until a notice of pending issue has been given and an affidavit of compliance recorded. Service is by certified mail with return receipt, no more than five months and no less than two months before the deed is set to issue. If that comes back undelivered, notice is published once a week for four consecutive weeks. The statute calls this the exclusive manner of service, and the owner is liable for the costs of it.",
          "So an owner behind on property taxes has years, where an owner behind on a mortgage may have months. If the plan is to sell with the taxes still owing, see [selling a house with delinquent property taxes](/sell-house-delinquent-property-taxes-idaho).",
        ],
        claims: ["id-tax-deed-three-year-delinquency", "id-tax-deed-notice-service"],
      },
      {
        heading: "Can you redeem a house after an Idaho tax deed?",
        body: [
          "After a tax deed issues to the county, redemption remains possible, on two conditions.",
          "Idaho Code 63-1007 permits the record owner or a party in interest to redeem \"up to the time the county commissioners have entered into a contract of sale or the property has been transferred by county deed.\" Separately, \"such right of redemption shall expire fourteen (14) months from the date of issuance of a tax deed to the county, in the event the county commissioners have not extinguished the right of redemption by contract of sale or transfer by county deed during said redemption period.\"",
          "Read those together: fourteen months is a ceiling, not a guarantee. The right can die considerably earlier if the county contracts to sell. Anyone told \"you have fourteen months\" without the earlier cut-off has been given time they may not have.",
          "Redeeming means paying the delinquency plus late charges, accrued interest and costs, including title search and other professional fees.",
        ],
        claims: ["id-tax-deed-redemption-fourteen-months"],
      },
      {
        heading: "What the Ada County Treasurer's own process adds",
        body: [
          "The Ada County Treasurer publishes its tax deed steps, and they fill in what the statutes leave implicit. Each January 1, real property with a three-year tax delinquency may be considered for tax deed. The notice of pending issue goes by certified mail two to five months before the hearing.",
          "Two of the Treasurer's points change how an owner should plan. Partial payments are accepted before the hearing, but they do not stop the tax deed process; only redemption does, by paying all taxes, delinquent and current, with late charges, interest and costs. And if the county does sell, the public auction is held within 14 months from the issuance of the tax deed, with money left after parties in interest are paid returned to the record owner at the time the deed issued.",
          "The timing is the sharpest contrast with a mortgage. A trustee's sale can follow within months of the notice. A tax deed cannot issue until the delinquency is three years old.",
        ],
        claims: ["ada-treasurer-tax-deed-steps"],
      },
      {
        heading: "Which comes first, the property tax lien or the deed of trust?",
        body: [
          "The property tax lien does. Idaho Code 63-206 makes property taxes on real property \"a first and prior lien\" on that property, discharged only by payment or cancellation of the taxes, and makes the lien perpetual. Idaho Code 63-1003 adds that a delinquency on real property taxes is a perpetual lien in favour of the county for the taxes, late charges and interest, and entitles the county to a tax deed.",
          "The trustee's sale statutes do not mention property tax. Idaho Code 45-1507 directs the trustee to pay the sale proceeds to the expenses of the sale, then the loan secured by the trust deed, then later recorded liens, then any surplus to the grantor. No statute read for this page says that a trustee's sale discharges a property tax lien, and 63-206 names payment or cancellation as the only ways it ends. Whether unpaid tax survives a particular sale is a question for a title company or an Idaho attorney.",
        ],
        claims: ["ln-property-tax-first-lien-perpetual", "fvt-delinquency-perpetual-lien-entitles-tax-deed", "as-proceeds-order-and-surplus"],
      },
      {
        heading: "What happens to the deed of trust if the county takes a tax deed?",
        body: [
          "Idaho Code 63-1009 says the title a tax deed conveys is free of any recorded purchase contract, mortgage, deed of trust, security interest, lien or lease, as long as notice was sent to the party in interest. So the tax clock reaches the lender's security as well as the owner's title.",
          "Section 63-201(17) defines a party in interest as a person who holds a recorded purchase contract, mortgage, deed of trust, security interest, lien or lease on the property. Under 63-1005, the notice of pending issue of tax deed must be served on the record owner and on parties in interest of record. A party in interest may also file a written request for the notice with the county tax collector, stating the interest it holds and the date that interest expires.",
          "A party in interest can act on that notice. Under 63-1007, a party in interest may redeem after the tax deed issues on the same terms as the owner, until the county contracts to sell or transfers the property, and no later than 14 months after the deed. The statutes set out the lender's rights. They do not say what a particular lender will do with them.",
        ],
        claims: ["fvt-tax-deed-free-of-recorded-deed-of-trust", "fvt-party-in-interest-defined", "id-tax-deed-notice-service", "fvt-party-in-interest-may-request-notice", "id-tax-deed-redemption-fourteen-months"],
      },
      {
        heading: "If the county sells after a tax deed, who is paid from the excess?",
        body: [
          "Parties in interest are paid before the former owner. Idaho Code 31-808 says that when a county sells property it acquired by tax deed, the proceeds go first to all delinquent taxes, late charges, interest and costs, including the cost of maintaining the property. The county commissioners then apportion what is left to parties in interest as defined in 63-201, and after that to the owners of record at the time the tax deed issued.",
          "The statute sets a claims timetable. Within 30 days of the sale the commissioners must notify all parties in interest of the sale and the amount of excess proceeds. Parties in interest then have 60 days from receiving that notice to claim, and responses postmarked or received after the sixtieth day are not accepted. Payment follows the priority of the liens, and the funds left after that go back to the owners of record, less the county's costs of following the section. The Ada County Treasurer's auction page states the same 60-day claim deadline.",
          "Both procedures pay lienholders before the former owner. The trustee's sale order under 45-1507 is set out in [after a foreclosure sale in Idaho](/guides/after-a-foreclosure-sale-in-idaho).",
        ],
        claims: ["fvt-tax-deed-sale-proceeds-order", "fvt-excess-proceeds-notice-and-claims", "fvt-ada-excess-claims-sixty-days", "as-proceeds-order-and-surplus"],
      },
      {
        heading: "Does the lender pay the property tax when the loan has an escrow account?",
        body: [
          "Federal rules say the servicer must, as long as the borrower's payment is no more than 30 days overdue. Under Regulation X, 12 CFR 1024.17(k), if a federally related mortgage loan requires payments into an escrow account, the servicer must pay the disbursements on or before the deadline to avoid a penalty, within that 30-day condition. The servicer must advance its own funds to do so on the same condition, and may then seek repayment of the shortfall from the borrower. Section 1024.34(a) repeats the duty for taxes paid from escrow and points back to 1024.17(k).",
          "The rule ties the duty to that 30-day condition. It does not say what a servicer must do with a tax bill once a payment is later than that. The deed of trust and the servicer are the places to ask, and a HUD-approved housing counselor or an Idaho attorney can go through the answer with you.",
        ],
        claims: ["fvt-respa-escrow-timely-and-advances-30-days", "fvt-respa-timely-escrow-disbursements", "af-cfpb-housing-counselor-what-they-do"],
      },
      {
        heading: "Can a property tax deferral cover back taxes when there is also a mortgage?",
        body: [
          "It can include back taxes, but only where there is enough equity. Under Idaho Code 63-714, a qualified claimant may elect to defer any property tax due, including delinquencies, interest, late charges, costs and fees. For an owner who owes for one or more years, the deferral includes the whole outstanding balance. An application that includes delinquencies for more than two tax years must be submitted by the September deadline, which 63-715 sets as the first Monday in September.",
          "No deferral is granted without sufficient equity. Idaho Code 63-713 defines it in two parts. The property must not secure a reverse mortgage, a home equity loan or line of credit, or any similar loan. And all encumbrances superior to the deferral lien, plus any tax and interest already deferred, must not exceed 80% of the current year's market value for assessment purposes. The deferral lien itself is not a first and prior lien; it takes its priority from the date and time its notice is filed.",
          "Eligibility starts from the property tax reduction rules, and 63-713 extends it to some owners above that program's income limits, up to a separate household income cap. Interest accrues on the deferred amount at the annual rate set under Idaho Code 63-3045. The Ada County Assessor says the owner's fire and casualty policy must show the State Tax Commission as a loss payee. A sale ends a deferral, as [Idaho property taxes when you sell](/guides/idaho-property-taxes-when-you-sell) explains.",
        ],
        claims: ["fvt-deferral-may-include-delinquencies", "fvt-deferral-sufficient-equity", "pt-deferral-recorded-lien", "fvt-deferral-qualified-claimant-income", "fvt-deferral-interest-rate-63-3045", "fvt-ada-deferral-insurance-loss-payee", "pt-deferral-ends-on-sale-180-days"],
      },
    ],
  },

  "selling-a-rental-with-tenants-in-idaho": {
    intro: [
      "Yes, an Idaho rental can be sold with tenants in place. Under Idaho Code 6-321(3) the new owner becomes liable for refunding the security deposits. Under 55-812 a lease of one year or less is not void against a buyer merely because it was never recorded. And a rental of one to four units still needs the seller's property condition disclosure.",
      "This page describes the statutes. It is not legal advice, and an occupancy dispute in particular is a matter for an attorney.",
    ],
    sections: [
      {
        heading: "Who owes the security deposit after an Idaho rental sells?",
        body: [
          "Idaho Code 6-321(3): \"If security deposits have been made as to a particular rental or lease property, and the property changes ownership during a tenancy, the new owner shall be liable for refund of the deposits.\"",
          "The statute puts the refund liability on the new owner. It does not say whether the seller is released, so that is a question for an attorney. It also makes no exception for deposits that were never handed over at closing, which is why the deposit should be an explicit line in the transaction rather than an assumption. [Selling a rental with tenants in place](/sell-rental-property-idaho) covers how the deposits and leases are handled in a sale.",
          "The same section sets the refund terms: within 21 days if no time is fixed by agreement, and within 30 days in any event after the tenant surrenders the premises. Any partial refund must come with a signed statement itemizing what was retained, why, and a detailed list of expenditures.",
          "A landlord \"shall not retain any part of a security deposit to cover normal wear and tear,\" which the statute defines as deterioration from the use the unit is intended for, without negligence, carelessness, accident, misuse or abuse.",
        ],
        table: {"caption": "Selling an Idaho rental with tenants in place: three questions", "columns": ["Question", "What Idaho law says", "Idaho Code"], "rows": [["Who refunds the security deposit?", "The new owner becomes liable for refunding deposits made on the property", "6-321(3)"], ["Does an unrecorded lease bind the buyer?", "A lease for a term of one year or less is not void against a later purchaser merely for being unrecorded", "55-812"], ["Is the disclosure form required?", "Yes, for residential property of one to four units, including non-owner-occupied rentals", "55-2504"]]},
        claims: ["id-deposit-liability-transfers-on-sale", "id-deposit-refund-timing", "id-deposit-no-normal-wear-and-tear"],
      },
      {
        heading: "Does the lease bind the buyer when an Idaho rental sells?",
        body: [
          "Idaho Code 55-812 provides that \"Every conveyance of real property other than a lease for a term not exceeding one (1) year, is void as against any subsequent purchaser or mortgagee of the same property … in good faith and for a valuable consideration, whose conveyance is first duly recorded.\"",
          "The carve-out is the important part. A lease for a term of one year or less sits outside that rule, so it is not void against a later purchaser merely for being unrecorded. A lease longer than one year that was never recorded falls inside it.",
          "That is the statutory mechanism, not an answer about any particular lease. Whether a specific lease binds a specific buyer turns on facts the section does not resolve, notably whether the purchaser took in good faith, which a tenant's visible possession can bear on. Anyone stating flatly that a lease always survives a sale, or that a buyer can always terminate an unrecorded one, has skipped past the part that decides it.",
        ],
        claims: ["id-recording-act-lease-one-year-carveout"],
      },
      {
        heading: "Does the buyer take over the landlord's rights under the lease?",
        body: [
          "Idaho gives the buyer of a rented property the seller's remedies against the tenant, and gives the tenant lease remedies against the seller's assigns, with one exception. Under Idaho Code 55-301, a person to whom rented real property is transferred \"is entitled to the same remedies for recovery of rent, for nonperformance of any of the terms of the lease, or for any waste or cause of forfeiture, as his grantor or devisor might have had.\"",
          "Idaho Code 55-303 runs the other way. Whatever remedies a lessee has against the immediate lessor for breach of the lease, the lessee \"may have against the assigns of the lessor.\" The section excludes covenants \"against encumbrances or relating to the title or possession of the premises.\"",
          "Neither section says who counts as an assign in a particular sale, or how rent for the closing month is divided. Those points belong in the purchase contract and with an attorney.",
        ],
        claims: ["rt2-grantee-takes-landlord-remedies", "rt2-tenant-remedies-against-landlord-assigns"],
      },
      {
        heading: "Does an Idaho rental need the seller disclosure form?",
        body: [
          "Idaho's property condition disclosure requirement applies to \"any residential real property, including nonowner occupied rental property\" of not less than one nor more than four dwelling units. Owning it as an investment rather than living in it does not remove the obligation.",
          "The Ada County Assessor draws the same line for valuation purposes: residential appraisers handle multi-family up to four units, and apartments move to the commercial team.",
        ],
        claims: ["id-disclosure-required-1-to-4-units", "ada-residential-appraisal-scope"],
      },
      {
        heading: "How much notice ends a month-to-month tenancy before a sale?",
        body: [
          "Idaho has two notice rules that can apply, and neither one mentions a sale. Idaho Code 55-208 lets a landlord end a tenancy at will with written notice to leave within a period of not less than one month. Idaho Code 55-304(2), amended in 2020 and 2024, requires a residential landlord to give written notice of \"the landlord's intention of nonrenewal of the lease at least thirty (30) days before\" the nonrenewal. The same subsection sets 30 days' written notice for a rent increase.",
          "The Idaho Attorney General's Landlord and Tenant Manual (July 2026) states both. Either party may end a month-to-month tenancy \"with at least a month's advance written notice,\" and the landlord must give written notice at least 30 days before a lease non-renewal. Which rule governs a given tenancy, and whether a fixed-term lease can be ended early at all, are questions for an attorney.",
          "One timing point is plain in the statute. Under Idaho Code 55-209, the landlord may reenter or proceed according to law to recover possession only after the notice has been served and its period has expired, \"but not before.\"",
        ],
        claims: ["sp-rt-tenancy-at-will-one-month", "rt2-nonrenewal-30-day-notice", "rt2-ag-month-to-month-one-month-notice", "rt2-no-reentry-before-notice-expires"],
      },
      {
        heading: "Can a landlord enter to show the house to buyers?",
        body: [
          "The Idaho Attorney General's manual treats entry for showings as a matter for the lease. It says tenants \"have a right to privacy in their rentals\" and that the lease should set out the landlord's right to enter to \"show the property to prospective purchasers or tenants at convenient times.\"",
          "Where the lease says nothing, the manual says the landlord \"first should notify the tenant why the entry is necessary,\" and that the landlord and tenant \"can agree on a reasonable manner and time of entry.\" The manual cites no statute and gives no fixed number of hours, so the lease is the place to start.",
        ],
        claims: ["rt2-ag-entry-set-by-lease"],
      },
      {
        heading: "What happens if a tenant stays after the lease ends?",
        body: [
          "A tenant who stays after the lease term without the landlord's permission is guilty of unlawful detainer under Idaho Code 6-303(1), and the remedy is a court case. The Attorney General's manual says that when a lease is silent about its end, it \"simply expires, and the tenant becomes a 'holdover' tenant,\" and that unless the landlord agrees to continue the tenancy or a new lease is signed, \"the landlord can start eviction proceedings.\"",
          "Section 6-303(1) adds that a tenancy at will \"must first be terminated by notice.\" Idaho Code 6-304 sets how notices under 6-303 are served: in person, or, if the tenant is away from home and work, by leaving a copy with a person of suitable age and discretion and mailing a copy. Posting on the property is the fallback, together with delivery to a resident if one can be found and mailing.",
          "Idaho Code 6-317 says that if a landlord or a tenant recovers damages for unlawful entry on, or detention of, a building or land, \"judgment may be entered for three (3) times the amount at which the actual damages are assessed.\" The word is may, and the section applies to both sides.",
          "A former tenant, even one on an oral agreement, is outside Idaho's sheriff-removal statute for unauthorized occupants, 6-310A, which [squatters and unauthorized occupants in Idaho](/guides/squatters-and-unauthorized-occupants-in-idaho) explains. The Ada County Court Assistance Office's self-help eviction forms cover only a tenant who has not paid rent, so a holdover case is one to take to an attorney.",
        ],
        claims: ["sq-unlawful-detainer-tenant", "rt2-ag-holdover-tenant", "rt2-notice-service-methods", "rt2-treble-damages-unlawful-detention", "id-6-310a-remove-unauthorized-persons", "ada-eviction-forms-nonpayment-only"],
      },
      {
        heading: "Do fair housing and Boise renter rules apply when ending a tenancy to sell?",
        body: [
          "Fair housing law applies to a landlord's decisions about tenants, including ending a lease. HUD says the Fair Housing Act prohibits discrimination in housing because of race, color, national origin, religion, sex, familial status and disability. The Idaho Attorney General's manual lists \"terminating a lease for a discriminatory reason\" among the actions landlords may not take on those grounds, and points complaints to the Idaho Human Rights Commission.",
          "Inside Boise city limits there is a further layer. The City of Boise's Renter Protections page says its ordinances prohibit landlords from retaliating against tenants for repair requests or safety concerns, and it lists \"terminating a tenancy, refusing to renew\" among potential retaliatory actions. The page also says landlords must give new tenants the city's notice of landlord and tenant responsibilities, and that complaints must be filed within 6 months. The city investigates only violations inside [Boise](/sell-my-house-fast-boise-id) city limits.",
          "A 2025 state law, Idaho Code 55-306, bars a local government from enacting or enforcing an ordinance that would regulate rent, fees or deposits for leasing private residential property. How that bears on any Boise ordinance is a question for an attorney. So is whether a particular non-renewal before a sale raises a fair housing or retaliation issue.",
        ],
        claims: ["rt2-hud-fair-housing-protected-classes", "rt2-ag-discriminatory-termination", "rt2-boise-retaliation-ordinance", "rt2-boise-notice-to-new-tenants-and-complaints", "rt2-no-local-rent-fee-deposit-regulation"],
      },
      {
        heading: "When selling with the tenants in place fits, and when waiting for the lease is better",
        body: [
          "Selling with tenants in place fits when the lease has a long way to run, when a tenancy has become the problem, or when you want the sale done on a date that does not depend on a lease ending. We buy occupied rentals in any condition with our own capital, with the tenants still living there.",
          "Waiting can serve you better. If a lease ends soon and the unit is in good order, listing it empty opens the sale to buyers who want to live there as well as to investors. If the tenants are paying, the rent keeps coming while you decide. And if a tenancy is in dispute, an attorney should look at the notice and eviction questions above before any buyer does.",
        ],
      },
    ],
  },

  "selling-a-manufactured-home-in-idaho": {
    intro: [
      "An Idaho manufactured home sells with a deed, as real property, only if three things are all true under Idaho Code 63-304: the running gear is removed, the home is permanently affixed to a foundation on land the owner owns or is buying (or leases under qualifying financing), and a statement of intent is recorded with the county. Otherwise it is personal property and sells by transferring its title. Which of the two it is decides almost everything else: who will lend against it, how it is taxed, and whether it can be moved at all.",
      "The conversion from personal property to real property is a filing. The reversal is not. This page describes what the Idaho statutes say.",
    ],
    sections: [
      {
        heading: "When is a manufactured home real property in Idaho?",
        body: [
          "Idaho decides whether something is real or personal property with a three-factor test — annexation, adaptation and intent. An item satisfying all three is a fixture, and therefore real property. That is the general rule for anything attached to land.",
          "Manufactured homes get their own statute instead, and its conditions are specific rather than a matter of judgement. Under Idaho Code 63-304 a manufactured home may constitute real property only if the running gear is removed AND it becomes permanently affixed to a foundation on land the owner owns or is buying — or leases under qualifying financing — AND the owner records a statement of intent to declare it real property with the county recorder.",
          "All of those, not any of them. A home sitting on a permanent foundation with its running gear still attached has not converted. Nor has one where nothing was ever recorded, however permanent it looks. If the home sits on land you own and you are weighing a direct sale, [selling a manufactured home on its land](/sell-manufactured-home-idaho) covers how that works with us.",
        ],
        table: {"caption": "What Idaho Code 63-304 requires before a manufactured home is real property", "columns": ["Condition", "What it means"], "rows": [["Running gear removed", "The running gear has been taken off the home"], ["Permanently affixed", "Set on a permanent foundation on land the owner owns or is buying, or leases under qualifying financing"], ["Statement of intent recorded", "The owner records a statement declaring it real property with the county recorder"]], "note": "All three, not any one of them. Without all three it remains personal property and sells by transferring its title."},
        claims: ["ada-fixture-three-factor-test", "id-manufactured-home-becomes-real-property"],
      },
      {
        heading: "What changes once a manufactured home is declared real property?",
        body: [
          "Once the declaration is made, county assessors must treat the home as any other site-built residence, and lending institutions are permitted to treat it as real property.",
          "That second half is usually the reason owners do it. Financing is the practical difference between the two states: a home that is personal property is chattel, and the lending available against chattel is a different and generally worse market than mortgage lending. A buyer's ability to finance is a seller's problem as much as a buyer's.",
          "Assessment is a separate question from legal character, and the two are easy to conflate. Idaho requires manufactured homes to be assessed as other residential housing with the assessment entered on the property roll — but that is a rule about how value is worked out, not a statement that the home is real property. Do not read it as making the distinction unimportant.",
        ],
        claims: ["id-manufactured-home-treated-as-site-built", "id-manufactured-homes-assessed-as-residential"],
      },
      {
        heading: "Can a converted manufactured home be turned back into personal property?",
        body: [
          "This is the part that surprises people, and it is worth understanding before the declaration is made rather than after.",
          "Once converted, the home is deemed a fixture and an improvement to the land. Physical removal is then prohibited without the consent of every person or entity holding an interest in the real property or title to any estate in it — and to find out who that is, the homeowner must obtain a title report from a title insurance company. Owners of rights-of-way, easements and subsurface rights are excluded from the consent requirement; a lender holding a deed of trust is not.",
          "\"Physical removal\" is defined broadly. It includes separating the home from its foundation system, except temporarily for repair or improvement. So the restriction reaches work an owner would not naturally describe as removing the house.",
          "There is also a notice requirement: at least thirty days' written notice to the county assessor before removal, and the assessor must require written evidence that the necessary consents were obtained.",
          "None of this makes conversion a bad idea. It makes it a decision rather than a formality, and one whose cost falls at a different time from its benefit.",
        ],
        claims: ["id-manufactured-home-removal-requires-consent", "id-manufactured-home-removal-notice-and-taxes"],
      },
      {
        heading: "How is a manufactured home that is personal property transferred?",
        body: [
          "By its certificate of title. Idaho Code 49-501 applies the titling requirements of Idaho's vehicle title chapter to manufactured homes, even though they are not registered like a car.",
          "The seller may not be holding the title. Under Idaho Code 49-505, the Idaho Transportation Department delivers the original certificate to the owner only if no lien is recorded on it. If a lien is recorded, the certificate goes to the first lienholder. The department may also keep an electronic record of title instead of issuing paper.",
          "ITD's vehicle titles page, which does not single out manufactured homes, says a buyer from a private party needs the existing title with proper signatures releasing interest from the previous owner or lienholder. In a private-party sale with no lienholder, the documents are filed with a county assessor's motor vehicle office within 30 days of transfer to avoid a $20.00 late-filing penalty.",
          "ITD's fee table lists Ada County's total title fee as $21.00: a $7.00 county administrative fee plus the $14 state title fee. Where a properly released title cannot be obtained, ITD says a bill of sale may be used, with additional steps set out in its forms. The county motor vehicle office or ITD can confirm how this applies to a particular home.",
        ],
        claims: ["mh2-titling-chapter-covers-manufactured-homes", "mh2-title-goes-to-first-lienholder", "mh2-itd-private-sale-signatures-and-30-day-filing", "mh2-itd-ada-county-title-fee", "mh2-itd-bill-of-sale-when-no-released-title"],
      },
      {
        heading: "How is a manufactured home taxed when it is personal property?",
        body: [
          "In Ada County it is taxed as personal property unless a Statement of Intent to declare it real property was completed, recorded and filed, by the current owner or a previous one.",
          "Idaho Code 63-904 says all personal property taxes are due and payable upon demand. If no demand is made, they may be paid in part or in full until the county tax collector issues a warrant of distraint. If the first half is not paid on time, the unpaid portion of the entire tax becomes due at once.",
          "Moving the home brings the taxes forward. The Assessor says that before a manufactured home is moved or demolished, any delinquent taxes must be paid and the current year's taxes prepaid. If the home is demolished, the original title also goes to the Assessor's office.",
          "Idaho's definition of a homestead, which the homeowner's exemption relies on, says a manufactured home may be a homestead. The Assessor also states that a used manufactured home is not subject to Idaho's sales or use tax. Whether either applies to a given home is a question for the Assessor or a tax professional.",
        ],
        claims: ["mh2-ada-taxed-as-personal-property-without-statement", "mh2-personal-property-tax-due-on-demand", "mh2-ada-taxes-before-moving-or-demolishing", "mh2-manufactured-home-may-be-homestead", "mh2-ada-used-home-no-sales-tax"],
      },
      {
        heading: "Can a park stop you selling a home on a rented lot?",
        body: [
          "Not solely because of the sale. Idaho's Manufactured Home Residency Act (Idaho Code Title 55, chapter 20) says a landlord may not deny a resident who owns the home the right to sell it on a rented lot. Nor may the landlord require the home to be removed from the lot solely on the basis of the sale.",
          "The Act calls a park a community: land rented or held out for rent for two or more homes, primarily to produce income. It governs the rental agreement for the lot. It does not govern an arrangement where the landlord rents out both the lot and the home.",
          "The park cannot take a commission or fee on the sale unless it acted as the seller's agent under a written agreement. It may act as agent only if the seller voluntarily agrees, and only if it holds any license the law requires.",
          "A rental agreement may not allow an entrance fee or an exit fee. The same section says repairs or maintenance the landlord requires as a condition of approving a rental application are not an entrance or exit fee.",
        ],
        claims: ["mh2-park-cannot-deny-sale-or-force-removal", "mh2-mhra-community-definition", "mh2-mhra-chapter-governs-lot-rental", "mh2-park-no-commission-unless-written-agent", "mh2-no-entrance-or-exit-fee"],
      },
      {
        heading: "Can the buyer keep the home on the lot?",
        body: [
          "Only with a new rental agreement and the park's approval. If the home is to stay in the community, Idaho Code 55-2009 requires a new rental agreement to be signed between the landlord and the prospective resident before the sale. From the date of sale, the new resident is bound by it.",
          "The landlord approves or disapproves the transfer on the same basis it uses for any new resident. It must give written notice of its decision within five working days of receiving a written application.",
          "If the home is leaving instead, it may not be removed until the rent, including the month of the move, and all other charges in the rental agreement are paid. The alternative is that the Act's lienholder procedure has been fully followed and the landlord told the date and time of removal.",
        ],
        claims: ["mh2-new-rental-agreement-before-sale", "mh2-park-approval-same-basis-five-working-days", "mh2-no-removal-until-rent-paid"],
      },
      {
        heading: "Where are the HUD label and data plate, and what do they show?",
        body: [
          "Both are fixed to the home itself. Under HUD's construction standards, each transportable section of a manufactured home for sale or lease in the United States carries a permanent certification label, separate from the data plate. The label belongs at the taillight end of each section, about 1 foot up from the floor and 1 foot in from the road side, or as near that as practicable.",
          "The data plate is inside. Each dwelling unit must have one, fixed near the main electrical panel or another readily accessible and visible location. It shows at least the manufacturing plant's name and address, the serial number, the model designation, the date of manufacture, and the numbers of the certification labels on each section.",
          "The date of manufacture matters in Idaho law. Idaho Code 39-4105 defines a manufactured home as a structure built after June 15, 1976, to the HUD construction and safety standards. It defines a mobile home separately, as a factory-assembled structure generally built before that date.",
        ],
        claims: ["mh2-hud-certification-label", "mh2-hud-data-plate", "mh2-manufactured-vs-mobile-home-1976"],
      },
      {
        heading: "What to establish before you list, or before you call anyone",
        body: [
          "The first question is not what the home is worth. It is which of the two things you own, because the answer changes who the buyer pool is.",
          "If a statement of intent was recorded with the county recorder, the Ada County Assessor taxes the home as real property. It sells with the land under a deed only if the other two conditions were also met: the running gear is off and the home is permanently affixed to a foundation on qualifying land. If nothing was recorded, you are selling a titled chattel, and the transaction runs through a title rather than a deed, regardless of how permanently the home is sitting there.",
          "Where an owner is not sure, the county recorder's records and [how Ada County treats the parcel](/sell-my-house-fast-ada-county) are the places that answer it, and a title company can tell you quickly. It is worth resolving before anything else, because almost every other question about the sale depends on it.",
        ],
        claims: ["id-manufactured-home-becomes-real-property", "mh2-ada-taxed-as-personal-property-without-statement", "id-manufactured-home-removal-requires-consent"],
      },
    ],
  },

  "selling-land-or-acreage-in-ada-county": {
    intro: [
      "In Ada County, what land can become is set by separate authorities: the domestic-water statute, the irrigation entity that serves the ground, the highway district that controls the road, and whichever planning body governs the parcel. Two neighbouring pieces of ground can have very different answers.",
      "This page describes what Idaho statutes and Ada County's own records say. It is not legal advice and it is not applied to your parcel, which is specific and should be looked at on its own facts.",
    ],
    sections: [
      {
        heading: "Water decides what the ground can become, and a domestic well has limits",
        body: [
          "Idaho defines domestic water use in two ways. The first is use for homes, camps, campgrounds and livestock, including irrigation of up to half an acre, provided total use does not exceed 13,000 gallons a day. The second is use for any other purpose whose total diversion does not exceed 2.8 acre-feet a year.",
          "The exclusions are the part that governs development. The definition leaves out mobile home and RV parks, apartments, condominiums and similar multiple-dwelling developments, subdivisions, and commercial or business uses, unless the use stays within that 2.8 acre-foot limit. So a domestic well does not carry any of those at a larger scale, because the use falls outside the definition the right rests on.",
          "This law moved twice in two years. IDWR reports that the 2025 Legislature revised the domestic-use, shared-well and subdivision statutes, and that a further bill signed on February 17, 2026 took effect that day. The well itself, its records and its water right are covered in our [well and septic guide](/guides/selling-a-house-with-a-well-or-septic-in-ada-county).",
          "For these water statutes a subdivision is a tract divided into five or more lots, parcels or sites for sale or building development. That number belongs to the water statutes. For land use, Idaho's platting statute lets counties and cities set their own number, and Ada County's code for unincorporated land uses two, as the section on splits below explains. A parcel that supports one house comfortably may support no part of a development, and that is a water question before it is a planning one.",
        ],
        claims: ["id-domestic-water-13000-gpd", "id-domestic-water-exclusions", "ws-domestic-exemption-revised-2026", "id-water-subdivision-five-lots", "ld2-plat-statute-subdivision-definition", "ld2-ada-subdivision-two-lots"],
      },
      {
        heading: "Irrigation is a separate system, with its own owners",
        body: [
          "Domestic water and irrigation water are different things carried by different infrastructure, and on Ada County ground the irrigation side is crowded. The county's own irrigation districts map identifies twenty-seven separate entities operating in the county: irrigation districts, ditch companies, lateral associations, water companies and a drainage district.",
          "Which one matters to a parcel depends on where it sits. Settlers Irrigation District delivers to 13,187 acres across western Ada County, in the West Boise, Meridian and South Eagle areas. The Boise Project Board of Control is the operating agent for five separate districts: Boise-Kuna, Big Bend, Nampa & Meridian, New York and Wilder.",
          "Title to the Boise Project's transferred works remains with the United States. Those works run from Diversion Dam on the Boise River and include the New York Canal, the Lake Lowell embankments and roughly 1,500 miles of canals, laterals and drains. So a Boise Project lateral crossing a parcel belongs to works the United States holds title to, even though a local board operates them.",
          "What can be built near a lateral is limited by statute. Idaho Code 42-1205 bars roads, utilities, fences, gates, pipelines, structures, landscaping, trees and similar encroachments onto an irrigation entity's easement or right-of-way without the entity's written permission, which may not be unreasonably withheld. If an encroachment goes in without that permission and unreasonably or materially interferes with the ditch or canal, the entity can require it removed or changed, and the cost falls on whoever put it there or allowed it.",
          "An irrigation district's assessments are a lien on the land itself. How they are billed, and when each district's calendar makes them delinquent, is in our guide to [utilities and irrigation assessments at a sale](/guides/utilities-when-you-sell-a-house-in-ada-county).",
        ],
        claims: ["ada-27-irrigation-entities", "settlers-district-coverage", "boise-project-five-districts", "boise-project-federal-title", "ws-irrigation-encroachment-written-permission", "ld2-irrigation-district-assessment-first-lien"],
      },
      {
        heading: "You almost certainly do not control the road",
        body: [
          "Idaho permits only one countywide highway district to operate in a county whose electorate has voted to form one, and [Ada County](/sell-my-house-fast-ada-county) has one. The consequence reaches every city in the county.",
          "A city inside that district may not maintain or supervise city highways, and may not levy taxes for their construction, repair or maintenance. The district is responsible for the design, construction, reconstruction and maintenance of city rights-of-way and their curbs, gutters, culverts and sidewalks. Ada County Development Services controls no roadway infrastructure within the county at all.",
          "So an access question, an approach question or a frontage question goes to the highway district, whichever city the parcel sits in or next to.",
        ],
        claims: ["achd-one-district-per-county", "achd-city-highway-powers-abolished", "achd-responsibility-within-cities", "achd-is-ada-district"],
      },
      {
        heading: "Septic, floodplain and boundaries are three more authorities again",
        body: [
          "Septic is a health-district matter. Central District Health permits septic systems in Ada County, and on ground with no system yet DEQ advises a site evaluation by the health district and a licensed installer before the land is bought. Permits, records and the mortgage survey are in our [well and septic guide](/guides/selling-a-house-with-a-well-or-septic-in-ada-county).",
          "Floodplain is separate again. Any development within the floodplain in Ada County requires a Floodplain Development Permit, and the county adopted new FEMA Flood Insurance Rate Maps in June 2020, so a map a seller remembers may not be the map in force. Boise participates in the National Flood Insurance Program because of flood threats from the Boise River, the foothills gulches and several intermittent stream channels. In Star, development in certain flood zones requires a Flood Plain Development Permit under the city's own Flood Hazard Ordinance.",
          "Boundaries sit with the Assessor's maps and with surveyors. The Assessor maintains parcel ownership, land and improvement characteristics and parcel boundaries in its records, and those records are a mapping layer rather than a survey. Inside its own city limits, Kuna advises that a professional survey is the best way to determine property lines; that advice is on our [Kuna page](/sell-my-house-fast-kuna-id).",
        ],
        claims: ["ada-septic-authority-cdh", "ws-deq-site-evaluation-before-purchase", "ada-floodplain-development-permit", "ada-fema-firm-adopted-2020", "boise-nfip-flood-sources", "star-flood-zone-building-permit-question", "ada-assessor-maintains-parcel-gis", "kuna-property-lines-survey-guidance"],
      },
      {
        heading: "Which authority governs the parcel is itself a question",
        body: [
          "Ada County uses Areas of City Impact: unincorporated land planned in conjunction with an adjacent city. That arrangement covers most unincorporated residents. 78.8 per cent of them, about 50,143 people, live inside one.",
          "For a seller that means unincorporated ground is often being planned by a city it does not sit in, and the comprehensive plan that shapes what it can become may be that city's rather than the county's. Many of the residents living outside any Area of City Impact are in the planned communities of Avimor, Cartwright Ranch, Dry Creek Ranch and Hidden Springs.",
          "Ada County's engineering and surveying division reviews preliminary plats, drainage plans, private roads, hillside applications, floodplain permits and property boundary adjustments for unincorporated ground. Inside a city, the city's own planning department does the equivalent work under its own ordinances.",
          "Zoning follows the same split. Ada County's planning division processes land use applications only in unincorporated Ada County, and each city administers land use and zoning inside its own limits through its own planning department and development code. The codes are not interchangeable. Boise's current zoning code took effect on December 1, 2023, so a Boise parcel's rules may differ from what applied before that date. Kuna assigns a zone to every property in city limits and lists uses in the Official Land Use Table in Kuna Municipal Code 5-3-2, where a use that is not listed is prohibited in that zone. Garden City sets out the uses allowed in each district in Garden City Code Table 8-2B-1.",
          "The county's own code is new. Ada County Development Services says the county updated its zoning ordinance in November 2025, under Ordinance No. 1002, which the Board approved on October 28, 2025. The ordinance repeals and replaces all previous county zoning ordinances, so county zoning advice from before then was given under a code that no longer applies.",
          "Overlays can add rules on top of the base zone. In Boise, the Wildland Urban Interface Overlay covers land at higher risk of wildfire, and its provisions apply to new structures and additions built there.",
        ],
        claims: ["ada-area-of-city-impact", "ada-planned-communities-outside-aci", "ada-engineering-scope-unincorporated", "ada-planning-unincorporated-only", "ada-cities-administer-own-land-use", "boise-modern-zoning-code-effective-2023", "kuna-land-use-table-convention", "gardencity-zoning-table-and-ncn-overlay", "ada-zoning-ordinance-updated-november-2025", "boise-wui-overlay-district"],
      },
      {
        heading: "Splitting a parcel: who decides, and what it can cost",
        body: [
          "There is no single countywide rule for dividing ground. A split goes through whichever authority governs the parcel, and it ends with a recorded deed. The Ada County Assessor sends owners to the city's Planning and Zoning Division or to Ada County Development Services for the procedure, and then needs a new deed recorded with the new legal description. Recording a survey alone does not convey ownership, change boundaries or create new tax parcel numbers.",
          "Idaho's platting statute sets a default that local codes can replace. For the platting chapter a subdivision is five or more lots, excluding a bona fide division of agricultural land into lots of five acres or more kept as agricultural land, and whoever creates one must have it surveyed and record a plat. Idaho Code 50-1316 sets a $100 forfeit for each lot offered or sold before its plat is acknowledged and recorded. The same chapter lets cities and counties adopt their own definition of a subdivision.",
          "In unincorporated Ada County the number is two. The county's zoning ordinance defines a subdivision as the division of a lot or parcel into two or more lots for conveyance of ownership or for building development, and the county's engineering and surveying division reviews the plats, private roads and boundary adjustments that follow.",
          "Ada County Code 8-6-21 offers one exception for unincorporated land: a one-time division into two parcels outside the subdivision rules. It applies to lots created before September 29, 1959, or parcels of record with the Ada County Recorder before January 1, 1985, whose boundaries have not changed except as the code lists. After tentative approval the owner has one year to have the property surveyed, record the record of survey and deeds, and obtain new tax parcel numbers from the Assessor. Whether a parcel qualifies is for Development Services to decide.",
          "Inside a city, the city's own code applies. In Star, an original parcel may be divided one time, administratively, into no more than two lots, parcels or sites, without a public hearing, unless the city requires the division to be platted. That is Star's rule, and it is separate from the county's 8-6-21.",
          "A split can also bring a utility cost. Boise charges a one-time sewer assessment fee, separate from its connection fees, for property that has never been developed or connected, and the city says it is likely to apply when building on a lot that is being split or on a previously undeveloped lot.",
        ],
        claims: ["ld2-ada-assessor-split-needs-recorded-deed", "ld2-plat-statute-subdivision-definition", "ld2-plat-duty-to-survey-and-record", "ld2-unplatted-lot-sale-penalty", "ld2-ada-subdivision-two-lots", "ada-planning-unincorporated-only", "ada-engineering-scope-unincorporated", "ld2-ada-one-time-division", "ada-cities-administer-own-land-use", "star-one-time-administrative-division", "boise-sewer-assessment-fee-undeveloped"],
      },
      {
        heading: "Acreage with a house: the homestead is at most an acre",
        body: [
          "Idaho's property tax statutes define a homestead as the owner-occupied primary dwelling and so much of the land around it, not exceeding one acre, as is reasonably necessary for its use as a home. That acre is the land the homeowner's exemption can reach. On a large parcel with a house on it, the rest of the acreage gets no exemption, whatever the size of the parcel. How the exemption ends at a sale is in our [property tax guide](/guides/idaho-property-taxes-when-you-sell).",
        ],
        claims: ["id-homestead-one-acre-limit"],
      },
      {
        heading: "Before you sell the parcel: the answers worth gathering",
        body: [
          "What land in this county can become is a stack of separate answers, held in separate places: whether the water use fits the domestic definition, which irrigation entity serves the ground and whether a lateral crosses it, whether access is over a highway district right-of-way, what Central District Health will permit for septic, whether any of it is in the floodplain on the current maps, which authority's zoning applies, and how that authority handles a split.",
          "A direct sale fits a parcel where several of those answers are still open and the owner would rather sell it as it stands than settle them first. If water, access and zoning are already clear and the ground suits a builder, a listing may reach more buyers. If the plan is to divide the parcel before selling, a surveyor and the authority that governs it, or an Idaho land-use attorney, are the first calls to make. To sell it as it stands, see [a direct land sale](/sell-land-idaho).",
        ],
        claims: ["id-domestic-water-exclusions", "ada-27-irrigation-entities", "achd-responsibility-within-cities", "ada-septic-authority-cdh", "ada-fema-firm-adopted-2020", "ada-area-of-city-impact"],
      },
    ],
  },

  "selling-a-house-during-a-divorce-in-idaho": {
    "intro": [
      "Yes, a house can be sold while an Idaho divorce is underway, but if it is community real estate, Idaho Code 32-912 says neither spouse may sell, convey or encumber it unless the other joins in signing the sale agreement and the deed. Whether the house is community or separate property is set by Idaho Code 32-903 and 32-906, and once a case is filed the court can be asked for temporary orders or an injunction that bear on the property.",
      "This page describes what Idaho statutes and the Idaho Rules of Family Law Procedure say. Whether your house is community or separate property, and whether it can be sold now, are questions for an Idaho family law attorney who has seen your documents."
    ],
    "sections": [
      {
        "heading": "Do both spouses have to sign to sell a house in an Idaho divorce?",
        "body": [
          "Idaho Code 32-912 gives each spouse the right to manage and control community property, and lets either one bind it by contract, with one exception that matters for a house. The statute says \"neither the husband nor wife may sell, convey or encumber the community real estate unless the other joins in executing the sale agreement, deed or other instrument of conveyance by which the real estate is sold, conveyed or encumbered\".",
          "Two details in that sentence are easy to miss. It names the sale agreement, not only the deed, so the requirement reaches the purchase contract as well as the closing documents. And it covers encumbering the real estate, not only selling it.",
          "The same section has one stated alternative to both signatures: a spouse \"may by express power of attorney give to the other the complete power to sell, convey or encumber community property, either real or personal.\" The word the statute uses is express. Whether a particular power of attorney is sufficient for a particular closing is a question for your attorney and the title company handling the sale.",
          "A separate 2025 statute, Idaho Code 55-1007, requires the other spouse's consent before a married person's homestead is sold or mortgaged, and [Idaho's homestead exemption from creditors](/guides/idaho-homestead-exemption-from-creditors) covers how that consent is shown.",
          "The statute does not say what happens to a contract one spouse signs alone, and this page does not either. If that has already happened, it is a question for counsel. When you are both ready to sign, [selling the house in a Boise or Ada County divorce](/sell-house-divorce-idaho) covers who signs the listing and the offer, timing the closing against the decree, and how the money is split at closing."
        ],
        "claims": [
          "dv-both-spouses-join-community-real-estate",
          "dv-power-of-attorney-exception",
          "hs-spouse-consent-to-convey"
        ]
      },
      {
        "heading": "Is the house community or separate property in Idaho?",
        "body": [
          "The signature rule in 32-912 is written for community real estate, so the first question is which kind of property the house is. Idaho answers it in two statutes that have to be read together.",
          "Idaho Code 32-903 lists what is a spouse's separate property: property \"owned by him or her before marriage, and that acquired afterward by either by gift, bequest, devise or descent, or that which either he or she shall acquire with the proceeds of his or her separate property\". That property, the statute says, \"shall remain his or her sole and separate property.\"",
          "Idaho Code 32-906(1) then says \"All other property acquired after marriage by either husband or wife is community property.\" The word other refers to property outside the 32-903 categories. Read without 32-903, the sentence can look as if everything bought during the marriage is community, and that is a misreading.",
          "The same subsection adds a rule about income: the income, \"including the rents, issues and profits, of all property, separate or community, is community property\" unless the deed by which the property was acquired, or a written agreement of both spouses specifically so providing, says otherwise. That matters for anyone with a rental, but how it applies to a given property is not something a statute summary can settle.",
          "These sections state categories. They do not answer what happens when a house bought before marriage was refinanced, paid down with wages earned during the marriage, or re-deeded, and this page does not try to. Those are exactly the facts an attorney needs to see."
        ],
        "claims": [
          "dv-separate-property-defined",
          "dv-community-property-default"
        ]
      },
      {
        "heading": "Deeds between spouses, trusts and written agreements can change the picture",
        "body": [
          "Three other provisions bear on who owns the house and who signs, and each is narrower than it first looks.",
          "A deed from one spouse to the other. Idaho Code 32-906(2) says property conveyed by one spouse to the other \"shall be presumed to be the sole and separate estate of the grantee and only the grantor spouse need execute and acknowledge the deed\", notwithstanding 32-912. The statute calls this a presumption, so it can be contested, and the same subsection says income from that property is not the grantee's separate property unless the deed specifically says so.",
          "A house held in a [revocable trust](/guides/selling-a-house-in-a-living-trust-in-idaho). Idaho Code 32-906A says community property a couple transfers into a revocable trust that meets the section's conditions stays community property during the marriage \"unless the trust otherwise expressly provides.\" It also says the section does not stop the trustee \"from conveying any trust property, real or personal, in accordance with the provisions of the trust without the consent of the husband or wife unless the trust expressly required the consent of one or both spouses.\" For a trust-held house, the trust document itself is where the signing question is answered.",
          "A written marriage settlement agreement. Idaho Code 32-916 says spouses' property rights are governed by the community property chapter \"unless there is a marriage settlement agreement entered into during marriage containing stipulations contrary thereto\", and 32-917 says such contracts \"must be in writing, and executed and acknowledged or proved in like manner as conveyances of land\". If you signed one, it belongs on the table when anyone looks at the house."
        ],
        "claims": [
          "dv-interspouse-deed-presumed-separate",
          "dv-revocable-trust-community",
          "dv-marriage-settlement-overrides-chapter"
        ]
      },
      {
        "heading": "Once a case is filed, the court can be asked to make orders about the property",
        "body": [
          "Idaho divorce cases run under the Idaho Rules of Family Law Procedure, published by the Idaho Supreme Court. Three of those rules touch the house directly.",
          "Rule 504 covers motions for temporary orders, made while the case is pending. It contemplates a motion \"requesting a temporary order to exclude a party from a residence, to divide community property, or to order payment of debt and expenses,\" and requires that motion to \"state the specific relief requested, including the proposed division of property\". A temporary order is something a party asks for by motion; the rule does not make one automatic.",
          "Rule 506 covers injunctions and restraining orders. Among the grounds on which it says a preliminary injunction may be granted is \"when it appears, by affidavit, that the responding party is about to remove or to dispose of the responding party's property with intent to defraud the moving party\". That ground is tied to intent to defraud, and it is one of several grounds the rule lists; it is not a general ban on selling.",
          "Rule 401 sets mandatory disclosure in contested cases. Unless the spouses have a written agreement disposing of all property issues, or no property is at issue, each must give the other copies of \"all deeds, deeds of trust, purchase agreements, escrow documents, settlement sheets, and all other documents that disclose the ownership, legal description, purchase price, and encumbrances of all real property owned by any party\". A purchase agreement for the house is one of the documents named.",
          "Rule 506 also says whom an injunction or restraining order binds. Under Rule 506(d)(2) it binds only those who receive actual notice of it by personal service or otherwise: the parties, their officers, agents, servants, employees and attorneys, and other persons in active concert or participation with them.",
          "A motion for temporary orders can name the house as well. Where the couple's reasonable monthly expenses exceed their combined net income, Rule 504(a)(2) requires the motion to identify each community asset available to sell or borrow against to meet the parties' needs, with a statement of its fair market value. That is a disclosure inside a motion. The rule does not give the court a separate power to order a sale.",
          "Whether any order already exists in your case, and what it says, is something only the case file and your attorney can tell you. If an order is in place, it governs, and a buyer and title company will need to know about it."
        ],
        "claims": [
          "dv-irflp-temporary-order-divide-property",
          "dv-irflp-injunction-dispose-property",
          "dv-irflp-401-disclose-deeds",
          "ds-irflp-506-persons-bound",
          "ds-irflp-504-assets-available-to-sell"
        ]
      },
      {
        "heading": "How a divorce decree divides the house",
        "body": [
          "If the spouses do not sell first, the house is dealt with in the decree. Idaho Code 32-712 directs that community property \"must be assigned by the court in such proportions as the court, from all the facts of the case and the condition of the parties, deems just,\" and that \"Unless there are compelling reasons otherwise, there shall be a substantially equal division in value, considering debts, between the spouses.\"",
          "That is not a rule that every asset is split down the middle. The statute says substantially equal in value, considering debts, and it lists factors that \"may bear upon whether a division shall be equal, or the manner of division,\" including the duration of the marriage, any antenuptial agreement, each spouse's needs and earning capability, and retirement benefits. The list is expressly not exhaustive.",
          "For the home itself, 32-712 gives the court several options. A homestead selected from community property \"may be assigned to either party, either absolutely, provided such assignment is considered in distribution of the community property, or for a limited period, subject in the latter case to the future disposition of the court; or it may be divided or be sold and the proceeds divided.\" A homestead selected from one spouse's separate property \"must be assigned to the former owner of such property, subject to the power of the court to assign it for a limited period to the other spouse.\"",
          "So a sale is one of several outcomes the statute names. Which one a court chooses in a particular case is something this page, or any page, cannot predict.",
          "If the decree leaves the two of you owning the house together, [selling a house with a co-owner in Idaho](/guides/selling-a-house-with-a-co-owner-in-idaho) covers how co-owners sell and what a partition action does when they cannot agree. Whether a spouse's share of the sale money is protected from creditors is a question for Idaho's creditor homestead law, which since 2025 lets each spouse claim that exemption separately; [Idaho's homestead exemption from creditors](/guides/idaho-homestead-exemption-from-creditors) sets it out."
        ],
        "claims": [
          "dv-decree-substantially-equal-division",
          "dv-decree-homestead-assign-or-sell",
          "hs-each-spouse-may-claim"
        ]
      },
      {
        "heading": "What happens to the mortgage when one spouse keeps the house?",
        "body": [
          "The loan stays where it is, and the lender cannot call it just because of the divorce transfer. Under 12 U.S.C. 1701j-3(d), on a loan secured by residential property of less than five dwelling units, a lender may not exercise a due-on-sale clause on a transfer resulting from a divorce decree, legal separation agreement or incidental property settlement agreement by which the borrower's spouse becomes an owner. That stops the loan being called because of the transfer. It does not change who signed the note, and it does not prevent foreclosure for a missed payment.",
          "Releasing the departing spouse is a separate step from the deed. The CFPB says a homeowner who wants the original borrower released from liability, as courts often order in divorces, will generally need to assume the mortgage after meeting the lender or investor's underwriting standards, and generally does not need to refinance to do it. A sale to an outside buyer pays the loan off from the price at closing instead.",
          "The property-tax homeowner's exemption is tied to ownership too. Ada County's rule is that once the exemption is approved, an owner only needs to reapply \"if you move or if ownership of the property changes.\" A spouse who keeps the house under a new deed, or one who moves out, should check where the exemption stands rather than assume it carried over."
        ],
        "claims": [
          "ds-garn-divorce-decree-transfer-exempt",
          "ds-cfpb-release-requires-assumption",
          "ada-homeowners-exemption-deadline"
        ]
      },
      {
        "heading": "Is a buyout between spouses taxed differently from a sale to a buyer?",
        "body": [
          "Yes. IRS Publication 504 (2025) says that generally no gain or loss is recognized on a transfer of property to a spouse, or to a former spouse if the transfer is incident to the divorce, even when it is made for cash or the assumption of liabilities. A transfer is incident to the divorce if it occurs within 1 year after the marriage ends, or is made under the divorce or separation instrument within 6 years; outside those limits it is presumed not to be. The rule does not apply where the spouse is a nonresident alien.",
          "The spouse who keeps the house keeps its tax history as well. Publication 504 says the receiving spouse's basis is the transferring spouse's adjusted basis, and Publication 523 says the spouse who transfers a home or a share of one in a divorce settlement generally has nothing to report.",
          "A sale to an outside buyer works differently. Publication 504 says spouses who sell jointly owned property each report their share of the recognized gain or loss, with the share set by state property law. A tax professional can compare both routes before either of you signs."
        ],
        "claims": [
          "ds-irs-pub504-transfer-incident-no-gain",
          "ds-irs-pub504-incident-to-divorce-defined",
          "ds-irs-pub504-basis-carries-over",
          "ds-irs-pub523-transfer-to-spouse-nothing-to-report",
          "ds-irs-pub504-joint-sale-share-state-law"
        ]
      },
      {
        "heading": "Can a spouse who has moved out still use the home-sale exclusion?",
        "body": [
          "Sometimes. IRS Topic 701 says a seller may qualify to exclude up to $250,000 of gain on a main home, or up to $500,000 on a joint return. Publication 523 (2025) adds that on a joint return each spouse must meet the residence requirement for the couple to get the full exclusion, so a spouse who left the house long before the sale can affect the joint figure.",
          "Moving out does not always cost a spouse the residence test. Publication 523 says a seller who was separated or divorced before the sale can treat the home as their residence if they are a sole or joint owner and the spouse or former spouse is allowed to live there under a divorce or separation instrument and uses it as their main home. A decree, a written instrument incident to one, or a written separation agreement can qualify as that instrument.",
          "Publication 523 also lists a seller's, spouse's or co-owner's divorce or legal separation among the unforeseeable events that can support a partial exclusion. These rules turn on dates, so have a tax professional check them before a closing date is fixed. Idaho's own treatment of the gain is in [taxes when you sell a house in Idaho](/guides/taxes-when-you-sell-a-house-in-idaho)."
        ],
        "claims": [
          "cg-irs-exclusion-250k-500k",
          "cg-irs-pub523-joint-return-tests",
          "ds-irs-pub523-former-spouse-use",
          "ds-irs-pub523-divorce-unforeseeable-event",
          "cg-irs-partial-exclusion"
        ]
      },
      {
        "heading": "Does selling during a divorce still need the disclosure form?",
        "body": [
          "Idaho requires a seller of residential property with one to four dwelling units to complete a property condition disclosure form unless the transfer is exempt. One of the listed exemptions in Idaho Code 55-2505 is for divorce, and it is narrow. It covers \"A transfer between spouses or former spouses as a result of a decree of divorce, dissolution of marriage, annulment, or legal separation or as a result of a property settlement agreement incidental to\" one.",
          "That exemption is for a transfer between the spouses, such as one spouse deeding the house to the other under the decree. A divorcing couple selling the house to a third party is not exempt on that ground, and should expect to complete the form. Our guide to [Idaho's seller disclosure form](/guides/idaho-seller-disclosure-when-selling-as-is) covers what the form asks and the deadlines that follow it."
        ],
        "claims": [
          "id-disclosure-required-1-to-4-units",
          "id-disclosure-exempt-divorce"
        ]
      },
      {
        "heading": "When a direct sale fits a divorce, and when the court or a buyout comes first",
        "body": [
          "A direct sale fits when both spouses want the house sold, the house is plainly community property or its status is agreed, and no order in the case restricts it. Then the two of you sign together and choose the closing date, and we buy in any condition with our own capital through a local title company.",
          "The legal questions above come first, and we will not try to answer them. If one spouse does not agree to sell, if an order in the case restricts the property, or if the house's character is disputed, those belong with your attorneys and the court. If one of you wants to keep the house, a buyout and an assumption of the loan may serve you better than any sale. And if the house is in good shape and you can cooperate through the weeks a listing takes, an agent is likely to bring a higher price."
        ]
      }
    ]
  },

  "liens-and-judgments-when-selling-in-idaho": {
    "intro": [
      "Each kind of lien on an Idaho house attaches and ends under its own rule: property taxes are a first lien discharged only by payment or cancellation; most recorded judgment liens run ten years from the judgment unless satisfied or renewed; a mechanic's lien stops binding the property six months after filing unless a court action to enforce it is started or a payment or credit extension is endorsed on the record; and the IRS releases a federal tax lien within 30 days of full payment, or can discharge it from a specific property.",
      "This page describes what Idaho Code and IRS publications say, quoted from the official sources. If a lien or judgment is on your property, an Idaho attorney, and for a federal tax lien a tax professional, should look at it before you sign anything."
    ],
    "sections": [
      {
        "heading": "How a court judgment becomes a lien on an Idaho house",
        "body": [
          "A money judgment and a lien on your house are not the same thing in Idaho. Under Idaho Code 10-1110, a transcript or abstract of a judgment may be recorded with the recorder of any county, and from the time of that recording, and not before, the judgment becomes a lien on the debtor's real property in that county. The lien reaches real property not exempt from execution that the debtor owns at the time, and property acquired afterwards until the lien expires.",
          "Two things follow from that wording. The lien is county by county: recording in one county does not create a lien on property in another. And the lien attaches only to property not exempt from execution. For a home the debtor lives in, Idaho's creditor homestead statutes add their own rule on what a recorded judgment can reach, set out in [Idaho's homestead exemption from creditors](/guides/idaho-homestead-exemption-from-creditors). How the two rules fit together in a voluntary sale is a question to put to an attorney.",
          "In Ada County, the Recorder's Office maintains the documents related to property ownership, and recorded documents are open to public inspection. A recorded abstract of judgment is part of that record."
        ],
        "claims": [
          "ln-judgment-lien-arises-on-recording",
          "hs-judgment-lien-on-excess-value",
          "ada-recorder-maintains-ownership-documents"
        ]
      },
      {
        "heading": "How long a judgment lien lasts, and how it can be renewed",
        "body": [
          "For most judgments, Idaho Code 10-1110 says the lien continues ten years from the date of the judgment, unless the judgment is satisfied sooner or enforcement is stayed on appeal. The clock runs from the date of the judgment, not from the date it was recorded.",
          "Ten years is not necessarily the end. Under Idaho Code 10-1111, before the lien or any renewal of it expires, and unless the judgment has been satisfied, the court that entered the judgment may on motion enter an order renewing it. Once that order is recorded the way the original was, the lien continues ten years from the date of the renewal order, and it keeps the original judgment's date and priority. Because the statute allows renewal of a renewal, an old judgment on the record may or may not still be live. That is a question for the court file, not a guess.",
          "Two judgment types run on different clocks. A crime-victim restitution order recorded as a judgment under Idaho Code 19-5305 creates a lien that continues twenty years from the date of the judgment. Child-support judgments have their own rule, covered next."
        ],
        "claims": [
          "ln-judgment-lien-ten-years",
          "ln-judgment-renewal-order",
          "ln-judgment-lien-restitution-twenty-years"
        ]
      },
      {
        "heading": "Paying a judgment into court when the creditor cannot be found",
        "body": [
          "Idaho Code 10-1115 gives a way to satisfy a money judgment without the creditor's signature. Anyone against whom the judgment exists, or anyone interested in property on which it is a lien, may pay the amount due to the clerk of the court that rendered it. The clerk then releases and satisfies the judgment on the records of that court and the county, and the money goes to whoever the court determines is entitled to it.",
          "The procedure is in addition to the ordinary ways a judgment is satisfied. If the judgment was also recorded in another county, a certified copy of the release can be recorded there. The statute does not say how the amount due is calculated, and that is a question for an Idaho attorney before closing."
        ],
        "claims": [
          "ls-judgment-satisfied-by-paying-court-clerk"
        ]
      },
      {
        "heading": "Child-support liens run on two separate tracks",
        "body": [
          "The first track is the recorded court decree. Under Idaho Code 10-1110, a recorded divorce or separate-maintenance decree that provides for periodic child support or alimony is a lien only for payments that are delinquent or not made when due, not for the whole future obligation. A lien arising from a delinquency under an Idaho child-support judgment continues until ten years after the death or emancipation of the last child owed support, unless the judgment is renewed, satisfied or stayed on appeal.",
          "The second track is administrative. Idaho Code 7-1206 provides that where the Department of Health and Welfare is or has been providing child-support enforcement services, a delinquency creates a lien that arises on and attaches to the obligor's real and personal property. Once the amount equals at least 90 days of support or $2,000, whichever is less, the lien may be perfected by filing with the Idaho Secretary of State. A perfected lien takes in later delinquencies, and it is automatically released when the delinquency reaches a zero balance or is otherwise satisfied.",
          "The practical difference is where the record sits. The decree lien is recorded with a county recorder; the department lien is filed with the Secretary of State. A search of county records alone may not show the second kind."
        ],
        "claims": [
          "ln-judgment-lien-child-support",
          "ln-child-support-department-lien"
        ]
      },
      {
        "heading": "State agency liens filed with the Secretary of State",
        "body": [
          "Three state agencies file their liens with the Idaho Secretary of State rather than the county. Under Title 45, chapter 19 of the Idaho Code, the Secretary of State receives state liens from the Department of Labor, the Department of Health and Welfare and the State Tax Commission. It says Health and Welfare's liens are generally to recover unpaid child support, to recover Medicaid, or for estate recovery. The filings can be searched online at sosbiz.idaho.gov, separately from the county record.",
          "The State Tax Commission says its notice of lien is recorded at the Secretary of State's office as a public record and attaches to all property the debtor owns in Idaho, including land and a house. It says a tax lien is valid for five years unless a continuation is filed before it expires, and the continuation adds another five. When a married couple's tax debt is a joint liability, the Commission records a lien against both spouses, and paying the one debt releases both.",
          "Release follows payment. The Commission says that to sell or refinance, an owner must pay off the tax lien to get a [clear title](/guides/selling-a-house-with-title-problems-in-idaho), and that when a lien is satisfied it records a Release of State Lien at the Secretary of State's office. Idaho Code 45-1908 gives the filing agency thirty days after satisfaction to file that release, and the same thirty days applies to Health and Welfare once a child-support delinquency is satisfied.",
          "Full payment is not the only route the statute allows. Idaho Code 63-3055 lets the Tax Commission release all or any portion of the property from an income tax lien where, among other grounds, all or part of the tax has been paid, and its certificate of release is conclusive evidence of the release. Whether it will do that for a given sale is the Commission's decision. A federal tax lien on real property is not filed this way: Idaho Code 45-202 has notices of federal liens on real property, and the certificates affecting them, recorded with the county recorder where the property sits."
        ],
        "claims": [
          "ls-sos-state-liens-three-agencies",
          "ls-istc-lien-filed-with-sos-attaches-to-house",
          "ls-istc-lien-five-years-and-release",
          "ls-istc-joint-liability-both-spouses",
          "ls-state-lien-release-thirty-days",
          "ls-istc-partial-release-income-tax-lien",
          "ls-federal-lien-real-property-county-recorder"
        ]
      },
      {
        "heading": "Mechanic's liens: who can file, by when, and for how long",
        "body": [
          "Idaho Code 45-501 gives a lien to every person who performs labor on, or furnishes materials for, the construction, alteration or repair of a building, and to licensed engineers and surveyors under contract for professional services on an improvement. Contractors and subcontractors in charge of the work are treated as the owner's agent for this purpose. In plain terms, the statute's wording reaches people the owner did not hire directly, such as a subcontractor or supplier. Whether an owner who has already paid the general contractor has a defence is not answered by this section, and it is a question for an attorney.",
          "The claimant has a deadline. Idaho Code 45-507 says the claim must be filed for record with the recorder of the county where the property sits within 90 days after the claimant completed the labor or services or furnished the materials. It must be verified by oath, and a copy must be served on the owner, personally or by certified mail, no later than five business days after filing.",
          "The lien also has a shelf life. Under Idaho Code 45-510, a mechanic's lien binds the property for no longer than six months after the claim is filed, unless proceedings to enforce it are started in a proper court within that time, or unless a payment on account or an extension of credit is endorsed on the record of the lien. If the claimant obtains a final judgment on the lien, that judgment's lien ends ten years after it becomes final. A claim that no longer binds the property can still appear on the record, so whether a suit was filed is worth checking rather than assuming.",
          "Two more provisions matter at a sale. Idaho Code 45-506 makes these liens preferred to mortgages and other encumbrances that attached after the work or materials began, so priority looks back to when the job started, not when the claim was filed. And Idaho Code 45-518 allows a mechanic's lien of record to be released by posting a surety bond under sections 45-519 through 45-524; the statutory bond form in 45-519 is written for one and a half times the claim."
        ],
        "claims": [
          "ln-mechanics-lien-who-can-claim",
          "ln-mechanics-lien-ninety-day-filing",
          "ln-mechanics-lien-six-month-duration",
          "ln-mechanics-lien-priority",
          "ln-mechanics-lien-bond-release"
        ]
      },
      {
        "heading": "HOA and condominium assessment liens",
        "body": [
          "An Idaho homeowner's association records a verified lien claim for unpaid assessments with the county, and a condominium assessment lien under Idaho Code 55-1518 expires one year after its notice is recorded unless it is satisfied, enforced or extended once. The figure itself comes from the free written statement of account that Idaho Code 55-3205 requires within five business days, and the association is bound by it; the rest of the Act is in [selling a house with an HOA in Idaho](/guides/selling-a-house-with-an-hoa-in-idaho)."
        ],
        "claims": [
          "ln-hoa-lien-claim-requirements",
          "ln-hoa-statement-of-account",
          "ln-condo-assessment-lien-one-year"
        ]
      },
      {
        "heading": "Property taxes come first and do not expire",
        "body": [
          "Idaho Code 63-206 makes property taxes a first and prior lien on the property that is perpetual and continuous, so unlike a judgment or mechanic's lien there is no expiry clock to wait out. When the tax is due and what a sale does to the exemption is in [Idaho property taxes when you sell](/guides/idaho-property-taxes-when-you-sell), how the year's bill is divided on the closing statement is in [seller closing costs in Idaho](/guides/seller-closing-costs-in-idaho), and what happens when taxes go unpaid for years is in [the foreclosure and tax-delinquency guide](/guides/idaho-foreclosure-vs-property-tax-delinquency)."
        ],
        "claims": [
          "ln-property-tax-first-lien-perpetual"
        ]
      },
      {
        "heading": "Federal tax liens: release, discharge and subordination",
        "body": [
          "The IRS describes a federal tax lien as the government's legal claim against a taxpayer's property, including real estate, when a tax debt is not paid. It exists after the IRS assesses the liability, sends a Notice and Demand for Payment, and the taxpayer neglects or refuses to pay in time. The IRS may file a public Notice of Federal Tax Lien to alert creditors.",
          "The IRS says paying the debt in full is the best way to get rid of the lien, and that it releases the lien within 30 days after the debt is paid. When full payment is not possible, the IRS distinguishes three tools. A discharge removes the lien from specific property. A subordination does not remove the lien but lets another creditor move ahead of the IRS; Publication 784 describes it as letting a named creditor move its junior position ahead of the United States for the property in the certificate, and the IRS ties it to making it easier to get a loan or mortgage, so it is a refinancing tool rather than a way to clear a lien for a sale. A withdrawal removes the public notice, but the taxpayer is still liable for the amount due.",
          "For a sale, the relevant document is IRS Publication 783. A Certificate of Discharge under Internal Revenue Code section 6325(b) removes the United States' lien from the property named in it, and the application is made on Form 14135. Among the bases the publication describes are a discharge where the liability is partly paid with an amount not less than the value of the government's interest in the property, and a discharge where that interest has no value because debts senior to the federal tax lien exceed the property's fair market value or sale value. The IRS decides whether either applies.",
          "On timing, Publication 783 asks that the application be submitted at least 45 days before the transaction date on which the certificate is needed.",
          "The application describes the sale itself. Publication 783's instructions for Form 14135 ask whether the proposed sales contract or purchase agreement, a title report and the proposed closing statement are attached, and ask for an appraisal by a disinterested third party. Without a title report, the applicant lists the encumbrances that have priority over the federal lien. Without a closing statement, the applicant itemizes the proposed costs, commissions and expenses of the sale.",
          "If the application is approved, the applicant receives a conditional commitment letter. Where part of the tax is to be paid from the sale, the publication says not to send payment with the application. Under that partial-payment basis, the certificate issues after the IRS receives the agreed payment, proof that the taxpayer has been divested of title, and a copy of the final settlement statement. Idaho Code 45-202 then has certificates affecting a federal lien on real property recorded with the county recorder."
        ],
        "claims": [
          "ln-irs-federal-tax-lien-what-it-is",
          "ln-irs-release-thirty-days",
          "ln-irs-discharge-subordination-withdrawal",
          "ln-irs-subordination-pub-784",
          "ln-irs-discharge-apply-45-days",
          "ln-irs-discharge-partial-payment-or-no-value",
          "ls-irs-discharge-application-attachments",
          "ls-irs-conditional-commitment-and-certificate",
          "ls-federal-lien-real-property-county-recorder"
        ]
      },
      {
        "heading": "Where each kind of lien is recorded",
        "body": [
          "The statutes above point to different places. Recorded judgments, mechanic's lien claims, HOA lien claims and condominium notices of assessment are all recorded with the county recorder, which in Ada County keeps property-ownership documents open to public inspection. Liens from the Department of Labor, the Department of Health and Welfare and the State Tax Commission, a perfected child-support lien among them, are filed with the Secretary of State instead. A federal tax lien becomes public when the IRS files its Notice of Federal Tax Lien, and for real property that notice is recorded with the county recorder. An HOA balance can be confirmed in writing through the 55-3205 statement of account, which binds the association to its figures.",
          "Knowing which of these apply before you agree a price is what lets you tell whether the sale can cover them. The arithmetic and the legal effect on your own property are for your attorney and the title company handling the closing, not for this page."
        ],
        "claims": [
          "ln-judgment-lien-arises-on-recording",
          "ln-mechanics-lien-ninety-day-filing",
          "ln-hoa-lien-claim-requirements",
          "ln-condo-assessment-lien-one-year",
          "ada-recorder-maintains-ownership-documents",
          "ln-child-support-department-lien",
          "ln-irs-federal-tax-lien-what-it-is",
          "ln-hoa-statement-of-account",
          "ls-sos-state-liens-three-agencies",
          "ls-federal-lien-real-property-county-recorder"
        ]
      },
      {
        "heading": "Lead time when a federal tax lien is involved",
        "body": [
          "A federal tax lien can set the closing date. The IRS asks for a discharge application at least 45 days before the date the certificate is needed, and the application is built from the proposed sales contract and the proposed closing statement, so the sale has to be agreed before that period starts. Every buyer waits on the same answer. [Selling a house with a lien or judgment](/sell-house-with-liens-idaho) covers how the sale side runs.",
          "When the equity plainly covers every recorded lien and nothing forces a date, a listing lets the open market bid, and the liens come out of the price either way. A fixed-date sale is the better trade when a payoff deadline, a lien that needs time, or the condition of the house matters more than the extra price."
        ],
        "claims": [
          "ln-irs-discharge-apply-45-days",
          "ls-irs-discharge-application-attachments"
        ]
      }
    ]
  },

  "idaho-homestead-exemption-from-creditors": {
    "intro": [
      "Idaho's homestead exemption from creditors protects the home you live in from attachment and forced sale for most of your debts, up to $175,000 under Idaho Code 55-1003. It starts automatically once you occupy the house as your principal residence. It gives no protection against a mortgage or deed of trust the owners signed, and a judgment recorded against you becomes a lien only on the home's value above the exemption. It is a different law from the property-tax exemption that is also called a homestead exemption.",
      "This page sets out what Idaho Code 55-1001 to 55-1011 say, including two changes the Legislature made in 2025 for married owners. It quotes and summarizes the statutes and does not apply them to anyone's situation. If a creditor, a recorded judgment or a bankruptcy is part of your sale, have an Idaho attorney read your facts before you sign anything."
    ],
    "sections": [
      {
        "heading": "Two Idaho laws called the homestead exemption, side by side",
        "body": [
          "Idaho uses the word homestead in two unrelated parts of its code. The creditor exemption in title 55 decides how much of your home a creditor can force to a sale. The homeowner's exemption in Idaho Code 63-602G takes part of a home's assessed value off the property tax roll, the lesser of $125,000 or 50% of that value. The first guards equity against debt collection, and the second lowers a tax bill.",
          "They start in different ways and cover different land, as the table shows. Everything about the tax exemption, including what a sale does to it, is on [property taxes when you sell in Idaho](/guides/idaho-property-taxes-when-you-sell), and this page does not repeat it."
        ],
        "table": {
          "caption": "Idaho's two homestead exemptions compared",
          "columns": [
            "",
            "Creditor homestead",
            "Property-tax homeowner's exemption"
          ],
          "rows": [
            [
              "Idaho Code",
              "55-1001 to 55-1011",
              "63-602G"
            ],
            [
              "What it does",
              "Exempts the homestead from attachment and forced sale for the owner's debts, with the exceptions in 55-1005",
              "Exempts part of the home's market value for assessment purposes from property tax"
            ],
            [
              "Amount",
              "Not more than $175,000 (55-1003)",
              "The lesser of $125,000 or 50% of that value"
            ],
            [
              "How it starts",
              "Automatically when the owner occupies the home as a principal residence; by a recorded declaration for land not yet occupied",
              "An application to the Ada County Assessor, filed by the last county business day in December"
            ],
            [
              "Land it can cover",
              "Regardless of area",
              "The dwelling and no more than one acre"
            ]
          ],
          "note": "A summary of the statutes, not advice. The tax column is explained on the property-tax guide."
        },
        "claims": [
          "id-homestead-creditor-175k",
          "bk-homestead-exempt-from-forced-sale",
          "pt-homestead-exemption-cap-in-force-2026",
          "id-homestead-one-acre-limit",
          "ada-homeowners-exemption-deadline",
          "hs-automatic-on-occupancy",
          "hs-chapter-10-sections"
        ]
      },
      {
        "heading": "What chapter 10 counts as your homestead",
        "body": [
          "Idaho Code 55-1001 defines the homestead as the house or mobile home the owner lives in or intends to live in, with its appurtenant buildings and the land it sits on and is surrounded by. Unimproved land also counts if it is owned with the intention of placing a house or mobile home on it and living there. Whatever is included must be \"actually intended or used as a principal home for the owner.\"",
          "Manufactured housing is named in the definition. A mobile home may be exempted whether or not it is permanently affixed to the land, and whether or not it sits on a lot its owner owns. How those homes are titled and sold is covered in [selling a manufactured home in Idaho](/guides/selling-a-manufactured-home-in-idaho).",
          "The section also widens who counts as an owner. The word includes a purchaser under a deed of trust, mortgage or contract, and a person who takes the property under a life estate, so the protection is not limited to someone who holds the house free and clear. One more definition matters further down this page: \"net value\" means market value less all liens and encumbrances."
        ],
        "claims": [
          "hs-homestead-definition-principal-home",
          "hs-mobile-home-included",
          "hs-owner-includes-contract-buyer-life-estate",
          "hs-net-value-definition"
        ]
      },
      {
        "heading": "Automatic once you move in, recorded if you have not yet",
        "body": [
          "Under Idaho Code 55-1004, property that fits the definition is a homestead and is automatically protected from the time the owner occupies it as a principal residence. For a house you already live in, nothing has to be filed.",
          "A filing matters when the home is not yet lived in. An owner who selects as a homestead land that is not yet occupied, improved or not, must sign a declaration of homestead and record it with the recorder of the county where the land lies. The declaration says the owner lives there or intends to and claims it as a homestead, gives a legal description, and estimates the premises' actual cash value. Protection for that land runs from the time the declaration is filed for record.",
          "If that owner also owns another parcel where they live now or claim a homestead, the statute requires a second document: a declaration of abandonment of homestead for the other property, recorded in its own county. It states that the other premises are no longer the owner's homestead, describes them, and gives the date of abandonment. Both declarations must be acknowledged in the same manner as a grant of real property. Anything recorded in Ada County becomes part of the Recorder's Office's public record, which anyone may inspect."
        ],
        "claims": [
          "hs-automatic-on-occupancy",
          "hs-declaration-of-homestead",
          "hs-declaration-of-abandonment",
          "ada-recorder-maintains-ownership-documents"
        ]
      },
      {
        "heading": "Six months away and the law presumes you have left",
        "body": [
          "Idaho Code 55-1006 presumes a homestead abandoned if the owner vacates the property for a continuous period of at least six months. The same section gives an owner a way to answer that presumption before it arises.",
          "An owner who will be away for more than six months, does not intend to abandon the homestead and has no other principal residence may record a declaration of nonabandonment of homestead in the county where the property is. It is acknowledged like a deed. It must state that the owner claims the property as a homestead, intends to occupy it in the future and claims no other homestead. It must also say where the owner will live while away, roughly how long the absence will last and the reason for it, and give the legal description.",
          "The statute asks for a reason but does not list acceptable ones. It does close the door to an owner who already has another principal residence. If the house has sat empty while you decide what to do with it, [selling a vacant house in Idaho](/sell-vacant-house-idaho) covers the sale itself, and [selling an Idaho house from out of state](/guides/selling-an-idaho-house-from-out-of-state) covers signing from a distance. The property-tax exemption applies its own occupancy test, which that out-of-state guide explains."
        ],
        "claims": [
          "hs-abandonment-presumed-six-months",
          "hs-nonabandonment-declaration"
        ]
      },
      {
        "heading": "What the creditor exemption blocks",
        "body": [
          "Under Idaho Code 55-1008, a creditor of the owner cannot attach the homestead or have it sold on execution, up to the amount in 55-1003, except in the cases 55-1005 lists. Idaho Code 55-1010 puts the same idea the other way round: the homestead \"shall not be held liable for the debts of the owner, except as provided in this title or in section 56-218, Idaho Code.\"",
          "Section 56-218 is Idaho's recovery of medical assistance. It lets the state recover Medicaid paid for a person who was 55 or older when receiving it from that person's estate, but not until both the person and any spouse have died, and not while there is a surviving child under 21 or one who is blind or permanently and totally disabled. The [inherited-house guide](/guides/selling-an-inherited-house-in-idaho) covers that claim from the heirs' side.",
          "A homestead created under the chapter is presumed valid for all the property claimed exempt until its validity is contested in a court of general jurisdiction in the county where it is. In a bankruptcy case, Idaho limits a debtor to the exemptions its own laws specify, and [bankruptcy and foreclosure in Idaho](/guides/bankruptcy-and-foreclosure-in-idaho) explains how that plays out when a trustee's sale is pending."
        ],
        "claims": [
          "bk-homestead-exempt-from-forced-sale",
          "hs-not-liable-except-title-55-or-56-218",
          "ig-medicaid-recovery-age-55-after-both-deaths",
          "hs-homestead-presumed-valid",
          "bk-idaho-exemptions-state-law-only"
        ]
      },
      {
        "heading": "Four kinds of judgment the homestead was never meant to stop",
        "body": [
          "Idaho Code 55-1005 lists the judgments the homestead can be sold to satisfy, and this short list is where most owners misread the law. The first is a judgment obtained before the homestead was in effect that is a lien on the premises, or one from a case in which the property was attached before the homestead took effect. The second is a judgment on a debt secured by a mechanic's, laborer's or vendor's lien on the premises.",
          "The last two concern loans. A loan the owners agreed to, whether a mortgage, a deed of trust or another consensual lien, falls outside the exemption in two cases: where it was signed and acknowledged by both spouses or by an unmarried claimant, and where it was signed and recorded before the homestead took effect.",
          "The pattern is that a lien the owners agreed to, or one that was already in place, comes ahead of the exemption. The section is written in terms of judgments and execution. How the creditor exemption bears on a deed of trust foreclosed without a court is a question for an attorney, and the steps of that kind of sale are on the [Idaho foreclosure timeline](/guides/idaho-foreclosure-timeline)."
        ],
        "claims": [
          "hs-judgments-before-homestead-or-prior-attachment",
          "bk-homestead-subject-to-deeds-of-trust"
        ]
      },
      {
        "heading": "A recorded judgment reaches only the value above the exemption",
        "body": [
          "Idaho Code 55-1009 says a judgment against a homestead owner becomes a lien on the value of the homestead property in excess of the homestead exemption, from the time the judgment creditor records it with the recorder of the county where the property is located. Idaho's general judgment-lien statute, 10-1110, also starts the lien at recording. How long such a lien lasts and how it is renewed are set out in [liens and judgments when you sell in Idaho](/guides/liens-and-judgments-when-selling-in-idaho).",
          "Section 55-1009 speaks of the value in excess of the exemption. It does not say, in a way an owner can apply alone, how market value, the mortgage balance and other liens are counted before the exemption is set against what remains. Because the answer changes the figure, we do not work a dollar example on this page. Put the question to an attorney with your payoff statement and a recent value in hand.",
          "If a recorded lien has to be cleared for a sale to close, it is settled from the price at closing. That is where [our offer worksheet](/how-we-calculate-an-offer#how-taxes-utility-balances-and-liens-come-off-the-seller-s-side) places liens, outside the formula itself."
        ],
        "claims": [
          "hs-judgment-lien-on-excess-value",
          "ln-judgment-lien-arises-on-recording",
          "hs-net-value-definition",
          "oc-closing-disclosure-seller-side-items"
        ]
      },
      {
        "heading": "Sale money keeps the protection for a year if it buys the next home",
        "body": [
          "Idaho Code 55-1008 carries the exemption past a sale in one situation. \"The proceeds of the voluntary sale of the homestead in good faith for the purpose of acquiring a new homestead\" are exempt, up to the 55-1003 amount, for one year from receipt, and so is the new homestead bought with them.",
          "Each condition does work. The sale has to be voluntary and in good faith, the purpose has to be buying a new homestead, the amount is capped, and the clock runs one year from the day the money is received. The text does not extend the protection to proceeds meant for something other than the next homestead.",
          "Insurance is the other case the section names. Proceeds from insurance covering destruction of homestead property, held for use in restoring or replacing it, are exempt on the same terms. Who the insurer pays when there is a mortgage is covered in [selling a fire-damaged house in Ada County](/guides/selling-a-fire-damaged-house-in-ada-county)."
        ],
        "claims": [
          "bk-homestead-exempt-from-forced-sale",
          "id-homestead-creditor-175k"
        ]
      },
      {
        "heading": "Each spouse may claim a homestead exemption of their own",
        "body": [
          "Idaho Code 55-1002 says a married owner's homestead may be the spouses' community or jointly owned property, or the separate property of either spouse; an unmarried owner's homestead may be any of his or her property. A 2025 amendment added a sentence: \"Each spouse may separately claim a homestead exemption in the amount specified in section 55-1003, Idaho Code.\"",
          "The section does not say how two separate claims apply to one house when only one spouse owes the debt, or when both do. Treat any single household figure with caution, including one you read elsewhere, and ask an attorney before relying on a number for a married couple."
        ],
        "claims": [
          "hs-each-spouse-may-claim",
          "id-homestead-creditor-175k"
        ]
      },
      {
        "heading": "Since 2025, a married owner's homestead needs the other spouse's consent to sell",
        "body": [
          "Idaho Code 55-1007, added in 2025, reads: \"The homestead of a married person shall not be conveyed or encumbered by a spouse without the consent of the other spouse.\" Consent is shown in one of two ways. Either each spouse signs and acknowledges the deed or other instrument, or one spouse deeds the homestead to the other as the grantee's sole and separate property. Either spouse may give the other a power of attorney to convey or encumber the homestead on the principal's behalf.",
          "Idaho already had a two-signature rule for community real estate in Idaho Code 32-912, and a separate rule in 32-906(2) for deeds between spouses. Both are explained in [selling a house during a divorce in Idaho](/guides/selling-a-house-during-a-divorce-in-idaho). Section 55-1007 is worded differently. It speaks of the homestead of a married person and does not mention community property, so a homestead that is one spouse's separate property may also call for the other's consent. How the statutes fit together for a particular house is for your attorney and the title company to settle well before a closing date."
        ],
        "claims": [
          "hs-spouse-consent-to-convey",
          "dv-both-spouses-join-community-real-estate",
          "dv-interspouse-deed-presumed-separate"
        ]
      },
      {
        "heading": "Retirement accounts sit in the same chapter under a different rule",
        "body": [
          "The chapter's last section, Idaho Code 55-1011, is not about houses. It exempts money and interests in retirement or profit-sharing plans qualified under listed Internal Revenue Code sections, among them 401(a), 403(b), 408 and 408A, from the claims of judgment creditors arising out of a negligent or otherwise wrongful act. The section says that exemption is in addition to the chapter's homestead protection.",
          "There is a stated limit. Such a plan is not exempt from the claims of an alternate payee under a qualified domestic relations order, a term the section takes from section 414(p) of the Internal Revenue Code. If a divorce is part of your sale, raise this rule with your attorney alongside the homestead questions above."
        ],
        "claims": [
          "hs-retirement-plans-exempt-additional"
        ]
      },
      {
        "heading": "Equity, a recorded judgment and your timing: when listing nets more and when a direct sale fits",
        "body": [
          "If the house is ready for the market and no deadline is pressing, listing it is usually the way to the highest price, and [the cases where listing wins](/cash-offer-vs-listing-idaho#when-listing-wins) are set out on our comparison page. Nothing in chapter 10 depends on who the buyer is or whether the house was listed, so the exemption is not a reason to choose one route over the other.",
          "A direct sale fits a narrower set of cases: a house that needs more work than you want to take on, a fixed closing date that matters more to you than the last dollar, or a judgment or a divorce where everyone who must sign wants one date agreed in advance. The exemption questions on this page still come first, and a closing can be scheduled around your attorney's advice.",
          "Whoever you sell to, check them the same way. [How to check a cash buyer in Idaho](/how-to-check-a-cash-buyer-in-idaho) lists the public records to look at, and the checks apply to us as much as to anyone."
        ]
      }
    ]
  },
  "selling-a-house-in-probate-in-idaho": {
    "intro": [
      "In Idaho, a house in an open estate is sold by the personal representative, and nobody holds that power until a magistrate or district judge has appointed them and letters have been issued. Once appointed, the Idaho Code gives the personal representative an owner's power over estate title, exercisable without a court order unless the will or an order in a formal proceeding restricts it. The creditor-claim period, which runs four months from the first published notice to creditors, controls when the estate can be closed; the statute does not write it as a condition of the sale.",
      "This page describes what Idaho statutes and Ada County's own pages say. It is not legal advice and does not apply the law to your estate; an Idaho probate attorney should look at yours."
    ],
    "sections": [
      {
        "heading": "Probate is opened in the county where the person lived, not where the house is",
        "body": [
          "Idaho Code 15-3-201 sets venue for the first probate or appointment proceeding \"In the county where the decedent had his domicile at the time of his death.\" Only for someone who was not domiciled in Idaho does the location of property decide it: then venue is \"in any county where property of the decedent was located at the time of his death.\"",
          "In Ada County, probates are a magistrate-court matter. The county's courts page lists probates among the cases magistrate judges hear, and explains that \"because of the comparatively high volume of cases filed in Ada County, magistrate judges serving Ada County are assigned by the Administrative District Judge to hear specific types of cases.\" Probates, guardianships and conservatorships are one such assignment. Ada County sits in the Fourth Judicial District of the Idaho State Courts, which also serves Boise, Elmore and Valley counties."
        ],
        "claims": [
          "pb-venue-domicile-county",
          "pb-ada-magistrates-hear-probates",
          "pb-fourth-district-ada"
        ]
      },
      {
        "heading": "Informal or formal: the two ways an estate gets a personal representative",
        "body": [
          "Idaho's probate code has an informal track and a formal track. The word that confuses people is \"registrar\". Idaho Code 15-1-307: \"The acts and orders which this code specifies as performable by the registrar will be performed by a magistrate or district judge.\" So informal probate in Idaho still goes through a judge.",
          "On the informal track, the statutes set minimum waiting periods, not processing times. Under 15-3-302 the registrar issues a written statement of informal probate of a will once the required findings are made, \"if at least five (5) days have elapsed since the decedent's death,\" and that informal probate \"is conclusive as to all persons until superseded by an order in a formal testacy proceeding.\" Under 15-3-307 the registrar appoints the applicant as personal representative once \"at least one hundred twenty (120) hours have elapsed since the decedent's death,\" with a delay to 30 days for a nonresident decedent, subject to exceptions. The same section says \"The status of personal representative and the powers and duties pertaining to the office are fully established by informal appointment.\"",
          "The formal track is different in kind. Idaho Code 15-3-401: \"A formal testacy proceeding is litigation to determine whether a decedent left a valid will.\" Separately, an estate can be placed under supervised administration, which 15-3-501 describes as a proceeding \"under the continuing authority of the court,\" with a supervised personal representative who \"is responsible to the court\" and subject to its directions.",
          "There is also an outer limit on starting at all. Subject to exceptions, 15-3-108 provides that no probate or appointment proceeding \"may be commenced more than three (3) years after the decedent's death.\" If the owner died years ago and nobody opened an estate, that section and its exceptions are the first thing to raise with an attorney."
        ],
        "claims": [
          "pb-registrar-is-judge",
          "pb-informal-probate-five-days",
          "pb-informal-appointment-120-hours",
          "pb-formal-testacy-litigation",
          "pb-supervised-administration",
          "pb-probate-three-year-limit"
        ]
      },
      {
        "heading": "Who can be appointed, and what happens when several heirs share the right",
        "body": [
          "Idaho Code 15-3-203 sets the order of priority for appointment, whether the proceedings are formal or informal: first, the person with priority under a probated will; then a surviving spouse who is a devisee; other devisees; the surviving spouse; other heirs; and, \"forty-five (45) days after the death of the decedent, any creditor.\"",
          "When several people share a priority, for example several adult children who are all heirs, \"those of them who do not renounce must concur in nominating another to act for them, or in applying for appointment.\"",
          "And if nobody steps forward, the statute has a fallback. Where a petition has been filed and 60 days pass with no proper person consenting to act, \"the public administrator shall act as personal representative unless and until a proper person consents to act.\" In Ada County, the Treasurer serves as ex officio public administrator, responsible for the estates of people who die with no one to administer them."
        ],
        "claims": [
          "pb-appointment-priority",
          "ada-treasurer-ex-officio-public-administrator"
        ]
      },
      {
        "heading": "Nothing can be signed until letters are issued",
        "body": [
          "Being named executor in a will does not, by itself, give power over the house. Idaho Code 15-3-103: \"to acquire the powers and undertake the duties and liabilities of a personal representative of a decedent, a person must be appointed by order of the court or registrar, qualify and be issued letters. Administration of an estate is commenced by the issuance of letters.\"",
          "Qualifying is its own step. Under 15-3-601, before receiving letters the personal representative files \"any required bond and a statement of acceptance of the duties of the office,\" including an oath to perform those duties according to law. And under 15-3-701, the \"Duties and powers of a personal representative commence upon his appointment.\"",
          "Letters are also how that authority is shown to others. Idaho Code 15-1-305 requires the clerk, on payment of the fees, to issue certified copies of \"letters issued to personal representatives,\" and adds: \"Certificates relating to letters must show the date of appointment.\" Under 15-1-305A, letters, a statement of informal probate, and any deed executed by an appointed personal representative \"may be recorded in the office of the county recorder of the county in which the real property affected\" is located, and from filing they give notice of their contents to everyone. Probate is opened where the person lived; documents affecting the house are recorded where the house is.",
          "We have not found a primary source that sets out what a particular title company will require from a personal representative before insuring a sale, so this page does not guess. Ask the title company handling the closing early, and ask the estate's attorney what the letters do and do not cover."
        ],
        "claims": [
          "pb-letters-required",
          "pb-qualification-before-letters",
          "pb-powers-commence-on-appointment",
          "pb-certified-letters-date",
          "pb-letters-recordable"
        ]
      },
      {
        "heading": "Once appointed, the personal representative can usually sell without a court order",
        "body": [
          "Idaho Code 15-3-711 gives an appointed personal representative \"the same power over the title to property of the estate that an absolute owner would have, in trust however, for the benefit of the creditors and others interested in the estate. This power may be exercised without notice, hearing, or order of court.\" Idaho Code 15-3-715 lists the transactions this covers, including \"(23) Sell, mortgage, or lease any real or personal property of the estate\" and disposing of land \"at public or private sale.\"",
          "That list does not stand alone. 15-3-715 opens: \"Except as restricted or otherwise provided by the will or by an order in a formal proceeding and subject to the priorities stated in section 15-3-902 of this code, a personal representative, acting reasonably for the benefit of the interested persons, may properly:\" That opening means a will can restrict a sale, a formal-proceeding order can restrict it, and the power is to be used reasonably for the people interested in the estate.",
          "15-3-704 states the default the same way: the personal representative proceeds \"without adjudication, order, or direction of the court,\" except as specified or ordered for a supervised personal representative. A formal testacy proceeding does not by itself stop everything either. Under 15-3-401, once a personal representative receives notice of a formal proceeding they \"must refrain from exercising his power to make any further distribution of the estate\" while it is pending; a petitioner may ask for an order restraining the representative's other powers, and absent such an order the proceeding \"has no effect on the powers and duties of a previously appointed personal representative other than those relating to distribution.\" Whether a sale is wise while a formal proceeding is pending is a question for the estate's attorney, not for a buyer.",
          "The buyer's side is covered in 15-3-714: \"A person who in good faith either assists a personal representative or deals with him for value is protected as if the personal representative properly exercised his power.\" That protects the purchaser; it does not loosen the personal representative's own duty to follow the will. The same section keeps restrictions on a supervised personal representative that are endorsed on the letters effective. The inherited-property side of these sections, including why estate sales are exempt from Idaho's seller disclosure form, is covered in [the inherited-house guide](/guides/selling-an-inherited-house-in-idaho)."
        ],
        "claims": [
          "id-pr-power-over-title",
          "id-pr-powers-limited-by-will",
          "pb-pr-may-sell-real-property",
          "pb-pr-proceeds-without-court-order",
          "pb-supervised-administration",
          "pb-formal-testacy-litigation",
          "pb-good-faith-buyer-protected"
        ]
      },
      {
        "heading": "The creditor clock: four months from first publication, three years at the outside",
        "body": [
          "Under Idaho Code 15-3-801, a personal representative \"upon his appointment may publish a notice to creditors once a week for three (3) successive weeks in a newspaper of general circulation in the county,\" requiring creditors to present claims \"within four (4) months after the date of the first publication of the notice or be forever barred.\" A known creditor can be sent written notice, which sets the later of four months after publication or \"sixty (60) days after the mailing or delivery of the notice.\" The text says \"may\": it is framed as something the personal representative can do, not a step the statute requires.",
          "15-3-803 then sets the outer limit. Claims that arose before death are barred unless presented by the earlier of \"three (3) years after the decedent's death\" or the deadline set by the notice. Two carve-outs matter on a house. State tax claims run on their own clock. And \"Nothing in this section affects or prevents: (1) any proceeding to enforce any mortgage, pledge, or other lien upon property of the estate.\" A mortgage or other lien on the house is not cut off by the creditor deadline, and what happens to the loan itself is covered in [inheriting a house with a mortgage in Idaho](/guides/inheriting-a-house-with-a-mortgage-in-idaho).",
          "For a sale, the point is that the power in 15-3-711 is not written as conditional on the claim period running out. What the claim period does control is closing the estate: under 15-3-1003 a personal representative may close by sworn statement \"no earlier than six (6) months after the date of original appointment,\" stating, among other things, that \"the time limitation for presentation of creditors' claims has expired.\" Meanwhile the owner's power is held \"in trust however, for the benefit of the creditors,\" and 15-3-715 makes transactions subject to the statutory priority of claims. When to sell relative to the claim period is a decision for the personal representative and their attorney.",
          "While the house sits in the estate, someone is responsible for it. Under 15-3-709 the personal representative may leave real property with the person presumptively entitled to it until possession is needed for administration, but \"shall pay taxes on, and take all steps reasonably necessary for the management, protection and preservation of, the estate in his possession.\"",
          "One creditor has rules of its own. Where the state paid Medicaid for the person's care at 55 or older, Idaho Code 56-218 makes the state's recovery claim a debt with preference, makes a transfer of estate property before that claim is satisfied voidable, and requires the personal representative to give the department's director written notice of the appointment within 30 days. The recovery rules are set out in [the inherited-house guide](/guides/selling-an-inherited-house-in-idaho)."
        ],
        "claims": [
          "ig-medicaid-recovery-age-55-after-both-deaths",
          "ig-medicaid-claim-preference-transfer-voidable-pr-notice",
          "pb-creditor-notice-four-months",
          "pb-claims-barred-three-years",
          "pb-close-no-earlier-six-months",
          "id-pr-power-over-title",
          "id-pr-powers-limited-by-will",
          "pb-pr-possession-and-taxes"
        ]
      },
      {
        "heading": "Can a small-estate affidavit be used to sell the house?",
        "body": [
          "Idaho's affidavit procedure is in 15-3-1201, under the Part heading \"Collection of personal property by affidavit.\" Thirty days after death, a person holding debts owed to the decedent, tangible personal property, or instruments such as stock must hand them to a successor who presents an affidavit stating, among other things, that the probate estate's value \"less liens and encumbrances, does not exceed one hundred thousand dollars ($100,000)\" and that no application or petition for a personal representative or for summary administration \"is pending or has been granted in any jurisdiction.\"",
          "The section's text speaks of debts, tangible personal property and instruments; it does not mention real property. Ada County's Court Assistance Office is more direct: the affidavit \"may be used if he or she did not own real estate\" and had personal property under the dollar limit, and \"The affidavit is not filed with the court.\"",
          "A surviving spouse who is the sole devisee or heir has a separate summary route under 15-3-1205, with a cost attached, and [selling a house after a spouse dies in Idaho](/guides/selling-a-house-after-a-spouse-dies-in-idaho) covers it. The three-year limit in 15-3-108 does not apply to proceedings under 15-3-1201 or 15-3-1205."
        ],
        "claims": [
          "pb-small-estate-affidavit-conditions",
          "pb-ada-small-estate-affidavit-no-real-estate",
          "pb-surviving-spouse-summary",
          "pb-probate-three-year-limit"
        ]
      },
      {
        "heading": "Selling during administration, or after distribution to the heirs",
        "body": [
          "An estate does not have to sell the house itself: under 15-3-907 the personal representative can instead execute a deed of distribution to an heir, and what that heir's sale looks like, including the buyer protection in 15-3-910, is covered in [selling an inherited house in Idaho](/guides/selling-an-inherited-house-in-idaho).",
          "Heirs who cannot agree on dividing the house have a probate-court route before the estate closes. Under Idaho Code 15-3-911, where two or more heirs or devisees are entitled to undivided interests in estate property, the personal representative or one or more of them may petition for partition before the estate is closed. The court \"may direct the personal representative to sell any property which cannot be partitioned without prejudice to the owners and which cannot conveniently be allotted to any one party.\" Once the house has been distributed to several heirs, they are co-owners, and the partition rules in [selling a house with a co-owner in Idaho](/guides/selling-a-house-with-a-co-owner-in-idaho) take over."
        ],
        "claims": [
          "pb-deed-of-distribution",
          "pb-purchaser-from-distributee-protected",
          "ih-partition-for-distribution"
        ]
      },
      {
        "heading": "When two or more personal representatives serve together",
        "body": [
          "Co-representatives act by majority. Idaho Code 15-3-717 says that, unless the will provides otherwise, \"the concurrence of a majority is required on all acts connected with the administration and distribution of the estate.\" The text says a majority, so where two serve together, both must agree to a sale.",
          "The section lists exceptions: receiving property due the estate, emergency action to preserve the estate when everyone cannot be reached in time, and a corepresentative delegated to act for the others. It also protects a person dealing with a corepresentative who is \"actually unaware that another has been appointed to serve with him,\" or who is told that the representative may act alone for one of those reasons."
        ],
        "claims": [
          "ps-corepresentatives-majority",
          "ps-corepresentative-dealer-protected"
        ]
      },
      {
        "heading": "Selling under supervised administration",
        "body": [
          "A supervised personal representative keeps the power to sell unless the court restricts it. Idaho Code 15-3-504 says that, unless restricted by the court, a supervised personal representative has \"without interim orders approving exercise of a power, all powers of personal representatives,\" but \"shall not exercise his power to make any distribution of the estate without prior order of the court.\"",
          "Any other restriction the court orders \"must be indorsed on his letters of appointment and, unless so indorsed, is ineffective as to persons dealing in good faith with the personal representative.\" An endorsed restriction does bind a buyer, so the face of the letters matters as well as the appointment date.",
          "Supervision is not the default. Under 15-3-502 an interested person or the personal representative may ask for it at any time. The court orders it if the will directs it, unless circumstances have changed and there is no necessity. If the will directs unsupervised administration, the court orders supervision only on a finding that it is necessary to protect the people interested in the estate."
        ],
        "claims": [
          "ps-supervised-powers-and-endorsed-restrictions",
          "ps-supervised-when-ordered",
          "pb-supervised-administration",
          "pb-good-faith-buyer-protected"
        ]
      },
      {
        "heading": "Can the personal representative buy the house from the estate?",
        "body": [
          "Yes, but the purchase can be undone by the other people interested in the estate. Idaho Code 15-3-713 says \"Any sale or encumbrance to the personal representative, his spouse, agent or attorney, or any corporation or trust in which he has a substantial beneficial interest, or any transaction which is affected by a substantial conflict of interest on the part of the personal representative, is voidable by any person interested in the estate except one (1) who has consented after fair disclosure.\"",
          "The section names two further exits: the will or a contract the person who died signed \"expressly authorized the transaction,\" or \"the transaction is approved by the court after notice to interested persons.\" It applies, for example, when a sibling serving as personal representative wants to keep the house and buy out the others. Which exit fits, and how to document it, is for the estate's attorney.",
          "Under 15-3-712, a personal representative who exercises a power improperly is liable to interested persons for the resulting loss, to the same extent as a trustee of an express trust, and a purchaser's rights are decided under 15-3-713 and 15-3-714."
        ],
        "claims": [
          "ps-conflict-sale-to-pr-voidable",
          "ps-improper-exercise-liability",
          "pb-good-faith-buyer-protected"
        ]
      },
      {
        "heading": "When an interested person asks the court to stop a sale",
        "body": [
          "Two Idaho sections let an interested person bring a sale under way before the court. Under 15-3-607, anyone who appears to have an interest in the estate can petition for a temporary order restraining the personal representative from specified acts. The court can grant it if the representative \"may take some action which would jeopardize unreasonably the interest\" of an interested person. \"Persons with whom the personal representative may transact business may be made parties,\" and the hearing is set within ten days unless the parties agree otherwise.",
          "Under 15-3-611, an interested person may petition at any time to remove the personal representative for cause. Once the representative receives notice of removal proceedings, unless the court orders otherwise under 15-3-607, the representative \"shall not act except to account, to correct maladministration or preserve the estate.\" A petition filed after a purchase agreement is signed puts the closing date in the court's hands."
        ],
        "claims": [
          "ps-restraining-order-on-pr",
          "ps-removal-petition-limits-pr-acts"
        ]
      },
      {
        "heading": "Selling an estate's house: direct sale, listing, or the attorney first",
        "body": [
          "No buyer can sign with an open estate until a personal representative has letters, so that step comes before any offer. If the personal representative then decides to [sell a probate house in Boise](/sell-probate-house-idaho) directly, that page sets out how the purchase agreement, the deed and the closing work with us.",
          "Listing usually serves the estate better when the house is in good shape, the heirs agree and nobody is pressing for a date. The estate's attorney should come first when the will restricts a sale, a formal proceeding is pending, an heir is preparing a restraining petition, a Medicaid recovery claim may apply, or the debts may exceed what the estate holds."
        ],
        "claims": [
          "pb-letters-required"
        ]
      }
    ]
  },

  "selling-a-house-by-owner-in-idaho": {
    intro: [
      "You can sell your own house in Idaho without an agent. Idaho's license law is aimed at people acting for others, and the steps an owner has to handle alone are set by statute: the property condition disclosure form within ten days of accepting an offer, the federal lead paint disclosure for a house built before 1978, a deed signed before a notary, and recording with the county. An owner can open escrow with a title company, which can hold the earnest money, search the title and run the closing.",
      "This page describes what the statutes and agency rules say. It is not legal advice, and a contract question is one for an Idaho attorney.",
    ],
    sections: [
      {
        heading: "Do you need a real estate license to sell your own house in Idaho?",
        body: [
          "Idaho's license law is written around acting for someone else. Its definition of a real estate broker covers a person who, acting for another for compensation or the expectation of it, sells, lists, buys or negotiates for others, or who holds themselves out to the public as doing so.",
          "The licence requirement is strict once it applies: unless an exemption applies, a single act within those definitions is enough to count as engaging in the business. If anyone other than the owner is negotiating or finding buyers for a fee, that is the line to check before they start.",
        ],
        claims: ["vb-broker-definition-acting-for-others", "vb-license-required-single-act"],
      },
      {
        heading: "Can you pay an agent for part of the job and still sell it yourself?",
        body: [
          "Idaho's license law allows it, on terms the statute sets. The law says no license is needed for an owner to dispose of its own property, though that exception may not be used to evade the chapter. A seller is not represented by a brokerage unless the two agree to representation in a separate written document, and no representation can be assumed or created orally or by implication.",
          "The statute's word for a seller without that agreement is \"customer\", and the brokerage helping is a nonagent. Idaho Code 54-2086 still makes the brokerage owe that seller duties: to perform ministerial acts to assist the sale, with honesty, good faith, reasonable skill and care; to account properly for money or property placed with the brokerage; and to disclose to the seller all adverse material facts the licensee actually knew or reasonably should have known. The statute defines ministerial acts as the reasonably necessary and customary acts licensees perform in assisting a transaction to its closing. Those duties are mandatory and cannot be waived by agreement.",
          "The same section says nothing in it prohibits a brokerage from charging a separate fee or commission for each service it provides. It also says a nonagent brokerage owes the seller no duty to investigate the buyer's financial condition, so that check stays with you. The Real Estate Commission's License Lookup confirms that a licensee is licensed in Idaho and shows formal disciplinary actions from the last five years.",
        ],
        claims: ["vb-own-account-exception-no-evasion", "fs2-representation-only-by-separate-writing", "fs2-nonagent-duties-to-customer", "fs2-customer-and-ministerial-acts-defined", "fs2-separate-fee-per-service-duties-mandatory", "fs2-nonagent-no-duty-to-check-buyer-finances", "vb-irec-license-lookup"],
      },
      {
        heading: "Who writes the purchase agreement when there is no agent?",
        body: [
          "Idaho law requires the agreement to be in writing and signed, and it does not require a license for an owner selling its own property. Under Idaho Code 9-505, an agreement for the sale of real property is invalid unless it, or a note or memorandum of it, is in writing and subscribed by the party charged or that party's agent. If an agent signs, the agent's authority must also be in writing, signed by the party being charged.",
          "If a brokerage is helping either side, its own rules attach to the paperwork. Idaho Code 54-2085 requires the brokerage's relationship with the buyer and the seller to be settled, and every necessary agreement signed, no later than the preparation of a purchase and sale agreement. It also requires the agreement, or an attachment to it, to carry a representation confirmation.",
          "Once signed, the agreement is enforced in court, not by the Real Estate Commission. The Commission says it cannot enforce, modify, rescind or cancel purchase and sale agreements, and it treats earnest money disputes as civil matters it cannot decide. A question about what your agreement should say, or what it means, is one for an Idaho attorney before you sign.",
        ],
        claims: ["fs2-sale-agreement-in-writing-9-505", "vb-own-account-exception-no-evasion", "fs2-relationship-set-before-purchase-agreement", "vb-irec-investigates-unlicensed-practice", "vb-irec-earnest-money-disputes-civil"],
      },
      {
        heading: "What disclosure does an Idaho owner have to give?",
        body: [
          "Selling without an agent does not change the disclosure rule. Idaho requires a seller of residential property with one to four dwelling units, including a rental the owner does not live in, to complete a property condition disclosure form. The form records what the seller actually knows. It is not a warranty and not a substitute for an inspection.",
          "The timing is set by statute. The seller must deliver a signed and dated copy to each prospective buyer within ten days of accepting the buyer's offer. A buyer who receives the form after signing the agreement can rescind within three business days of receiving it, on a specific objection, and get the deposit back. The statute ties that window to a form received after the agreement is signed, so whether delivering it earlier changes anything for your sale is a question for an attorney. What the form asks, and the exemptions, are in our guide to [Idaho's seller disclosure form](/guides/idaho-seller-disclosure-when-selling-as-is).",
        ],
        claims: ["id-disclosure-required-1-to-4-units", "id-disclosure-actual-knowledge-not-warranty", "id-disclosure-deliver-within-ten-days", "id-disclosure-rescission-three-days"],
      },
      {
        heading: "What about lead paint in an older house?",
        body: [
          "For housing built before 1978, federal rules require the seller, before the buyer is bound by the contract, to give the buyer the EPA-approved lead hazard pamphlet and disclose any known lead-based paint or hazards and any records or reports. The seller must also allow the buyer a 10-day period for a lead risk assessment or inspection, unless both agree in writing on a different period or the buyer waives it in writing.",
        ],
        claims: ["fed-lead-paint-pre-1978-seller-disclosure", "fed-lead-paint-ten-day-evaluation"],
      },
      {
        heading: "Does fair housing law apply when you sell your own house?",
        body: [
          "Part of it applies whatever exemption you meet. The federal Fair Housing Act, at 42 U.S.C. 3603(b), takes most of section 3604 off a single-family house sold by a private individual owner who owns no more than three such houses at a time. The exemption has conditions. An owner who was not living in the house at the sale, and was not its most recent resident, gets it for only one such sale in any twenty-four month period. It holds only if the house is sold without the sales facilities or services of any real estate broker, agent or salesman, and without any advertisement or notice that violates section 3604(c). Attorneys, escrow agents, title companies and similar help needed to transfer title do not count against it.",
          "Section 3604(c) is the part the exemption never removes. It makes it unlawful to make, print or publish any notice, statement or advertisement about the sale of a dwelling that indicates any preference, limitation or discrimination based on race, color, religion, sex, handicap, familial status or national origin, or an intention to make one.",
          "Idaho has its own statute, with its own list. The Idaho Human Rights Act makes it a prohibited act for an owner or any other person engaging in a real estate transaction to discriminate because of race, color, religion, sex, national origin or disability. That includes refusing to engage in a real estate transaction with a person, and publishing a statement, advertisement or sign that indicates an intent to discriminate. The exceptions the Act lists for that subsection, in Idaho Code 67-5910, cover certain rentals where the owner or a family member lives in the building. None is written for an individual owner selling a house. Whether either law reaches a particular sale is a question for an Idaho attorney.",
        ],
        claims: ["fs2-fha-single-family-owner-exemption", "fs2-fha-3604c-advertising", "fs2-idaho-hra-owner-real-estate-acts", "fs2-idaho-hra-subsection-8-rental-limits"],
      },
      {
        heading: "How do you price it when sale prices are not on the deed?",
        body: [
          "Start from more than one source. An Idaho deed does not have to state the price, so the county record will not tell you what nearby houses sold for, and [how to estimate a house value in Idaho](/guides/how-to-estimate-a-house-value-in-idaho) sets out what an assessor's value, a broker price opinion and a licensed appraisal can each tell you.",
        ],
        claims: ["cl-deed-writing-subscribed-grantee-address"],
      },
      {
        heading: "What does a title company handle for an owner selling alone?",
        body: [
          "It can hold the earnest money, search the title and run the closing. The business of title insurance in Idaho is defined to include a title insurer's or agent's handling of escrows, settlements and closings, and the Idaho Escrow Act's licensing requirements do not apply to licensed title insurance agents. When brokers are involved, money they have been told in writing to pass to a title or escrow company is not treated as entrusted to them. Idaho also bars a title policy until the insurer or its agent has searched and examined the title.",
          "The deed still has to meet Idaho's rules. It is a writing signed by the seller, or by an agent authorised in writing, showing the buyer's name and complete mailing address, and the signature must be acknowledged before a notary so the deed can be recorded in the county where the property sits. The person responsible for closing reports the sale to the IRS on Form 1099-S, and a seller who is a foreign person faces FIRPTA withholding. The full sequence is in [how a property sale closes in Idaho](/guides/how-a-property-sale-closes-in-idaho), the recording fees are in [seller closing costs in Idaho](/guides/seller-closing-costs-in-idaho), and the tax side is in [taxes when you sell a house in Idaho](/guides/taxes-when-you-sell-a-house-in-idaho).",
        ],
        claims: ["cl-title-business-includes-escrow-closing", "vb-escrow-exempt-title-agents", "vb-earnest-money-at-title-not-entrusted", "cl-title-search-before-policy", "cl-deed-writing-subscribed-grantee-address", "cl-acknowledgment-required-to-record", "cl-record-in-county-where-situated", "cl-1099s-reports-real-estate-sales", "cl-firpta-buyer-withholds-15-percent"],
      },
      {
        heading: "How do you keep closing money from being wired to a fraudster?",
        body: [
          "Check every change to payment instructions through a second channel you set up yourself. A 2018 alert from the FBI's Internet Crime Complaint Center says victims at all levels of a real estate transaction have reported email compromise schemes, and it names title companies, law firms, real estate agents, buyers and sellers. Victims most often report a spoofed email, sent or received in the name of one of those participants, telling the recipient to change the payment type or location to a fraudulent account. The Idaho Real Estate Commission warns about the same last-minute wiring instructions.",
          "The alert says the actors use information publicly available on real estate listing sites, which may include homes for sale and the progress of a sale, such as \"under contract\". It adds that they often ask for a payment planned as a check to be sent by wire instead. Its advice is to verify all requests for a change in payment type or location, to be wary of any communication that happens only by email, and to set up a second way to confirm.",
          "If money has gone to the wrong account, the alert says time is of the essence. First ask your financial institution to recall the funds. Then report the transfer to your local FBI office, and file a complaint at ic3.gov whatever the amount.",
        ],
        claims: ["fs2-ic3-real-estate-participants-targeted", "vb-irec-wire-diversion-warning", "fs2-ic3-listing-sites-and-check-to-wire", "fs2-ic3-verify-changes-second-channel", "fs2-ic3-recall-funds-and-report"],
      },
    ],
  },
  "utilities-when-you-sell-a-house-in-ada-county": {
    intro: [
      "In Meridian, Kuna and Garden City, and in Star's water and sewer district, an unpaid water or sewer bill stays with the house rather than the person who ran it up, and each describes how the account is handled at closing. Boise and Eagle publish no such rule, though a Boise sewer deferral falls due when the house is sold. Who provides the service changes at every city limit: Boise's drinking water comes from private regulated companies, Star's from a separate district, and Eagle has four providers for three services. The title company handling the sale is usually the one that requests the final bill.",
      "This page sets out what each city and district publishes. Rules and fees change; the title company handling your sale will confirm the current process.",
    ],
    sections: [
      {
        heading: "Do unpaid utility bills stay with the house in Ada County?",
        body: [
          "In four of the six cities, yes. Meridian, Kuna, Star's water and sewer district and Garden City each say in their own rules that charges attach to the property rather than the person who ran them up. Boise and Eagle do not publish that rule for an ordinary bill, though in Boise a recorded sewer deferral does fall due on a sale. The table below sets out, city by city, who provides the service, whether a balance follows the property and how the account moves at closing.",
        ],
        table: {"caption": "Water and sewer at a sale, city by city in Ada County", "columns": ["City", "Who provides water and sewer", "Does an unpaid balance follow the property?", "How the account moves at closing"], "rows": [["Boise", "Water: Veolia Water Idaho or Capitol Water Corporation (private, regulated). Sewer: City of Boise", "A Boise sewer deferral becomes due on sale unless the city agrees otherwise in writing, and is a lien until paid", "City Escrow Tool gives instant quotes; sewer deferral payoffs answered within 3 business days"], ["Meridian", "City of Meridian, for both", "Yes: debt for city services is the owner's, whoever used them", "The agency handling the sale requests a final billing from the city; the account number changes"], ["Eagle", "Water: City of Eagle or Veolia, by area. Sewer: Eagle Sewer District. Some properties on private well and septic", "Not stated by the city", "City water bills a deposit and a set-up fee on accounts being transferred"], ["Kuna", "City of Kuna, for water, sewer and trash billing", "Yes: the owner stays responsible, and the city may record a lien after 90 days", "Utility application completed at the title company before or at closing; $100.00 deposit, non-transferable"], ["Star", "Star Sewer & Water District, separate from the city", "Yes: unpaid charges are certified to the tax roll", "Title company requests a utility assessment and settles it through escrow"], ["Garden City", "City of Garden City, for water, sewer and trash", "Yes: utility debts stay with the property", "Title company gives the city the closing date; the account transfers that day"]], "note": "From each city's or district's own published rules. A provider can change its process; confirm with the title company handling the sale."},
        claims: ["meridian-utility-debt-stays-with-property", "kuna-utility-charges-lien-on-property", "star-sswd-charges-follow-property", "gardencity-utility-debt-stays-transfer-at-closing", "r2-boise-sewer-fee-deferral-due-on-sale"],
      },
      {
        heading: "Boise: private water companies, city sewer, and the sewer deferral",
        body: [
          "Boise splits water from sewer. The city does not sell drinking water: Veolia Water Idaho and Capitol Water Corporation, private companies regulated by the Idaho Public Utilities Commission, are the main suppliers, while the city runs the sewer that every Boise building must be connected to.",
          "A sewer deferral is the Boise item that can fall due at a sale. Boise City Code 10-2-8 lets the owner of an existing house spread sewer connection fees over as long as fifteen years, under an agreement the city records with the Ada County Recorder. When the house is sold, the remaining balance and interest become due in full unless the department agrees otherwise in writing. For the title company, the city's online tool returns instant escrow quotes on many residential accounts, and a deferral payoff request, accompanied by a signed Borrower's Authorization, gets an answer within 3 business days.",
          "[An empty house waiting to sell](/sell-vacant-house-idaho) may qualify for Boise's utility vacancy status, which is explained on our [vacant house page](/sell-vacant-house-idaho).",
        ],
        claims: ["boise-drinking-water-private-utilities", "boise-sewer-connection-required", "r2-boise-sewer-fee-deferral-due-on-sale", "boise-escrow-quote-and-sewer-deferral-payoff", "boise-utility-vacancy-six-months"],
      },
      {
        heading: "Meridian: the account stays with the property",
        body: [
          "In Meridian the utility account belongs to the property, not to the customer. The owner answers for any debt for city services there, whoever used them, and a sale gives the property a new account number.",
          "Whoever is handling the sale or refinance asks the city's Utility Billing office for a final billing, so the city can assess the account at the moment of transfer. A landlord selling a [Meridian rental](/sell-my-house-fast-meridian-id) therefore clears any balance a tenant left behind.",
        ],
        claims: ["meridian-utility-debt-stays-with-property", "meridian-final-utility-bill-at-ownership-transfer"],
      },
      {
        heading: "Eagle: four providers, not one",
        body: [
          "Eagle has no single utility bill. The city names Hardin Sanitation for trash and recycling across Eagle, the Eagle Sewer District for sewer, and either its own Water Department or Veolia for water, by location. Some homes still run on a private well and septic system.",
          "So the first step in an [Eagle sale](/sell-my-house-fast-eagle-id) is identifying which providers serve the house. City of Eagle Water puts a service deposit on a new customer's first statement and charges a set-up fee when an account is transferred.",
        ],
        claims: ["eagle-utilities-from-four-providers", "eagle-water-deposit-and-transfer-fee"],
      },
      {
        heading: "Kuna: the paperwork happens at the title company",
        body: [
          "Kuna's code puts the account change at the closing table. Under Kuna City Code 7-7-5, the buyer receives a utility application at the title company handling the purchase and completes it before or at closing, and the title company forwards it to the city with the deed. Every new account carries a $100.00 deposit, refundable but not transferable from seller to buyer.",
          "Responsibility stays with the owner even when the bills go to a tenant or a property manager. Once an account is more than 90 days delinquent, the city attorney may record a lien with the Ada County Recorder, so a tenant's old balance can end up recorded against a [Kuna house](/sell-my-house-fast-kuna-id).",
        ],
        claims: ["kuna-utility-application-at-title-company", "kuna-utility-deposit-100-nontransferable", "kuna-utility-charges-lien-on-property"],
      },
      {
        heading: "Star: a separate district, settled through escrow",
        body: [
          "Water and sewer in Star belong to the Star Sewer & Water District rather than the city. At a sale, the district's utility assessment tells escrow how much to collect from the buyer or hold from the seller, the seller's last bill comes out of escrow, and service stays on through the change of owner.",
          "The district's charges follow the property, so an unpaid final bill left by one owner becomes the next owner's. Idaho Code 42-3212 treats charges as delinquent 30 days after they are due, has them certified to the county tax collector by August 1, and collects them on the tax roll. The district's own transfer steps are on our [Star page](/sell-my-house-fast-star-id).",
        ],
        claims: ["star-water-sewer-separate-district", "star-sswd-transfer-through-escrow", "star-sswd-charges-follow-property"],
      },
      {
        heading: "Garden City: the account transfers on the closing date",
        body: [
          "Garden City operates its own water and sewer system and puts water, sewer and trash on one bill. Its Utility Billing Department says utility debts stay with the property. At a sale the title company tells the city who is buying and when, the city answers with any balance owed, and the account moves to the buyer on the closing date, with the seller billed up to the last day of ownership or occupancy.",
          "Renters in Garden City sign their own Renters Agreement with the city and pay a deposit, so a [Garden City rental](/sell-my-house-fast-garden-city-id) sold with a tenant in place carries an account arrangement alongside the lease.",
        ],
        claims: ["gardencity-city-water-and-sewer-system", "gardencity-utility-debt-stays-transfer-at-closing", "gardencity-renters-agreement-deposit"],
      },
      {
        heading: "Irrigation district assessments: a charge on the land, not a utility bill",
        body: [
          "An irrigation district assessment is billed by the district, not the city, and it is tied to the land. Under Idaho Code 43-701 the secretary of the district's board acts as its assessor. By August 1 each year the secretary prepares an assessment book listing all the district's land and the people who own, claim or control it. Nampa & Meridian Irrigation District bills for the water right that goes with the land rather than for water actually used, and it holds the owner ultimately responsible for payment even where a mortgage company has been paying.",
          "Idaho Code 43-706 makes district assessments a lien on the property from the first Monday in March. The lien is a first lien, ahead of any mortgage or deed of trust whether earlier or not. It stays until the assessments are paid, the property is sold for their payment, or they are cancelled under the statute. How a current or unpaid assessment is handled in a particular sale is a question for the title company or an attorney.",
          "For residential tracts of one acre or less, a district board may assess a flat rate. It may certify that assessment to the county for collection like other municipal taxes, or collect it itself. The district's own office can say which it does. These rules are written for irrigation districts. Many of the county's irrigation entities are ditch companies or lateral associations, and the statute does not speak to them.",
        ],
        claims: ["ut-idcode-43-701-assessment-book", "nmid-assessment-on-water-right-owner-liable", "ld2-irrigation-district-assessment-first-lien", "id-irrigation-flat-rate-on-county-roll", "ada-27-irrigation-entities"],
      },
      {
        heading: "When irrigation assessments fall due: two district calendars",
        body: [
          "Each district runs its own calendar, and the two largest in western Ada County publish different ones. Idaho Code 43-707 sets the default: unless a district has an earlier federal payment contract, the year's assessments become delinquent after 5 p.m. on December 20. A landowner who pays half by then has until 5 p.m. on June 20 for the rest. Nampa & Meridian Irrigation District follows that split, taking the first half or the full amount by December 20 and the second half by June 20.",
          "Settlers Irrigation District, which serves parts of West Boise, Meridian and South Eagle, publishes a different schedule. It mails assessments in January, they are due by April 15, and unpaid accounts become delinquent on June 20, when a tax lien is filed on the property. A 2% penalty is added, interest runs at 1% a month, and a redemption fee covers recording the lien's removal. By the fourth Monday of July the district files its delinquency list with the Ada County Recorder. When the full amount is paid, a redemption certificate goes to the Recorder, who removes the lien.",
          "Settlers also says land inside the district still owes the assessment even without access to irrigation water. Leaving the district by exclusion requires paying all current and past-due assessments first. Its advice to anyone buying a home is to ask about irrigation water.",
        ],
        claims: ["ut-idcode-43-707-december-and-june", "ut-nmid-first-half-december-20", "settlers-district-coverage", "ut-settlers-calendar-and-lien", "ut-settlers-delinquency-list-recorder", "ut-settlers-no-water-still-owes"],
      },
      {
        heading: "Who bills trash, city by city",
        body: [
          "Trash changes hands at each city limit too. In Boise, city utility billing bills residential sewer, trash, recycling and compost. Republic Services collects, and the city's terms list Republic as the contact for starting and stopping trash and recycling service. Meridian contracts with Republic Services for all residential trash collection, and the bill comes from the city's Utility Billing Division.",
          "Meridian's code lets an owner send the water, sewer and solid waste bill to a tenant or manager, but the owner stays primarily responsible and unpaid charges are a lien on the property. When a tenant leaves, the account goes back into the owner's name by default.",
          "Garden City makes residential trash service mandatory through the city's designated contractor and credits a utility payment to sanitation first, then sewer, then water. Kuna bills trash through its Utility Billing office, with J&M Sanitation collecting. Eagle's provider, as noted above, is Hardin Sanitation. The City of Star lists Republic Services for trash and recycling.",
        ],
        claims: ["ut-boise-city-bills-trash", "ut-boise-republic-start-stop", "ut-meridian-republic-city-bill", "ut-meridian-owner-primarily-responsible-lien", "ut-gardencity-trash-mandatory-payment-order", "kuna-city-bills-water-sewer-trash-irrigation", "eagle-utilities-from-four-providers", "ut-star-republic-trash"],
      },
      {
        heading: "Power and gas: Idaho Power and Intermountain Gas",
        body: [
          "Eagle and Star both name Idaho Power for electricity and Intermountain Gas for natural gas, and Eagle says that is the most common arrangement. Neither city provides either service itself.",
          "Neither company's pages mention a sale, a closing or a title company. The account holder arranges the change. Idaho Power's FAQ says there is no fee to stop service and that the final bill goes to the address on file. Service is disconnected on the requested date unless a new customer asks for it to be transferred into their name that day. If a landlord has a continuous service agreement on the property, service goes back into the landlord's name without interruption.",
          "Intermountain Gas takes online requests to start, stop or transfer service from registered customers, and asks anyone who needs service within two business days to call. It also offers landlords a free Continuous Service Agreement. The agreement keeps gas on in the owner's name when a tenant moves out, which the company says avoids a shut-off and damage such as winter freeze-up. Owners can remove a property from the agreement and stop its service through the company's portal.",
        ],
        claims: ["ut-eagle-idaho-power-intermountain-gas", "ut-star-republic-trash", "ut-idaho-power-stop-service", "ut-intgas-online-start-stop-transfer", "ut-intgas-continuous-service-agreement"],
      },
    ],
  },
  "how-a-property-sale-closes-in-idaho": {
    "intro": [
      "At an Idaho closing the seller signs a written deed naming the buyer and the buyer's mailing address, the signature is acknowledged before a notary so the deed can be recorded, and the deed is recorded with the recorder of the county where the property sits, which is what protects the buyer against later purchasers and mortgagees. Around that core, Idaho's title insurance statutes regulate the escrow and closing work of title companies, and federal rules decide who reports the sale to the IRS and when tax must be withheld from a foreign seller.",
      "This page describes what Idaho statutes, Ada County and the IRS say. If anything about your sale is in question, an Idaho attorney or a tax professional should look at it."
    ],
    "sections": [
      {
        "heading": "The steps of an Idaho closing, in order",
        "body": [
          "A closing moves from the title search to the payoff, the settlement statement, the signed deed, the recording and the report to the IRS, and a rule sits behind each step. First, the title company searches the title: Idaho Code 41-2708(1) bars a title policy until the insurer or its agent has searched and examined the title and decided it is insurable.",
          "Next comes the payoff. Any mortgage is paid out of the proceeds, so the closing agent asks the servicer for a payoff statement. For a loan secured by a dwelling, 12 CFR 1026.36(c)(3) requires the servicer to send an accurate one within a reasonable time and no more than seven business days after a written request, with more time allowed in listed cases such as a loan in bankruptcy or foreclosure.",
          "When the buyer is borrowing, 12 CFR 1026.19(f)(4) requires the settlement agent to give the seller the seller's side of the Closing Disclosure no later than the day of closing. The seller then signs the deed before a notary, because Idaho Code 55-805 requires a deed to be acknowledged before it can be recorded. Under 55-809 the deed counts as recorded once it is deposited with the county recorder, and the person responsible for closing reports the sale on Form 1099-S. The sections below take each step in turn.",
        ],
        "claims": [
          "cl-title-search-before-policy",
          "sk-payoff-statement-seven-business-days",
          "scc-ecfr-1026-19-seller-closing-disclosure",
          "cl-acknowledgment-required-to-record",
          "cl-deemed-recorded-on-deposit",
          "cl-1099s-reports-real-estate-sales"
        ]
      },
      {
        "heading": "What an Idaho deed has to contain",
        "body": [
          "Idaho Code 55-601 is short. A conveyance of real property \"may be made by an instrument in writing, subscribed by the party disposing of the same, or by his agent thereunto authorized by writing. The name of the grantee and his complete mailing address must appear on such instrument.\" In plain terms: it is in writing, the seller (or an agent authorised in writing) signs it, and the buyer's name and full mailing address are on it.",
          "Notice what the section does not list. The sale price is not among the elements it requires. The statute neither requires a price nor forbids one, and some deeds do recite what was paid. That silence matters later on this page, when we get to whether Idaho sale prices are public.",
          "The words in a deed carry weight of their own. Under Idaho Code 55-612, using the word \"grant\" in a conveyance of a fee simple implies two promises by the seller, \"and none other,\" unless the deed expressly says otherwise: that the seller has not already conveyed the same estate or any interest in it to someone else, and that the estate is free from encumbrances \"done, made or suffered by the grantor, or any person claiming under him.\" The next section, 55-613, defines encumbrances to include \"taxes, assessments, and all liens upon real property.\"",
          "The second promise is narrower than it sounds. It covers encumbrances the seller, or someone claiming under the seller, created or allowed, and not every problem the property has ever had. What a particular deed form promises beyond that depends on its own wording, and that is a question for the attorney or title company preparing it."
        ],
        "claims": [
          "cl-deed-writing-subscribed-grantee-address",
          "cl-grant-deed-implied-covenants",
          "cl-encumbrances-include-taxes-liens"
        ]
      },
      {
        "heading": "Why the seller signs in front of a notary",
        "body": [
          "A deed can be valid without being recorded. Idaho Code 55-815 says \"An unrecorded instrument is valid as between the parties thereto and those who have notice thereof.\" But a buyer wants the deed recorded, and recording has a gate. Under Idaho Code 55-805, \"Before an instrument may be recorded, unless it is otherwise expressly provided, its execution must be acknowledged by the person executing it,\" or proved, with the acknowledgment certified substantially as Idaho's notary law in chapter 1, title 51 prescribes. A deed acknowledged in another state or country under that place's laws is also entitled to record.",
          "Idaho's notary law sets what the notary must check. A notary taking an acknowledgment must determine, \"from personal knowledge or satisfactory evidence of the identity of the individual,\" that the person in front of them is who they claim to be and that the signature is theirs (Idaho Code 51-105). The signer must \"appear personally before the notary public\" (51-106).",
          "Personal appearance does not always mean the same room. Idaho Code 51-114A lets a remotely located individual satisfy 51-106 \"by appearing before a notary public by means of communication technology\", meaning technology that lets the notary and the signer communicate simultaneously by sight and sound, provided the Idaho notary meets the section's identity, record-confirmation and audio-visual recording conditions. The statute permits remote notarisation; whether a particular closing offers it is up to the title company or closing agent handling it."
        ],
        "claims": [
          "cl-unrecorded-valid-between-parties",
          "cl-acknowledgment-required-to-record",
          "cl-notary-acknowledgment-identity",
          "cl-notary-personal-appearance",
          "cl-remote-notarization-satisfies-appearance"
        ]
      },
      {
        "heading": "Recording is what protects the buyer against everyone else",
        "body": [
          "The deed goes to the recorder of the county where the property is, not the city: Idaho Code 55-808 requires instruments to be recorded \"by the county recorder of the county in which the real property affected thereby is situated.\" For a property anywhere in Ada County, whether in Boise, Meridian, Eagle, Kuna, Star, Garden City or on unincorporated land, that is the Ada County Recorder, which maintains all documents related to property ownership in the county.",
          "Under 55-809, an acknowledged instrument \"is deemed to be recorded when\" it is deposited in the recorder's office with the proper officer for record. From the time it is filed, 55-811 makes a recorded conveyance \"constructive notice of the contents thereof to subsequent purchasers and mortgag(e)es\" (the compiler's text, odd spelling included).",
          "The reason the order matters is in 55-606 and 55-812. A conveyance is conclusive against the seller and everyone later claiming under the seller, \"except a purchaser or encumbrancer, who in good faith, and for a valuable consideration, acquires a title or lien by an instrument or valid judgment lien that is first duly recorded.\" And 55-812 makes an unrecorded conveyance (other than a lease of one year or less) void against a later good-faith purchaser or mortgagee for value whose own conveyance is recorded first. Whether any particular person counts as a good-faith purchaser is a fact question for counsel; the mechanism is what the statutes describe.",
          "What recording costs is set out in [seller closing costs in Idaho](/guides/seller-closing-costs-in-idaho). Redacting personal identifying information such as Social Security numbers before recording is the submitter's responsibility, not the Recorder's."
        ],
        "claims": [
          "cl-record-in-county-where-situated",
          "ada-recorder-maintains-ownership-documents",
          "cl-deemed-recorded-on-deposit",
          "cl-recorded-conveyance-constructive-notice",
          "cl-bona-fide-purchaser-first-recorded",
          "id-recording-act-lease-one-year-carveout",
          "ada-recorder-pii-redaction-is-submitter-duty"
        ]
      },
      {
        "heading": "Will my sale price become public?",
        "body": [
          "Idaho's recorded documents are open. Idaho Code 31-2419 requires that \"All books of record, maps, charts, surveys and other papers on file in the recorder's office, must, during office hours, be open for the inspection of any person who may desire to inspect them, and may be inspected without charge.\" Ada County cites the same section for its statement that recorded documents are open for public inspection.",
          "The price is the part that need not be there. The deed statute does not require one, so a recorded deed shows who bought without having to show what they paid. What that means when you need a value is in [how to estimate a house value in Idaho](/guides/how-to-estimate-a-house-value-in-idaho).",
          "One Ada County detail limits who sees the deed itself. The Recorder currently blocks deeds, among other document types, from viewing or downloading online, and asks that copy requests go to the office directly. The deeds remain public records and only the online view is restricted. The county calls that restriction current, so it can change."
        ],
        "claims": [
          "cl-recorder-records-open-without-charge",
          "ada-recorder-maintains-ownership-documents",
          "cl-deed-writing-subscribed-grantee-address",
          "cl-ada-deeds-blocked-online"
        ]
      },
      {
        "heading": "Who handles the money and the paperwork",
        "body": [
          "Idaho regulates a title company's closing work as part of the business of title insurance. Idaho Code 41-2704 applies the title insurance chapter to title insurers, title agents and everyone in the business, and defines that business to include a title insurer's or agent's \"handling of escrows, settlements or closing incident to any contract or policy of title insurance.\" Idaho's separate Escrow Act does not apply to title insurance companies with a valid certificate of authority or to title insurance agents \"having a valid license as a title insurance agent, issued by the Idaho department of insurance\" (Idaho Code 30-905). The same section also exempts, among others, Idaho attorneys performing professional duties (unless running a separate escrow business) and real estate licensees acting in the course of sales they handle.",
          "Escrow officers are covered by statute too. Under 41-2711 an escrow officer is an officer or employee of a title agent whose duties include \"handling escrows, settlements, closings, and funds related thereto.\" Each title agent must file its escrow officers' names with the Director of Insurance and carry a corporate surety bond of at least $10,000 per county, rising by $10,000 for each additional escrow officer in the county, to a maximum of $50,000 per agent regardless of how many counties or officers. That cap is per agent, not per transaction.",
          "Idaho also allows a title insurer to sell closing or settlement protection, under 41-2714, against a licensed title agent's theft or misappropriation of closing funds or failure to follow agreed written closing instructions. The rate may not exceed $25.00, and nobody is required to buy it. Read the list of who may receive it carefully: the statute names \"a buyer, borrower or lender.\" It does not name the seller."
        ],
        "claims": [
          "cl-title-business-includes-escrow-closing",
          "cl-escrow-act-exempts-title-companies",
          "cl-escrow-officer-bond",
          "cl-closing-protection-buyer-lender"
        ]
      },
      {
        "heading": "What Idaho requires before a title policy is issued",
        "body": [
          "Title insurance on Idaho real property cannot be issued, under Idaho Code 41-2708(1), \"unless and until the title insurer or its agent\" owns or leases tract indexes and abstract records for the county where the property is, and \"Has caused to be made a search and examination of the title and a determination of insurability of title in accordance with sound title underwriting practices.\" The statute requires a search and an underwriting decision. It does not promise that a search finds everything, and the policy itself, not this page, sets out what is covered. What the policy costs, and how Idaho regulates its price, is in [seller closing costs in Idaho](/guides/seller-closing-costs-in-idaho)."
        ],
        "claims": [
          "cl-title-search-before-policy"
        ]
      },
      {
        "heading": "Why the closing agent asks for your Social Security number",
        "body": [
          "The IRS instructions are direct: \"File Form 1099-S, Proceeds From Real Estate Transactions, to report the sale or exchange of real estate.\" The person who files it is \"the person responsible for closing the transaction,\" and where a Closing Disclosure or other settlement statement lists a settlement agent, that is the person listed. The instructions also allow a written agreement at or before closing designating who files.",
          "To file, the closing agent needs the seller's taxpayer identification number. The instructions say \"You must request the transferor's TIN no later than the time of closing,\" and the seller \"is required to furnish their complete, non-truncated TIN and to certify that the TIN is correct.\"",
          "There is a reporting exception for some home sales. A filer does not have to report the sale of a residence for $250,000 or less ($500,000 if the certification includes an assurance that the seller is married) if it receives an acceptable written certification, signed by each seller under penalties of perjury, that the home is the seller's principal residence and the full gain is excludable under section 121, with the further assurances the instructions list. Without the certification, the instructions say, \"you must file and furnish Form 1099-S.\" This is an exception to reporting, not a statement about whether any tax is owed; that is a question for a tax professional."
        ],
        "claims": [
          "cl-1099s-reports-real-estate-sales",
          "cl-1099s-tin-requested-at-closing",
          "cl-1099s-principal-residence-certification"
        ]
      },
      {
        "heading": "If the seller is a foreign person: FIRPTA withholding",
        "body": [
          "Under the Foreign Investment in Real Property Tax Act, as the IRS describes it, a disposition of U.S. real property by a foreign person is subject to income tax withholding. Buyers, certain purchasers' agents and settlement officers \"are required to withhold 15% (10% for dispositions before Feb. 17, 2016) of the amount realized on the disposition.\" In most cases the buyer is the withholding agent, must find out whether the seller is a foreign person, and \"may be held liable for the tax\" if it fails to withhold. The IRS lists exceptions and reduced-rate rules; 15% is the general rate, not the answer for every sale.",
          "That is why a seller may be asked for a certification at closing. Among the IRS's listed exceptions is a seller's certification, under penalties of perjury, \"that the transferor is not a foreign person,\" containing the seller's name, U.S. taxpayer identification number and home address. The seller can give it to a qualified substitute, which includes \"the person (including any attorney or title company) responsible for closing the transaction, other than the transferor's agent.\" The certification is not effective if the buyer or substitute knows it is false. Whether you are a foreign person for these rules is a tax question this page cannot answer."
        ],
        "claims": [
          "cl-firpta-buyer-withholds-15-percent",
          "cl-firpta-non-foreign-certification"
        ]
      },
      {
        "heading": "Who runs the closing on a sale to us",
        "body": [
          "A local title company does, working under the statutes on this page from the title search to the recorded deed and the Form 1099-S, on the closing date you choose.",
          "These steps are the same in a direct sale. If the property is ready for the market and you have time, an agent's listing will often bring more, and the deed, notary and recording rules above apply the same way. If you may count as a foreign person under FIRPTA, or an estate or a title question sits behind the sale, have an Idaho attorney or a tax professional look at the paperwork before closing day."
        ]
      }
    ]
  },

  "selling-a-house-with-a-well-or-septic-in-ada-county": {
    "intro": [
      "In Ada County a septic system is a Central District Health matter: the district issues septic permits under the state's DEQ rules and can help with existing permit records, and it offers a mortgage survey of the well and septic that, in its words, a lender often requests before a sale. The well itself is an Idaho Department of Water Resources matter: drillers must file a report that becomes a public record, and if the property carries a water right on IDWR's books, Idaho Code 42-248 requires notice of a change in ownership within 120 days.",
      "This page describes what those agencies and statutes say. It is not legal advice and it is not applied to your property. If a water right, an easement or a failing system is part of your sale, an Idaho attorney, and the agency that holds the record, should look at it."
    ],
    "sections": [
      {
        "heading": "Septic in Ada County belongs to Central District Health",
        "body": [
          "Central District Health's Environmental Health Division permits septic systems, reviews land development applications and verifies the location of shallow injection wells across Ada, Boise, Elmore and Valley counties. It is a public health district, not a city or county building department, so a septic question goes to CDH rather than to a city permit counter.",
          "The rules CDH applies are the state's. Idaho's Individual/Subsurface Sewage Disposal Rules, IDAPA 58.01.03, are written by the Department of Environmental Quality, and DEQ says Idaho's seven public health districts administer them under a memorandum of understanding, conducting site evaluations, issuing permits, inspecting installations, and helping with property-specific questions about existing systems and permit records.",
          "Whether a property is on septic at all can turn on which side of a city limit it sits. Inside Boise, residential and commercial buildings must [connect to the Boise sewer](/sell-my-house-fast-boise-id) system. Our [Ada County page](/sell-my-house-fast-ada-county) covers the county as a whole; the point here is only that a rule for one city does not travel to the parcel next door."
        ],
        "claims": [
          "ada-septic-authority-cdh",
          "ws-deq-health-districts-administer-septic-rules",
          "boise-sewer-connection-required"
        ]
      },
      {
        "heading": "How do I find the septic permit for my property?",
        "body": [
          "Start with the health district. DEQ lists permit status and existing permit records among the things a district can help with, and tells owners to contact the district for the county where the property is located. CDH takes public records requests through a form on its About page and asks that you be specific about the documents you want. The property address, the parcel number and the legal description are the obvious things to include.",
          "Two cautions. CDH's own pages do not say what a septic file contains or how long a request takes, so expect neither to be predictable. And not every system will have a tidy file; that is a reason to gather what you hold yourself.",
          "DEQ's homeowner guide, which CDH still links as its guide for homeowners, says a tank's location can be found from plot plans, septic inspection records, architectural or landscape drawings, or the house plumbing, and it advises keeping a permanent record of maintenance, repairs, sludge and scum levels, pumping, drainfield condition and backups. CDH's own mortgage survey asks for the pumping receipt when a tank has been or will be pumped, so receipts are worth keeping with the deed."
        ],
        "claims": [
          "ws-deq-health-districts-administer-septic-rules",
          "ws-cdh-public-records-request",
          "ws-deq-guide-keep-septic-records",
          "ws-cdh-mortgage-survey-requirements"
        ]
      },
      {
        "heading": "What the septic rule asks of an owner",
        "body": [
          "The septic rule is written around ownership, not around the moment of sale. Its duties sit with whoever owns the land, and they pass to the next owner with it. Whether anything more applies to a particular property at sale, such as a lender’s request or a condition on the permit, is worth asking Central District Health directly.",
          "Under IDAPA 58.01.03 every owner of real property is jointly and individually responsible for storing, treating and disposing of the wastewater generated on it. With listed exceptions, no one may modify, repair, expand or install a system without a valid installation permit. A failing system, which the rule defines to include one that will not accept wastewater or that discharges it into waters or onto the ground surface, must be permitted and repaired by its owner as soon as practical after the owner becomes aware of the failure, or as directed with proper notice.",
          "One more provision matters at a sale. The rule allows a permit to carry operation, maintenance and monitoring conditions, and those conditions are perpetual unless the system is removed, abandoned or replaced, or the permit is amended or revoked. If your system's permit carries conditions, they are part of what a buyer is taking on, which is one more reason to get the permit itself rather than rely on memory.",
          "Separately, DEQ advises that anyone planning to install a new system have a site evaluation done by the health district and a licensed installer before buying the land. That is advice to a buyer of unbuilt ground, not a rule about selling a house with a working system."
        ],
        "claims": [
          "ws-idapa-owner-responsible-wastewater",
          "ws-idapa-permit-required-to-repair",
          "ws-idapa-failing-system-must-be-repaired",
          "ws-idapa-om-requirements-perpetual",
          "ws-deq-site-evaluation-before-purchase"
        ]
      },
      {
        "heading": "What a CDH mortgage survey is",
        "body": [
          "CDH describes a mortgage survey as something a lender often requests, to locate a well or septic system and check the water and sewage systems before a property sale. It is CDH's service, offered alongside its drinking water testing; CDH does not say any particular loan requires it, and neither do we.",
          "CDH's information sheet asks for a complete, signed application with the legal description and county parcel number, and a plot plan drawn on the application showing the septic tank, the drainfield and every domestic well in relation to the house. If the tank has been or will be pumped, CDH wants the pumping receipt. The inspector must be able to reach the whole drainfield, the tank and the well head. CDH says results are available three to five days after the sample is taken.",
          "On CDH's July 2026 schedule, a survey costs $178 for the septic only, and $178 plus a $20 lab fee for the well only or for the well and septic together; a revisit is $178 plus the lab fee. CDH resets its fees, so check the current schedule before you budget."
        ],
        "claims": [
          "ws-cdh-mortgage-survey-lender-request",
          "ws-cdh-mortgage-survey-requirements",
          "ws-cdh-mortgage-survey-fees-july-2026"
        ]
      },
      {
        "heading": "The well's own paperwork lives at IDWR",
        "body": [
          "Idaho Code 42-238 requires every well driller, including for domestic wells, to complete a well driller's report and deposit it with the Idaho Department of Water Resources within 30 days after the well is completed. The reports become a permanent record available for public use. Before any well is built or its construction changed, Idaho Code 42-235 requires the driller or owner to get a drilling permit from IDWR. The permit fee for a domestic well is $75.",
          "IDWR's Well Construction Search is where those reports can be read. IDWR says the database holds most driller's reports from July 1987 onward, so an older well may not appear. Since 1997 IDWR has assigned each well a tag number, printed on a metal plate fixed to the casing above ground, and the tag is the most effective way to search; the township, range and section, the well's address, or the name of whoever owned the well when it was drilled also work. Because the report is public, finding it before you list costs nothing but time.",
          "Water quality is a separate question, and CDH puts it on the owner: in Idaho, it says, private well owners are responsible for ensuring their water is safe to drink, and it recommends testing well water once a year for bacteria and nitrates. CDH also says private water can be required to be tested for a house sale if the lender or buyer requires it. So whether a test happens in your sale depends on the buyer and the financing, not on a rule that applies to every sale."
        ],
        "claims": [
          "ws-well-driller-report-public-record",
          "ws-well-drilling-permit-42-235",
          "ws-idwr-well-construction-search",
          "ws-cdh-well-owner-responsible-testing"
        ]
      },
      {
        "heading": "A domestic well usually works without a water-right permit, within limits",
        "body": [
          "Idaho Code 42-227 says that drilling a well and withdrawing water for domestic purposes, as Idaho Code 42-111 defines them, is not subject to the water-right permit process, and that rights to groundwater for those purposes may be acquired by withdrawal and use. The exception is narrow: certain new diversions within subdivisions in regulated groundwater areas need a permit. Domestic wells remain subject to inspection by IDWR and DEQ.",
          "The definition sets the limits. Domestic use covers homes, livestock and related uses including irrigation of up to half an acre, if total use does not exceed 13,000 gallons per day, or any other use not exceeding 2.8 acre-feet a year. It excludes apartments, condominiums and similar multiple-dwelling developments, subdivisions, and commercial establishments unless they fit within that smaller volume limit. For a larger lot watered from the house well, the half-acre figure is the one to read closely.",
          "This law has moved. IDWR reports that the 2025 Legislature revised the domestic-use, shared-well and subdivision statutes and that a further bill, signed February 17, 2026, took effect that day. Anything you read about the domestic exemption from before then may be out of date."
        ],
        "claims": [
          "ws-domestic-well-exempt-42-227",
          "id-domestic-water-13000-gpd",
          "id-domestic-water-exclusions",
          "ws-domestic-exemption-revised-2026"
        ]
      },
      {
        "heading": "Does a water right have to be updated when the property sells?",
        "body": [
          "If the property has a water right on record, yes. Idaho Code 42-248 requires anyone owning or claiming a water right represented by a court decree, a claim filed with IDWR, or an IDWR permit or license to notify IDWR of any change in ownership of any part of the right within 120 days, using IDWR's forms. The notice needs a $25 fee per right, or $100 per right if the right is being divided, with no fee for a claim still pending in an adjudication, and it must come with deeds, decrees or other evidence of the conveyance. IDWR updating its records is not, the statute says, a determination of who owns the right.",
          "Whether there is such a record is a fact about your parcel, and the answer is in IDWR's Water Right and Adjudication Search, not in an assumption. IDWR explains that a 1978 statute required holders of beneficial-use rights to record them, other than rights used solely for domestic purposes, so a house well may or may not have a record on file.",
          "IDWR also says a landowner may have acquired a water right with the land if water was used there before, the prior owner did not reserve the right in the deed, and the right was not forfeited by five or more years of non-use. It tells buyers to make sure they are listed as the current owner with a correct address. If your deed should reserve or convey a right, or a right is to be split, that is a question for an attorney before closing."
        ],
        "claims": [
          "ws-water-right-ownership-notice-120-days",
          "ws-water-right-notice-fee-and-evidence",
          "ws-idwr-1978-claims-excluded-domestic",
          "ws-idwr-water-right-may-pass-with-land"
        ]
      },
      {
        "heading": "Irrigation water and laterals are a separate system",
        "body": [
          "Surface irrigation water is a different system again, delivered by a different set of entities. Ada County's own irrigation districts map identifies 27 of them: irrigation districts, ditch companies, lateral associations, water companies and a drainage district, plus the Boise Project Board of Control as operating agent for five districts. The map shows which entities exist, not which one serves a given address.",
          "If a canal or lateral crosses the lot, two statutes are worth knowing. Idaho Code 42-1204 says the easements and rights-of-way of irrigation districts, lateral ditch associations and similar entities cannot be acquired by adverse possession, and no one may block their personnel's access. Idaho Code 42-1205 bars encroachments onto those easements, such as fences, gates, structures, landscaping, trees and more, without the entity's written permission, which may not be unreasonably withheld. An unpermitted encroachment that unreasonably or materially interferes must, on the entity's request, be removed or modified at the expense of whoever caused or permitted it. Both sections were renumbered in 2026, so older documents cite them as 42-1208 and 42-1209.",
          "All of this meets the seller's disclosure form, which must let the seller disclose the source of the water supply and the nature of the sewer system. Our [disclosure guide](/guides/idaho-seller-disclosure-when-selling-as-is) covers when the form applies, and the [land and acreage guide](/guides/selling-land-or-acreage-in-ada-county) covers irrigation on larger parcels."
        ],
        "claims": [
          "ada-27-irrigation-entities",
          "boise-project-five-districts",
          "ws-irrigation-easements-no-adverse-possession",
          "ws-irrigation-encroachment-written-permission",
          "id-disclosure-form-covers-water-sewer-structure"
        ]
      },
      {
        "heading": "When a direct sale fits a house on a well and septic",
        "body": [
          "A direct sale fits a seller who would rather not schedule a CDH mortgage survey, chase a septic file or line up repairs to a failing system before selling. If the property is bare acreage rather than a house, [selling land in Ada County](/sell-land-idaho) covers that sale.",
          "If your well tests clean, your septic file is in order and the house shows well, listing with an agent may reach more buyers, and that may serve you better. A direct sale does not change the rules on this page either: a failing system's repair duty, a water right's ownership notice and the disclosure form are set by statute and rule, whoever the buyer is."
        ],
        "claims": []
      }
    ]
  },

  "idaho-property-taxes-when-you-sell": {
    "intro": [
      "Idaho values a house as of January 1 each year, and the tax on it is a first and prior lien on the property itself, discharged only by payment or cancellation. That year's bill is not mailed until late November and is due by December 20, or in halves by December 20 and June 20. A sale does not move the homeowner's exemption to the buyer, who has to apply for it, and a sale ends any state property tax deferral on the house.",
      "This page describes what the Idaho Code and Ada County's Assessor and Treasurer say. It is not legal or tax advice, and it does not apply any of this to your sale. How a year's taxes are split between buyer and seller is set by the purchase contract, not by the statutes on this page. The closing-statement side of that split is in [seller closing costs in Idaho](/guides/seller-closing-costs-in-idaho), and your title company or an Idaho attorney can speak to your own closing."
    ],
    "sections": [
      {
        "heading": "Idaho taxes the house as of January 1, and the lien stays on the property",
        "body": [
          "Idaho Code 63-205 requires all taxable property to be assessed every year at market value for assessment purposes as of 12:01 a.m. on January 1 of the year the taxes are levied. The Ada County Assessor puts it plainly: the assessor does not set a value, but estimates what a typical buyer would reasonably pay for the property on January 1. The Assessor also gives January 1 as the lien date for real property.",
          "The lien itself comes from Idaho Code 63-206. Property taxes levied on real property are \"a first and prior lien upon the real property assessed therefor\", and they \"shall only be discharged by the payment or cancellation of the property taxes\". The same section makes property tax liens perpetual and continuous. The statute attaches the lien to the real property and names payment or cancellation as the only ways it is discharged. A change of owner is not on that list.",
          "One detail is easy to get wrong. Section 63-205 sets the assessment date, not the lien date. The January 1 attachment wording in 63-206 appears in the subsection on personal and operating property. For a house, the January 1 lien date in Ada County comes from the Assessor's own statement. Income tax on the sale itself is a different subject, covered in [taxes when you sell a house in Idaho](/guides/taxes-when-you-sell-a-house-in-idaho)."
        ],
        "claims": [
          "pt-assessment-as-of-jan-1",
          "ada-assessor-does-not-set-value",
          "pt-ada-lien-date-jan-1",
          "ln-property-tax-first-lien-perpetual"
        ]
      },
      {
        "heading": "When are Idaho property taxes due, and what if the bill has not come yet?",
        "body": [
          "Under Idaho Code 63-903, property taxes are due in full by December 20 of the year they are levied. They may instead be paid in two halves: the first by December 20, with a grace period to June 20 for the second half, but only if the first half is paid in full. If the first half is not fully paid by December 20, or the second by June 20, the statute says late charges and interest are assessed. The Ada County Treasurer describes the charge on a missed December installment as 2%, plus interest at 1% per month from the following January 1.",
          "The timing matters in a sale. The Treasurer explains that values assessed on January 1 are used for taxes billed in November and due in December, and that primary-roll bills are mailed by the fourth Monday in November. So a sale that closes in, say, August closes before that year's bill exists. The December and June payments for the year still fall due on the same dates whoever owns the house.",
          "Arrears behave differently from the current year. The Treasurer applies payments to the oldest tax balance first, so a payment meant for this year can go to an older delinquency instead. Unpaid Idaho property taxes also run on a much longer clock than a mortgage foreclosure. A tax deed cannot issue until three years after the delinquency, and our [foreclosure and tax delinquency guide](/guides/idaho-foreclosure-vs-property-tax-delinquency) explains that clock in full. The Ada County Treasurer is the county's tax collector for every taxing district, cities and schools included, so a question about what is owed on a parcel goes to the Treasurer."
        ],
        "claims": [
          "pt-taxes-due-dec-20-two-halves",
          "pt-late-charges-if-half-unpaid",
          "pt-ada-late-charge-and-interest-rates",
          "pt-ada-billed-november-due-december",
          "id-tax-deed-three-year-delinquency",
          "ada-treasurer-ex-officio-tax-collector"
        ]
      },
      {
        "heading": "The homeowner's exemption belongs to the owner who lives there, not to the house",
        "body": [
          "Idaho Code 63-602G exempts from property tax the lesser of the first $125,000 of a homestead's market value for assessment purposes, or 50% of that value. For tax purposes a homestead is the owner-occupied primary dwelling plus no more than one acre of the land around it. The Ada County Assessor gives the same 50%-up-to-$125,000 figure. This is the property-tax exemption; the creditor homestead in Idaho Code 55-1003 is a different law, covered in [Idaho's homestead exemption from creditors](/guides/idaho-homestead-exemption-from-creditors).",
          "House Bill 843 (2026 chapter 236) amended 63-602G. It declared an emergency and took effect \"retroactively to January 1, 2026\", so the text quoted here is the law in force for the 2026 tax year.",
          "The exemption does not pass to a buyer. Under 63-602G an owner applies only once as long as they still occupy the same homestead. The Ada County Assessor says that once approved the exemption is permanent as long as one owns and occupies the property, and that \"if the property is sold, the new owner must file an application\". To get it for a given tax year, a buyer has to own and occupy the home and file by the close of business on the last county business day in December. The Treasurer notes that the tax bill shows whether a parcel has the exemption, and so does the Assessor's website."
        ],
        "claims": [
          "pt-homestead-exemption-cap-in-force-2026",
          "id-homestead-one-acre-limit",
          "pt-h0843-retroactive-jan-1-2026",
          "pt-homestead-apply-once-conditions",
          "pt-ada-new-owner-must-apply",
          "ada-homeowners-exemption-deadline",
          "pt-ada-faq-bill-shows-exemption"
        ]
      },
      {
        "heading": "Since 2026 the exemption is no longer prorated, and a second claim has consequences",
        "body": [
          "Until 2026, 63-602G contained a day-count proration: when a property's eligibility changed during the year, its taxes were prorated by the days spent in each status. House Bill 843 removed that, retroactively to January 1, 2026. The section now says the full exemption is in effect as of January 1 of the tax year in which a complete application is submitted and approved, and that \"the exemption allowed by this section shall not be prorated\". The sponsor's statement of purpose describes the change in the same terms. Material written before 2026 that describes a day-by-day exemption for the year of a sale is out of date.",
          "This is a rule about the exemption, not about the bill. It does not say which party to a sale pays which part of the year's taxes. That is still a term of the purchase contract.",
          "Sellers who move into another home before the old one sells should read one more provision. The statute lets a taxpayer claim the exemption after January 1 on a property that does not already have it. If that taxpayer is still receiving an exemption on a separate property from a prior year, the exemption on the separate property is removed the following tax year. Separately, a taxpayer first found to have claimed more than one homestead exemption owes a penalty equal to the recovered tax, on top of the recovery itself, and a further violation within seven years is a misdemeanor. The Assessor's office applies these rules, and it is the place to ask how they work for your two addresses."
        ],
        "claims": [
          "pt-homestead-exemption-not-prorated",
          "pt-h0843-retroactive-jan-1-2026",
          "pt-h0843-sop-removes-proration",
          "pt-homestead-new-claim-removes-old",
          "pt-homestead-double-claim-penalty"
        ]
      },
      {
        "heading": "The property tax reduction is personal, and it covers one year",
        "body": [
          "Idaho's property tax reduction, often called the circuit breaker, is a separate program from the exemption. A claimant must have applied for the homeowner's exemption and must own the homestead on January 1 or before April 15 of the first claim year. On January 1 they must also fall within a listed group, such as being 65 or older, a widow or widower, blind, or disabled as the statute defines it. Under Idaho Code 63-705 the reduction is at most $1,500, or the actual tax if less, at the lowest income level, falling to $250 at the highest. If the home's current assessed value exceeds the greater of $400,000 or 200% of the county median for exempt homes, the owner is referred to the property tax deferral program instead. That rule has an exception for veterans rated 100% disabled.",
          "Three features matter in a sale. The reduction is allowed \"for the current year only\" and is based on that year's assessed value and levy, and the Ada County Assessor says applicants must apply every year, between January 1 and April 15. Under 63-702, an owner qualifies by occupying the home after January 1 but before April 15, and must not have claimed another reduction for the same year. There is a narrow exception for some disabled veterans who move later in the year. And the right to claim is \"personal to the claimant\" and does not survive the claimant's death, except that a timely claim filed before death is allowed to the personal representative, the heirs or the trust or entity that owns the property.",
          "The homeowner's exemption has its own rule on death. A homestead that qualified the previous year keeps the exemption through the year of the owner's death and the following tax year, provided it stays part of the owner's estate. After that the new owner must reapply. Our [inherited-house guide](/guides/selling-an-inherited-house-in-idaho) covers the estate side of that sale."
        ],
        "claims": [
          "pt-circuit-breaker-claimant-categories",
          "pt-circuit-breaker-max-and-value-threshold",
          "pt-circuit-breaker-current-year-only",
          "pt-ada-circuit-breaker-apply-each-year",
          "pt-circuit-breaker-occupancy-window",
          "pt-circuit-breaker-personal-to-claimant",
          "pt-homestead-death-carryover"
        ]
      },
      {
        "heading": "A sale ends a property tax deferral, and the deferred tax comes due",
        "body": [
          "Idaho's Property Tax Deferral Act lets a qualified owner put off paying property tax. The deferred amount does not go away. It accrues interest and remains a lien on the property under 63-206, and the State Tax Commission records a notice of that lien with the county recorder. Unlike the ordinary tax lien, the deferral lien is not first and prior. Its priority runs from the date it was filed.",
          "Idaho Code 63-718 lists what ends a deferral. One is \"a sale or other transfer of title to the property or any part of the property\", with an exception for a transfer to the surviving spouse of a deceased qualified claimant. Others are the death of the last qualified claimant and the property ceasing to qualify for the homeowner's exemption. Once a deferral ends, any unpaid deferred tax and interest must be paid to the State Tax Commission within 180 days. An owner with a deferral on record can ask the State Tax Commission for the balance well before closing."
        ],
        "claims": [
          "pt-deferral-recorded-lien",
          "pt-deferral-ends-on-sale-180-days"
        ]
      },
      {
        "heading": "Assessment notices arrive in June, and appeals are due the same month",
        "body": [
          "Idaho Code 63-308 requires the valuation assessment notice to be mailed or delivered by the first Monday in June, to the taxpayer's last known address. It must state the current year's market value for assessment purposes and the right to appeal to the county board of equalization. It must also give the previous two years' values and the taxes charged by each taxing district. The Ada County Assessor says owners can view and download their notices from its online property records, and that the appraiser will consider any market evidence an owner submits.",
          "Under Idaho Code 63-501A, an appeal of an assessment on the property roll must be filed in writing by the end of the county's normal business hours on the fourth Monday of June, and the board may consider an appeal only if it is filed on time. In Ada County the Assessor says completed forms go to the Commissioner's Office by 5:00 p.m. that day. The appeal \"will only address the market value of your property\" and \"is not a forum to protest property taxes\". Under 63-502 the taxpayer carries the burden of showing the assessor's determination is wrong, and a preponderance of the evidence is enough.",
          "For a seller, the June calendar is mainly a way to know what the coming bill rests on. If a sale closes before the deadline, whether the seller or the buyer should pursue an appeal is a question for an attorney, not something this page can answer. The Assessor also keeps the county's parcel, ownership and boundary records."
        ],
        "claims": [
          "pt-assessment-notice-first-monday-june",
          "pt-ada-notices-online",
          "pt-appeal-deadline-fourth-monday-june",
          "pt-ada-appeal-filed-with-commissioners",
          "pt-boe-burden-preponderance",
          "ada-assessor-maintains-parcel-gis"
        ]
      },
      {
        "heading": "Timing a sale around the December and June tax dates",
        "body": [
          "The closing date fixes which tax balances the title company works from. An owner with a deferral on record owes the deferred tax and interest to the State Tax Commission within 180 days of the sale. An owner who missed a December installment pays a 2% late charge and interest at 1% a month from the following January 1 until it is paid. Ask the Commission or the Treasurer for those balances before you pick a date.",
          "If nothing on the tax side is pressing and the house is ready for buyers, a listing with an agent is likely to net more, and every rule on this page applies the same way to that sale. The case for a direct sale is a deferral payoff or a tax arrears figure that needs a fixed date, or a house that needs work before it could be listed. Ours closes through a local title company on the date you pick, with our own capital and in any condition."
        ],
        "claims": [
          "pt-deferral-ends-on-sale-180-days",
          "pt-ada-late-charge-and-interest-rates"
        ]
      }
    ]
  },

  "how-to-avoid-foreclosure-in-idaho": {
    "intro": [
      "An Idaho homeowner who is behind on the mortgage has a set of options that open in a rough order, and most of them run through the mortgage servicer: a repayment plan, forbearance, a loan modification, or paying the past-due amount to reinstate the loan. Idaho Code 45-1506(12) allows the default to be cured at any time within 115 days of the recording of the notice of default, and a federal rule generally bars a servicer from making the first foreclosure notice or filing on a principal residence until the loan is more than 120 days delinquent. Refinancing, a sale, a short sale, a deed in lieu and bankruptcy are the other routes, and a HUD-approved housing counselor will go through all of them free of charge.",
      "This page describes what Idaho Code, federal servicing rules and federal agencies say, quoted from the official sources. It is not legal or tax advice and it is not applied to your loan. We are a property buyer. We cannot stop a foreclosure, negotiate with your lender or promise an outcome. An Idaho attorney and a HUD-approved housing counselor are the people to ask about your own situation."
    ],
    "sections": [
      {
        "heading": "Call the servicer first, before a payment is missed if you can",
        "body": [
          "The Consumer Financial Protection Bureau's advice is direct: \"If you can't pay your mortgage or are worried about missing a mortgage payment, call your mortgage servicer right away.\" It adds that you should also contact a HUD-approved housing counseling agency.",
          "The CFPB says the servicer's number is on the monthly statement, in the coupon book or on the servicer's website. It says to be ready to explain why you cannot pay, whether the problem is temporary or permanent, and the details of your income, expenses and other assets, and to fill out a mortgage assistance application if the servicer gives you one.",
          "The servicer has duties of its own. Under 12 CFR 1024.39, a servicer must make good faith efforts to establish live contact with a delinquent borrower no later than the 36th day of delinquency, and must then tell the borrower about loss mitigation options, if appropriate. No later than the 45th day it must send a written notice that encourages the borrower to make contact, gives the servicer's telephone number and mailing address, and gives the website and toll-free number for finding a housing counselor.",
          "These federal procedures have limits. Under 12 CFR 1024.30 they apply only to a loan secured by the borrower's principal residence, and small servicers, reverse mortgages and certain other lenders are largely outside them. Bankruptcy is a separate route with its own rules, described in [bankruptcy and foreclosure in Idaho](/guides/bankruptcy-and-foreclosure-in-idaho)."
        ],
        "claims": [
          "af-cfpb-call-servicer-right-away",
          "af-cfpb-what-to-tell-servicer",
          "af-regx-live-contact-36-days",
          "af-regx-written-notice-45-days",
          "af-regx-scope"
        ]
      },
      {
        "heading": "What the federal 120-day rule and a complete application do",
        "body": [
          "12 CFR 1024.41(f)(1) says a servicer may not make the first notice or filing required for a judicial or non-judicial foreclosure unless the loan is more than 120 days delinquent. The rule lists two exceptions: a foreclosure based on a due-on-sale clause, and a servicer joining another lienholder's foreclosure. Small servicers are subject to this 120-day rule as well.",
          "The same section sets a timetable for a loss mitigation application. If the servicer receives an application 45 days or more before a foreclosure sale, it must tell the borrower in writing within 5 days, not counting weekends and legal public holidays, whether the application is complete and what is still missing. If it receives a complete application more than 37 days before a foreclosure sale, it must evaluate the borrower for all available options within 30 days and say in writing which, if any, it will offer.",
          "A complete application also restricts the foreclosure itself. If it is submitted before the first foreclosure notice or filing, the servicer may not make that filing unless the borrower has been found ineligible and any appeal is finished or unavailable, the borrower rejects every option offered, or the borrower fails to perform under an agreement. If it is submitted after the foreclosure has started but more than 37 days before a foreclosure sale, the servicer may not conduct the sale, subject to the same three exceptions.",
          "Where a complete application was received 90 days or more before a foreclosure sale, the borrower may appeal a denial of a loan modification. The borrower has 14 days to appeal, different personnel must review it, and the servicer must answer within 30 days. That answer cannot be appealed again.",
          "Two cautions belong with all of this. The rule states that nothing in it \"imposes a duty on a servicer to provide any borrower with any specific loss mitigation option.\" Every protection above also depends on the application being complete and on how many days remain before a sale."
        ],
        "claims": [
          "af-regx-120-day-prefiling",
          "af-regx-small-servicer",
          "af-regx-acknowledgment-5-days",
          "af-regx-evaluation-30-days",
          "af-regx-application-before-referral",
          "af-regx-no-sale-while-pending",
          "af-regx-appeal-14-days",
          "af-regx-no-duty-specific-option"
        ]
      },
      {
        "heading": "Repayment plans and forbearance cover a temporary gap",
        "body": [
          "The CFPB defines a repayment plan as \"an agreement between you and your lender to make up missed mortgage loan payments by adding part of the past-due amount to your regular payments over a period of time.\" The borrower pays more each month until the missed amount is made up. The CFPB cautions that the lender or servicer may consider the loan delinquent until every missed payment is repaid, and may still report the delinquency to the credit reporting agencies.",
          "Forbearance is described by the CFPB as an arrangement in which the servicer or lender lets you temporarily pause payments or make smaller ones. In the CFPB's words, forbearance \"does not erase or decrease the amount you owe on your mortgage. You have to repay any missed or reduced payments.\" A repayment plan might be one way to do that once the forbearance period ends.",
          "The CFPB says forbearance options depend on many factors and tells borrowers to keep asking the servicer questions until they understand three things: the amount to be paid and for how long payments are paused or reduced, how interest accrues during that time, and when and how the paused or reduced amounts are paid back.",
          "Under 12 CFR 1024.41(c)(2)(iii), a servicer may offer a short-term forbearance program or a short-term repayment plan even on an incomplete application. If it does, it must put the specific payment terms and duration in writing, and it may not start or complete a foreclosure while the borrower is performing under that program or plan."
        ],
        "claims": [
          "af-cfpb-repayment-plan-definition",
          "af-cfpb-repayment-plan-still-delinquent",
          "af-cfpb-forbearance-definition",
          "af-cfpb-forbearance-what-to-ask",
          "af-regx-short-term-plan-on-incomplete-application"
        ]
      },
      {
        "heading": "A loan modification changes the loan, and Idaho requires a notice about it",
        "body": [
          "The CFPB defines a loan modification as \"a change in your loan terms.\" It says a modification may involve extending the number of years to repay, reducing the interest rate, or forbearing or reducing the principal balance. It also warns that a borrower who receives a modification and still cannot make the payments may lose the home.",
          "Idaho adds a step of its own. Under Idaho Code 45-1506C, when the loan was made by a state or federally regulated beneficiary and is a noncommercial loan secured by a deed of trust on the borrower's primary residence, a supplemental notice must accompany the notice of default. The statute has the beneficiary check the county assessor's tax rolls: a property granted the homeowner's property tax exemption for the year the notice of default is recorded is deemed the primary residence. If no homeowner's exemption was granted for that year, the section does not apply.",
          "The notice comes with a modification request form. The notice's own wording says the form must be returned by certified mail, return receipt requested, and that the beneficiary must receive it on or before a date that is thirty days after the date of the notice. The date that governs is the one printed on the notice itself.",
          "If the form comes back by that date, the beneficiary must evaluate the request and tell the borrower in writing, not later than 45 days after receiving the form, whether it approves the request, denies it or needs more information. The statute says a trustee's sale \"may not occur until after the beneficiary or the beneficiary's agent timely responds to the grantor.\"",
          "A borrower may also ask to meet. If the request is timely, the beneficiary or its agent must meet in person or speak by telephone before it responds, and whoever meets must have, or be able to obtain, authority to modify the loan. The statute treats the beneficiary as having complied if the borrower does not schedule the meeting within seven business days after the beneficiary attempts contact, or does not attend.",
          "The notice is plain about the limits. It says: \"You may or may not qualify for a loan modification or other alternative to foreclosure.\""
        ],
        "claims": [
          "af-cfpb-modification-definition",
          "af-modnotice-who-gets-it",
          "af-modnotice-form-thirty-days",
          "af-modnotice-response-45-days",
          "af-modnotice-meeting",
          "af-modnotice-may-not-qualify"
        ]
      },
      {
        "heading": "Idaho allows 115 days to cure the default and reinstate the loan",
        "body": [
          "Idaho Code 45-1506(12) gives the borrower a right to cure. At any time within 115 days of the recording of the notice of default, the grantor, a successor in interest, or a subordinate lienholder may pay the beneficiary \"the entire amount then due under the terms of the deed of trust and the obligation secured thereby,\" other than principal that would not be due had no default occurred.",
          "The effect is stated in the same subsection. Once the default is cured, all proceedings \"shall be dismissed or discontinued and the obligation and deed of trust shall be reinstated and shall be and remain in force and effect, the same as if no acceleration had occurred.\"",
          "The amount is more than the missed payments. The statute includes costs and expenses actually incurred in enforcing the obligation, a reasonable trustee's fee, and attorney's fees as the promissory note may provide. The 45-1506C notice tells the borrower how to get the figure: \"The beneficiary can provide you with the exact amount that you owe, but you have to ask.\"",
          "Idaho also requires notice of the trustee's sale to be given at least 120 days before the sale date. That period and the 115-day cure period start from different events, and neither is the federal 120-day delinquency rule described above. An Idaho attorney can say which dates apply to a particular loan. Each step, in order, is set out in [the Idaho foreclosure timeline](/guides/idaho-foreclosure-timeline)."
        ],
        "claims": [
          "af-cure-within-115-days",
          "af-cure-reinstates-loan",
          "af-cure-amount-includes-costs",
          "af-modnotice-ask-exact-amount",
          "id-trustee-sale-120-day-notice"
        ]
      },
      {
        "heading": "Refinancing or selling pays the loan off",
        "body": [
          "Refinancing and a sale both end the loan by paying it off, and refinancing is the first item on the CFPB's list of options a servicer might make available.",
          "A sale has to cover the payoff amount, which the CFPB describes as \"how much you will have to pay to satisfy the terms of your mortgage loan and completely pay off your debt\" and which differs from the current balance. How to request a payoff statement for a closing date is set out on [selling a house before foreclosure](/sell-house-before-foreclosure-idaho).",
          "Timing matters. Under Idaho Code 45-1506(10), the trustee's deed conveys to the purchaser at the trustee's sale the interest the grantor had in the property. An owner's own sale therefore has to close before the trustee's sale takes place.",
          "Idaho law also protects an owner who signs a contract during the foreclosure period. Under the Consumer Foreclosure Protection Act, a contract to transfer an interest in the home must be in writing and carry a statutory notice, and the owner may cancel it within five business days of entering into it. That applies to a contract with any buyer, including one with us. [A cash offer compared with listing](/cash-offer-vs-listing-idaho) sets out the trade-off between the two kinds of sale."
        ],
        "claims": [
          "af-cfpb-options-servicer-might-offer",
          "af-cfpb-payoff-amount",
          "af-trustee-deed-conveys-grantor-interest",
          "vb-cfpa-written-notice-required",
          "vb-cfpa-five-business-day-rescission"
        ]
      },
      {
        "heading": "Short sale, deed in lieu and bankruptcy, briefly",
        "body": [
          "A short sale and a deed in lieu both depend on the lender. The CFPB defines a short sale as a sale of the home for less than what is owed on the mortgage, possible if the lender or servicer agrees to it. It defines a deed-in-lieu of foreclosure as an arrangement in which the borrower voluntarily turns over ownership of the home to the lender to avoid the foreclosure process. For a short sale the CFPB advises asking the lender to waive any deficiency before going ahead and getting the waiver in writing, and for a deed in lieu it notes there may still be a tax liability. Both questions call for an attorney or tax professional. Both are set out in [short sale vs deed in lieu in Idaho](/guides/short-sale-vs-deed-in-lieu-in-idaho).",
          "Bankruptcy is a federal court process. The federal judiciary's summary of chapter 13 says: \"The automatic stay stops the foreclosure proceeding as soon as the individual files the chapter 13 petition. The individual may then bring the past-due payments current over a reasonable period of time.\" The same summary says the debtor may still lose the home if the foreclosure sale is completed under state law before the petition is filed, or if the debtor fails to make the regular mortgage payments that come due after filing. Whether it fits a household is a question for a bankruptcy attorney."
        ],
        "claims": [
          "af-cfpb-short-sale-definition",
          "af-cfpb-deed-in-lieu-definition",
          "af-uscourts-chapter-13-foreclosure"
        ]
      },
      {
        "heading": "Housing counselors are free, and Idaho's own notice says so",
        "body": [
          "The CFPB describes a housing counselor at a HUD-approved agency as trained and certified by the government to help a borrower assess their finances, evaluate options and make a plan. It says HUD-approved agencies provide foreclosure prevention counseling free of charge and can help a borrower talk to the servicer. It also says a counselor cannot promise that the borrower will keep the home.",
          "HUD says it funds free or very low-cost housing counseling nationwide and that counselors can represent a homeowner in negotiations with the lender. HUD gives (800) 569-4287 as the number for finding a counselor. The CFPB lists the HOPE Hotline at (888) 995-HOPE (4673), open 24 hours a day, seven days a week. Idaho Housing and Finance Association's homeowner page gives the same direction: free housing counseling with a HUD approved counselor.",
          "Idaho wrote the point into the 45-1506C notice: \"Never pay someone to help you obtain a loan modification. Help is available for free from housing counselors who are certified through the department of housing and urban development (HUD).\"",
          "Being asked to pay upfront for help is one of the CFPB's warning signs of a foreclosure scam, and the full list, with Idaho's own protections, is in [foreclosure rescue scams in Idaho](/guides/foreclosure-rescue-scams-in-idaho). The CFPB also says a borrower facing imminent foreclosure, or served with legal papers, might need to consult an attorney. Our page on [how to check a cash buyer in Idaho](/how-to-check-a-cash-buyer-in-idaho) applies the same caution to buyers, us included."
        ],
        "claims": [
          "af-cfpb-housing-counselor-what-they-do",
          "af-hud-counseling-free-or-low-cost",
          "af-cfpb-hope-hotline",
          "af-ihfa-trouble-paying-points-to-counseling",
          "af-modnotice-free-counselors-warning",
          "af-cfpb-no-need-to-pay-scam-signs",
          "af-cfpb-attorney-if-imminent"
        ]
      },
      {
        "heading": "Keeping the house, or selling before the sale date",
        "body": [
          "Keeping the house comes first when it can be done. A cure within the 115 days reinstates the loan, and a repayment plan or modification the servicer offers may let you stay. A sale fits an owner who has decided to let the house go, and it has to close before the trustee's sale, which Idaho requires at least 120 days' notice of. If you do sell to us, you pick a closing date ahead of the sale, we pay with our own capital for the house as it stands, a local title company handles the closing, and three weeks is a realistic timeline.",
          "Two situations call for someone other than us. If the house would sell for less than the payoff, no buyer can close without the lender agreeing to take less, and [short sale vs deed in lieu in Idaho](/guides/short-sale-vs-deed-in-lieu-in-idaho) covers that choice. If there is time before the sale date and the house is ready for the market, listing it may bring a higher price than we would pay. We cannot stop a foreclosure, negotiate with a lender or give legal or tax advice."
        ],
        "claims": [
          "af-cure-within-115-days",
          "af-cfpb-modification-definition",
          "id-trustee-sale-120-day-notice",
          "af-cfpb-short-sale-definition"
        ]
      }
    ]
  },

  "idaho-foreclosure-timeline": {
    "intro": [
      "For a loan on the borrower's principal residence, the earliest an Idaho trustee's sale can be held is more than 240 days, about eight months, after the loan fell behind, because the federal waiting period and Idaho's notice of sale run one after the other. An Idaho deed of trust foreclosure runs in a fixed order: a federal waiting period on delinquency, a notice of default recorded with the county and mailed, for some homes a loan modification notice, a notice of sale that is mailed, served, posted and published, a window in which the default can still be cured, a public auction, and a trustee's deed to the winning bidder. Each step has its own statutory minimum, counted either forward from the recording of the notice of default or back from the sale date, and after the trustee's sale there is no right to redeem the property.",
      "This page describes what Idaho Code and federal regulations say, quoted from the official sources. It is not legal advice and it is not applied to your loan. Every day count below is a minimum or a limit set by statute, and a real case can run longer. An Idaho attorney can tell you where your own case stands."
    ],
    "sections": [
      {
        "heading": "How the three foreclosure periods fit together",
        "body": [
          "The federal delinquency period comes first, and Idaho's cure period and notice of sale both follow the notice of default. Under 12 CFR 1024.41(f)(1), the first foreclosure notice or filing on a principal-residence loan may not be made until the loan is more than 120 days delinquent, apart from two narrow exceptions. Idaho Code 45-1506(2) then requires the notice of sale to be given after the notice of default is recorded and at least 120 days before the sale.",
          "Those two periods add up. Read together, they put the earliest possible trustee's sale on such a loan more than 240 days, about eight months, after it fell behind. The 115-day cure counts from the recording of the notice of default, so it can run alongside the notice period and never adds to the minimum. A real case can take longer, because a postponement, a stay or a gap between the notice of default and the notice of sale moves the date."
        ],
        "table": {"caption": "Three Idaho foreclosure periods that are easy to confuse", "columns": ["Period", "Source", "Counted from", "Length"], "rows": [["Federal delinquency period", "12 CFR 1024.41(f)(1)", "The loan falling behind", "More than 120 days before the first foreclosure notice or filing; principal residence only"], ["Right to cure", "Idaho Code 45-1506(12)", "Recording of the notice of default", "Within 115 days"], ["Notice of trustee's sale", "Idaho Code 45-1506(2)", "Back from the sale date", "At least 120 days, given after the notice of default is recorded"]], "note": "Statutory minimums and limits. A real case can run longer."},
        "claims": [
          "ft-federal-120-day-delinquency",
          "ft-federal-principal-residence-scope",
          "ft-notice-of-sale-recipients",
          "id-trustee-sale-120-day-notice",
          "ft-cure-within-115-days"
        ]
      },
      {
        "heading": "A deed of trust can be foreclosed in Idaho without a court",
        "body": [
          "Idaho Code 45-1502 names three parties to a deed of trust. The grantor conveys real property by a trust deed as security for an obligation, and in a home loan is ordinarily the borrower. The beneficiary is the person for whose benefit the trust deed is given, or a successor. The trustee holds title for the limited purpose of the power of sale and the duty to reconvey.",
          "Idaho Code 45-1503 gives the trustee a power of sale, to be exercised after a breach of the secured obligation. The same section says a deed of trust may be foreclosed by advertisement and sale under the chapter or, at the option of the beneficiary, by foreclosure as provided by law for mortgages on real property. The first route is the nonjudicial process on this page. The second is a court case, the statute gives that choice to the beneficiary, and this page does not cover it.",
          "Section 45-1502(5) limits what can be placed under a trust deed: property inside an incorporated city or village at the time of the transfer, property of not more than 80 acres that is not principally used for agricultural production, or property of not more than 40 acres regardless of use or location.",
          "Under Idaho Code 45-1505 the trustee may foreclose by advertisement and sale if four conditions are met. The trust deed, any assignments and any appointment of a successor trustee are recorded in the county. There is a default under a provision of the deed that authorizes sale. A notice of default has been recorded and mailed. No court action to recover the debt is pending."
        ],
        "claims": [
          "ft-parties-defined",
          "ft-power-of-sale-or-judicial-option",
          "ft-trust-deed-property-limits",
          "ft-foreclosure-conditions"
        ]
      },
      {
        "heading": "Step 1: Federal rules require more than 120 days of delinquency before the first notice",
        "body": [
          "Idaho Code 45-1505 requires a default but sets no waiting period before the notice of default. The waiting period comes from federal mortgage servicing rules.",
          "Under 12 CFR 1024.41(f)(1), a servicer \"shall not make the first notice or filing required by applicable law for any judicial or non-judicial foreclosure process\" unless the borrower's mortgage loan obligation is more than 120 days delinquent. The rule lists two other cases: a foreclosure based on a violation of a due-on-sale clause, and a servicer joining the foreclosure action of a superior or subordinate lienholder.",
          "The rule has a limited reach. Under 12 CFR 1024.30(c)(2), these procedures apply only to a mortgage loan secured by a property that is the borrower's principal residence."
        ],
        "claims": [
          "ft-foreclosure-conditions",
          "ft-federal-120-day-delinquency",
          "ft-federal-principal-residence-scope"
        ]
      },
      {
        "heading": "Step 2: The notice of default is recorded with the county recorder and mailed",
        "body": [
          "Idaho Code 45-1505(3) requires the trustee or beneficiary to file a notice of default for record in the office of the recorder in each county where the property, or any part of it, sits. The notice identifies the deed of trust, states that a breach has occurred, sets out the nature of the breach, and states the election to sell the property.",
          "A copy must be mailed by registered or certified mail, return receipt requested, to any person who has recorded a request for notice. The trustee must also mail the notice to any individual who owns an interest in the property. Service by mail is effective at the time of mailing.",
          "The mailed notice must be attached to a separate sheet in 12-point boldface type. It tells the owner to be cautious about anyone who says they can save the home, and it says: \"Do not delay seeking advice, because the longer you wait, the fewer options you may have.\" The sheet refers to five days to undo certain contracts. The operative section, Idaho Code 45-1603, sets that period at five business days.",
          "For an Ada County property the recorder is the Ada County Recorder's Office, because Idaho Code 55-808 requires recording in the county where the property is situated. The office says it maintains all documents related to property ownership in the county and that recorded documents are open for public inspection. Its online search tool searches by instrument number, party information or parcel number when available. The recording date of the notice of default matters, because the cure period in Step 5 is counted from it."
        ],
        "claims": [
          "ft-notice-of-default-recorded-and-mailed",
          "ft-notice-of-default-warning-sheet",
          "vb-cfpa-five-business-day-rescission",
          "cl-record-in-county-where-situated",
          "ada-recorder-maintains-ownership-documents",
          "ft-ada-recorder-online-search"
        ]
      },
      {
        "heading": "Step 3: Some homes also get a loan modification notice",
        "body": [
          "For a noncommercial loan from a regulated lender on a home that holds the homeowner's exemption, Idaho Code 45-1506C adds a loan modification request form to the notice of default, and a trustee's sale \"may not occur until after the beneficiary or the beneficiary's agent timely responds to the grantor\"; the deadlines and how to use the form are covered in [how to avoid foreclosure in Idaho](/guides/how-to-avoid-foreclosure-in-idaho)."
        ],
        "claims": [
          "ft-loan-mod-notice-primary-residence",
          "ft-loan-mod-45-day-response"
        ]
      },
      {
        "heading": "Step 4: The notice of sale goes out at least 120 days before the sale",
        "body": [
          "Idaho Code 45-1506(2) requires notice of the sale to be given after the notice of default is recorded and at least 120 days before the day fixed for the sale. It goes by registered or certified mail, return receipt requested, to the last known address of the grantor, anyone who recorded a request for notice, any successor in interest of the grantor whose interest is of record or actually known, and anyone holding a later lien or interest that is of record or actually known. Under 45-1506(14), service by mail is effective at the time of mailing.",
          "The notice must state the names of the grantor, trustee and beneficiary, a description of the property, where the trust deed is recorded, the default, the sum owing, and the date, time and place of the sale. The sale must be held after 9:00 a.m. and before 4:00 p.m., at a designated place in a county where the property is located.",
          "Four more requirements run on shorter clocks, all counted back from the sale date:",
          "Service and posting. At least three good-faith attempts must be made to serve the notice on an adult occupant, on different days over a period of not less than seven days, each at least 30 days before the sale. At each attempt a copy is posted in a conspicuous place on the property unless an earlier copy is still posted.",
          "Publication. The notice is published in a newspaper of general circulation in each county where the property sits, once a week for four successive weeks, with the last publication at least 30 days before the sale.",
          "Recorded affidavits. The affidavit of mailing, the affidavit of posting when required, and the publication must be recorded in the county at least 20 days before the sale.",
          "Loan modification affidavit. Where 45-1506C applies, the trustee must also record an affidavit of compliance with that section at least 20 days before the sale."
        ],
        "claims": [
          "id-trustee-sale-120-day-notice",
          "ft-notice-of-sale-recipients",
          "ft-mail-effective-on-mailing",
          "ft-notice-of-sale-contents",
          "id-trustee-sale-service-attempts",
          "ft-notice-of-sale-posting",
          "id-trustee-sale-publication",
          "ft-affidavits-recorded-twenty-days",
          "ft-loan-mod-affidavit-twenty-days"
        ]
      },
      {
        "heading": "Step 5: The right to cure lasts 115 days from the recording of the notice of default",
        "body": [
          "Idaho Code 45-1506(12) lets the grantor, and others with an interest of record, cure the default and reinstate the loan at any time within 115 days of the recording of the notice of default, so the statutory cure period ends before a sale that needs 120 days' notice; who can cure, and what the cure costs, is set out in [how to avoid foreclosure in Idaho](/guides/how-to-avoid-foreclosure-in-idaho)."
        ],
        "claims": [
          "ft-cure-within-115-days",
          "id-trustee-sale-120-day-notice"
        ]
      },
      {
        "heading": "Step 6: The sale is a public auction, and the date can move",
        "body": [
          "Under Idaho Code 45-1506(8) the sale is held on the date and at the time and place stated in the notice of sale. The trustee sells the property at auction to the highest bidder. Any person may bid, including the beneficiary.",
          "The trustee may postpone the sale at the request of the beneficiary. It does so by announcing the new date and hour publicly at the time and place originally fixed for the sale. No sale may be postponed to a date more than 30 days after the date from which it is postponed. A postponed sale may be postponed again in the same way and within the same limit.",
          "For the loans covered by 45-1506C, the trustee must mail notice of a previously postponed sale at least 14 days before conducting it, to the same persons and by the same means as the original notice of sale. An affidavit of that mailing must be recorded before the sale.",
          "A bankruptcy stay or a court order can also stop a sale on its scheduled date, and how Idaho Code 45-1506A and 45-1506B reschedule it is set out in [bankruptcy and foreclosure in Idaho](/guides/bankruptcy-and-foreclosure-in-idaho)."
        ],
        "claims": [
          "ft-sale-auction-highest-bidder",
          "ft-postponement-thirty-days",
          "ft-postponed-sale-fourteen-day-mailing",
          "ft-rescheduled-sale-after-stay"
        ]
      },
      {
        "heading": "Step 7: The trustee's deed, and no right to redeem",
        "body": [
          "The purchaser must pay the price bid forthwith, and on receipt of payment the trustee executes and delivers the trustee's deed. Under Idaho Code 45-1506(10) the deed conveys the interest the grantor had, or had the power to convey, when the trust deed was signed, together with any interest acquired afterwards.",
          "What happens next, from when the buyer at the sale can take possession to the order in which the trustee pays out the sale money and any surplus to the grantor, is covered in [after a foreclosure sale in Idaho](/guides/after-a-foreclosure-sale-in-idaho).",
          "Idaho Code 45-1508 makes the sale final. It terminates all interest in the property of every person who was given notice under 45-1506, and it says those persons \"shall have no right to redeem the property from the purchaser at the trustee's sale\". This is the rule for a trustee's sale under a deed of trust. Property tax delinquency runs on a different clock with a different redemption rule, set out in [our guide to foreclosure and property tax delinquency](/guides/idaho-foreclosure-vs-property-tax-delinquency)."
        ],
        "claims": [
          "ft-trustees-deed-on-payment",
          "ft-proceeds-order",
          "ft-sale-final-no-redemption",
          "id-tax-deed-redemption-fourteen-months"
        ]
      },
      {
        "heading": "Where a sale fits on this timeline",
        "body": [
          "A sale by the owner works on this timeline only if it closes before the date in the notice of sale. A postponement comes only at the beneficiary's request and for no more than 30 days at a time, so the printed date is the one to plan against. With us the closing date is yours to set against that printed date, the purchase is made with our own capital for a house in any condition through a local title company, and a three-week close is realistic. [Selling a house before foreclosure](/sell-house-before-foreclosure-idaho) works back from that date step by step.",
          "Other routes come first in some cases. If curing the default or a loan modification would let you keep the house, an Idaho attorney or a HUD-certified housing counselor is the place to start, and the statutory notice says that counseling is free. Both a short sale and a deed in lieu need the lender's agreement and sit outside the statutory steps on this page; [short sale vs deed in lieu in Idaho](/guides/short-sale-vs-deed-in-lieu-in-idaho) compares the two. If there is time to list the house, the open market may bring a higher price than a direct buyer pays. Under Idaho Code 45-1603, a contract about the property signed during the foreclosure period can be cancelled within five business days, a contract with us included. We cannot stop a foreclosure, negotiate with your lender or give legal advice."
        ],
        "claims": [
          "ft-postponement-thirty-days",
          "ft-loan-mod-notice-hud-counselors",
          "ss-cfpb-short-sale-needs-lender-agreement",
          "ss-cfpb-deed-in-lieu-definition",
          "vb-cfpa-five-business-day-rescission"
        ]
      }
    ]
  },

  "short-sale-vs-deed-in-lieu-in-idaho": {
    "intro": [
      "In a short sale you sell the house to a buyer for less than you owe, and the lender agrees to accept the proceeds. In a deed in lieu of foreclosure you hand ownership of the house to the lender to avoid the foreclosure process. Both need the lender's agreement, and neither one automatically releases you from the unpaid balance or from federal income tax on canceled debt, so the written terms matter more than the label.",
      "This page describes what the Consumer Financial Protection Bureau, HUD, Idaho Code and the IRS say, quoted from the official sources and read on November 13, 2026. Before you sign a short sale agreement or a deed in lieu, have an Idaho attorney and a tax professional read the documents."
    ],
    "sections": [
      {
        "heading": "What is a short sale?",
        "body": [
          "The Consumer Financial Protection Bureau (CFPB) defines a short sale as a type of loss mitigation: a sale of your home for less than what you owe on your mortgage. The CFPB calls it an alternative to foreclosure, and notes that because it is a sale, you will have to leave the home.",
          "The sale goes to an ordinary buyer. What makes it a short sale is the lender's part. In the CFPB's words, if your lender or servicer agrees to a short sale, you may be able to sell the home to pay off the mortgage even if the price or proceeds turn out to be less than the balance remaining.",
          "For FHA-insured loans, HUD uses the name Pre-Foreclosure Sale and says it is also known as a short sale. HUD describes it as a home disposition option that may be offered when a borrower cannot keep paying even with a home retention option. If the [current market value](/guides/how-to-estimate-a-house-value-in-idaho) is not enough to pay the loan in full, the servicer may be able to accept less than the full amount owed by approving eligible borrowers. That description covers FHA-insured loans only."
        ],
        "claims": [
          "ss-cfpb-short-sale-definition",
          "ss-cfpb-short-sale-needs-lender-agreement",
          "ss-hud-fha-pre-foreclosure-sale"
        ]
      },
      {
        "heading": "What is a deed in lieu of foreclosure?",
        "body": [
          "The CFPB defines a deed-in-lieu of foreclosure as an arrangement where you voluntarily turn over ownership of your home to the lender to avoid the foreclosure process. There is no outside buyer. The lender ends up with the property.",
          "For FHA-insured loans, HUD places the deed in lieu after the short sale attempt. HUD says a borrower who is unable to complete a Pre-Foreclosure Sale by the end of its marketing period may be eligible to voluntarily offer to deed the property to HUD in exchange for a release from all obligations under the mortgage. That wording describes the FHA option. It is not a rule for other loan types.",
          "The CFPB also suggests asking the lender or servicer about help with relocation expenses through private programs sometimes called cash-for-keys. It is a question to ask. The CFPB does not say such help is always available."
        ],
        "claims": [
          "ss-cfpb-deed-in-lieu-definition",
          "ss-hud-fha-deed-in-lieu",
          "ss-cfpb-relocation-cash-for-keys"
        ]
      },
      {
        "heading": "Both options depend on the lender saying yes",
        "body": [
          "Neither option is something an owner can complete alone. The CFPB's short sale description starts with the lender or servicer agreeing. A deed in lieu is an arrangement with the lender, and the lender is the party that takes the deed.",
          "A buyer cannot supply that agreement either. In a short sale the buyer makes an offer, and the lender decides whether to accept less than it is owed. That applies to any buyer, including us.",
          "The foreclosure clock is a separate matter. Under Idaho Code 45-1506, notice of a trustee's sale must be given at least 120 days before the day fixed for the sale. That is one statutory minimum inside a longer process. This page does not cover how a pending short sale or deed in lieu request affects a scheduled sale. Ask the servicer and your attorney how the two timelines interact for your loan. Our page on [selling a house before foreclosure in Idaho](/sell-house-before-foreclosure-idaho) covers the ordinary sale route."
        ],
        "claims": [
          "ss-cfpb-short-sale-needs-lender-agreement",
          "ss-cfpb-deed-in-lieu-definition",
          "id-trustee-sale-120-day-notice"
        ]
      },
      {
        "heading": "What Idaho Code says about a deficiency after a foreclosure sale",
        "body": [
          "A deficiency is the part of the debt a foreclosure sale does not cover, and Idaho lets a lender seek one within 3 months after a trustee's sale under Idaho Code 45-1512, capped by the property's fair market value, with a similar value cap for a mortgage foreclosed in court under 6-108; how those limits work is covered in [after a foreclosure sale in Idaho](/guides/after-a-foreclosure-sale-in-idaho)."
        ],
        "claims": [
          "ss-trustee-sale-deficiency-three-months",
          "ss-trustee-sale-deficiency-fair-market-value-cap",
          "ss-mortgage-deficiency-reasonable-value-cap"
        ]
      },
      {
        "heading": "A short sale or deed in lieu does not release the balance by itself",
        "body": [
          "Idaho Code 45-1512 and 6-108 speak to judgments after a foreclosure sale. Neither section mentions a short sale or a deed in lieu. For those two options, what happens to the unpaid balance comes from the written agreement with the lender.",
          "The CFPB's advice is direct. If you live in a state where you are responsible for a deficiency, ask the lender to waive the deficiency before you go through with a short sale. The CFPB says that in some states the lender could sue after a short sale to collect it. If the lender waives the deficiency, get the waiver in writing and keep it for your records.",
          "The CFPB gives matching advice for a deed in lieu. Make sure it covers the entire amount you still owe on the mortgage loan. You can ask the lender to waive any deficiency, and if the lender agrees, ask for the waiver in writing.",
          "The CFPB does not say how Idaho treats a balance left after a short sale, and the Idaho sections read for this page do not address it. Have an Idaho attorney read the lender's approval letter or the deed in lieu agreement before you sign, and ask specifically whether the remaining balance is released."
        ],
        "claims": [
          "ss-cfpb-short-sale-deficiency-waiver",
          "ss-cfpb-deed-in-lieu-cover-full-balance",
          "ss-trustee-sale-deficiency-three-months",
          "ss-mortgage-deficiency-reasonable-value-cap"
        ]
      },
      {
        "heading": "How the IRS treats canceled mortgage debt in 2026",
        "body": [
          "A waived balance can become a federal tax question. IRS Topic No. 431 says that, in general, if a debt is canceled, forgiven or discharged for less than the amount owed, the canceled amount is taxable and must be reported on the return for the year the cancellation occurred. The IRS lists foreclosure and voluntary transfer of the property to the lender among the ways cancellation can occur for an owner of property securing a debt. The CFPB makes the same point about a deed in lieu: you may still incur a tax liability.",
          "The IRS lists an exclusion for canceled debt on a main home, called qualified principal residence indebtedness. As of the IRS pages read on November 13, 2026, that exclusion is date-limited. Topic No. 431, last reviewed by the IRS on September 24, 2026, lists it as covering debt discharged before January 1, 2026, or discharged subject to an arrangement entered into and evidenced in writing before January 1, 2026. IRS Publication 4681 for 2025 states that this debt cannot be excluded from income for discharges completed or discharge agreements entered into after December 31, 2025. The IRS instructions for Forms 1099-A and 1099-C say the exclusion expires on December 31, 2025.",
          "Other exclusions remain on the IRS list. Topic No. 431 includes debt canceled in a Title 11 bankruptcy case and debt canceled to the extent the taxpayer was insolvent. Publication 4681 explains insolvency as the extent to which total liabilities were more than the fair market value of all assets immediately before the cancellation. An amount that qualifies for exclusion is reported on Form 982, attached to the return.",
          "Topic No. 431 adds a caution for cases where the lender takes the property. The owner is treated as having sold the property to the creditor, and the tax treatment depends on whether the owner was personally liable for the debt. For recourse debt, ordinary income from the cancellation is the amount by which the discharged debt exceeds the property's fair market value. For nonrecourse debt, the IRS says there is no ordinary income from debt cancellation.",
          "On paperwork, the IRS tells covered creditors to file Form 1099-C for a canceled debt of $600 or more once an identifiable event occurs, and it names short sales as an example of such an event. The $600 figure is the creditor's filing threshold. Topic No. 431 says your responsibility to report the correct taxable amount remains regardless of the accuracy of the form you receive.",
          "Two limits on this section. The 2026 edition of Publication 4681 had not been published when this page was written, and Congress can change the law after an IRS page is posted. Publication 4681 itself points readers to the IRS website for legislation enacted after publication. This page also covers federal tax only. Take the lender's written terms to a tax professional before you agree to them."
        ],
        "claims": [
          "ss-irs-canceled-debt-generally-taxable",
          "ss-cfpb-deed-in-lieu-cover-full-balance",
          "ss-irs-principal-residence-exclusion-ended-2025",
          "ss-irs-bankruptcy-insolvency-exclusions",
          "ss-irs-property-taken-treated-as-sale",
          "ss-irs-1099c-600-short-sale-event"
        ]
      },
      {
        "heading": "Idaho's seller disclosure form and these two options",
        "body": [
          "Idaho's property condition disclosure requirement has a list of exempt transfers in Idaho Code 55-2505. One of them is a transfer to a mortgagee by a mortgagor by deed in lieu of foreclosure or in satisfaction of the mortgage debt. Another is a transfer to a beneficiary of a deed of trust by a trustor in default.",
          "Those exemptions describe transfers to the lender. A short sale is a sale by the owner to a buyer, and the foreclosure exemptions quoted here do not name it. Our guide to [Idaho seller disclosure when selling as-is](/guides/idaho-seller-disclosure-when-selling-as-is) covers the form in an ordinary sale."
        ],
        "claims": [
          "id-disclosure-exempt-foreclosure"
        ]
      },
      {
        "heading": "Who to talk to before you sign",
        "body": [
          "Start with the servicer, because only the lender can approve either option. Then get independent help. The CFPB describes a housing counselor through a HUD-approved agency as specially trained and certified by the government to help you assess your financial situation, evaluate your options when you are having trouble paying the mortgage, and make a plan. The CFPB says HUD-approved housing counseling agencies provide foreclosure prevention counseling free of charge and can help you talk to your servicer and understand the options it has offered.",
          "An Idaho attorney should read the deficiency terms. A tax professional should read the canceled debt terms.",
          "Idaho also gives an owner in foreclosure a way out of a contract signed in a hurry. Under Idaho Code 45-1603, an owner whose property is in foreclosure may cancel a contract relating to that property, entered into during the foreclosure period, within five business days by written notice. That right applies to a contract with any buyer, including one with us."
        ],
        "claims": [
          "ss-cfpb-hud-approved-housing-counselor",
          "vb-cfpa-five-business-day-rescission"
        ]
      },
      {
        "heading": "Whether you need either option depends on equity",
        "body": [
          "If the house is worth more than you owe, an ordinary sale pays off the loan at closing and neither option is needed. That sale can be a listing, which may bring a higher price if you have time, or a direct sale to us, which uses our own capital, takes the house in any condition and closes through a local title company on a date you set, with three weeks a realistic close. [A cash offer vs listing in Idaho](/cash-offer-vs-listing-idaho) compares the two.",
          "If you owe more than the house will sell for, the lender decides. Any buyer's offer in a short sale is one the lender is free to accept or refuse, and the timing then belongs to the lender. A deed in lieu involves no buyer at all. We cannot stop a foreclosure, negotiate with your lender, approve a short sale, or give legal or tax advice, so at that stage a HUD-approved housing counselor, an Idaho attorney and a tax professional are the people to see."
        ],
        "claims": [
          "ss-cfpb-short-sale-needs-lender-agreement",
          "ss-cfpb-deed-in-lieu-definition",
          "ss-cfpb-hud-approved-housing-counselor"
        ]
      }
    ]
  },

  "after-a-foreclosure-sale-in-idaho": {
    "intro": [
      "Idaho Code 45-1508 says a trustee's sale ends the interest of everyone who was given notice of it, and that those people have no right to redeem the property from the purchaser. Under Idaho Code 45-1506(11) the purchaser is entitled to possession on the tenth day following the sale. The sale money is applied in the order set by Idaho Code 45-1507, with any surplus going to the borrower, and under Idaho Code 45-1512 the lender has 3 months to ask a court for a money judgment on any balance, limited by the property's fair market value.",
      "This page describes what Idaho Code and federal law say, quoted from the official sources. If a trustee's sale of your home has happened or is about to, talk to an Idaho attorney. We cannot stop a foreclosure, reverse a sale, or negotiate with a lender."
    ],
    "sections": [
      {
        "heading": "Can I get the house back after the trustee's sale?",
        "body": [
          "Idaho's deed of trust statute has no redemption period after the sale. Idaho Code 45-1508 says a sale made by a trustee forecloses and terminates all interest in the property of all persons to whom notice was given under section 45-1506, and of anyone claiming through them. It then says those persons \"shall have no right to redeem the property from the purchaser at the trustee's sale.\"",
          "The same section addresses mistakes in the notice process. A failure to give notice to one person does not affect the validity of the sale as to people who were notified or who had actual knowledge of the sale. A failure to comply with section 45-1506 does not affect the validity of a sale in favor of a purchaser in good faith for value.",
          "Idaho Code 45-1510(2) describes one way a trustee's deed is undone. Where a sale is invalid because of the [automatic stay](/guides/bankruptcy-and-foreclosure-in-idaho) provisions of the U.S. bankruptcy code, a court's stay order, or otherwise, recording a notice of rescission restores record title and lien priorities to where they stood before the sale. Only the trustee or beneficiary who recorded the deed, or a successor, may record that notice. The former owner cannot record it.",
          "Whether a particular sale was valid is a question for a court and an attorney. This page covers a trustee's sale under a deed of trust. A foreclosure by court action and a county tax deed follow other statutes. Our guide on [foreclosure versus property tax delinquency](/guides/idaho-foreclosure-vs-property-tax-delinquency) explains the tax deed process, which has its own redemption rule."
        ],
        "claims": [
          "as-sale-ends-interest-no-redemption",
          "as-notice-defect-good-faith-purchaser",
          "as-rescission-of-trustee-deed-invalid-sale",
          "id-tax-deed-redemption-fourteen-months"
        ]
      },
      {
        "heading": "What the trustee's deed gives the purchaser",
        "body": [
          "The statute calls the borrower who signed the deed of trust the grantor. Under Idaho Code 45-1506(9), the purchaser at the sale pays the price bid forthwith, and the trustee then executes and delivers the trustee's deed. Under subsection (10), that deed conveys the interest the grantor had, or had the power to convey, when the trust deed was signed, together with any interest the grantor acquired afterwards.",
          "Idaho Code 45-1510(1) covers recording. Once the trustee's deed is recorded in the county where the property is located, the recitals in the deed and in the required affidavits are prima facie evidence of their truth in any court. They are conclusive in favor of a purchaser in good faith for value.",
          "The deed is deemed effective as of the date and time of the sale if it is recorded within fifteen days after the sale. If the county recorder is closed on the fifteenth day, the first business day after it counts. That fifteen-day rule is about the deed's effective date. It gives the former owner no additional time."
        ],
        "claims": [
          "as-trustee-deed-conveys-grantor-interest",
          "as-trustee-deed-recitals-and-effective-date"
        ]
      },
      {
        "heading": "When do I have to leave the house?",
        "body": [
          "Idaho Code 45-1506(11) says the purchaser \"shall be entitled to possession of the property on the tenth day following the sale.\" Anyone who remains in possession after that, under any interest except one prior to the deed of trust, is deemed a tenant at sufferance.",
          "The statute gives the purchaser a court route to possession. Idaho Code 6-310 covers an action exclusively for possession of a tract of five acres or less where the occupant is a tenant at sufferance under 45-1506(11). In that action the complaint may state that no notice is required because of that status. The court must schedule a trial within twelve days from the filing of the complaint. The summons, complaint and notice of trial setting must be served on the occupant not less than five days before the trial date.",
          "Those day counts describe how the court schedules the case. They are not a move-out date for any particular household, and this page does not cover what follows a judgment. Anyone served with papers in a possession action should speak to an attorney right away.",
          "Belongings left behind have their own rule. Under Idaho Code 45-1506(15), on or after the tenth day, a purchaser who reasonably determines the property is unoccupied may remove nontitled personal property and place it in suitable storage. The purchaser may dispose of it only after ninety days' written notice, sent by first class mail to the last known address of the last known occupant and posted in a conspicuous place on the premises. An owner who does not claim the property within those ninety days loses all rights in it."
        ],
        "claims": [
          "as-possession-tenth-day",
          "as-possession-action-tenant-at-sufferance",
          "as-unoccupied-personal-property-ninety-days"
        ]
      },
      {
        "heading": "Who gets the money if the house sells for more than the debt?",
        "body": [
          "Idaho Code 45-1507 sets the order in which the trustee applies the sale proceeds. First come the expenses of the sale, including a reasonable charge by the trustee and a reasonable attorney's fee. Second is the obligation secured by the trust deed. Third are any persons having recorded liens subsequent to the interest of the trustee in the trust deed, as their interests may appear.",
          "The fourth and last item is \"the surplus, if any, to the grantor of the trust deed or to his successor in interest entitled to such surplus.\" The former owner is paid only after the sale costs, the foreclosing loan, and later recorded liens. A later recorded lien, such as a second deed of trust or a recorded judgment lien, comes ahead of the owner in that order. Our guide to [liens and judgments on an Idaho house](/guides/liens-and-judgments-when-selling-in-idaho) explains how those liens arise.",
          "Section 45-1507 sets the order and nothing else. It does not say when the trustee pays, how a former owner claims a surplus, or how a disputed lien is resolved. It puts the duty to apply the proceeds on the trustee. If you believe a sale produced a surplus, an attorney can tell you how to make a claim."
        ],
        "claims": [
          "as-proceeds-order-and-surplus",
          "ln-judgment-lien-arises-on-recording"
        ]
      },
      {
        "heading": "Can the lender still come after me for the balance?",
        "body": [
          "Idaho allows a deficiency judgment after a trustee's sale and limits it in two ways. Idaho Code 45-1512 says that \"at any time within 3 months after any sale under a deed of trust,\" a money judgment may be sought for the balance due on the obligation the deed of trust secured.",
          "The second limit is on the amount. Before entering judgment, the court must find the fair market value of the property at the time of sale. The judgment may not be more than the amount by which the entire debt due at the time of sale exceeds that fair market value, with interest from the date of sale. In no event may it exceed the difference between the amount the property sold for and the entire debt secured by the deed of trust.",
          "So there are two ceilings: the debt less fair market value, and the debt less the sale price. The court makes the fair market value finding. No one else's estimate takes its place, including a buyer's.",
          "Section 45-1512 speaks of the obligation for which the foreclosed deed of trust was given as security. It does not address a separate loan from a different lender that was also secured by the house. Ask an attorney about any other debt of that kind."
        ],
        "claims": [
          "as-deficiency-three-month-window",
          "as-deficiency-fair-market-value-limit"
        ]
      },
      {
        "heading": "What happens to a tenant living in the house?",
        "body": [
          "A federal law, the Protecting Tenants at Foreclosure Act, applies to a foreclosure on a federally-related mortgage loan or on any dwelling or residential real property. It says the immediate successor in interest takes the property subject to giving any bona fide tenant a notice to vacate at least 90 days before the effective date of the notice.",
          "A bona fide tenant with a bona fide lease entered into before the notice of foreclosure may stay until the end of the remaining lease term. The exception is a sale of the unit to a purchaser who will occupy it as a primary residence. In that case the successor in interest may end the lease on the date of that sale, and the tenant still receives the 90 day notice. A tenant without a lease, or with a lease terminable at will, also receives the 90 day notice. The act defines the date of a notice of foreclosure as the date complete title is transferred to the successor.",
          "A lease or tenancy is bona fide only if three things are true. The tenant is not the mortgagor or the mortgagor's child, spouse or parent. The lease or tenancy was the result of an arms-length transaction. The rent is not substantially less than fair market rent, unless it is reduced or subsidized by a federal, state or local subsidy.",
          "The act expired at the end of 2014 and was restored in 2018. The Federal Reserve Board's letter on the restoration says the law became effective on June 23, 2018, and that the restored act does not include an expiration date. The 2024 Edition of the United States Code prints the section as restored and revived. The same letter says the law does not cover homeowners in foreclosure or tenants who enter into lease agreements after a foreclosure sale. The 90 days belongs to tenants. For a former owner, the Idaho rule is the tenth-day rule described above.",
          "Idaho's statute treats people who remain after the tenth day as tenants at sufferance, and the federal act says it does not affect any state or local law that provides longer time periods or other additional protections for tenants. How the two apply to a specific tenancy is a question for an attorney. A landlord thinking about a sale while a lease is running can read [selling a rental with tenants in Idaho](/guides/selling-a-rental-with-tenants-in-idaho)."
        ],
        "claims": [
          "as-ptfa-90-day-notice",
          "as-ptfa-lease-runs-to-end-of-term",
          "as-ptfa-bona-fide-definition",
          "as-ptfa-restored-2018-no-expiration",
          "as-ptfa-does-not-cover-homeowners",
          "as-possession-tenth-day"
        ]
      },
      {
        "heading": "How long a foreclosure can stay on a credit report",
        "body": [
          "The federal Fair Credit Reporting Act sets the reporting period. The statute, 15 U.S.C. 1681c, does not name foreclosure. Its general rule bars a consumer reporting agency from reporting any other adverse item of information, other than records of convictions of crimes, that antedates the report by more than seven years. The Consumer Financial Protection Bureau puts it this way: a credit reporting company generally can report most negative information for seven years.",
          "A deficiency judgment is a court judgment, and the statute treats judgments separately. Civil suits and civil judgments may be reported for seven years from the date of entry or until the governing statute of limitations has expired, whichever is longer.",
          "The statute has exceptions. The time limits do not apply to a credit report used in connection with a credit transaction involving a principal amount of $150,000 or more, the underwriting of life insurance with a face amount of $150,000 or more, or employment at an annual salary of $75,000 or more.",
          "The Bureau also says that no one has the right to remove negative information from a credit report if it is accurate. These rules limit what a credit report may contain. They do not set a credit score or any lender's waiting period for a new loan."
        ],
        "claims": [
          "as-fcra-seven-year-adverse-item",
          "as-fcra-exceptions-large-transactions",
          "as-cfpb-negative-information-seven-years"
        ]
      },
      {
        "heading": "Who to talk to after a sale",
        "body": [
          "The deadlines on this page are short and they are set by statute. An Idaho attorney is the person to ask whether a sale was valid, how to claim a surplus, how to answer a deficiency lawsuit, and what a possession action means for your household.",
          "A housing counselor is a second source of help. The Consumer Financial Protection Bureau says housing counselors can provide advice on buying a home, renting, defaults, forbearances, foreclosures and credit issues. It says the counseling agencies on its searchable list are approved by the U.S. Department of Housing and Urban Development and can offer independent advice, often at little or no cost. A housing counselor is not an attorney and does not replace one."
        ],
        "claims": [
          "as-cfpb-housing-counselors-hud-approved"
        ]
      },
      {
        "heading": "Once the trustee's sale is held, and while it is still ahead",
        "body": [
          "After a trustee's sale there is nothing left for us to buy, because the former owner no longer holds title. We cannot undo a sale, recover a surplus, answer a deficiency claim or negotiate with a lender, and we do not give legal or tax advice. An attorney and a housing counselor are the people who can help at that point.",
          "An owner whose sale date has not yet come still holds title and can sell. If that sale closes first and pays the loan, there is no trustee's sale, and the rules on this page never apply. For that owner, a sale to us runs on our own capital, takes the house in any condition and closes through a local title company on the seller's date, with three weeks a realistic close. Listing may bring a higher price when there is time and the house is in good repair, and under Idaho Code 45-1603 a contract signed during the foreclosure period can be cancelled within five business days. [Selling a house before foreclosure](/sell-house-before-foreclosure-idaho) covers the timing."
        ],
        "claims": [
          "as-sale-ends-interest-no-redemption",
          "vb-cfpa-five-business-day-rescission"
        ]
      }
    ]
  },

  "foreclosure-rescue-scams-in-idaho": {
    "intro": [
      "A foreclosure rescue scam takes an upfront fee, a deed or a home's equity on a false promise of saving the owner from foreclosure. Federal Regulation O makes it a violation for a mortgage relief company to collect any fee before you have signed a written agreement with your own lender or servicer. Idaho Code 45-1602 and 45-1603 require a written warning notice with any contract that transfers an interest in a home during the foreclosure period, and give the owner five business days to cancel a contract about the property.",
      "This page describes what those statutes, regulations and agency pages say. We are a direct buyer of houses. We cannot stop a foreclosure, negotiate with your lender or tell you what your rights are in a specific contract. An Idaho attorney can, and a HUD-approved housing counselor can explain your options with the loan."
    ],
    "sections": [
      {
        "heading": "What a foreclosure rescue scam looks like",
        "body": [
          "The Consumer Financial Protection Bureau describes mortgage loan modification scams as schemes to take your money, often by making a false promise of saving you from foreclosure. Its list of what scammers may do is short: ask for fees upfront, promise to get you a loan modification, ask you to sign over the title to your property, ask you to sign papers you do not understand, say you should start making payments to someone other than your servicer or lender, or tell you to stop making mortgage payments altogether.",
          "The Federal Trade Commission names the common versions. In phony counseling, the scammers say they are housing counselors, lawyers or from the government, typically tell you not to contact your lender, lawyer or housing counselor, and may tell you to make your mortgage payments directly to them. In a forensic audit pitch, someone posing as a loan auditor offers to review your mortgage documents. The FTC says scammers cannot promise that a forensic loan audit will get you a loan modification or any other mortgage relief.",
          "Several patterns involve the deed. In a rent-to-buy scheme, you give up the deed and are told you can stay as a renter and buy the home back later. In a rescue loan scheme, a document that gives away the deed is buried in a stack of loan papers you are pressed to sign quickly. In equity skimming, the FTC says, scammers tell you that you can get the home back once you are on your feet, or trick you into selling for cash for much less than similar homes sell for. The FTC's warning is the same in each case: if you transfer the deed you are not likely to get it back, and transferring the deed does not transfer the mortgage.",
          "The Idaho Attorney General's Consumer Protection Manual says foreclosure rescue companies advertise that they can help distressed consumers save their homes, but often strip consumers of their equity and make them tenants in their own homes.",
          "The FTC adds that scammers may want payment only by cashier's check, wire transfer or a mobile payment app, because it is hard to get that money back."
        ],
        "claims": [
          "fs-cfpb-scam-warning-signs",
          "fs-ftc-phony-counseling",
          "fs-ftc-forensic-audits",
          "fs-ftc-rent-to-buy-and-rescue-loans",
          "vb-ftc-equity-skimming",
          "vb-ftc-deed-transfer-warning",
          "fs-idag-manual-foreclosure-rescue",
          "vb-ftc-upfront-payment-methods"
        ]
      },
      {
        "heading": "Federal law bars upfront fees for mortgage relief",
        "body": [
          "The federal rule is 12 CFR part 1015, known as Regulation O. The FTC calls it the Mortgage Assistance Relief Services (MARS) Rule. It covers any service, plan or program offered for payment that is represented to help a consumer with things such as stopping, preventing or postponing a foreclosure sale, getting a loan modification or forbearance, or negotiating a short sale or a deed-in-lieu of foreclosure. It applies to loans on a dwelling, which the rule defines as a residential structure of four or fewer units. The lender, the servicer and their agents are outside the definition of a provider.",
          "Section 1015.5(a) is the advance-fee ban. It is a violation for a provider to request or receive payment of any fee or other consideration until the consumer has executed a written agreement with the loan holder or servicer that incorporates the offer of relief the provider obtained. The trigger is the consumer's signed agreement with the lender or servicer.",
          "The FTC's summary: it is illegal for a company to charge you a penny until it has given you a written offer for a loan modification or other relief from your lender and you accept the offer. The CFPB adds that the company must also give you a written document from the lender or servicer describing the key changes to your mortgage, and a reminder that you may reject the offer without any charge. The regulation requires that reminder on a separate written page.",
          "Attorneys are treated differently, within limits. Under section 1015.7, an attorney who provides these services as part of the practice of law, is licensed in the state where the consumer lives or the home is located, and complies with state law is exempt from most of the rule. That attorney is exempt from the advance-fee ban as well only if money received before the legal work is done goes into a trust account holding the client's funds. The FTC notes that a lawyer working for a company does not mean the company can charge an upfront fee."
        ],
        "claims": [
          "fs-rego-scope-regulation-o",
          "fs-rego-mars-definition",
          "fs-rego-provider-excludes-lender-servicer",
          "fs-rego-advance-fee-ban",
          "fs-ftc-upfront-fee-illegal-mars-rule",
          "fs-cfpb-fees-only-after-written-offer",
          "fs-rego-right-to-reject-offer-disclosure",
          "fs-rego-attorney-exemption",
          "fs-ftc-lawyer-check"
        ]
      },
      {
        "heading": "What a mortgage relief company must tell you, and what it may not say",
        "body": [
          "Regulation O requires specific sentences in a provider's advertising. Every general advertisement must state that the company is not associated with the government and that its service is not approved by the government or your lender. Where the company has represented that it will get a result such as a loan modification, it must add that even if you accept the offer and use the service, your lender may not agree to change your loan.",
          "If a provider has represented that you should stop making loan payments, it must disclose, close to that statement, that if you stop paying your mortgage you could lose your home and damage your credit rating.",
          "Section 1015.3 lists what a provider may not represent. It is a violation to represent that a consumer cannot or should not contact or communicate with the lender or servicer. It is also a violation to misrepresent that the service is affiliated with, endorsed or approved by the government, a government agency, a nonprofit housing counselor agency or program, or the consumer's lender."
        ],
        "claims": [
          "fs-rego-required-advertising-disclosures",
          "fs-rego-prohibited-representations"
        ]
      },
      {
        "heading": "Idaho requires a license to arrange loan modifications for pay",
        "body": [
          "Idaho regulates paid loan modification work under the Idaho Residential Mortgage Practices Act. Idaho Code 26-31-201 defines loan modification activities as engaging in, or offering to engage in, effecting loan modifications in Idaho for compensation or gain. The same section counts engaging in loan modification activities on behalf of a borrower as mortgage brokering activities. A refinancing is outside the definition of a loan modification.",
          "Idaho Code 26-31-203 says no person, except an exempt one, shall engage in mortgage brokering activities without first obtaining a license from the department. A non-exempt person who does so is guilty of a felony on conviction. The exemptions in 26-31-202 include Idaho attorneys, to the extent they are retained by their clients and the activity is ancillary to representing the client.",
          "Idaho also sets a written-agreement rule. Under Idaho Code 26-31-211(11), a licensee, or a person required to hold the license, may not receive a fee for loan modification activities except under a written agreement. The agreement must specify the fee, specify the terms of the loan for which modification will be sought, and disclose the expected impact on the monthly payment and the length of the loan.",
          "The Idaho Department of Finance is the licensing agency. It says the act charges it with licensing and regulating mortgage lenders and brokers, mortgage loan modification companies and mortgage loan originators, and that all mortgage licensing is handled through the Nationwide Multistate Licensing System and Registry (NMLS). The Department tells consumers to confirm a provider is licensed by using its licensee lookup page."
        ],
        "claims": [
          "fs-irmpa-loan-modification-is-brokering",
          "fs-irmpa-unlicensed-activity-felony",
          "fs-irmpa-attorney-exemption",
          "fs-irmpa-loan-mod-fee-written-agreement",
          "fs-idfin-licenses-loan-modification-companies",
          "fs-idfin-license-lookup-and-complaints"
        ]
      },
      {
        "heading": "Idaho requires a written notice and gives five business days to cancel",
        "body": [
          "Idaho's Consumer Foreclosure Protection Act is Idaho Code 45-1601 to 45-1605. The Legislature found that some persons and businesses defraud homeowners of their title, equity or other value under the guise of stopping or postponing a foreclosure sale. It also directed that the chapter be read so that it does not inhibit transactions with legitimate lenders and investors.",
          "Section 45-1602 applies during the foreclosure period described in section 45-1506. During that period, any contract or agreement with the owner of record that involves the transfer of any interest in residential real property subject to foreclosure must be in writing. It must be accompanied by a notice in at least 12-point boldface type.",
          "The notice is headed \"NOTICE REQUIRED BY IDAHO LAW\". It says some individuals or businesses may say they can \"save\" your home from foreclosure, that you should be cautious about such claims, and that a plan to \"rescue\" you may result in your losing valuable equity. It tells you to consult an attorney or financial professional if possible, and adds: \"Do not delay seeking advice, because the longer you wait, the fewer options you may have.\" It points to HUD's list of approved housing counselors and to the Idaho Attorney General's website. If the deal was solicited, negotiated or represented to the consumer in Spanish, the notice must be in Spanish, on a form prepared by the office of the attorney general.",
          "The cancellation right is in Idaho Code 45-1603. A person whose property is in foreclosure as described in section 45-1505 has the right to cancel or rescind any and all contracts or agreements relating to the property entered into during the foreclosure period, within five business days of entering into the contract. The same section says neither funds nor an interest in the property shall be transferred or transferable until the five days have passed.",
          "Cancellation occurs when the owner gives written notice of cancellation to all other parties to the contract. The notice need not take any particular form. It is effective if it indicates the intention not to be bound. A notice given by mail is effective when deposited in the mail, properly addressed with postage prepaid. Notice by certified mail, return receipt requested, to the address in the contract is conclusive proof of notice of service. The cancellation right applies once the property is in foreclosure as described in section 45-1505, the section that sets the conditions for a trustee's sale, including a recorded notice of default.",
          "One wording difference is worth knowing. The printed notice in 45-1602 says \"five (5) days\". Section 45-1603, which creates the right, says five business days. An attorney can say how the period runs for a specific contract."
        ],
        "claims": [
          "vb-cfpa-legislative-findings",
          "vb-cfpa-written-notice-required",
          "fs-cfpa-notice-heading-and-rescission-line",
          "fs-cfpa-spanish-language-notice",
          "ft-foreclosure-conditions",
          "vb-cfpa-five-business-day-rescission",
          "fs-cfpa-mailed-cancellation-effective-on-deposit"
        ]
      },
      {
        "heading": "These Idaho protections also cover a contract to sell your house to a buyer",
        "body": [
          "Section 45-1602 reaches any contract that involves the transfer of any interest in the home, and a sale is one. Section 45-1604 lists who the chapter does not apply to: regulated lenders, banks, trust companies, savings and loan associations, credit unions and industrial loan companies, licensed mortgage lenders and brokers, employees and agents of those organizations acting in that role, and family members of the owner of record.",
          "Nothing in that list excludes a company that buys houses, and that includes us. If you sign a purchase contract with us during the foreclosure period, the written notice and the five-business-day cancellation right in this chapter are yours. The bar on transferring funds or an interest in the property before the five days have passed applies as well.",
          "Section 45-1605 makes a person who violates the chapter liable for penalties and damages under chapter 6, title 48, Idaho Code, in addition to any other penalty provided by law.",
          "The act does not treat buyers as scammers. The Legislature said the chapter should not inhibit transactions with legitimate lenders and investors. Every buyer can be checked the same way, and [how to check a cash buyer in Idaho](/how-to-check-a-cash-buyer-in-idaho) sets out the public records to use."
        ],
        "claims": [
          "vb-cfpa-exclusions",
          "vb-cfpa-written-notice-required",
          "vb-cfpa-five-business-day-rescission",
          "vb-cfpa-penalties-title-48",
          "vb-cfpa-legislative-findings"
        ]
      },
      {
        "heading": "Help from your servicer and a HUD-approved housing counselor",
        "body": [
          "The FTC's first instruction is to contact your mortgage servicer or lender immediately if you are having trouble paying or have received a foreclosure notice, even if the foreclosure process has already started.",
          "The second is a housing counselor. The CFPB's housing counselor search lists counseling agencies approved by the U.S. Department of Housing and Urban Development. The CFPB says they can offer independent advice, often at little or no cost, on defaults, forbearances and foreclosures, and that not every counselor offers all services. HUD says you can find a housing counseling agency by calling 800-569-4287.",
          "The Idaho Attorney General's manual says consumers should consult a private attorney before they sign any contract involving the ownership of their homes. For how the Idaho process itself runs, see [the Idaho foreclosure timeline](/guides/idaho-foreclosure-timeline)."
        ],
        "claims": [
          "fs-ftc-legitimate-help",
          "fs-cfpb-housing-counselors-hud-approved",
          "fs-hud-housing-counseling-phone",
          "fs-idag-manual-foreclosure-rescue"
        ]
      },
      {
        "heading": "Where to report a foreclosure rescue scam in Idaho",
        "body": [
          "Idaho Attorney General. The Consumer Protection Division enforces Idaho's Consumer Protection Act and takes complaints through the Consumer Complaint Form on ag.idaho.gov. The division lists its phone as 208-334-2424, toll-free 1-800-432-3545. The office says a consumer may inform it without requesting action, or may request an informal dispute resolution process.",
          "Idaho Department of Finance. The Department invites written complaints, with supporting documents, about institutions it regulates and alleged violations of its laws and rules. If the company is one it does not regulate, the Department says it will refer the complaint to the correct agency. It also says it cannot give legal advice.",
          "Federal Trade Commission. The FTC says to report a suspected mortgage relief scam at ReportFraud.ftc.gov and to your state attorney general.",
          "Consumer Financial Protection Bureau. The CFPB says you can report a company by submitting a complaint online or by calling (855) 411-CFPB (2372)."
        ],
        "claims": [
          "fs-idag-consumer-protection-complaints",
          "fs-idag-informal-dispute-resolution",
          "fs-idfin-license-lookup-and-complaints",
          "fs-ftc-where-to-report",
          "fs-cfpb-report-and-get-help"
        ]
      },
      {
        "heading": "A plain sale compared with a rescue offer",
        "body": [
          "A purchase by us is a sale and nothing more, and it carries the same Idaho notice and five-business-day cancellation right as any other contract this chapter reaches. The money is our own capital, the house can be in any condition, a local title company handles the closing on the date the seller chooses, and three weeks is a realistic timeline. We cannot stop or postpone a foreclosure, negotiate with a lender, or promise an outcome with your loan.",
          "If you can keep the home, a sale is the wrong route. A repayment plan or modification you can afford, or bringing the loan current, starts with the servicer and a housing counselor. If the house is in sound condition and there is time before the sale date, listing it may bring a higher price than we would pay. If you sign with any buyer during the foreclosure period, have an attorney read the contract inside the five business days."
        ],
        "claims": [
          "vb-cfpa-written-notice-required",
          "vb-cfpa-five-business-day-rescission",
          "fs-ftc-legitimate-help"
        ]
      }
    ]
  },

  "inheriting-a-house-with-a-mortgage-in-idaho": {
    "intro": [
      "When an Idaho homeowner dies, the lien stays on the house and the payments keep falling due. A federal statute, 12 U.S.C. 1701j-3(d), bars a lender from calling the loan due under a due-on-sale clause because a home with fewer than five dwelling units passed to a relative on the borrower's death. The person who inherits can keep paying and ask to take over the loan, sell the house and pay the loan off, or let the house go. If payments stop, the lender keeps its right to foreclose.",
      "This page describes what federal statute, federal mortgage servicing rules, the Consumer Financial Protection Bureau and Idaho Code say, quoted from the official sources. It is not legal or tax advice and it is not applied to your loan or your family. We buy property; we have no say over the lender, the servicer or the estate, and we cannot stop a foreclosure or promise how it ends. For the loan itself, an heir's best first calls are to an Idaho attorney and to a HUD-approved housing counselor."
    ],
    "sections": [
      {
        "heading": "The loan does not end when the owner dies",
        "body": [
          "Idaho's probate code treats a mortgage as something that stays attached to the property. Idaho Code 15-2-609 says a specific devise, meaning a gift of particular property in a will, \"passes subject to any security interest existing at the date of death, without right of exoneration, regardless of a general directive in the will to pay debts.\" That section speaks only of a specific devise. A house that passes without a will, or under a different kind of gift, is a question for a probate attorney.",
          "The same code keeps the lender's remedy in place. Idaho Code 15-3-812 stops ordinary judgment creditors from levying on estate property, and then says the section does not prevent \"the enforcement of mortgages, pledges or liens upon real or personal property in an appropriate proceeding.\" Idaho Code 15-3-104 makes creditors wait for a personal representative to be appointed before enforcing a claim against the estate, and states that it has no application to a secured creditor enforcing its right to its security, except as to any deficiency judgment.",
          "The Consumer Financial Protection Bureau put the practical point this way in a December 2024 report: where there is a mortgage on the home, people who become homeowners after a death \"must act quickly to make mortgage payments in order to avoid foreclosure.\""
        ],
        "claims": [
          "im-idaho-specific-devise-passes-subject-to-lien",
          "im-idaho-liens-enforceable-against-estate-property",
          "im-idaho-claims-procedure-excludes-secured-creditor-security",
          "im-cfpb-spotlight-act-quickly-on-payments"
        ]
      },
      {
        "heading": "Can the lender call the whole loan due because the owner died?",
        "body": [
          "A loan contract may contain a due-on-sale clause. 12 U.S.C. 1701j-3 defines it as a provision that lets a lender declare the secured sums due and payable if the property, or an interest in it, is sold or transferred without the lender's prior written consent. The statute, part of the Garn-St Germain Depository Institutions Act of 1982, generally lets lenders enforce these clauses according to the loan contract.",
          "Subsection (d) carves out exceptions. For a loan secured by residential real property \"containing less than five dwelling units,\" a lender may not exercise a due-on-sale clause upon \"a transfer by devise, descent, or operation of law on the death of a joint tenant or tenant by the entirety,\" upon \"a transfer to a relative resulting from the death of a borrower,\" or upon \"a transfer where the spouse or children of the borrower become an owner of the property.\"",
          "The limits of that protection matter. The section does not define \"relative.\" It concerns the due-on-sale clause only, and it says nothing about missed payments. It does not make the person who inherits the borrower, and it does not require a lender to approve an assumption. The statute says only that a lender \"is encouraged to permit an assumption\" at the existing contract rate or a blended rate."
        ],
        "claims": [
          "im-garn-due-on-sale-clause-defined",
          "im-garn-due-on-sale-enforceable-by-contract",
          "im-garn-exempt-transfers-on-death",
          "im-garn-assumption-encouraged-not-required"
        ]
      },
      {
        "heading": "What a successor in interest is under federal servicing rules",
        "body": [
          "The CFPB describes the mortgage servicer as the company that sends the monthly mortgage statement and responds to borrower inquiries. The CFPB's Regulation X sets rules for how a servicer deals with the people who take ownership after a death. 12 CFR 1024.31 defines a successor in interest as a person to whom an ownership interest in the mortgaged property is transferred from a borrower by one of five listed kinds of transfer. Three of them match the statute above: a transfer on the death of a joint tenant or tenant by the entirety, a transfer to a relative resulting from the death of a borrower, and a transfer where the spouse or children of the borrower become an owner.",
          "A confirmed successor in interest is a successor in interest \"once a servicer has confirmed the successor in interest's identity and ownership interest\" in the property. Under 12 CFR 1024.30(d), a confirmed successor in interest \"shall be considered a borrower\" for purposes of the servicing rules. That status is about information, notices and servicing procedures. It is separate from owing the debt, which is covered below.",
          "These rules have limits. Under 12 CFR 1024.30, small servicers, reverse mortgages and certain other lenders are outside the general servicing policies and the loss mitigation procedures, and the early intervention and loss mitigation procedures apply only to a loan secured by the borrower's principal residence. Idaho's trust deed statute also uses the phrase \"successor in interest,\" for its own purposes. The two are different definitions."
        ],
        "claims": [
          "im-cfpb-inherited-home-contact-servicer-proof",
          "im-regx-successor-in-interest-defined",
          "im-regx-confirmed-successor-defined",
          "im-regx-confirmed-successor-treated-as-borrower",
          "af-regx-scope"
        ]
      },
      {
        "heading": "How to get information about the loan",
        "body": [
          "The CFPB says a person who has inherited a home should inform the loan servicer, and that the person may need to show proof of their right to the home before the servicer releases certain account information. After a death, the CFPB says, that proof \"might include a copy of the executed will and the death certificate or a letter from the executor of the deceased person's estate.\" The servicer should say what proof it needs.",
          "Regulation X sets out the servicer's side. Under 12 CFR 1024.36(i), when a person sends a written request saying they may be a successor in interest, with the borrower's name and enough information to identify the loan account, the servicer must respond with a written description of the documents it reasonably requires to confirm the person's identity and ownership interest, and with contact information including a telephone number. Until confirmation, the servicer is not required to provide other account information, and it must indicate that the request can be resubmitted once the person is confirmed.",
          "12 CFR 1024.38(b)(1)(vi) requires servicers covered by that section to keep policies and procedures reasonably designed so that, on notice of a borrower's death, they can promptly facilitate communication with potential successors, promptly describe the documents they need, and promptly make a confirmation determination and notify the person of the result. The rule's word is \"promptly.\" It gives no number of days.",
          "In Idaho the person with authority over a decedent's estate is the personal representative, and that authority comes from being appointed and issued letters. Our guide to [selling a house in probate in Idaho](/guides/selling-a-house-in-probate-in-idaho) covers how letters are obtained in Ada County."
        ],
        "claims": [
          "im-cfpb-inherited-home-contact-servicer-proof",
          "im-regx-potential-successor-written-request",
          "im-regx-before-confirmation-limited-information",
          "im-regx-servicer-policies-after-death",
          "af-regx-scope",
          "pb-letters-required"
        ]
      },
      {
        "heading": "Inheriting the house is different from owing the debt",
        "body": [
          "Regulation X addresses liability in the notice a servicer may send to a confirmed successor in interest who is not liable on the loan. Under 12 CFR 1024.32(c)(1), that notice must explain that unless the successor assumes the mortgage loan obligation under State law, the successor \"is not liable for the mortgage debt and cannot be required to use the successor in interest's assets to pay the mortgage debt, except that the lender has a security interest in the property and a right to foreclose on the property, when permitted by law and authorized under the mortgage loan contract.\"",
          "The CFPB said much the same in a 2014 interpretive rule: where a successor acquires property that is subject to a mortgage, \"the successor is not personally liable for the associated debt, but may choose to assume the debt.\"",
          "The Regulation X notice is addressed to a successor who is not liable on the loan. A co-borrower, a spouse who signed the note, and anyone who later assumes the loan stand in a different position, and Idaho's rules on a married couple's debts and on claims against an estate are outside this page. Ask an Idaho attorney before assuming you owe nothing or that you owe everything.",
          "The same notice comes with an acknowledgment form. The rule says there is no time limit to return it, and that the servicer will not begin sending certain notices and communications until it is returned. Whether or not the form is signed, the notice must explain that the successor is entitled to submit notices of error, requests for information, and requests for a payoff statement."
        ],
        "claims": [
          "im-regx-successor-not-liable-unless-assumes",
          "im-cfpb-2014-successor-not-personally-liable-may-assume",
          "im-regx-successor-notice-acknowledgment-form",
          "im-regx-successor-may-request-payoff-and-information"
        ]
      },
      {
        "heading": "Choice one: keep paying, and ask about taking over the loan",
        "body": [
          "The CFPB suggests asking the servicer how to continue making payments on the loan or how to seek a loan modification. Its December 2024 report ties making the mortgage payments to avoiding foreclosure.",
          "Taking over the loan in your own name is a separate step, and it needs the lender's agreement. The CFPB's 2014 interpretive rule says that when a successor who already has title is added as an obligor on the existing loan, and that step is not an \"assumption\" as Regulation Z defines it, the step is not subject to the federal Ability-to-Repay Rule. The same document says creditors \"may agree\" to add the successor as a named obligor. It removes one federal requirement from the process. It does not oblige a creditor to say yes, and the status of that 2014 interpretation today is something to confirm with an attorney or a housing counselor.",
          "In its December 2024 report the CFPB said federal rules and mortgage program guidelines require servicers to help successor homeowners get the information they need to manage the existing mortgage and, if the homeowner chooses, to assume the existing loan terms. It also reported complaints from homeowners who said they were incorrectly told they had to refinance into a new loan. Whether a particular loan can be assumed depends on the loan and on who owns or insures it.",
          "A HUD-approved housing counselor can go through these options and help with the servicer. The CFPB says such agencies provide foreclosure prevention counseling free of charge, and that a counselor cannot promise that a borrower will keep the home."
        ],
        "claims": [
          "im-cfpb-inherited-home-ask-about-payments-and-help",
          "im-cfpb-spotlight-act-quickly-on-payments",
          "im-cfpb-2014-adding-successor-not-subject-to-atr",
          "im-cfpb-spotlight-refinance-pressure-reports",
          "im-garn-assumption-encouraged-not-required",
          "af-cfpb-housing-counselor-what-they-do"
        ]
      },
      {
        "heading": "Choice two: sell the house and pay the loan off",
        "body": [
          "The CFPB describes the payoff amount as how much must be paid to satisfy the loan and completely pay off the debt, and says it differs from the current balance because it includes interest through the payoff day and may include unpaid fees. Under Idaho Code 45-1514, once the obligation secured by a deed of trust is performed, the trustee reconveys the property on the beneficiary's written request.",
          "While the estate is open, the seller is the appointed personal representative, whose authority is set out in [selling a house in probate in Idaho](/guides/selling-a-house-in-probate-in-idaho), and Idaho Code 15-3-814 lets that representative pay a mortgage on an estate asset, in whole or in part, \"if it appears to be for the best interest of the estate.\"",
          "If the house would sell for less than the loan balance, the sale is a short sale and needs the lender. The CFPB defines a short sale as a sale for less than what is owed, possible only if the lender or servicer agrees.",
          "An heir's own sale, once the house has been distributed, is covered in [selling an inherited house in Idaho](/guides/selling-an-inherited-house-in-idaho)."
        ],
        "claims": [
          "af-cfpb-payoff-amount",
          "sk-reconveyance-on-performance",
          "pb-letters-required",
          "im-idaho-pr-may-pay-or-convey-encumbered-asset",
          "sk-cfpb-short-sale-definition"
        ]
      },
      {
        "heading": "Choice three: let the house go, and what a trustee's sale does",
        "body": [
          "Idaho Code 15-3-814 also lets a personal representative \"convey or transfer the assets to the creditor in satisfaction of his lien,\" where that appears to be in the best interest of the estate. A lender is not obliged by that section to accept the property.",
          "If payments simply stop, the lender can foreclose. What matters for an heir is who counts: Idaho Code 45-1506(2) includes among the people who must receive notice of the trustee's sale any successor in interest of the grantor whose interest is of record before the notice of default or is actually known to the trustee or beneficiary, which is a reason to record the estate's documents and tell the servicer early. Each step from default to sale, with its day counts, is in the [Idaho foreclosure timeline](/guides/idaho-foreclosure-timeline).",
          "Whether a balance left after a trustee's sale could reach an estate or any heir is a legal question for an Idaho attorney; how Idaho limits that balance is covered in [after a foreclosure sale in Idaho](/guides/after-a-foreclosure-sale-in-idaho)."
        ],
        "claims": [
          "im-idaho-pr-may-pay-or-convey-encumbered-asset",
          "ft-power-of-sale-or-judicial-option",
          "ft-notice-of-sale-recipients"
        ]
      },
      {
        "heading": "Selling an inherited house with a loan on it, or keeping it",
        "body": [
          "Selling and paying the loan off from the proceeds suits an estate or heir that has decided not to keep the house and would rather not carry the payments while the estate runs; [selling an inherited house](/sell-inherited-house-idaho) describes how that works with us.",
          "Keeping an inherited house is a conversation with the servicer, not with us: we cannot arrange an assumption or speak for the estate with the lender, we cannot stop a foreclosure, and we do not advise on law or tax. A HUD-approved housing counselor costs nothing and can help with that conversation. An heir with time to put the house on the open market may well get more there than from our offer. And where the loan is larger than the house is worth, the lender decides whether any sale can close."
        ],
        "claims": [
          "af-cfpb-payoff-amount",
          "af-cfpb-housing-counselor-what-they-do",
          "sk-cfpb-short-sale-definition"
        ]
      }
    ]
  },

  "reverse-mortgage-after-the-borrower-dies-in-idaho": {
    "intro": [
      "For a Home Equity Conversion Mortgage (HECM), the FHA-insured reverse mortgage, federal regulation 24 CFR 206.27 says the loan balance becomes due and payable in full when a borrower dies and the home is not the principal residence of at least one surviving borrower. Under 24 CFR 206.125 the lender then sends a due and payable notice to the estate and heirs, who have 30 days from the date of that notice to pay the balance, sell the home, or give the lender a deed in lieu of foreclosure. The CFPB says heirs can satisfy a HECM by selling the home for at least 95 percent of its appraised value when the balance is higher than the home's value, and that the timeline might be extended up to six months.",
      "This page describes what the federal HECM regulation, the CFPB, HUD and Idaho Code say, quoted from the official sources. The loan documents and the servicer's letters control the dates on a particular loan. Talk to an Idaho attorney or a HUD-approved housing counseling agency. We cannot stop a foreclosure, negotiate with a lender or servicer, or extend a deadline."
    ],
    "sections": [
      {
        "heading": "These rules cover HECMs, the FHA-insured reverse mortgage",
        "body": [
          "The CFPB lists three kinds of reverse mortgage loans: those insured by the Federal Housing Administration (FHA), proprietary loans that are not FHA-insured, and single-purpose loans offered by state and local governments. It says most reverse mortgage loans today are HECMs, and that non-HECM reverse mortgage loans are not federally insured. HUD says the HECM is the only reverse mortgage insured by the U.S. Federal Government.",
          "Everything on this page comes from the HECM rules in 24 CFR part 206 and from CFPB and HUD pages about HECMs. A proprietary or single-purpose reverse mortgage follows its own loan documents. The time limits and percentages below should not be assumed to apply to one.",
          "The CFPB describes how the loan works. The title to the home stays in the borrower's name. The borrower makes no monthly mortgage payments. Interest and fees are added to the balance each month, so the balance grows. The CFPB says \"the homeowners or their heirs will eventually have to pay back the loan, usually by selling the home.\""
        ],
        "claims": [
          "rv-cfpb-three-types-of-reverse-mortgage",
          "rv-hud-hecm-only-federally-insured",
          "rv-cfpb-reverse-mortgage-how-it-works"
        ]
      },
      {
        "heading": "When does a reverse mortgage become due after a death?",
        "body": [
          "24 CFR 206.27(c)(1) sets out what a HECM mortgage must say. The balance \"will be due and payable in full if a borrower dies and the property is not the principal residence of at least one surviving borrower.\" The same sentence carries an exception: due and payable status is deferred if the requirements of the Deferral Period for an Eligible Non-Borrowing Spouse are met.",
          "A death therefore does not always make the loan due. The CFPB says that when there is a co-borrower and one borrower dies, the co-borrower can remain in the home and keep receiving loan payments as long as they meet the obligations of the loan.",
          "The regulation treats an heir and a borrower differently. 24 CFR 206.3 defines a borrower as an original borrower under the HECM loan agreement and note, and says the term \"does not include successors or assigns of a borrower.\""
        ],
        "claims": [
          "rv-hecm-due-when-last-borrower-dies",
          "rv-cfpb-coborrower-remains-in-home",
          "rv-hecm-borrower-definition"
        ]
      },
      {
        "heading": "What notice do heirs get, and how long do they have?",
        "body": [
          "24 CFR 206.125(a) puts the first steps on the lender, which the regulation calls the mortgagee. The mortgagee must notify the FHA Commissioner within 60 days of the mortgage becoming due and payable because of a death. It must then notify the borrower's estate and heirs, as applicable, that the mortgage is due and payable, within 30 days of the later of notifying the Commissioner or receiving the Commissioner's approval, if needed.",
          "The regulation then says the mortgagee \"shall give the applicable party 30 days from the date of notice\" to take one of the listed actions.",
          "The CFPB describes it the same way. Once heirs receive a due and payable notice, \"they have 30 days to buy, sell, or turn the home over to the lender to satisfy the debt.\" The CFPB adds that \"it might be possible for the timeline to be extended up to six months so your heirs can sell the home or obtain their own loan to purchase the home.\" The CFPB's wording is that an extension might be possible. It does not describe one as automatic.",
          "HUD publishes a one-page fact sheet for heirs, dated 9/2019. It says the lender \"may approve 90-day extensions\" with satisfactory documentation that the estate or heirs are actively trying to sell the property or repay the loan. The same fact sheet words the first deadline differently from the regulation: it says the loan must be satisfied \"within 30 days of the date of the borrower's death.\" The regulation and the newer CFPB page both count from the notice. The servicer's letter states the dates it is applying, and the fact sheet tells heirs to contact the HECM lender immediately."
        ],
        "claims": [
          "rv-hecm-due-notice-30-days-to-act",
          "rv-cfpb-heirs-30-days-up-to-six-months",
          "rv-hud-fact-sheet-30-days-and-90-day-extensions",
          "rv-hud-fact-sheet-taxes-insurance-estate"
        ]
      },
      {
        "heading": "The options: pay the loan off, sell the house, or deed it to the lender",
        "body": [
          "24 CFR 206.125(a)(2) lists the actions open to the notified party. They include paying the outstanding loan balance in full, with accrued interest, mortgage insurance premium and mortgagee advances; selling the property; and providing the mortgagee with a deed in lieu of foreclosure. The list ends with any other actions the Commissioner permits through notice.",
          "On a sale, the regulation sets a floor. The property may be sold for an amount not less than the amount the Commissioner determines through notice, \"which shall not exceed 95 percent of the appraised value,\" with the net proceeds applied to the loan balance. The regulation itself caps the floor at 95 percent. The working figure comes from HUD's notice, which the servicer applies. The CFPB and HUD both describe it to consumers as a sale for at least 95 percent of the appraised value.",
          "Keeping the house is where the official sources do not read alike. The CFPB page last reviewed on August 28, 2026 says \"to keep the home, heirs must pay the full loan balance.\" HUD's 2019 fact sheet says the same: if heirs prefer to keep the home, the loan balance \"must be paid off in full.\" A CFPB page last reviewed on January 2, 2025 says heirs who want to keep the home repay \"either the full loan balance or 95 percent of the home's appraised value\", whichever is less.",
          "The regulation says that for this section, \"sell includes the transfer of title by operation of law,\" and the HUD fact sheet says any post-death transfer is considered a sale. What a servicer will accept from an heir who wants to keep the house is a question for the servicer, in writing, and for an attorney or a HUD-approved housing counseling agency."
        ],
        "claims": [
          "rv-hecm-options-after-due-notice",
          "rv-hecm-sale-floor-95-percent-appraised",
          "rv-cfpb-heirs-keep-full-balance-sell-95-percent",
          "rv-hud-fact-sheet-sell-95-or-pay-in-full",
          "rv-cfpb-heirs-lesser-of-balance-or-95-percent"
        ]
      },
      {
        "heading": "Selling when the loan balance is higher than the home's value",
        "body": [
          "The 95 percent figure is measured against an appraisal the lender orders. Under 24 CFR 206.125(b), the mortgagee must have the property appraised no later than 30 days after an applicable party requests it in connection with a potential sale. When the mortgage is due and payable, the appraisal is at the mortgagee's expense, and the mortgagee has a right to be reimbursed out of the sale proceeds.",
          "24 CFR 206.125(c) covers the sale itself. Where the HECM is due and payable when the contract is signed, \"the borrower or other party with legal right to dispose of the property\" may sell it for the amount set under the 95 percent rule. The mortgagee must then satisfy the mortgage of record to facilitate the sale. Two conditions come with that: there are no junior liens, and all the net proceeds from the sale are paid to the mortgagee.",
          "The CFPB explains both outcomes. If the home is worth more than the amount owed, heirs can sell it, repay the loan, \"and keep the difference.\" If the home is worth less than the amount owed, heirs can pay off the loan by selling for at least 95 percent of the appraised value, and \"the rest of the loan is covered by the mortgage insurance that the reverse mortgage borrower paid during the duration of the loan.\"",
          "On personal liability, 24 CFR 206.27(b)(8) requires a HECM mortgage to say that \"the borrower shall have no personal liability for payment of the outstanding loan balance,\" that the mortgagee \"shall enforce the debt only through sale of the property,\" and that the mortgagee may not obtain a deficiency judgment against the borrower if the mortgage is foreclosed. Idaho's general statute for deeds of trust, Idaho Code 45-1512, allows a money judgment for the balance to be sought within 3 months after a trustee's sale. How the federal provision and the Idaho statute apply to a particular estate is a question for an Idaho attorney."
        ],
        "claims": [
          "rv-hecm-appraisal-within-30-days-of-request",
          "rv-hecm-sale-by-party-with-legal-right",
          "rv-hecm-sale-floor-95-percent-appraised",
          "rv-cfpb-sale-surplus-or-insurance-covers-rest",
          "rv-hecm-no-personal-liability-no-deficiency",
          "ss-trustee-sale-deficiency-three-months"
        ]
      },
      {
        "heading": "What if a spouse who was not on the loan still lives in the house?",
        "body": [
          "The HECM rules have a separate track for a [surviving spouse](/guides/selling-a-house-after-a-spouse-dies-in-idaho) who was not a borrower. 24 CFR 206.3 defines the Deferral Period as the time after the death of the last surviving borrower during which due and payable status is deferred for an Eligible Non-Borrowing Spouse.",
          "24 CFR 206.55 sets the conditions. The spouse must have been married to the borrower at loan closing and for the rest of the borrower's life. The spouse must have been disclosed to the lender at origination and specifically named as an Eligible Non-Borrowing Spouse in the loan documents. The spouse must have occupied the home, and continue to occupy it, as a principal residence. The Commissioner may prescribe other requirements.",
          "The section adds duties after the death. Within 90 days from the death of the last surviving borrower, the spouse must establish legal ownership or another ongoing legal right to remain in the property for life. The spouse must also make sure the borrower's other obligations under the loan documents continue to be met.",
          "The regulation is strict about who qualifies. A spouse who was ineligible at loan origination \"is not subsequently eligible for a Deferral Period when the borrowing spouse dies.\" If a non-borrowing spouse no longer meets the qualifying attributes, the HECM becomes immediately due and payable. 24 CFR 206.55(f) also says nothing in the section interferes with the ability of the estate or heirs to dispose of the property if they are otherwise legally entitled to.",
          "The CFPB says the process differs by loan age. It describes one process for HECMs with FHA case numbers assigned on or after August 4, 2014 and another for earlier loans. It says an Eligible Non-Borrowing Spouse \"will not get any money from the reverse mortgage\" and that qualifying \"may be difficult.\" It suggests help from an attorney or a HUD-approved housing counseling agency."
        ],
        "claims": [
          "rv-hecm-deferral-period-definition",
          "rv-hecm-eligible-spouse-qualifying-attributes",
          "rv-hecm-deferral-90-days-legal-right",
          "rv-hecm-ineligible-spouse-due-immediately",
          "rv-cfpb-nonborrowing-spouse-case-number-date"
        ]
      },
      {
        "heading": "Who has the legal right to sell the house in Idaho?",
        "body": [
          "The federal rule lets a \"party with legal right to dispose of the property\" sell. It does not say who that is, and the regulation counts its 30 days without mentioning probate.",
          "Where the house is in a probate estate, that party is a personal representative who has been appointed and issued letters; how that happens in Ada County is in [selling a house in probate in Idaho](/guides/selling-a-house-in-probate-in-idaho), and a sale by an heir after distribution is in [selling an inherited house in Idaho](/guides/selling-an-inherited-house-in-idaho).",
          "The house also has to be carried in the meantime. HUD's fact sheet says property taxes and insurance \"remain the responsibility of the borrower's estate until title is transferred.\" Those bills keep arriving while the estate is opened and the sale is arranged, so whoever is acting for the estate should know who is paying them."
        ],
        "claims": [
          "rv-hecm-sale-by-party-with-legal-right",
          "rv-hecm-due-notice-30-days-to-act",
          "pb-letters-required",
          "rv-hud-fact-sheet-taxes-insurance-estate"
        ]
      },
      {
        "heading": "If nobody acts: deed in lieu, foreclosure, and who to call",
        "body": [
          "A deed in lieu of foreclosure hands the house to the lender. Under 24 CFR 206.125(f), the mortgagee must accept one from the borrower or other party with legal right to dispose of the property, provided it is filed for recording within 9 months of the due date and the mortgagee is able to obtain good and marketable title. In exchange, the mortgagee cancels the credit instrument and satisfies the mortgage of record.",
          "If the loan is not paid, the house is not sold and no deed is given, the regulation turns to foreclosure. 24 CFR 206.125(d) requires the mortgagee to commence foreclosure within six months of the due and payable date, or within such additional time as the Commissioner approves. 24 CFR 206.129(d)(1) ties that date to when the mortgagee notifies or should have notified the Commissioner. This is a deadline on the lender, and the regulation gives heirs no fixed six months. Idaho Code 45-1505 allows a deed of trust to be foreclosed by a trustee's sale when its conditions are met. In that process, Idaho Code 45-1506 requires notice of the trustee's sale at least 120 days before the sale date. Idaho Code 45-1508 says the people given notice have no right to redeem the property from the purchaser after the sale. Our [Idaho foreclosure timeline](/guides/idaho-foreclosure-timeline) walks through each step.",
          "The federal loss mitigation procedures in Regulation X do not reach these loans. 12 CFR 1024.30 exempts a servicer of a reverse mortgage transaction from sections 1024.38 through 1024.41, except as section 1024.41(j) provides.",
          "The first call is to the servicer. HUD's fact sheet says to \"contact the HECM lender immediately to review your responsibilities and options.\" The CFPB says heirs can consult a HUD-approved housing counseling agency or an attorney. It describes a housing counselor at a HUD-approved agency as trained and certified by the government, and says a counselor cannot promise that anyone will keep a home."
        ],
        "claims": [
          "rv-hecm-deed-in-lieu-nine-months",
          "rv-hecm-foreclosure-within-six-months",
          "rv-hecm-due-and-payable-date-definition",
          "id-trustee-sale-120-day-notice",
          "ft-sale-final-no-redemption",
          "af-regx-scope",
          "rv-hud-fact-sheet-taxes-insurance-estate",
          "rv-cfpb-heirs-30-days-up-to-six-months",
          "af-cfpb-housing-counselor-what-they-do",
          "ft-foreclosure-conditions"
        ]
      },
      {
        "heading": "When heirs should sell a reverse-mortgage house to us, and when not",
        "body": [
          "The CFPB says that when a home is worth more than the amount owed, heirs can sell it, repay the loan and keep the difference, and that is the case where a sale to us can work. We can only buy from someone with the legal right to sell, and the section above points to how a personal representative gets that authority. Our page on [selling an inherited house](/sell-inherited-house-idaho) explains how that works with us.",
          "We are the wrong fit in several cases. Where the balance is higher than the home's value, the price has to meet the amount set under the 95 percent rule, measured against the lender's appraisal, and our offer may be lower than that. Listing the house on the open market may bring a higher price than we would pay, if the notice period allows the time. A deed in lieu is between the estate and the lender and does not involve us. We cannot stop a foreclosure, negotiate with a servicer, obtain an extension, or give legal or tax advice."
        ],
        "claims": [
          "rv-hecm-sale-floor-95-percent-appraised",
          "rv-hecm-sale-by-party-with-legal-right",
          "pb-letters-required",
          "rv-cfpb-sale-surplus-or-insurance-covers-rest"
        ]
      }
    ]
  },

  "taxes-when-you-sell-a-house-in-idaho": {
    "intro": [
      "A house sale can produce a capital gain, and income tax is figured on the gain, not on the sale price. The IRS says a seller with a gain on a main home may qualify to exclude up to $250,000 of it from income, or up to $500,000 on a joint return, if the ownership and use tests are met. Idaho starts from federal taxable income, and Idaho Code 63-3022H allows an individual a deduction of 60% of the capital gain net income from qualified Idaho property, a category that includes real property held at least twelve months as that section defines real property.",
      "This page describes what the IRS, the Idaho Code and the Idaho State Tax Commission say, quoted from the official sources as they read on November 13, 2026. It is not tax or legal advice and it does not apply any rule to your sale. Several figures below belong to tax year 2025 because the 2026 editions had not been published, and each one is labeled. Ask a tax professional about your own return before you rely on any of it. Property tax is a separate subject, covered in our guide to [Idaho property taxes when you sell](/guides/idaho-property-taxes-when-you-sell)."
    ],
    "sections": [
      {
        "heading": "The federal exclusion on a main home: up to $250,000, or $500,000 on a joint return",
        "body": [
          "IRS Topic 701, last reviewed by the IRS on November 9, 2026, says that if you have a capital gain from the sale of your main home, you may qualify to exclude up to $250,000 of that gain from your income, or up to $500,000 if you file a joint return with your spouse.",
          "Topic 701 says that in general you must meet two tests. The ownership test is met by owning the home for at least 24 months out of the 5 years leading up to the date of the sale. The use test is met by using the home as a residence for at least 24 months of the previous 5 years. The two tests can be met during different 2-year periods, but both must fall inside the 5-year period ending on the date of the sale.",
          "Publication 523, the IRS guide to selling a home, adds detail. Its current edition is the 2025 edition, written for 2025 returns. It says that for a married couple filing jointly only one spouse has to meet the ownership requirement, but each spouse must meet the residence requirement individually to get the full exclusion. It counts the residence requirement as a total of 24 months (730 days), which does not have to be a single block of time.",
          "Two limits sit next to the tests. Topic 701 says you are generally not eligible if you excluded the gain from the sale of another home during the two-year period before this sale. Publication 523 says a seller who does not meet the Eligibility Test may still qualify for a partial exclusion if the main reason for the sale was a change in workplace location, a health issue, or an unforeseeable event. The publication defines each of those terms."
        ],
        "claims": [
          "cg-irs-exclusion-250k-500k",
          "cg-irs-ownership-and-use-tests",
          "cg-irs-pub523-joint-return-tests",
          "cg-irs-two-year-lookback",
          "cg-irs-partial-exclusion"
        ]
      },
      {
        "heading": "How the IRS measures gain: amount realized minus adjusted basis",
        "body": [
          "Publication 523 (2025) says that to figure the gain or loss on a main home you need the selling price, the amount realized, and the adjusted basis. Its worksheet describes the amount realized as the sale price minus selling expenses. You subtract the adjusted basis from the amount realized. The mortgage balance is not one of the terms in that formula.",
          "IRS Topic 703 says that in most situations the basis of an asset is its cost to you. Basis then moves. Topic 703 says to increase it by items such as the cost of improvements that add to the value of the property, and to decrease it by items such as allowable depreciation and insurance reimbursements for casualty and theft losses. The result is the adjusted basis.",
          "If the adjusted basis is greater than the amount realized, Publication 523 says you sold your home at a loss. It says you cannot deduct that loss, and that you do not need to pay tax on the money you received from the sale.",
          "For gain that is taxable, IRS Topic 409 separates long-term from short-term. Generally a gain is long-term if you held the asset for more than one year and short-term if you held it one year or less, and net short-term gains are taxed as ordinary income. Topic 409 notes exceptions to the holding rule, including for property acquired from a decedent, and sends readers to Publication 544 for them. For taxable years beginning in 2025, Topic 409 says the rate on most net capital gain is no higher than 15% for most individuals, that some or all of it may be taxed at 0%, and that a 20% rate applies above the income thresholds set for the 15% rate."
        ],
        "claims": [
          "cg-irs-gain-is-amount-realized-less-basis",
          "cg-irs-basis-cost-and-adjustments",
          "cg-irs-loss-on-home-not-deductible",
          "cg-irs-long-term-more-than-one-year",
          "cg-irs-capital-gain-rates-ty2025"
        ]
      },
      {
        "heading": "Rental or business use can leave part of the gain taxable",
        "body": [
          "The exclusion is written for a main home, and Publication 523 (2025) narrows it where the property was used another way. It says gain from the sale of a main home is not excludable if it is allocable to periods of nonqualified use. Nonqualified use means any period after 2008 when neither you nor your spouse or former spouse used the property as your main home, with certain exceptions that the publication lists.",
          "Depreciation is treated separately. Publication 523 says that if you were entitled to take depreciation deductions because you used your home for business or as rental property, you cannot exclude the part of your gain equal to any depreciation allowed or allowable for periods after May 6, 1997. Topic 409 says the portion of any unrecaptured section 1250 gain from selling section 1250 real property is taxed at a maximum 25% rate, again for taxable years beginning in 2025.",
          "A house that was a rental for all or part of the time you owned it calls for a tax professional and your depreciation records."
        ],
        "claims": [
          "cg-irs-nonqualified-use",
          "cg-irs-depreciation-not-excludable",
          "cg-irs-capital-gain-rates-ty2025"
        ]
      },
      {
        "heading": "What is the basis of an inherited house?",
        "body": [
          "An inherited house does not use the previous owner's purchase price. Publication 523 (2025) says that if you inherited your home from a decedent, your basis is the fair market value of the property on the date of the decedent's death, or on the later alternate valuation date chosen by the personal representative of the estate. If a federal estate tax return (Form 706) was filed or required, the value listed on that return is your basis. The IRS wording is fair market value at death, and that value can be lower than what the decedent paid as well as higher.",
          "Publication 551, revised December 2025, states the same rule for property generally. The basis of property inherited from a decedent is generally the fair market value at the date of the individual's death, or the value on the alternate valuation date if the personal representative chooses it. The publication lists other possibilities and exceptions.",
          "Idaho is one of the community property states Publication 551 names. It says that when either spouse dies, the total value of the community property, even the part belonging to the surviving spouse, generally becomes the basis of the entire property. For that rule to apply, at least half the value of the community property interest must be includible in the decedent's gross estate. Whether a particular house was community property is a question of Idaho law for an attorney.",
          "The home-sale exclusion and the basis rule are different things. The exclusion depends on the seller's own ownership and use of a main home. The basis rule changes the number the gain is measured from. Our guide to [selling an inherited house in Idaho](/guides/selling-an-inherited-house-in-idaho) covers who has authority to sell."
        ],
        "claims": [
          "cg-irs-inherited-home-basis-pub523",
          "cg-irs-inherited-basis-pub551",
          "cg-irs-community-property-basis",
          "cg-irs-ownership-and-use-tests"
        ]
      },
      {
        "heading": "Form 1099-S: the closing agent may report the sale to the IRS",
        "body": [
          "The person responsible for closing files Form 1099-S to report the sale of real estate. There is a narrow exception for a residence sold for $250,000 or less, or $500,000 where the certification says the seller is married. The filer need not report that sale if each seller signs a written certification, under penalties of perjury, that the house was the seller's principal residence and the full gain is excludable, and the filer is not required to obtain one. The exception is to reporting, not to tax. Who files the form, why the closing agent asks for your taxpayer identification number, and the separate withholding rule for a foreign seller are covered in [how a property sale closes in Idaho](/guides/how-a-property-sale-closes-in-idaho).",
          "What matters for your return is the next step. Topic 701 says that if you receive a Form 1099-S you must report the sale of the home on your return even if the gain is excludable. It also says you must report the sale if you cannot exclude all of the gain. A form that arrives is not a bill, and a form that does not arrive does not mean nothing needs reporting."
        ],
        "claims": [
          "cl-1099s-reports-real-estate-sales",
          "cl-1099s-principal-residence-certification",
          "cg-irs-report-sale-if-1099s",
          "cl-firpta-buyer-withholds-15-percent"
        ]
      },
      {
        "heading": "How Idaho taxes the gain, for residents and nonresidents",
        "body": [
          "Idaho's income tax starts from the federal figure. Idaho Code 63-3011B defines taxable income as \"federal taxable income as determined under the Internal Revenue Code\". Section 63-3011C defines Idaho taxable income as that amount \"as modified pursuant to the Idaho adjustments specifically provided in this chapter\". The capital gains deduction described in the next section is one of those adjustments.",
          "The Idaho State Tax Commission states that the income tax rate for 2025 is 5.3% on Idaho taxable income. The Commission also says that gross income includes gains from property sales.",
          "Residency decides how much income Idaho reaches. The Tax Commission says Idaho taxes all of a resident's income, including income from sources outside Idaho, and taxes only a nonresident's income from Idaho sources. It defines Idaho source income as income from transactions or activities that take place in Idaho, or from property in Idaho.",
          "The statute is specific about real estate. Under Idaho Code 63-3026A, a nonresident's Idaho taxable income includes only the components derived from or related to sources within Idaho, and income is from an Idaho source when it is attributable to \"the ownership or disposition of any interest in real or tangible personal property located in this state\". The Tax Commission says nonresidents of Idaho must file if their total gross income from Idaho sources is more than $2,500. A seller who [lives in another state](/guides/selling-an-idaho-house-from-out-of-state) should ask a tax professional how the two states' returns fit together."
        ],
        "claims": [
          "cg-id-taxable-income-is-federal-as-modified",
          "cg-istc-rate-2025",
          "cg-istc-residency-what-idaho-taxes",
          "cg-istc-idaho-source-income-property",
          "cg-id-3026a-nonresident-real-property-source"
        ]
      },
      {
        "heading": "Idaho's capital gains deduction: what Idaho Code 63-3022H covers",
        "body": [
          "Idaho Code 63-3022H(1) gives an individual taxpayer who reports capital gain net income a deduction of sixty percent of the capital gain net income from the sale or exchange of \"qualified property\". The sixty percent is a deduction taken in determining Idaho taxable income.",
          "Subsection (3) defines qualified property. The property must have had an Idaho situs at the time of sale, and one of the listed categories is \"Real property held at least twelve (12) months\". The other categories cover business equipment, livestock, timber and certain partnership interests.",
          "The statute's definition of real property is narrower than everyday speech. Subsection (6) says real property \"means land\" and includes a qualified conservation easement, certain grazing permits or leases, and any other property defined in section 1250(c) of the Internal Revenue Code as \"section 1250 property\" conveyed in perpetuity. The words house, home and residence do not appear in the section. Subsection (7) excludes property that has been depreciated under section 1245 of the Internal Revenue Code.",
          "The Tax Commission's own form shows how it administers the deduction. Its Form CG for tax year 2025 has a line 2 for \"Qualifying capital gain from sale of personal residence from federal Schedule D\", and the instructions say to enter there \"the taxable gain from the sale of your Idaho home from federal Schedule D\". A form line is not a ruling on any one sale, and the gain still has to meet the statute's tests.",
          "Subsection (2) sets limits. The deduction is limited to the capital gain net income from all property included in taxable income, and gains treated as ordinary income by the Internal Revenue Code do not qualify. The Tax Commission adds that gains from real property not located in Idaho do not qualify, and that the deduction is computed on Form CG. Whether a given sale produces a qualifying gain, and how much, is a question for a tax professional."
        ],
        "claims": [
          "cg-id-3022h-sixty-percent-deduction",
          "cg-id-3022h-real-property-twelve-months",
          "cg-id-3022h-real-property-definition",
          "cg-istc-form-cg-2025-residence-line",
          "cg-id-3022h-limits",
          "cg-istc-deduction-up-to-60-idaho-property"
        ]
      },
      {
        "heading": "A sale for less than the loan balance raises a different tax question",
        "body": [
          "Everything above is about gain; where a lender accepts less than it is owed, the IRS says the canceled amount is in general taxable, and how that and its exclusions apply to a short sale or deed in lieu is covered in [short sales and deeds in lieu in Idaho](/guides/short-sale-vs-deed-in-lieu-in-idaho)."
        ],
        "claims": [
          "ss-irs-canceled-debt-generally-taxable"
        ]
      },
      {
        "heading": "Choosing a closing date for tax reasons",
        "body": [
          "Several rules on this page turn on dates. The ownership and use tests count back five years from the date of sale, a gain is long-term only after more than a year of holding, and Idaho's deduction needs real property held at least twelve months. A tax professional may therefore care which day the sale closes, and a sale to us closes on the date you pick.",
          "The tax itself does not change with the buyer. The exclusion, the basis and the Idaho deduction apply the same way to a listing, and a listing will often bring a higher price when the house is ready for the market and there is time to wait. We do not give tax advice and cannot tell you what you will owe. Bring your purchase records, improvement records and any depreciation history to a tax professional before you choose."
        ],
        "claims": [
          "cg-irs-ownership-and-use-tests",
          "cg-irs-long-term-more-than-one-year",
          "cg-id-3022h-real-property-twelve-months"
        ]
      }
    ]
  },

  "bankruptcy-and-foreclosure-in-idaho": {
    "intro": [
      "A bankruptcy petition triggers the automatic stay in 11 U.S.C. 362, and the U.S. Courts say that in a chapter 13 case the stay stops a foreclosure proceeding as soon as the petition is filed. The stay can end: section 362(d) lets a creditor ask the bankruptcy court for relief from it, and Idaho Code 45-1506A lets a trustee's sale be rescheduled after the stay expires or terminates. The U.S. Courts also say the debtor may still lose the home if the foreclosure sale is completed under state law before the petition is filed, or if the regular mortgage payments that come due after filing are not made.",
      "This page describes what the Bankruptcy Code, Idaho Code and the federal courts' own publications say, quoted from the official sources. It is not legal advice and it is not applied to your loan, your sale date or your case. Whether to file, when, and under which chapter are decisions to make with a bankruptcy attorney. We are a property buyer. We cannot stop a foreclosure, negotiate with a lender or promise an outcome."
    ],
    "sections": [
      {
        "heading": "What the automatic stay is, in the statute's words",
        "body": [
          "Section 362(a) of the Bankruptcy Code says a petition \"operates as a stay, applicable to all entities\" of a list of acts. The list includes any act to obtain possession of property of the estate or to exercise control over it, any act to create, perfect, or enforce any lien against property of the estate, and any act to collect a claim against the debtor that arose before the case began.",
          "Subsection (a) does not use the word foreclosure. The plain statement comes from the U.S. Courts, which say of chapter 13: \"The automatic stay stops the foreclosure proceeding as soon as the individual files the chapter 13 petition.\" Idaho's trust deed statute points the same way. Idaho Code 45-1506A deals with a sale that \"cannot be held at the time scheduled by reason of automatic stay provisions of the U.S. bankruptcy code (11 U.S.C. 362)\".",
          "The U.S. Courts attach three qualifiers. Filing stops \"most\" collection actions. It does not stay \"certain types of actions\" listed in section 362(b). And \"the stay may be effective only for a short time in some situations.\""
        ],
        "claims": [
          "bk-362a-stay-scope",
          "bk-uscourts-stay-described",
          "af-uscourts-chapter-13-foreclosure",
          "ft-rescheduled-sale-after-stay"
        ]
      },
      {
        "heading": "A creditor can ask the court to lift the stay",
        "body": [
          "Section 362(d) says that on request of a party in interest, and after notice and a hearing, the court \"shall grant relief from the stay\" in the situations it lists. Relief can mean terminating, annulling, modifying or conditioning the stay. The first ground is \"for cause, including the lack of adequate protection of an interest in property\" of the party asking. The second applies to a stay of an act against property where the debtor does not have an equity in the property and the property is not necessary to an effective reorganization.",
          "Section 362(e) sets clocks on that request. Thirty days after a request for relief from the stay of an act against property of the estate, the stay ends as to the party that asked, unless the court orders it continued. In an individual's chapter 7, 11 or 13 case, the stay terminates 60 days after the request unless the court decides within that period or the period is extended. These are deadlines for handling a request. They do not measure how long a stay lasts.",
          "Earlier cases change the picture. Under section 362(c)(3), if an individual had a case pending within the preceding 1-year period that was dismissed, the stay as to a debt or property securing that debt terminates with respect to the debtor on the 30th day after the later case is filed, unless the court extends it on a showing of good faith. Under section 362(c)(4), if two or more cases were pending within the previous year and were dismissed, the stay does not go into effect at all unless a party asks within 30 days and shows the later case was filed in good faith.",
          "Section 362(d)(4) addresses real property directly. A secured creditor is entitled to relief if the court finds the filing was part of a scheme to delay, hinder, or defraud creditors that involved either a transfer of an interest in the property without the secured creditor's consent or court approval, or multiple bankruptcy filings affecting the property. If recorded under state law, that order binds any other bankruptcy case affecting the property filed within 2 years, subject to a later debtor's motion for relief."
        ],
        "claims": [
          "bk-362d-relief-from-stay",
          "bk-362e-thirty-and-sixty-days",
          "bk-362c3-prior-case-thirty-days",
          "bk-362c4-two-prior-cases-no-stay",
          "bk-362d4-scheme-order-two-years"
        ]
      },
      {
        "heading": "What Idaho's trust deed statute says about a sale stopped by a stay",
        "body": [
          "An Idaho trust deed foreclosure requires notice of the trustee's sale at least 120 days before the day fixed for the sale, as [the Idaho foreclosure timeline](/guides/idaho-foreclosure-timeline) sets out. The clocks after a bankruptcy stay are shorter.",
          "Under Idaho Code 45-1506A, a sale that could not be held because of the automatic stay may be rescheduled and conducted after the stay expires or terminates. Notice of the rescheduled sale must be mailed at least 30 days before the new date and published once a week for three successive weeks, with the last publication at least 10 days before the sale.",
          "Idaho Code 45-1506B covers a stay that is lifted before the original sale date. A person with the right to reinstate may ask the trustee in writing, before the time set for the original sale, to postpone the sale so that at least 115 days elapse from the recording of the notice of default to the new sale date, not counting the time the stay was in effect.",
          "A sale that has already been held is covered in [after a foreclosure sale in Idaho](/guides/after-a-foreclosure-sale-in-idaho), including the narrow case of a sale made invalid by a stay, and whether that applies to a given sale is a question for a bankruptcy attorney."
        ],
        "claims": [
          "id-trustee-sale-120-day-notice",
          "ft-rescheduled-sale-after-stay",
          "ft-stay-lifted-postponement-request",
          "as-rescission-of-trustee-deed-invalid-sale"
        ]
      },
      {
        "heading": "Chapter 7, as the U.S. Courts describe it",
        "body": [
          "The U.S. Courts describe chapter 7 as liquidation: \"the sale of a debtor's nonexempt property and the distribution of the proceeds to creditors.\" There is no repayment plan. A bankruptcy trustee gathers and sells the debtor's nonexempt assets and pays creditors from the proceeds. The page warns that \"the filing of a petition under chapter 7 may result in the loss of property.\"",
          "On when a chapter 7 trustee sells, the U.S. Courts say the trustee sells the debtor's property if it is free and clear of liens and not exempt, or \"if it is worth more than any security interest or lien attached to the property and any exemption that the debtor holds in the property.\" If all the debtor's assets are exempt or subject to valid liens, the trustee will normally file a \"no asset\" report. The page says most chapter 7 cases involving individual debtors are no asset cases.",
          "A chapter 7 discharge does not remove the mortgage lien. The U.S. Courts say \"a bankruptcy discharge does not extinguish a lien on property\" and that secured creditors may retain some rights to seize property securing a debt even after a discharge is granted."
        ],
        "claims": [
          "bk-uscourts-chapter-7-liquidation",
          "bk-uscourts-chapter-7-trustee-sells-when",
          "bk-uscourts-discharge-does-not-remove-lien"
        ]
      },
      {
        "heading": "Chapter 13 and catching up on mortgage arrears through a plan",
        "body": [
          "The U.S. Courts describe chapter 13 as adjustment of debts of an individual with regular income, also called a wage earner's plan. The debtor proposes a plan to repay all or part of the debts in installments, usually over three to five years, and no plan may run longer than five years.",
          "On mortgages, the U.S. Courts say that by filing under chapter 13 a person can halt foreclosure proceedings and may cure delinquent mortgage payments over time. The same page adds: \"Nevertheless, they must still make all mortgage payments that come due during the chapter 13 plan on time.\" The page adds that payments to the home mortgage lender may be made over the original loan schedule so long as any arrearage is made up during the plan.",
          "The statute behind this is 11 U.S.C. 1322. Subsection (b)(5) lets a plan provide for \"the curing of any default within a reasonable time and maintenance of payments while the case is pending\" on a long-term secured claim. Subsection (c)(1) says a default on a lien on the debtor's principal residence may be cured \"until such residence is sold at a foreclosure sale that is conducted in accordance with applicable nonbankruptcy law.\" The section does not say at what moment an Idaho trustee's sale counts as sold for this purpose. That is a question for a bankruptcy attorney.",
          "A plan carries duties. The U.S. Courts say the debtor must start making plan payments to the trustee within 30 days after filing, even before the court approves the plan, and may not incur new debt without consulting the trustee. If the debtor fails to make the payments due under the confirmed plan, the court may dismiss the case or convert it to a chapter 7 liquidation. Under section 362(c), the stay of an act against property of the estate continues until the property is no longer property of the estate, and the stay of any other act continues until the case is closed or dismissed or a discharge is granted or denied, whichever comes first."
        ],
        "claims": [
          "bk-uscourts-chapter-13-described",
          "bk-uscourts-chapter-13-cure-over-time",
          "af-uscourts-chapter-13-foreclosure",
          "bk-1322-cure-until-foreclosure-sale",
          "bk-uscourts-chapter-13-payments-and-failure",
          "bk-362c-stay-duration"
        ]
      },
      {
        "heading": "Selling a house during a bankruptcy case runs through the case",
        "body": [
          "The U.S. Courts say that commencement of a bankruptcy case creates an estate, and that \"the estate technically becomes the temporary legal owner of all the debtor's property.\"",
          "The sale power over that property is in 11 U.S.C. 363(b)(1): \"The trustee, after notice and a hearing, may use, sell, or lease, other than in the ordinary course of business, property of the estate\". In chapter 13, section 1303 gives the debtor, exclusive of the trustee, the rights and powers of a trustee under section 363(b), and section 1306(b) says the debtor remains in possession of all property of the estate except as provided in a confirmed plan or the order confirming it.",
          "Read together, these sections place a sale of estate property inside the bankruptcy case, with notice and a hearing, in either chapter. How that notice and hearing run in a given case is a question for the case trustee or your bankruptcy attorney.",
          "Section 362(d)(4), described above, names a transfer of an interest in the property without the secured creditor's consent or court approval. If the house is in an open bankruptcy case, whether, how and when it can be sold are questions for the debtor's bankruptcy attorney and the case trustee, before any buyer."
        ],
        "claims": [
          "bk-uscourts-estate-temporary-owner",
          "bk-363b-sale-after-notice-and-hearing",
          "bk-1303-chapter-13-debtor-sale-powers",
          "bk-362d4-scheme-order-two-years"
        ]
      },
      {
        "heading": "In a bankruptcy case, Idaho debtors use Idaho's exemptions",
        "body": [
          "The U.S. Courts say the Bankruptcy Code lets an individual debtor protect some property because it is exempt under federal bankruptcy law or under the laws of the debtor's home state, and that many states have adopted their own exemption law in place of the federal exemptions. Idaho is one of them. Idaho Code 11-609 says that in any federal bankruptcy proceeding an individual debtor \"may exempt from property of the estate only such property as is specified under the laws of this state.\"",
          "One of those state exemptions is the creditor homestead, which protects up to $175,000 under Idaho Code 55-1003, and since 2025 each spouse may claim it separately. It gives no protection against judgments on a mortgage or deed of trust the owners signed. What it covers, when it starts and the full list of exceptions are on [Idaho's homestead exemption from creditors](/guides/idaho-homestead-exemption-from-creditors).",
          "The U.S. Courts' description of when a chapter 7 trustee sells property compares what the property is worth with the liens on it plus any exemption the debtor holds. We do not work that comparison through here, because which exemptions apply to a given debtor depends on the Bankruptcy Code and the facts. The U.S. Courts' own advice is: \"The debtor should consult an attorney to determine the exemptions available in the state where the debtor lives.\""
        ],
        "claims": [
          "bk-uscourts-exemptions-ask-an-attorney",
          "bk-idaho-exemptions-state-law-only",
          "id-homestead-creditor-175k",
          "hs-each-spouse-may-claim",
          "bk-homestead-subject-to-deeds-of-trust",
          "bk-uscourts-chapter-7-trustee-sells-when"
        ]
      },
      {
        "heading": "Credit counseling comes first, and the court is in Boise, Coeur d'Alene and Pocatello",
        "body": [
          "Under 11 U.S.C. 109(h)(1), an individual may not be a debtor unless, during the 180-day period ending on the date the petition is filed, the individual received a briefing from an approved nonprofit budget and credit counseling agency. Section 109(h)(3) has a narrow exception for a debtor who certifies exigent circumstances and an unsuccessful request for counseling, in a form satisfactory to the court. That exception lasts no more than 30 days after the petition is filed, or 15 days more if the court orders it for cause.",
          "The U.S. Trustee Program, which approves the agencies, says that if the credit counseling course is not completed before filing, \"the case could be dismissed.\" The U.S. Courts say a second course, debtor education, takes place after filing, and that only providers approved by the U.S. Trustee Program may issue the certificates.",
          "This counseling is separate from housing counseling. HUD says it funds free or very low-cost housing counseling nationwide. The non-bankruptcy options a housing counselor goes through are in [how to avoid foreclosure in Idaho](/guides/how-to-avoid-foreclosure-in-idaho).",
          "The federal bankruptcy court for Idaho is the U.S. Bankruptcy Court for the District of Idaho. The District of Idaho says its offices are located in Boise, Coeur d'Alene, and Pocatello.",
          "The U.S. Courts say: \"Seeking the advice of a qualified lawyer is strongly recommended because bankruptcy has long-term financial and legal consequences.\" The same page says a person who is unable to afford an attorney may qualify for free legal services. One filing also affects the next: the U.S. Courts say a person who voluntarily dismissed a case after creditors sought relief from the stay cannot file under any chapter during the following 180 days."
        ],
        "claims": [
          "bk-109h-credit-counseling-180-days",
          "bk-109h-exigent-circumstances-exception",
          "bk-ust-counseling-case-could-be-dismissed",
          "bk-uscourts-counseling-before-education-after",
          "af-hud-counseling-free-or-low-cost",
          "bk-idaho-bankruptcy-court-offices",
          "bk-uscourts-lawyer-strongly-recommended",
          "bk-uscourts-180-day-bar"
        ]
      },
      {
        "heading": "Selling instead of filing, or with a case already open",
        "body": [
          "An owner who has not filed, has decided to sell, and has time before the trustee's sale for a closing that pays off the loan can sell before that date. Such a sale to us uses our own capital, accepts the house in any condition and closes through a local title company on your date, and three weeks is realistic. A contract signed during the foreclosure period still carries the five-business-day cancellation right in Idaho Code 45-1603.",
          "Once a case is open, a sale of the house runs through it under section 363(b), and the bankruptcy attorney comes before any buyer. If the goal is to keep the house, chapter 13, the cure right and a housing counselor are the routes to weigh with that attorney. If there is time to list the house, a listing may bring a higher price than we would offer. We have no say in a bankruptcy case, and we cannot stop a foreclosure or negotiate with a lender."
        ],
        "claims": [
          "vb-cfpa-five-business-day-rescission",
          "bk-363b-sale-after-notice-and-hearing",
          "bk-uscourts-chapter-13-cure-over-time",
          "af-cure-within-115-days"
        ]
      }
    ]
  },

  "selling-a-house-with-unpermitted-work-in-ada-county": {
    "intro": [
      "Idaho's seller disclosure form asks directly whether any substantial additions or alterations were made without a building permit, and no exemption from the form depends on the house being sold as-is. Building permits and code enforcement in Ada County belong to the city the property sits in, or to Ada County for unincorporated land. Ada County, Boise and Eagle each have a written rule for seeking a permit after work has started. Each adds an investigation fee, Garden City doubles the permit fee, and none promises that a permit will be issued.",
      "This page describes what the statutes, local codes and agency pages say. Nothing here is legal advice, and none of it is applied to your property. As a direct buyer of property, we are in no position to say whether past work needed a permit, how to answer a disclosure question, or how an enforcement case will end. The building department for your address can answer the first question, and an Idaho attorney can answer the other two."
    ],
    "sections": [
      {
        "heading": "What the Idaho disclosure form asks about permits and violations",
        "body": [
          "Idaho Code 55-2504 requires a seller of residential property with one to four dwelling units to complete a property condition disclosure form unless the transfer is exempt. The form is printed in Idaho Code 55-2508. Three of its questions bear on unpermitted work and code cases.",
          "Question 8 reads: \"Have any substantial additions or alterations been made without a building permit?\" The statute does not define \"substantial\", and the question is worded without naming who did the work.",
          "Question 6 asks the seller to describe any conditions that may affect the ability to [clear title](/guides/selling-a-house-with-title-problems-in-idaho), and lists encroachments, easements, zoning violations and lot line disputes as examples. Question 9 asks for \"any other problems, including legal, physical or other not listed above that you know concerning the property.\"",
          "The form does not use the words \"code enforcement\". Whether an open case belongs under question 6 or question 9 on your form is a question for an Idaho attorney. Our guide to [Idaho's seller disclosure form](/guides/idaho-seller-disclosure-when-selling-as-is) covers the rest of the chapter."
        ],
        "claims": [
          "id-disclosure-required-1-to-4-units",
          "cv-form-q8-additions-without-permit",
          "cv-form-q6-zoning-violations-title",
          "cv-form-q9-other-problems-legal"
        ]
      },
      {
        "heading": "The form records what you know, in good faith",
        "body": [
          "Under the act the form records conditions actually known to the seller, is not a warranty or a substitute for inspections, and must be completed in good faith, so an unpermitted addition the seller knows about belongs on it; liability, amendments before closing and damages are covered in our guide to [the seller disclosure form and its deadlines](/guides/idaho-seller-disclosure-when-selling-as-is)."
        ],
        "claims": [
          "id-disclosure-actual-knowledge-not-warranty",
          "id-disclosure-good-faith-honesty-in-fact"
        ]
      },
      {
        "heading": "Idaho law leaves the permit rules to the local government",
        "body": [
          "Idaho Code 39-4111(2) makes it unlawful to do, or cause or permit to be done, any construction, improvement, extension or alteration of a building in a local government jurisdiction enforcing building codes without first procuring a permit under that local government's ordinance. The statute does not list which jobs need a permit. The local ordinance does.",
          "The lists differ from one jurisdiction to the next. Ada County's residential code amendment, which applies in unincorporated Ada County, exempts roof repair including complete replacement of roof coverings on one- and two-family dwellings. It also exempts one-story detached storage sheds whose floor area does not exceed 200 square feet, fences not over 6 feet high, and decks not more than 30 inches above grade that do not serve the required exit door. The City of Star lists re-roofing among the jobs that need a building permit. Kuna lists the installation of fences among the work that needs a residential building permit.",
          "A rule read on one city's website says nothing about the house across the city limit. These are also the current lists. They do not show what was required in the year older work was done.",
          "Idaho Code 39-4126 makes a willful violation of the state building code act a misdemeanor, with a fine of not more than $300, imprisonment for not more than 90 days, or both. Each day a violation continues is a separate offense under that section. Local codes set their own penalties, described below."
        ],
        "claims": [
          "cv-id-permit-required-local-jurisdiction",
          "cv-ada-exempt-work-list",
          "cv-ada-building-code-applies-unincorporated",
          "star-building-permit-triggers",
          "kuna-permit-triggers-include-fences",
          "cv-id-building-code-violation-misdemeanor"
        ]
      },
      {
        "heading": "Who issues building permits for your address",
        "body": [
          "Start by confirming which jurisdiction the parcel is in. The City of Star notes that ZIP codes are managed by the Postal Service for mail delivery and do not reflect municipal boundaries, and it points to the Ada County Assessor's website, which shows city boundaries.",
          "Boise: the Planning and Development Services Building Division is responsible for issuing building permits and overseeing building construction within the City of Boise. Its phone number is (208) 608-7070.",
          "[Meridian](/sell-my-house-fast-meridian-id): Building Services is responsible for structural, fire, electrical, mechanical and plumbing permits within the City of Meridian, from application through field inspection. It also handles permits for remodels, fences, sheds and garages. Its phone number is 208-887-2211.",
          "Eagle: the Building Department tells owners never to guess whether a permit is needed and to contact the department before starting. Its phone number is 208-489-8760.",
          "[Kuna](/sell-my-house-fast-kuna-id): the Building Department conducts plan reviews and inspects all phases of construction and modifications. The city says electrical and plumbing permits are available at the Kuna Building Department.",
          "Star: the Building Department administers and enforces the adopted building codes and the city's unified code. Its page lists 208-286-7247. Star says its building department is only required to keep residential permitting records for 2 years.",
          "Garden City: the Building Division processes building permits, plan reviews and permit issuance. The city contracts with outside providers for plan review and inspection, and building permits are still submitted through Garden City. Mechanical, electrical and plumbing permits go directly through the state. The phone number is (208) 472-2921.",
          "Unincorporated Ada County: the county's building code ordinance applies in the unincorporated areas, and the Building Division reviews plans and inspects buildings. The Permitting Division says all electrical and plumbing work needs separate permits through the State of Idaho. Its phone number is 208-287-7900."
        ],
        "claims": [
          "star-certificate-of-occupancy-city-vs-zip",
          "cv-star-records-two-years-and-boundary-lookup",
          "cv-boise-building-division-issues-permits",
          "cv-meridian-building-services-scope",
          "cv-eagle-building-department-permit-faq",
          "cv-kuna-building-department-scope",
          "cv-star-building-department-scope",
          "cv-gardencity-building-services-contract",
          "cv-ada-building-code-applies-unincorporated",
          "ada-building-division-scope",
          "cv-ada-electrical-plumbing-permits-state"
        ]
      },
      {
        "heading": "Who handles an open code enforcement case",
        "body": [
          "Ada County Code Enforcement investigates land use and building code complaints in unincorporated Ada County only, and states that it does not enforce code violations within city limits. It lists construction or remodeling without building permits among the issues it handles. When a specialist confirms a violation, the property owner is notified in writing and given an opportunity to cure it within a specified time frame. An owner who does not cure may face civil District Court proceedings.",
          "Boise: the Code Compliance office says it enforces Boise City Code for businesses, sanitation and zoning. Boise's dwelling building code also says the Building Division may request assistance from code compliance officers to gain compliance in noncompliant cases. The city's online case lookup shows closed cases only. Open or active cases do not appear, so a clean search there does not show that a property has no open case.",
          "Meridian: Code Enforcement officers, part of the Meridian Police Department, investigate and enforce city ordinances that include parcel zoning issues and permit violations. The city's number for reporting is 208-846-7326.",
          "Eagle: complaints go through an online form that assigns a tracking number and a Code Enforcement Officer. The city lists building without a permit as an example of a request, and gives 208-489-8810 for help.",
          "Star: for a public nuisance, the city says its Code Enforcement Officer visits the property and the Zoning Administrator sends a letter. The owner or resident then has fifteen days from receipt to abate the nuisance before the matter can go to the City Council. The page describes nuisances such as weeds, trash and abandoned vehicles. It does not say whether the same steps apply to unpermitted construction.",
          "Kuna: the city says code enforcement covers its zoning, sanitation and nuisance ordinances and works on a complaint-driven basis. [Garden City](/sell-my-house-fast-garden-city-id): the Code Enforcement page gives (208) 472-2950 for speaking to a code enforcement officer and states no procedure.",
          "If you have a notice in hand, the office named on the notice is the one to call. Ask for the case status and the steps to close it in writing."
        ],
        "claims": [
          "ada-code-enforcement-unincorporated-only",
          "cv-ada-code-enforcement-notice-and-cure",
          "cv-boise-code-compliance-scope",
          "cv-boise-building-code-penalties",
          "cv-boise-case-lookup-closed-cases-only",
          "cv-meridian-code-enforcement-scope",
          "cv-eagle-code-enforcement-complaints",
          "cv-star-code-enforcement-fifteen-days",
          "cv-kuna-code-enforcement-complaint-driven",
          "cv-gardencity-code-enforcement-contact"
        ]
      },
      {
        "heading": "Can you get a permit after the work is done?",
        "body": [
          "Three local codes set out a review for work started without a permit, and Garden City publishes the penalty. None of them promises approval.",
          "Unincorporated Ada County: if work is commenced without first obtaining a required county building permit, an investigative fee equal to the county permit fee for that work must be paid before the county accepts a building permit application. The fee is in addition to any later permit fee. The ordinance says payment \"does not vest the illegal work with any legitimacy, nor does it establish any right to an Ada County permit\". Ada County Code 7-2-12 makes each violation of the building code chapter a misdemeanor and lets the county bring an action to correct or abate a violation.",
          "Boise: under Boise City Code 9-1B-21, a person who commences work before obtaining the necessary permits is subject to a special investigation before a permit may be issued for that work. A special investigation fee equal to the permit fee is collected in addition to the permit fee, whether or not a permit is issued. Boise City Code 9-1B-29 makes a violation of the dwelling code a misdemeanor with a fine of not more than $1,000, imprisonment for not more than 180 days, or both. The same section lets the building official charge an infraction with a $300 fine instead, and lets a prosecuting attorney reduce a misdemeanor charge to that infraction if the defendant engages in corrective actions resulting in fully completed and permitted work.",
          "[Eagle](/sell-my-house-fast-eagle-id): under the city's residential code section R108.6, work begun before obtaining the necessary permits is subject to a special investigation that is made before a permit may be issued, with an investigation fee in addition to the permit fee.",
          "[Garden City](/sell-my-house-fast-garden-city-id) says work without a permit may result in discontinued utility service, an infraction with a fine of up to $100, and double the permit fees. Its page does not describe an investigation before a permit issues.",
          "For Meridian, Kuna and Star we did not find a primary source on after-the-fact permits, so this page says nothing about their rules. Call the building department listed above for the address.",
          "None of these sources says what the inspector will need to see. Ask the building department that question before you spend money on plans."
        ],
        "claims": [
          "cv-ada-investigative-fee-work-without-permit",
          "cv-ada-building-code-penalties",
          "cv-boise-special-investigation-fee",
          "cv-boise-building-code-penalties",
          "cv-eagle-investigation-fee-work-before-permit",
          "gardencity-work-without-permit-consequences"
        ]
      },
      {
        "heading": "What an as-is sale changes and what it does not",
        "body": [
          "An as-is sale does not remove the disclosure form. Idaho Code 55-2505 lists sixteen kinds of exempt transfer, and none of them turns on the property being sold as-is, for cash, or in poor repair. If one of the sixteen fits your sale, such as certain inherited property, the form is not required. Idaho Code 55-2514 then still preserves any duty to disclose that comes from another Idaho statute or from Idaho common law.",
          "An as-is sale does not change the local government's records. In unincorporated Ada County, a building division permit is issued to the owner of the property and remains tied to the specific property even as the ownership may change. In Boise, a building permit can be transferred to another party who provides a document signed by the original permit holder consenting to the transfer and to the conditions of the original approval.",
          "We found no city or county page that says what happens to an open enforcement case when the property is sold. Ask the office that opened the case before closing, and ask an Idaho attorney how the answer should be reflected in the contract.",
          "What an as-is clause does between a seller and a buyer comes from the contract itself. This page does not interpret contracts. Our page on [selling a house as-is in Idaho](/sell-house-as-is-idaho) describes how that kind of sale works with us."
        ],
        "claims": [
          "id-disclosure-sixteen-exemptions",
          "id-disclosure-other-duties-preserved",
          "cv-ada-permit-required-tied-to-property",
          "cv-boise-permit-transfer"
        ]
      },
      {
        "heading": "Permitting the work first, or selling it as built",
        "body": [
          "The building department's answer decides the route. If it will review the work after the fact, and you have the time and money for the investigation fee, any plans it asks for and the inspections, a house with the work permitted can go to the open market and will usually bring more.",
          "If the work cannot be permitted as built, or an enforcement case is open and you would rather not see it through yourself, a sale with the work disclosed is the other route. [Selling a house with code violations](/sell-house-code-violations-idaho) covers how that sale is handled. We cannot obtain a permit or close a case for you. The building department and an Idaho attorney can."
        ],
        "claims": [
          "cv-ada-investigative-fee-work-without-permit",
          "cv-boise-special-investigation-fee"
        ]
      }
    ]
  },

  "selling-a-house-with-an-hoa-in-idaho": {
    "intro": [
      "Idaho's Homeowner's Association Act requires an HOA to give a member a free statement of the member's assessment account within five business days of a written request, and the HOA is bound by the amounts in it. An HOA may charge a transfer fee only if its declaration of covenants, conditions and restrictions expressly authorizes one, and it may not add surcharges at transfer beyond its own annual fee disclosure. Unpaid assessments can become a recorded lien on the lot, and the Act sets out how the HOA files it.",
      "This page describes what the statutes say. It is not legal advice and it is not applied to your property or your association. We buy houses. We do not read covenants for sellers, judge whether a fee or fine is valid, or deal with an HOA on a seller's behalf. An Idaho attorney can answer those questions."
    ],
    "sections": [
      {
        "heading": "Which Idaho law governs my HOA?",
        "body": [
          "Idaho's Homeowner's Association Act, Idaho Code title 55 chapter 32, governs residential associations that meet its definition. That definition covers any incorporated or unincorporated residential association whose membership is based on owning or possessing an interest in real property and which has authority, under recorded covenants, bylaws or other governing documents, to assess and record liens against its members' property.",
          "The Act defines governing documents broadly. They include articles of incorporation, bylaws, a plat, the association's rules and any declaration of covenants, conditions and restrictions. Many of the Act's rules point back to those documents. Assessments, for example, are set in accordance with the governing documents, or by a majority of the members if the documents are silent.",
          "The legislature stated that the Act is meant to protect the rights of current and subsequent owners by ensuring the transparent operation and inclusive management of associations.",
          "Condominiums have their own statute, the Condominium Property Act in title 55 chapter 15. Some of its rules differ. Whether your community falls under one act, the other or both is a question for an attorney who has read your recorded documents."
        ],
        "claims": [
          "ln-hoa-definition-lien-authority",
          "hoa-governing-documents-definition",
          "hoa-assessments-set-by-governing-documents",
          "hoa-act-intent-current-and-subsequent-owners"
        ]
      },
      {
        "heading": "How do I find out what I owe the HOA before closing?",
        "body": [
          "You ask the HOA in writing for a statement of your assessment account. Idaho Code 55-3205 requires the association or its agent to provide it to the member, and to the member's agent if there is one, no more than five business days after the written request is received by the manager, president, a board member or another agent of the association.",
          "The statement must include all outstanding assessments, charges and fees that are due and owing, including any transfer fee, late fees and interest. The association must also provide the amount of any transfer fee that may be charged when the property transfers.",
          "Two parts of the section matter most at a sale. The association is bound by the amounts in the statement. And it may not charge a fee for providing it; the statute says charging one violates the Idaho Consumer Protection Act.",
          "[How a property sale closes in Idaho](/guides/how-a-property-sale-closes-in-idaho) covers the title and escrow side of a sale."
        ],
        "claims": [
          "ln-hoa-statement-of-account",
          "hoa-statement-includes-transfer-fee-amount"
        ]
      },
      {
        "heading": "Can the HOA charge a transfer fee when I sell?",
        "body": [
          "It can only if the declaration of covenants, conditions and restrictions expressly authorizes it. Idaho Code 55-3205(2) says an association shall not charge a transfer fee unless that authority is expressly stated in the declaration. The fee may be charged only by the association, and no portion of it may be paid to or allocated to a third party, including a board member or the association's agent or manager.",
          "The statute sets no dollar limit on a transfer fee. The limit it does set is tied to the association's own disclosure. On or before January 1 each year, the association must give members a disclosure of the fees it will charge a member. Fees for the following calendar year may not exceed the amounts in that disclosure, and no surcharge or additional fees may be charged to a member in connection with a transfer of ownership.",
          "A separate chapter, Idaho Code title 55 chapter 31, deals with transfer fee covenants. Those are recorded provisions requiring a fee to a third person whenever the property changes hands. The legislature declared that such a covenant impairs the marketability of title and is an unreasonable restraint on alienation, and that one recorded after the 2011 law took effect is not binding on the property or on later owners, purchasers or mortgagees. That chapter defines a transfer to include a sale, a gift and an inheritance.",
          "Chapter 31 does not ban HOA fees as such. It excludes from the definition a fee payable to an association, or an entity operating for its benefit, that is used only for purposes authorized in the document, as long as no portion must be passed through to a named or identifiable third party. Whether a particular fee falls inside or outside that exclusion is a question for an attorney."
        ],
        "claims": [
          "hoa-transfer-fee-only-if-ccrs-authorize",
          "hoa-annual-fee-disclosure-limits-transfer-charges",
          "hoa-member-and-transfer-fee-definitions",
          "hoa-transfer-fee-covenant-against-public-policy",
          "hoa-transfer-fee-covenant-not-enforceable",
          "hoa-transfer-includes-sale-and-inheritance",
          "hoa-association-fee-excluded-from-transfer-fee-covenant"
        ]
      },
      {
        "heading": "What happens if I am behind on HOA dues?",
        "body": [
          "Unpaid assessments can become a lien recorded against the lot. Idaho Code 55-3207 lets an association levy an assessment against a lot for the reasonable costs of maintaining common areas that the association owns and maintains. To claim a lien for unpaid assessments, the association must file a claim in the county where the lot is located.",
          "The claim must state the amount due after all just credits and offsets, must be verified by the oath of someone with knowledge of the facts, and must be recorded by the county recorder. Within five business days after recording it, the association must serve a copy on the owner by personal delivery or certified mail. Once recorded, the claim automatically accumulates later unpaid assessments without another filing.",
          "The board may enforce the lien on the association's behalf. The association may also sue for a money judgment for unpaid assessments without foreclosing or waiving the lien, or accept a deed in lieu of foreclosure. A recovery in that lawsuit satisfies the lien to the extent of the recovery. Section 55-3207 does not lay out a foreclosure procedure or a timeline, and it does not mention the homestead exemption. Whether an HOA can force the sale of a house over unpaid dues, and how the homestead exemption applies to its lien, are questions for an Idaho attorney. For a condominium, Idaho Code 55-1518 does say the lien may be enforced by sale, as described below.",
          "[Liens and judgments when selling in Idaho](/guides/liens-and-judgments-when-selling-in-idaho) explains how recorded liens work when you sell."
        ],
        "claims": [
          "ln-hoa-lien-claim-requirements",
          "ln-hoa-lien-enforcement",
          "hoa-condo-assessment-debt-priority-and-sale"
        ]
      },
      {
        "heading": "Can the HOA fine me for a violation while I am selling?",
        "body": [
          "It can only by following Idaho Code 55-3206. No fine may be imposed for a covenant violation unless the authority to fine is clearly set forth in the covenants and restrictions. A majority vote of the board is required. The member must receive written notice at least thirty days before the meeting at which the vote will be held, served by personal service or certified mail.",
          "If the member begins resolving the violation before that meeting, no fine may be imposed as long as the member continues to address the violation in good faith until it is fully resolved.",
          "The association's attorney's fees and costs may not accrue or be assessed or collected until the association has complied with that procedure and the member has failed to address the violation. A court may decide whether attorney's fees and costs assessed against a member are reasonable.",
          "Section 55-3207 ties the lien to assessments for common-area maintenance. The Act does not say whether a fine can be added to that lien. Ask an attorney before assuming either way."
        ],
        "claims": [
          "hoa-fine-requires-authority-vote-and-notice",
          "hoa-fine-barred-during-good-faith-cure",
          "hoa-attorney-fees-only-after-compliance",
          "ln-hoa-lien-claim-requirements"
        ]
      },
      {
        "heading": "Can the HOA restrict who I sell to or whether a buyer can rent?",
        "body": [
          "The Act limits rental restrictions but leaves existing transfer restrictions in place. Idaho Code 55-3211 says no association may add, amend or enforce a covenant in a way that limits or prohibits renting a property, unless the owner of the affected property expressly agreed in writing when the covenant was added or amended.",
          "The same section says it does not prevent enforcement of valid covenants limiting an owner's right to transfer an interest in the property, as long as the covenant applied to the property when the owner acquired it. If your declaration contains a restriction on transfer, it is the recorded document and an attorney that tell you what it requires.",
          "The Act also says a board may not use its power to adopt rules for the common property to expand the restrictive covenants as they relate to a member's property."
        ],
        "claims": [
          "hoa-rental-limits-and-existing-transfer-restrictions",
          "hoa-board-rules-cannot-expand-covenants"
        ]
      },
      {
        "heading": "What records can I get from the HOA?",
        "body": [
          "A member can request an updated financial disclosure. Idaho Code 55-3205(3) requires the association to provide it to the member and the member's agent no more than ten business days after the request is received. Separately, within sixty days of the close of its fiscal year, the association must give every member an updated and reconciled financial disclosure for that year.",
          "These are records a buyer may ask to see. The disclosure form a seller completes under Idaho law is a separate document, covered in our guide to [Idaho's seller disclosure form](/guides/idaho-seller-disclosure-when-selling-as-is).",
          "If an association violates the Act and a member prevails in a legal action to protect the member's rights, Idaho Code 55-3204(8) entitles the member to reasonable attorney's fees. That depends on prevailing in court, and an attorney can say whether a claim exists."
        ],
        "claims": [
          "hoa-financial-disclosure-ten-business-days",
          "hoa-member-attorney-fees-when-prevailing"
        ]
      },
      {
        "heading": "What if the property is a condominium?",
        "body": [
          "Idaho's Condominium Property Act has its own statement-of-account rule. Idaho Code 55-1528 requires a condominium management body to give a unit owner and the owner's agent a statement of account within five business days after receiving a request. It must show at least the annual charges, the dates they are due and any unpaid assessments or charges. The management body is bound by the amounts in it, and charging for it violates the Idaho Consumer Protection Act.",
          "The same section requires a management body, on or before January 1 each year, to disclose the fees it will charge in connection with a transfer of a unit. Fees for the following calendar year may not exceed that disclosure, and no surcharge or additional fees may be charged at transfer.",
          "Under Idaho Code 55-1518, a condominium assessment is a debt of the owner at the time it is made. It becomes a lien when the management body records a notice of assessment with the county recorder. The lien is prior to liens recorded after that notice, subject to exceptions the statute lists. It expires one year after recording unless it is satisfied, enforcement has begun, or the management body records an extension of no more than one additional year. It may be enforced by sale in the manner permitted for powers of sale in deeds of trust or in any other manner permitted by law."
        ],
        "claims": [
          "hoa-condo-statement-of-account",
          "hoa-condo-transfer-fee-disclosure",
          "hoa-condo-assessment-debt-priority-and-sale",
          "ln-condo-assessment-lien-one-year"
        ]
      },
      {
        "heading": "Selling with a balance or a violation open at the association",
        "body": [
          "Ask for the statement of account first. It is free, and it turns a disagreement about dues into a figure the association is bound by. If the account is current and the house shows well, the open market will usually return more, and the association's records go to that buyer the same way.",
          "If dues are behind, a fine is in dispute or a lien has been recorded, a sale with the balance known is one route. Tell us what the statement shows when you [contact us](/contact). We cannot dispute a fee or a fine for you, negotiate with your association, or tell you what your covenants mean. An Idaho attorney can."
        ],
        "claims": [
          "ln-hoa-statement-of-account"
        ]
      }
    ]
  },

  "squatters-and-unauthorized-occupants-in-idaho": {
    "intro": [
      "Idaho Code 6-310A lets a property owner or authorized agent ask the county sheriff to remove people unlawfully occupying a residential dwelling, using a verified complaint signed under penalty of perjury. It applies only when eight conditions are all met, and it excludes current or former tenants, the owner's immediate family and anyone the owner is already in litigation with over the property. Those situations go through the courts instead.",
      "This page describes what the statutes and the Ada County Sheriff's pages say. We are a direct buyer of property. We cannot tell you whether someone in your house is a tenant, a guest or a trespasser, or which process fits. An Idaho attorney can, and the Ada County Sheriff's Office and your local police handle the law enforcement side."
    ],
    "sections": [
      {
        "heading": "What does Idaho law treat as an unauthorized occupant?",
        "body": [
          "Idaho Code 6-310A covers people who have \"unlawfully entered and remain or continue to reside\" on an owner's property that includes a residential dwelling. The section opens with the legislature's finding that existing remedies \"fail to adequately protect the rights of the property owner,\" and states its intent \"to quickly restore possession of residential real property to the lawful owner of the property when the property is being unlawfully occupied.\" It gives no number of days.",
          "The statute lists eight conditions, and all of them must be met. The requester must be the owner or the owner's authorized agent. The property must include a residential dwelling. The occupants must have entered unlawfully and remained. The property must not have been open to the public when they entered. The owner must have told them to leave.",
          "The last three conditions are the ones that most often decide the question. The occupants must not be \"current or former tenants pursuant to a written or oral rental agreement authorized by the property owner.\" They must not be immediate family members of the owner. There must be no pending litigation over the property between the owner and any known occupant.",
          "A person who once rented the house, even on a spoken agreement, falls outside this section by its own words. So does a relative of the owner. Those cases go through the court processes described below."
        ],
        "claims": [
          "id-6-310a-remove-unauthorized-persons",
          "sq-6-310a-legislative-intent"
        ]
      },
      {
        "heading": "How does the sheriff removal under Idaho Code 6-310A work?",
        "body": [
          "The owner or authorized agent submits a completed and verified \"Complaint to Remove Persons Unlawfully Occupying Residential Real Property\" to the sheriff of the county where the property is located. In Ada County that is the Ada County Sheriff, whichever city the house is in. The statute prints the form. It ends with a declaration that each statement is true and is \"being made under penalty of perjury.\"",
          "The form has the owner initial a series of statements. They include that the occupants are not current or former tenants under any valid lease the owner authorized, and that \"any lease that may be produced by an occupant is fraudulent.\" They also include that the occupants are not owners or co-owners and are not on the title unless they engaged in title fraud. A copy of government-issued identification, or an agent's proof of authority, must be attached.",
          "On receiving the complaint, the sheriff verifies that the person submitting it \"is the record owner of the real property or the authorized agent of the owner\" and appears otherwise entitled to relief. If that is verified, the sheriff serves a notice to immediately vacate on all the occupants, by hand delivery or by posting it on the front door or entrance, and puts the owner in possession. The statute says the sheriff \"may arrest any person found in the dwelling for trespass, outstanding warrants, or any other legal cause\" if appropriate.",
          "The sheriff is entitled to the same fee for this notice as for serving a writ of restitution. The Ada County Sheriff's fee page lists $515 for service of a writ of restitution. That page does not mention 6-310A, so confirm the current charge with the Civil Division at (208) 577-3750. After the notice is served, the owner may ask the sheriff to stand by and keep the peace while the owner changes the locks and moves the occupants' belongings to or near the property line. The sheriff may charge a reasonable hourly rate for that standby, paid by the person who asks for it."
        ],
        "claims": [
          "sq-6-310a-verified-complaint",
          "sq-6-310a-complaint-lease-fraudulent-not-coowners",
          "sq-6-310a-complaint-purchase-date-and-id",
          "sq-6-310a-sheriff-verifies-serves",
          "sq-6-310a-fee-and-standby",
          "sq-ada-sheriff-writ-fee",
          "sq-ada-sheriff-civil-contact"
        ]
      },
      {
        "heading": "What if the house is inherited or the title is not in your name yet?",
        "body": [
          "The statute ties this process to ownership of record. The sheriff checks that the requester is \"the record owner of the real property or the authorized agent of the owner,\" and the form includes a line that reads \"I purchased the property on\" followed by a date. The statute does not say how an heir, a personal representative or a trustee fills in that line.",
          "When a house is still titled in the name of someone who has died, who counts as the record owner or an authorized agent is a legal question. The form also asks the owner to declare that the occupants are not owners or co-owners and are not immediate family. In an inherited house a relative may be one or the other. An Idaho attorney should answer these points before anyone signs a declaration under penalty of perjury. Our guides on [selling an inherited house](/guides/selling-an-inherited-house-in-idaho) and [probate](/guides/selling-a-house-in-probate-in-idaho) cover selling after an owner has died."
        ],
        "claims": [
          "sq-6-310a-sheriff-verifies-serves",
          "sq-6-310a-complaint-purchase-date-and-id",
          "sq-6-310a-complaint-lease-fraudulent-not-coowners",
          "id-6-310a-remove-unauthorized-persons"
        ]
      },
      {
        "heading": "What happens if the 6-310A process is used wrongly?",
        "body": [
          "A person removed under the section can sue the owner. The complaint form itself has the owner acknowledge that a removed person \"may bring a cause of action against me for any false statements made in this complaint, or for wrongfully using this procedure,\" and that the owner may be held liable for actual damages, penalties, costs and reasonable attorney's fees.",
          "Subsection (6) sets out the remedy. A person harmed by a wrongful removal may be restored to possession and may recover actual costs and damages, \"statutory damages equal to triple the fair market rent of the dwelling,\" court costs and reasonable attorney's fees. The court must advance the case on its calendar.",
          "The statute also says the owner is not liable to an occupant for loss of or damage to personal property \"unless the removal was wrongful.\" That protection depends on the removal being proper in the first place."
        ],
        "claims": [
          "sq-6-310a-false-statement-liability",
          "sq-6-310a-wrongful-removal-damages",
          "sq-6-310a-owner-not-liable-unless-wrongful"
        ]
      },
      {
        "heading": "How is removing an unauthorized occupant different from evicting a tenant?",
        "body": [
          "Evicting a tenant is a court case. Idaho Code 6-303 defines unlawful detainer in terms of \"a tenant of real property.\" Its grounds include staying after the lease term ends without the landlord's permission, and staying after a rent default once three days' written notice requiring payment or possession has been served. For a tenancy at will, the statute says it must first be terminated by notice.",
          "The Ada County Sheriff's Civil Division describes the general steps. A written Notice to Vacate is served first. If the tenant does not leave, the landlord files a complaint in court for unlawful detainer and has the tenant served with a summons. If the landlord wins, the court issues a writ of restitution, which \"gives the Sheriff's Office the power to remove defendants/tenants from the property.\" Plaintiffs pay enforcement costs in advance. The same page says the process \"often requires legal advice\" and that its deputies cannot answer legal questions.",
          "Under Idaho Code 6-316, once the court finds for the landlord, a residential tenant has seventy-two hours to remove belongings. After that time and three days after the court's finding, the sheriff restores possession. These periods start only after a case has been filed and decided.",
          "Chapter 3 also covers some occupants who were never tenants. Idaho Code 6-302 defines forcible detainer to include a person who, \"during the absence of the occupant or property owner,\" unlawfully enters real property and refuses to surrender it after a demand. Idaho Code 6-311A says a forcible detainer action on five acres or less is tried by the court without a jury and ends, if the complaint is found true, in a judgment for restitution of the premises.",
          "The Ada County Court Assistance Office's self-help eviction forms cover only a tenant who has not paid rent. For a holdover, a former tenant or anything else, an attorney is the practical starting point. Our guide to [selling a rental with tenants](/guides/selling-a-rental-with-tenants-in-idaho) covers occupied rentals."
        ],
        "claims": [
          "sq-unlawful-detainer-tenant",
          "sq-ada-sheriff-eviction-steps",
          "sq-writ-72-hours-sheriff",
          "sq-forcible-detainer-absence",
          "sq-court-trial-restitution",
          "ada-eviction-forms-nonpayment-only"
        ]
      },
      {
        "heading": "Can you change the locks or remove their belongings yourself?",
        "body": [
          "The sources describe lock changes and removal of belongings only as steps that follow a sheriff's action. Under 6-310A, the owner changes the locks and moves the occupants' property after the sheriff has served the notice to immediately vacate, with the sheriff standing by on request.",
          "In an eviction, the Ada County Sheriff's Civil Division FAQ answers both questions the same way. Asked whether a landlord can move the defendant's property out, it says: \"Not until an eviction is completed.\" Asked whether someone can change the locks when removing a roommate, it says: \"No, not until an eviction is completed.\"",
          "We do not suggest any step outside these processes. If you are unsure which process applies, ask an Idaho attorney before acting."
        ],
        "claims": [
          "sq-6-310a-fee-and-standby",
          "sq-ada-sheriff-no-locks-until-eviction"
        ]
      },
      {
        "heading": "When is an unauthorized occupant committing criminal trespass?",
        "body": [
          "Idaho Code 18-7008 makes it criminal trespass to enter or remain on another person's real property without permission, \"knowing or with reason to know that his presence is not permitted.\" It is a misdemeanor, with an infraction for some first offenses. The statute says a person has reason to know \"when, except under a landlord-tenant relationship, he fails to depart immediately\" after being told to leave by the owner or the owner's agent. Property \"reasonably associated with a residence\" is also listed.",
          "The same section says a person is not guilty of trespass when there under a lease, contract or other legal right to possess or use the property, and it gives \"a tenant pursuant to a valid lease\" as an example. An owner may revoke permission to enter or remain at any time, subject to those rights.",
          "Idaho Code 6-310A states that it does not limit \"the authority of a law enforcement officer to arrest an unlawful occupant for trespassing, vandalism, theft, or other crimes.\" Whether to arrest or charge is a decision for law enforcement and prosecutors. In Ada County the Sheriff's Office lists 208 377 6790 for non-emergency dispatch and says to dial 911 for emergencies only."
        ],
        "claims": [
          "sq-criminal-trespass-enters-or-remains",
          "sq-trespass-tenant-lease-excluded",
          "sq-trespass-owner-may-revoke-permission",
          "sq-6-310a-arrest-authority-preserved",
          "sq-ada-sheriff-civil-contact"
        ]
      },
      {
        "heading": "Can a squatter gain ownership through adverse possession in Idaho?",
        "body": [
          "Idaho's adverse possession statutes require twenty years and payment of the property taxes. Idaho Code 5-210 says that \"in no case\" is adverse possession established unless the land \"has been occupied and claimed for the period of twenty (20) years continuously,\" and the claimants and their predecessors \"have paid all the taxes, state, county or municipal, which have been levied and assessed upon such land according to law.\"",
          "For a claim not based on a written instrument, judgment or decree, 5-210 counts land as possessed only where it \"has been protected by a substantial enclosure\" or \"has been usually cultivated or improved.\" The claimant must present clear and convincing evidence of those requirements. Idaho Code 5-207 separately covers a claim founded on a written instrument or court decree, again with twenty years of continued occupation and possession.",
          "Idaho Code 5-206 adds a presumption in court. A person who establishes legal title is presumed to have possessed the property, and another person's occupation is treated as subordinate to that title, unless the property has been held adversely for twenty years before the action began. We do not say whether any occupant meets these requirements. Only a court decides an adverse possession claim, and an attorney can tell you what one would involve."
        ],
        "claims": [
          "sq-adverse-possession-oral-20-years-taxes",
          "sq-adverse-possession-written-claim-20-years",
          "sq-legal-title-presumption"
        ]
      },
      {
        "heading": "Selling a house with someone still in it: when a direct sale fits",
        "body": [
          "A direct sale fits when you want to sell and the occupancy question would otherwise hold the sale up. We can buy with an occupant still in place, including one who has no right to be there, in any condition and with our own capital. We cannot remove anyone, sign a complaint for you, or tell you which process applies. How the occupancy is resolved, before or after the sale, is a question for your attorney and the title company.",
          "Other routes come first in some cases. If you are unsure whether the person is a tenant, a guest or a trespasser, an Idaho attorney is the right first call, because a wrongful 6-310A complaint carries the damages described above. If the people in the house are tenants, the eviction route and the [guide to selling a rental with tenants](/guides/selling-a-rental-with-tenants-in-idaho) apply instead of 6-310A. And if the occupants leave and the house is in good shape, listing it with an agent may bring a higher price than a direct sale."
        ],
        "claims": [
          "sq-6-310a-wrongful-removal-damages"
        ]
      }
    ]
  },

  "selling-a-house-after-a-spouse-dies-in-idaho": {
    "intro": [
      "When a spouse dies in Idaho, who can sell the house depends on how the deed was written and whether the house was community or separate property. Idaho Code says the deceased spouse's half of community property goes to the surviving spouse when no will directs it elsewhere, and a deed that declares community property with right of survivorship transfers the house to the survivor at death. Where the surviving spouse is the only heir or devisee, Idaho Code 15-3-1205 offers a summary court procedure with no administration of the estate, and the spouse takes on the estate's debts in exchange.",
      "This page describes what Idaho statutes, Ada County offices and the IRS say. It is not legal or tax advice, and none of it is applied to your house. We are a direct buyer of property. We cannot tell you whether your house was community or separate property, whether your title is ready to sell, or what you will owe in tax. An Idaho attorney and a tax professional can."
    ],
    "sections": [
      {
        "heading": "Who owns the house after my spouse dies?",
        "body": [
          "Under Idaho law the answer starts with whether the house was community property or one spouse's separate property. Idaho Code 32-903 lists separate property as property owned before marriage, property acquired afterward by gift, bequest, devise or descent, and property acquired with the proceeds of separate property. Idaho Code 32-906 makes all other property acquired after marriage community property.",
          "For community property, Idaho Code 15-3-101 says the deceased spouse's share devolves to the people named in the will or, with no testamentary disposition, to the surviving spouse. The same section makes community property under the decedent's management and control subject to the decedent's debts and to administration.",
          "With no will, Idaho Code 15-2-102 says the decedent's one-half of community property passes to the surviving spouse. Separate property follows different rules. The surviving spouse takes the entire intestate estate of separate property only if the decedent left no issue and no parent. If the decedent left issue, or left a parent and no issue, the spouse's intestate share of separate property is one-half.",
          "Which category your house falls into, and whether a will changes the result, are questions for an Idaho attorney. Where part of the house passes to children or other relatives, our guide to [selling an inherited house in Idaho](/guides/selling-an-inherited-house-in-idaho) covers heirs who are not a spouse."
        ],
        "claims": [
          "dv-separate-property-defined",
          "dv-community-property-default",
          "sv-decedent-community-share-devolves",
          "sv-intestate-spouse-share-community-and-separate"
        ]
      },
      {
        "heading": "How does the wording of the deed matter?",
        "body": [
          "The deed decides whether the house passed to you automatically. Idaho's default rules for property owned by two or more people, which make it a tenancy in common unless the deed says otherwise, are set out in [selling a house with a co-owner in Idaho](/guides/selling-a-house-with-a-co-owner-in-idaho).",
          "Idaho Code 15-6-401 creates a form of title called community property with right of survivorship. Real property held that way by a husband and wife transfers to and belongs to the surviving spouse on the death of one spouse. That estate exists only where the grant, transfer or devise expressly declares it.",
          "A survivorship deed can be ended while both spouses are alive. Under Idaho Code 15-6-402, either spouse may record a sworn affidavit terminating the right of survivorship with the county recorder, and the recording leaves each spouse's community interest in place. A title search shows whether one was recorded against your house.",
          "We did not find an Idaho statute or an Ada County page that explains how title is cleared after the death of a joint tenant, or that sets out an affidavit of death for that purpose. The Ada County Recorder lists \"Affidavits in Lieu of Probate\" and \"Order Determining Heirs\" among the document types it holds back from online viewing, but the page does not say what those documents contain or when they are used. The title company handling a sale can tell you what it will require."
        ],
        "claims": [
          "sv-cointerests-in-common-unless-declared",
          "sv-cpwros-transfers-to-surviving-spouse",
          "sv-cpwros-termination-affidavit-and-divorce",
          "sv-ada-recorder-lists-affidavits-in-lieu-of-probate"
        ]
      },
      {
        "heading": "Can I sign the sale paperwork by myself?",
        "body": [
          "Yes, if the whole house passed to you, and no, if part of it passed to someone else. Where the deed declared community property with right of survivorship, Idaho Code 15-6-401 says the house transferred to and belongs to you at your spouse's death, so you sign as the owner. The title company decides what it needs on record about the death.",
          "Without survivorship wording, the late spouse's share of community property goes under the will or, with no will, to you, and Idaho Code 15-3-101 makes community property that was under the late spouse's management subject to administration. Idaho has two court routes that end in a document for the record: the summary decree under 15-3-1205, described below, and probate, in which a personal representative signs the deed. Ada County's recording fee schedule puts a decree of distribution and a probate deed in its deed category. If the will left your spouse's half to someone else, such as children, they own part of the house and must sign too.",
          "Idaho Code 15-1-305A lists documents that may be recorded with the recorder of the county where the property lies, and from filing they give notice of their contents to everyone. The list includes letters of a personal representative, a determination of heirship, any deed executed by an appointed personal representative, and an affidavit of a successor in interest to property of a decedent. The statute says these may be recorded. It does not say which one your sale needs."
        ],
        "claims": [
          "sv-cpwros-transfers-to-surviving-spouse",
          "sv-decedent-community-share-devolves",
          "pb-surviving-spouse-summary",
          "pb-letters-recordable",
          "sp-rec-ada-notary-and-deed-category"
        ]
      },
      {
        "heading": "Is there a simpler court process for a surviving spouse?",
        "body": [
          "Yes, when the surviving spouse is the sole devisee or heir. Idaho Code 15-3-1205 lets the surviving spouse, or a person claiming title through the spouse, file a verified petition setting out the marriage and the death. If the decedent left a will, the original will must go with the petition.",
          "Notice of the hearing follows Idaho Code 15-1-401. That section calls for mailing or personal delivery at least 14 days before the hearing. Where a person's address or identity cannot be found with reasonable diligence, notice is published once a week for three consecutive weeks, with the last publication at least 10 days before the hearing. The court may set a different method or time for good cause. These are notice periods. They do not say how long a case takes.",
          "If the hearing shows the marriage and that the spouse is the sole heir or devisee, the court enters a decree to that effect. Under the statute that decree has the same effect as a formal decree approving or determining distribution. The petitioner, the spouse and the attorney need not appear in person. They may appear by telephone on motion, or file affidavits in advance certifying that notice was given and no objection was received.",
          "The statute attaches a condition. A surviving spouse who elects this procedure assumes and is liable for any and all debts that might be a claim against the decedent's estate, and there is no administration of the estate. The section sets no dollar limit. Whether that condition suits your family is a question for an Idaho attorney."
        ],
        "claims": [
          "sv-summary-admin-petition-will-notice",
          "pb-surviving-spouse-summary",
          "sv-probate-notice-fourteen-days",
          "sv-summary-admin-no-personal-appearance"
        ]
      },
      {
        "heading": "Can I use a small estate affidavit for the house?",
        "body": [
          "Usually not: Ada County's Court Assistance Office describes the affidavit as usable where the person who died did not own real estate, and the conditions, along with full probate when the summary procedure does not fit, are set out in [selling a house in probate in Idaho](/guides/selling-a-house-in-probate-in-idaho)."
        ],
        "claims": [
          "pb-ada-small-estate-affidavit-no-real-estate"
        ]
      },
      {
        "heading": "What happens to the mortgage when a spouse dies?",
        "body": [
          "Federal law, 12 U.S.C. 1701j-3(d), bars a lender from calling the loan due merely because the house passed to a surviving spouse, but it does not cover missed payments; the servicing rules for successors are in [inheriting a house with a mortgage in Idaho](/guides/inheriting-a-house-with-a-mortgage-in-idaho)."
        ],
        "claims": [
          "im-garn-exempt-transfers-on-death"
        ]
      },
      {
        "heading": "Does the homeowner's exemption continue after my spouse dies?",
        "body": [
          "For a limited time while the home stays in the estate; how long the carryover lasts under Idaho Code 63-602G is covered in [selling an inherited house in Idaho](/guides/selling-an-inherited-house-in-idaho).",
          "What matters for a sale is the other end. The Ada County Assessor says an approved exemption lasts as long as the owner owns and occupies the property, and that if the property is sold the new owner must file an application. The exemption does not follow the house to a buyer, and a surviving spouse who stays on as owner should ask the Assessor whose name the exemption is in. The carryover is written for a home that stays part of the estate; if the house passed to you by survivorship instead, ask the Assessor to move the exemption into your name."
        ],
        "claims": [
          "pt-homestead-death-carryover",
          "pt-ada-new-owner-must-apply"
        ]
      },
      {
        "heading": "Can a surviving spouse still exclude up to $500,000 of gain?",
        "body": [
          "IRS Publication 523 (2025 edition) lists a $500,000 maximum exclusion for a surviving spouse who meets four conditions. The home is sold within 2 years of the spouse's death. The surviving spouse has not remarried at the time of the sale. Neither spouse took the exclusion on another home sold less than 2 years before. And the 2-year ownership and residence requirements are met, counting the late spouse's times where they apply. A seller who does not meet them is directed to check eligibility as a single person, and IRS Topic 701 gives that limit as up to $250,000.",
          "Publication 523 also says a surviving spouse who has not remarried may count time when the late spouse owned and lived in the home, even without the survivor, toward the ownership and residence requirements.",
          "A death also resets the home's basis, the figure gain is measured from, under one IRS rule for jointly owned homes and another for community property, and [taxes when you sell a house in Idaho](/guides/taxes-when-you-sell-a-house-in-idaho) sets out both.",
          "Which of these rules fits your house depends on how it was owned and on your records. A tax professional can work through both before you choose a sale date."
        ],
        "claims": [
          "sv-irs-pub523-surviving-spouse-500k-conditions",
          "cg-irs-exclusion-250k-500k",
          "sv-irs-pub523-surviving-spouse-tacking",
          "sv-irs-pub523-jointly-owned-basis",
          "cg-irs-community-property-basis"
        ]
      },
      {
        "heading": "Selling the family home after a spouse's death: direct sale or listing",
        "body": [
          "After a spouse dies there may be title work or a court step to finish first, and a sale to us can wait for it, since you choose the closing date. If you decide to [sell an inherited house in Boise](/sell-inherited-house-idaho) directly, that page explains how it works; if the estate is in probate, the personal representative signs, as [selling a probate house](/sell-probate-house-idaho) describes.",
          "A direct sale is not the right fit for every surviving spouse. A widowed owner with time, and a house in good order, may net more by listing, and the two-year window for the larger tax exclusion is worth checking with a tax professional before choosing a date. We cannot clear title, file a petition, negotiate with a lender or give tax advice. An Idaho attorney, the title company and a tax professional can."
        ],
        "claims": [
          "sv-irs-pub523-surviving-spouse-500k-conditions"
        ]
      }
    ]
  },

  "selling-a-house-in-a-living-trust-in-idaho": {
    "intro": [
      "When an Idaho house is titled in a living trust, the person currently acting as trustee signs the sale. Idaho Code 68-106 gives a trustee the power to sell real estate at public or private sale without court authorization, unless the trust document limits that power. Idaho Code 68-114 lets the trustee show a title company a sworn certification of trust in place of the full trust document, although no one is required to accept it.",
      "This page describes what Idaho statutes and Ada County offices say. It is not legal or tax advice and it is not applied to your trust or your house. We are a direct buyer of property. We cannot tell you who your trustee is, what your trust allows, or whether any part of an estate needs probate. Your trust document and an Idaho attorney answer those questions."
    ],
    "sections": [
      {
        "heading": "Who signs when the house is in a living trust?",
        "body": [
          "The trustee signs. Idaho law gives the power to sell trust property to the trustee. Idaho's trustee powers are in the Uniform Trustees' Powers Act, Idaho Code 68-104 through 68-113. Idaho Code 15-7-401 points to that act for the powers of trustees.",
          "Idaho Code 68-106(c)(7) lists the power \"to acquire assets, including real estate, in the name of the trust, and to sell, convey or dispose of an asset, for cash or on credit, at public or private sale.\" Subsection (c)(26) adds the power to execute and deliver all instruments that accomplish or facilitate the trustee's powers. Under 68-106(a), a trustee may act without court authorization from the creation of the trust until final distribution of its assets.",
          "Two limits travel with that power. Idaho Code 68-105(a) gives the trustee the act's powers \"unless limited in the trust instrument.\" Idaho Code 68-106(b) says the trustee has a duty to act with due regard to the trustee's obligation as a fiduciary. A trust may require a co-trustee's signature, a beneficiary's consent or some other step. Only the trust document tells you which steps apply."
        ],
        "claims": [
          "lt-uniform-trustees-powers-act-scope",
          "lt-trustee-power-sell-real-estate",
          "lt-trustee-acts-without-court-prudent-fiduciary",
          "lt-powers-unless-limited-by-instrument"
        ]
      },
      {
        "heading": "Can the house be sold while the person who made the trust is alive?",
        "body": [
          "Yes. The statute ties the trustee's power to the life of the trust: it runs \"from time of creation of the trust until final distribution of the assets of the trust.\" The act does not make a sale wait for the settlor's death.",
          "A married couple's trust can add a layer. Idaho Code 32-906A does not stop the trustee conveying trust property under the trust's terms without a spouse's consent, unless the trust expressly requires that consent. How the same section treats community property held in a revocable trust is covered in [selling a house during a divorce in Idaho](/guides/selling-a-house-during-a-divorce-in-idaho).",
          "Where there are co-trustees, Idaho Code 68-109(a) lets a majority exercise a power vested in three or more trustees. The section does not set a rule for two co-trustees who disagree. A trust document can require every trustee to sign."
        ],
        "claims": [
          "lt-trustee-acts-without-court-prudent-fiduciary",
          "dv-revocable-trust-community",
          "lt-cotrustees-majority-and-remaining"
        ]
      },
      {
        "heading": "Who sells the house after the person who made the trust dies?",
        "body": [
          "A successor trustee takes over, and Idaho's act treats a successor as a trustee. Idaho Code 68-104(2) defines a trustee as \"an original, added, or successor trustee.\" The sale power in 68-106 belongs to a successor as it did to the original trustee.",
          "Idaho Code 68-102 says that when one of several trustees dies, renounces or is discharged, the trust survives to the others. Idaho Code 68-109(b) says the remaining trustees perform the trust and succeed to all the powers given to the trustees jointly. If a trust is left with no trustee at all, Idaho Code 68-101 says the district court of the county where the trust property sits must appoint one.",
          "A new trustee also owes the beneficiaries information. Idaho Code 15-7-303 requires a trustee to keep the beneficiaries reasonably informed. Within 30 days after accepting the trust, the trustee must tell the current beneficiaries in writing the court in which the trust is registered and the trustee's name and address. On reasonable request, the trustee must give a beneficiary relevant information about the trust's assets and administration. The section is a duty to inform. It does not say beneficiaries must approve a sale, and your trust document may say more."
        ],
        "claims": [
          "lt-uniform-trustees-powers-act-scope",
          "lt-cotrustees-majority-and-remaining",
          "lt-court-appoints-when-no-trustee",
          "lt-duty-to-inform-beneficiaries"
        ]
      },
      {
        "heading": "What will the title company ask the trustee for?",
        "body": [
          "Idaho law gives the trustee a shorter document to offer, and lets the title company ask for more. Under Idaho Code 68-114, a trustee may present a certification of trust to any person in place of a copy of the trust instrument. The certification must be an affidavit signed and acknowledged by all currently acting trustees. The same section says no person is required to accept and rely solely on a certification.",
          "Idaho Code 68-115 lists what a certification may confirm. The list includes the trust's existence and date, the settlor and each acting trustee, the trustee's powers and restrictions, whether the trust is revocable, whether all co-trustees must act together, and the form in which title is to be taken. Every certification must state that the trust has not been revoked or amended in a way that makes it incorrect, and that the signatures are those of all currently acting trustees.",
          "Idaho Code 68-116 says a certification need not contain the trust's dispositive provisions, meaning who receives what. The person receiving it may still require copies of the excerpts that name the trustee or give the trustee power to act in the transaction. Under 68-118, a refusal to rely solely on a certification is not an improper act. Under 68-119, the certification sections apply to trusts made under the law of another state as well.",
          "These rules protect the person on the other side of the deal. Idaho Code 68-117 says a person who relies on a certification without knowing it is incorrect is not liable for doing so. Idaho Code 68-110 lets a third person dealing with a trustee assume the trustee's powers exist and are properly exercised, unless that person has actual knowledge otherwise. Neither section relieves the trustee of duties to the beneficiaries. Our guide to [how a property sale closes in Idaho](/guides/how-a-property-sale-closes-in-idaho) covers the title company's role."
        ],
        "claims": [
          "lt-certification-of-trust-affidavit",
          "lt-certification-contents",
          "lt-certification-excerpts",
          "lt-refusal-to-rely-not-improper",
          "lt-certification-reliance",
          "lt-third-person-protected"
        ]
      },
      {
        "heading": "Does a house in a living trust skip probate?",
        "body": [
          "Idaho's probate code treats a trust agreement's transfer-at-death provision as nontestamentary. Idaho Code 15-6-201(a) says a provision in a trust agreement that property passes at death to a person the decedent designated \"is deemed to be nontestamentary,\" and that the probate code does not invalidate it. Subsection (b) says nothing in the section limits the rights of creditors under other Idaho laws. Idaho Medicaid estate recovery is one example: for recovery, Idaho Code 56-218 counts property passed through a living trust as part of the estate, as [the inherited-house guide](/guides/selling-an-inherited-house-in-idaho) explains.",
          "The section does not use the words \"avoids probate\", and it reaches only property that is the subject of the instrument. A house that was never deeded into the trust is not the subject of the trust agreement. Whether any part of an estate needs probate is a question for an Idaho attorney. Our guide to [selling a house in probate in Idaho](/guides/selling-a-house-in-probate-in-idaho) covers that process.",
          "The seller disclosure form can also differ, because Idaho exempts a transfer by a fiduciary administering a trust; whether a sale by a living trustee of their own trust fits that wording is a question for an attorney, and the exemptions are set out in [the guide to Idaho's seller disclosure form](/guides/idaho-seller-disclosure-when-selling-as-is)."
        ],
        "claims": [
          "lt-trust-agreement-nontestamentary",
          "ig-medicaid-estate-includes-nonprobate-transfers",
          "id-disclosure-exempt-estate-fiduciary"
        ]
      },
      {
        "heading": "Recording the trustee's deed in Ada County",
        "body": [
          "The trustee's deed to the buyer is recorded with the Ada County Recorder like any other deed, and the recording rules are in [how a property sale closes in Idaho](/guides/how-a-property-sale-closes-in-idaho). One point bears on trusts: the Ada County Assessor says its ownership records are based on recordings and that the grantor on a new deed must be named exactly as when title was acquired.",
          "The Recorder lists \"Affidavits regarding Trusts\" and \"Appointment of Successor Trustee\" among the document types recorded in Ada County and currently blocked from online viewing. The list shows these documents exist in the county's records. It does not say which of them a particular sale needs. The title company handling the closing sets its own requirements."
        ],
        "claims": [
          "cl-record-in-county-where-situated",
          "ada-assessor-ownership-from-recordings",
          "lt-ada-recorder-trust-document-types"
        ]
      },
      {
        "heading": "What happens to the homeowner's exemption on a house in a trust?",
        "body": [
          "A trust-owned home can carry the homeowner's exemption. Idaho Code 63-701(7) counts as an owner the beneficiary of a revocable or irrevocable trust that owns the homestead, where the claimant or the claimant's spouse has the primary right of occupancy. Idaho Code 63-602G(2)(d) adopts that definition for the exemption. It lets the beneficiary prove the trust by an affidavit under 63-703(4), with copies of the trust pages showing beneficiary status and the signature pages attached.",
          "The Ada County Assessor says the exemption need be applied for only once unless something changes, and lists \"properties being transferred into trusts\" among those changes. After a death, Idaho Code 63-602G lets the exemption carry over for a limited time, which [selling an inherited house in Idaho](/guides/selling-an-inherited-house-in-idaho) explains; the Assessor's office can say how that applies to a trust-held house.",
          "A sale is a change of ownership. The Assessor says an approved exemption needs a new application when ownership changes, so the buyer applies for their own. Our guide to [Idaho property taxes when you sell](/guides/idaho-property-taxes-when-you-sell) covers the tax bill itself."
        ],
        "claims": [
          "lt-homestead-owner-includes-trust-beneficiary",
          "lt-homestead-trust-proof-affidavit",
          "lt-ada-assessor-reapply-trust-transfer",
          "pt-homestead-death-carryover",
          "ada-homeowners-exemption-deadline"
        ]
      },
      {
        "heading": "When a trustee should sell directly, and when to list",
        "body": [
          "We buy from trustees, including where several co-trustees sign together. Tell us the house is in a trust when you [contact us](/contact).",
          "We are not the right route for every trustee. A trustee owes duties to the beneficiaries, and listing the house on the open market may bring the trust more than a direct sale. If the house sits in good condition and there is no time pressure, that route deserves a serious look. We cannot interpret your trust, tell you whether you may sell, or settle a disagreement among trustees or beneficiaries. An Idaho attorney can."
        ],
        "claims": [
          "lt-trustee-acts-without-court-prudent-fiduciary"
        ]
      }
    ]
  },

  "selling-a-house-with-title-problems-in-idaho": {
    "intro": [
      "A title problem is anything in the public record, or missing from it, that clouds who owns the house or what is owed against it. Idaho law gives specific tools for common ones: a paid-off deed of trust can be reconveyed by the trustee or, as a backstop, by a title company; a quiet title action lets a court decide an adverse claim; and a mechanic's lien stops binding the property after six months unless a lawsuit to enforce it is started or a payment or credit extension is endorsed on the record. A title company must search the record before it insures a sale, and its policy may not knowingly omit enforceable recorded liens, except as the Department of Insurance allows by rule.",
      "This page describes what the statutes and agencies say. It is not legal advice and it is not applied to your house or your records. We are a direct buyer of property. We cannot tell you whether a lien is valid, whether an old loan is time-barred, or who owns a strip of land. An Idaho real estate attorney can answer those questions, and a title company can tell you what its search found."
    ],
    "sections": [
      {
        "heading": "What counts as a title problem?",
        "body": [
          "The Idaho Department of Insurance gives a list of examples of title defects. It includes forged or fraudulent documents, a document affecting ownership that was not properly signed, notarized or delivered, undisclosed or unrecorded easements, no right of access, a document not properly recorded, ownership claims by undisclosed or missing heirs, and a previous owner's unpaid mortgage, tax assessment or association dues. A mechanic's lien from unpaid work can cloud title too; it binds the property for six months after filing unless a suit is started or a payment or credit extension is endorsed on the record, and the filing rules are in [liens and judgments when selling in Idaho](/guides/liens-and-judgments-when-selling-in-idaho).",
          "The record matters because Idaho's recording statutes make a recorded conveyance constructive notice of its contents to later purchasers and mortgagees; how deeds are recorded at a normal closing, and who is protected when one is not, is covered in [how a property sale closes in Idaho](/guides/how-a-property-sale-closes-in-idaho).",
          "The state's seller disclosure form also touches title. Question 6 asks the seller to describe any conditions that may affect the ability to clear title, and names encroachments, easements, zoning violations and lot line disputes as examples. Our [seller disclosure guide](/guides/idaho-seller-disclosure-when-selling-as-is) covers the form and who must complete it."
        ],
        "claims": [
          "tp-doi-title-defect-examples",
          "ln-mechanics-lien-six-month-duration",
          "cl-recorded-conveyance-constructive-notice",
          "cv-form-q6-zoning-violations-title"
        ]
      },
      {
        "heading": "How does a title company find title problems?",
        "body": [
          "A title company searches the county records before it insures. Idaho Code 41-2708 bars issuing title insurance on Idaho property until the insurer or its agent has tract indexes and abstract records for the county and has made a search and examination of the title and a determination of insurability under sound underwriting practices.",
          "The same section bars a title insurer from intentionally issuing a policy without showing any outstanding enforceable recorded liens and encumbrances, except where the Director of the Department of Insurance approves by rule. It also bars title insurers from guaranteeing payment of mortgages or deeds of trust.",
          "The Department of Insurance says title insurance protects the buyer against covered losses from problems that arose before the purchase. It also says title insurance is not required in Idaho, though a lender may require a lender's policy. A search is a determination of insurability. The statute does not promise that every problem will be found."
        ],
        "claims": [
          "cl-title-search-before-policy",
          "tp-title-policy-must-show-recorded-liens",
          "tp-doi-title-insurance-protects-buyer-pre-purchase",
          "vb-doi-find-title-agent"
        ]
      },
      {
        "heading": "What if a paid-off loan still shows on the record?",
        "body": [
          "Idaho law requires a paid deed of trust to be reconveyed. Under Idaho Code 45-1514, once the secured obligation is performed, the trustee, on the beneficiary's written request, shall reconvey the property to the grantor. A beneficiary who refuses to request it, or a trustee who refuses to reconvey, is liable as provided by law for refusing to discharge or satisfy a mortgage.",
          "For mortgages, Idaho Code 45-915 requires the holder of a satisfied mortgage, on demand of the mortgagor, a purchaser or a successor in interest, to deliver a recordable certificate of discharge or enter satisfaction of record. A holder who refuses is liable for the resulting damages and forfeits $100. Whether that section reaches a particular deed of trust is a question for an attorney.",
          "Idaho also has a backstop that runs through title companies. A title insurer or title agent may reconvey a deed of trust if it paid the obligation in full or holds satisfactory evidence of payment in full. Not less than 30 days after payment and receipt of that evidence, it may send the beneficiary or servicer a notice of intent to reconvey. If 60 days then pass without an objection, it may record the reconveyance.",
          "An objection stops that route. If the beneficiary or servicer gives notice within the 60 days that the deed of trust still secures an obligation, or otherwise objects, the title company may not record the reconveyance. The procedure applies to loans paid off before or after its 1995 enactment."
        ],
        "claims": [
          "sk-reconveyance-on-performance",
          "tp-mortgage-satisfaction-duty-and-penalty",
          "sk-title-agent-may-reconvey",
          "sk-title-agent-reconveyance-30-and-60-days",
          "tp-reconveyance-objection-stops-title-company",
          "tp-reconveyance-procedure-covers-old-payoffs"
        ]
      },
      {
        "heading": "What is a quiet title action?",
        "body": [
          "A quiet title action is a lawsuit that asks a court to decide a competing claim to property. Idaho Code 6-401 lets any person bring an action against another who claims an estate or interest in the property adverse to him, for the purpose of determining that claim.",
          "If the defendant disclaims any interest in the answer, or lets judgment be taken without answering, Idaho Code 6-402 says the plaintiff cannot recover costs.",
          "Idaho has specific quiet title sections for old liens. Idaho Code 6-411 and 6-412 allow a quiet title action against a mortgage or a judgment whose enforcement and collection is barred by the statute of limitations. Under 6-413, the party is entitled to a decree against the lien on proof that collection and enforcement are barred, without having to prove the debt was paid.",
          "The time limits themselves are separate statutes. An action to foreclose a mortgage must be started within five years from the maturity date of the secured obligation, and if no maturity date is stated, from when the right to foreclose accrued. Trust deed foreclosures follow the same period and the same provisions, including extensions. A recorded judgment lien generally runs ten years from the date of the judgment, and the court may renew it before it expires. Whether any particular loan or judgment is barred depends on facts and records a court weighs."
        ],
        "claims": [
          "tp-quiet-title-action-who-may-bring",
          "tp-quiet-title-disclaimer-default-no-costs",
          "tp-quiet-title-against-time-barred-mortgage",
          "tp-quiet-title-against-time-barred-judgment",
          "tp-quiet-title-decree-without-proof-of-payment",
          "tp-mortgage-foreclosure-five-years-from-maturity",
          "tp-trust-deed-foreclosure-same-time-limit",
          "ln-judgment-lien-ten-years",
          "ln-judgment-renewal-order"
        ]
      },
      {
        "heading": "What if there is a gap in the chain of title?",
        "body": [
          "A gap in the chain of title means a transfer is missing from, or defective in, the county record. For an Ada County house that record is held by the Ada County Recorder, where deeds are currently blocked from online viewing and copies must be requested from the office; the recording rules themselves are in [how a property sale closes in Idaho](/guides/how-a-property-sale-closes-in-idaho).",
          "Missing heirs are one of the Department of Insurance's listed defects. When a past owner has died, our guide on [selling a house in probate](/guides/selling-a-house-in-probate-in-idaho) covers how title passes. An attorney can say what a particular gap calls for, including whether a quiet title action fits."
        ],
        "claims": [
          "cl-record-in-county-where-situated",
          "cl-ada-deeds-blocked-online",
          "tp-doi-title-defect-examples"
        ]
      },
      {
        "heading": "What is a lis pendens?",
        "body": [
          "A lis pendens is a recorded notice that a lawsuit affecting title to, or possession of, real property is pending. Under Idaho Code 5-505, the plaintiff when filing the complaint, or a defendant who claims affirmative relief when filing the answer, may record the notice with the recorder of the county where the property sits.",
          "The notice must give the names of the parties, the object of the action or defense, and a description of the property. Only from the time it is filed for record is a purchaser or encumbrancer deemed to have constructive notice of the pending action, and only against parties named by their real names.",
          "The section sets no expiration date and no release procedure, and an Idaho attorney can explain how one is removed."
        ],
        "claims": [
          "tp-lis-pendens-notice-of-pending-action"
        ]
      },
      {
        "heading": "What about boundary lines and encroachments?",
        "body": [
          "Boundary and encroachment questions start with a survey and the county's parcel records. Inside Kuna, the city's own survey advice is summarized on [selling a house in Kuna](/sell-my-house-fast-kuna-id), including its warning that fences and curbs should not be assumed to follow property lines. The Ada County Assessor maintains parcel boundaries and makes Records of Survey and subdivision plats available on its online maps.",
          "In unincorporated Ada County, the county's engineering and surveying division reviews property boundary adjustments.",
          "Someone else's long use of a strip of land can raise adverse possession. Idaho Code 5-210 requires twenty years of continuous occupation and claim, payment of all state, county and municipal taxes levied on the land, and clear and convincing evidence. Whether a fence or a neighbor's use meets them is for a court and an attorney."
        ],
        "claims": [
          "kuna-property-lines-survey-guidance",
          "ada-assessor-maintains-parcel-gis",
          "ada-engineering-scope-unincorporated",
          "sq-adverse-possession-oral-20-years-taxes"
        ]
      },
      {
        "heading": "Selling once the record is fixed",
        "body": [
          "The fixes on this page run on their own calendars. A title-company reconveyance cannot be recorded until 60 days pass after its notice without an objection, and a quiet title action moves at the pace of the court. A closing that depends on a clean record has to sit after the fix, whoever the buyer is.",
          "If the problem is a simple missing reconveyance and the house is ready for the market, a listing with a patient buyer may bring you more once the record is fixed. Selling to a direct buyer suits a title defect that is one of several problems with the house, or a cure that will take months when you want the closing set for a date of your own choosing. Ours closes through a local title company, with our own capital and in any condition. We cannot clear title, judge whether a lien is valid, or bring a quiet title action; an Idaho real estate attorney and your title company can."
        ],
        "claims": [
          "sk-title-agent-reconveyance-30-and-60-days"
        ]
      }
    ]
  },

  "selling-a-fire-damaged-house-in-ada-county": {
    "intro": [
      "Idaho's seller disclosure form has no line that names fire or water damage, but it asks about basement water, the foundation, the roof, plumbing, drainage, electrical, heating, hazardous materials and any other problems the seller knows of, so a loss the seller knows about can fall under several questions. An open insurance claim is governed by the policy, and the Idaho Department of Insurance tells owners to ask their insurer how a claim is paid. Boise and Star each exempt from impact fees a rebuild of the same floor space after a fire, if it is ready for occupancy within two years.",
      "This page describes what Idaho statutes, the Idaho Department of Insurance, the CFPB and city sources say. It is not legal, tax or insurance advice, and it does not apply any of it to your house, your policy or your loan. As a buyer of houses, we cannot read your policy, deal with your insurer or your lender, or tell you what to write on a disclosure form. An Idaho attorney, your insurer and the Department of Insurance can."
    ],
    "sections": [
      {
        "heading": "Do I have to disclose fire or water damage when I sell in Idaho?",
        "body": [
          "Idaho requires a seller of residential property with one to four dwelling units, including a rental, to complete the property condition disclosure form in Idaho Code 55-2508 unless the transfer falls under an exemption in 55-2505. The [seller disclosure guide](/guides/idaho-seller-disclosure-when-selling-as-is) covers who is exempt.",
          "The form does not have a question that names fire, smoke or water damage. Several of its questions can still reach a loss the seller knows about. Question 5 asks the seller to specify problems with basement water, the foundation, roof condition and age, the well, the septic system, plumbing, drainage, electrical and heating. Question 7 asks whether the seller is aware of any hazardous materials or pest infestations. Question 8 asks whether any substantial additions or alterations have been made without a building permit. Question 9 asks for any other problems, legal, physical or other, that the seller knows of.",
          "The form does not define hazardous materials and does not define substantial. Which question a particular loss or repair belongs under is a judgment for the seller, with an attorney's help if needed. This page does not make it."
        ],
        "claims": [
          "id-disclosure-required-1-to-4-units",
          "fd-form-q5-specify-problems",
          "fd-form-q7-hazardous-materials-pests",
          "cv-form-q8-additions-without-permit",
          "cv-form-q9-other-problems-legal"
        ]
      },
      {
        "heading": "What if I do not know how far the damage goes?",
        "body": [
          "The disclosure covers what the seller actually knows. Idaho Code 55-2507 says the form is a statement of conditions and information actually known by the seller, that it is not a warranty of any kind, and that it is not a substitute for any inspections.",
          "The form's own purpose statement says that, apart from having lived at or owned the property, the seller has no greater knowledge than a careful inspection by the buyer could obtain. It also says that unless otherwise advised, the seller has not inspected generally inaccessible areas such as the foundation or roof. The form encourages the buyer to get professional inspections, and it ends with the seller certifying that the information is true and correct to the best of the seller's knowledge.",
          "That language does not let a seller leave out something the seller does know. The good-faith duty, liability for a buyer's damages and the duty to amend the form if a loss spreads before closing are set out in the guide to [Idaho's seller disclosure form](/guides/idaho-seller-disclosure-when-selling-as-is)."
        ],
        "claims": [
          "id-disclosure-actual-knowledge-not-warranty",
          "fd-form-no-greater-knowledge-inaccessible-areas",
          "cv-form-seller-certification-and-purpose",
          "id-disclosure-good-faith-honesty-in-fact",
          "id-disclosure-amend-before-closing"
        ]
      },
      {
        "heading": "What does the Department of Insurance say about a home claim?",
        "body": [
          "The Idaho Department of Insurance tells owners to photograph or video the damage for the adjuster, if possible before any mitigation, and not to throw anything out until the adjuster says to. It says a property policy often requires the owner to mitigate the damage and keep the home from further damage, and to keep all mitigation receipts for possible reimbursement. A separate Department consumer alert from 2012 says most insurers have a time requirement for filing a claim. The time limit is in the policy, and this page does not state one.",
          "The Department says to ask the adjuster whether the policy pays Replacement Cost or Actual Cash Value. Actual Cash Value is replacement cost minus depreciation. Where a policy provides Replacement Cost coverage, the Department says it is common for the insurer to pay the Actual Cash Value up front and to pay the depreciated amount once the repairs are completed or the items replaced.",
          "That second payment is tied to repairs. The Department's page does not say what happens to it if the house is sold before repairs are made, and neither does any other source read for this page. Ask the insurer, in writing, before you sign a sale contract. The Department also advises getting written confirmation of coverage before approving any repairs, and reading any contractor's contract before signing it."
        ],
        "claims": [
          "fd-doi-document-mitigate-keep-receipts",
          "fd-doi-2012-time-requirement-filing-claim",
          "fd-doi-replacement-cost-vs-actual-cash-value",
          "fd-doi-acv-first-then-depreciation-after-repairs",
          "fd-doi-written-coverage-before-repairs"
        ]
      },
      {
        "heading": "What does Idaho law say about how insurers handle claims?",
        "body": [
          "Idaho Code 41-1329 lists unfair claim settlement practices. An act on the list counts when it is committed intentionally or with such frequency as to indicate a general business practice. The list includes failing to acknowledge and act reasonably promptly on claim communications, refusing to pay a claim without a reasonable investigation, failing to affirm or deny coverage within a reasonable time after proof of loss statements are completed, not attempting in good faith to settle promptly and fairly once liability has become reasonably clear, and failing to promptly explain the basis for a denial or a compromise offer.",
          "The section uses the words reasonably promptly and reasonable time. It does not set a number of days.",
          "Idaho Code 41-1839 is a separate rule about attorney's fees. If an insurer does not pay the amount justly due within thirty days after proof of loss has been furnished as the policy provides, and the owner later sues or arbitrates, the court may award reasonable attorney's fees against the insurer. Attorney's fees are not recovered if the insurer tendered the full amount justly due beforehand and deposited it in court, or if no amount is found due. It is a fee rule for a later case and does not set a payment deadline. Whether either section applies to a claim is a question for an Idaho attorney.",
          "The Department of Insurance says it cannot adjust a claim or decide the cause or value of a loss. Its role is to see that the insurer complies with the Idaho Insurance Code and the policy. An owner who disagrees with the insurer's first determination may give the adjuster documentation from the owner's own expert. In a June 2023 release, the Department said its Consumer Services team can answer questions and help resolve disputes with insurers and agents at 208-334-4319 or consumer.affairs@doi.idaho.gov.",
          "The Department also says public adjusters who represent an owner must be licensed and bonded by the state, and that reputable licensed adjusters typically do not also do the repair work or solicit door to door."
        ],
        "claims": [
          "fd-idcode-41-1329-unfair-claim-practices",
          "fd-idcode-41-1839-attorney-fees-thirty-days",
          "fd-doi-cannot-adjust-claim",
          "fd-doi-consumer-services-contact",
          "fd-doi-public-adjusters-licensed"
        ]
      },
      {
        "heading": "Who gets the insurance check if there is a mortgage?",
        "body": [
          "The CFPB says some mortgage agreements require insurance checks to be made out to both the homeowner and the mortgage company or servicer, and that the servicer may need to approve before the check can be cashed. It says the servicer typically agrees to release part of the money before work begins so a contractor can be hired. The Department of Insurance's 2012 alert says the payment for contents is made out to the owner, while the payment for structural damage may be payable to the owner and the mortgage holder, who may hold it in escrow and pay for repairs as the work is done.",
          "The CFPB also says that after a disaster a homeowner still has to pay the mortgage. Its steps are to file a claim with the insurer, apply for government aid where available, and tell the servicer what happened, asking to adjust payments if they cannot be made.",
          "Neither agency says what happens to insurance money a servicer is holding when the house is sold. The answer depends on the loan documents and the servicer. Ask the servicer for a payoff statement and ask how held funds are handled at a sale."
        ],
        "claims": [
          "fd-cfpb-insurance-check-mortgage-company",
          "fd-doi-2012-structural-payment-to-mortgage-holder",
          "fd-cfpb-still-pay-mortgage-after-disaster"
        ]
      },
      {
        "heading": "Are impact fees charged if the house is rebuilt?",
        "body": [
          "In Boise, the City Council exempts from impact fees rebuilding the same amount of floor space of a structure destroyed by fire or other catastrophe, provided it is rebuilt and ready for occupancy within two years of its destruction. Boise also exempts replacing a residential unit with another on the same lot where the number of service units does not increase, and remodeling or repairing that does not add service units. New residential development otherwise pays Boise's parks, fire and police impact fees.",
          "Star's park impact fee ordinance carries the same kind of exemption for rebuilding the same floor space after a fire or other catastrophe within two years, along with remodeling that does not add service units and one-for-one replacement of a residential unit on the same lot.",
          "These are Boise's and Star's rules. No source read for this page states a fire-rebuild exemption for Meridian, Eagle, Kuna, Garden City or unincorporated Ada County. Ask the city or county where the house sits. Neither city's page says whether the two-year window changes when the property is sold."
        ],
        "claims": [
          "fd-boise-impact-fee-fire-rebuild-exemption",
          "boise-impact-fee-replacement-exemption",
          "boise-impact-fees-by-development-type",
          "star-impact-fee-replacement-exemption"
        ]
      },
      {
        "heading": "Do I need a permit to demolish or rebuild?",
        "body": [
          "Each jurisdiction has its own list. In Boise, a demolition or deconstruction permit application includes a material and waste management plan with photos. The city notifies reuse and recycling companies and allows up to five business days for them to respond, a building inspector sets a bond, and hazardous materials must be abated under the applicable requirements.",
          "Star lists demolition and re-roofing among the work that needs a building permit. Kuna lists relocating or demolishing a structure, and improvements to an existing residence. In unincorporated Ada County, the county code requires an owner who intends to construct, alter, repair or demolish a building to apply first to the building official, and it says a county permit stays tied to the property as ownership changes. For Meridian, Eagle and Garden City, call the city's building department.",
          "Repairs done after a loss can matter at sale too. Question 8 of the disclosure form asks about substantial additions or alterations made without a building permit. The [unpermitted work guide](/guides/selling-a-house-with-unpermitted-work-in-ada-county) covers that question by city.",
          "In Boise, the Wildland Urban Interface Overlay applies to new structures and additions built after its effective date in areas at higher wildfire risk. Ask the city whether it applies to a rebuild on a particular lot."
        ],
        "claims": [
          "boise-demolition-waste-plan-and-reuse-window",
          "star-building-permit-triggers",
          "kuna-permit-triggers-include-fences",
          "cv-ada-permit-required-tied-to-property",
          "cv-form-q8-additions-without-permit",
          "boise-wui-overlay-district"
        ]
      },
      {
        "heading": "What decides whether a rebuild is worth carrying",
        "body": [
          "The claim decides most of this. Whether the policy pays Replacement Cost, how the servicer releases the money as work is done, and whether Boise or Star would exempt a same-size rebuild from impact fees all bear on whether a rebuild is worth carrying. Selling before the repairs, and how the insurance money, the servicer and any city order bear on that sale, is covered in [selling a fire-damaged house](/sell-fire-damaged-house-idaho)."
        ],
        "claims": [
          "fd-doi-replacement-cost-vs-actual-cash-value",
          "fd-cfpb-insurance-check-mortgage-company",
          "fd-boise-impact-fee-fire-rebuild-exemption",
          "star-impact-fee-replacement-exemption"
        ]
      }
    ]
  },

  "selling-an-idaho-house-from-out-of-state": {
    "intro": [
      "Idaho law lets a deed signed and acknowledged in another state or country be recorded in Idaho, and it allows an Idaho notary to notarize a signature over live audio and video for a signer located elsewhere. An agent can also sign under a power of attorney, but Idaho Code 55-806 says the deed cannot be recorded until the power of attorney is recorded in the same county office. Idaho taxes a nonresident's income from Idaho sources, and the statute counts the sale of Idaho real property as an Idaho source.",
      "This page describes what the statutes and agencies say. We are a direct buyer of property. We cannot tell you whether a document is valid, whether you owe tax, or which signing method your closing will use. An Idaho attorney, a tax professional and the title company handling your closing can answer those questions."
    ],
    "sections": [
      {
        "heading": "Can I sign the deed where I live now?",
        "body": [
          "Idaho's recording statute allows it. Under Idaho Code 55-805, an instrument must be acknowledged by the person who signs it before it can be recorded, unless a statute expressly provides otherwise. The same section says an instrument executed and acknowledged in another state or territory, or in a foreign country, according to the law of the place where the acknowledgment was taken, is entitled to record.",
          "Idaho's notary law says the same thing from the other side. Idaho Code 51-111 gives a notarial act performed in another state the same effect under Idaho law as if an Idaho notary had performed it, as long as it was performed by a notary public of that state, a judge, clerk or deputy clerk of a court of that state, or another individual that state's law authorizes.",
          "Signing elsewhere does not remove the notary's own duties, including the signer's personal appearance; [how a property sale closes in Idaho](/guides/how-a-property-sale-closes-in-idaho) explains what the notary must confirm.",
          "For a seller abroad, Idaho Code 51-114 gives a notarial act performed under the authority of a foreign state the same effect as one performed by an Idaho notary. It says an apostille in the form prescribed by the Hague Convention of October 5, 1961, issued by a country that is party to the convention, conclusively establishes that the notarial officer's signature is genuine and that the officer holds the office indicated.",
          "Whichever way the deed is signed, Idaho Code 55-808 says it is recorded by the recorder of the county where the property sits. For a house in Ada County, that is the Ada County Recorder."
        ],
        "claims": [
          "cl-acknowledgment-required-to-record",
          "os-notarial-act-another-state-same-effect",
          "cl-notary-personal-appearance",
          "cl-notary-acknowledgment-identity",
          "os-foreign-notarial-act-apostille",
          "cl-record-in-county-where-situated"
        ]
      },
      {
        "heading": "Can I sign with an Idaho notary over video?",
        "body": [
          "Idaho law permits it. Idaho Code 51-114A lets a remotely located individual satisfy the personal-appearance requirement by appearing before a notary public through communication technology, which the section defines as a device or process that lets the notary and the signer communicate with each other simultaneously by sight and sound.",
          "The section sets conditions on the notary, who must be located in Idaho. The notary must have personal knowledge of the signer's identity, satisfactory evidence of identity from a credible witness, or identity confirmed through at least two different types of identity proofing. The notary must be able to reasonably confirm that the record in front of them is the same record the signer signed, and the notary or someone acting for them must make an audio-visual recording of the act.",
          "The certificate on the document must indicate that the act was performed using communication technology. The recording must be kept for at least ten years after it is made, or longer if a rule requires. Before a notary's first remote act, the notary must notify the Idaho Secretary of State and identify the technology.",
          "The Secretary of State says a commissioned notary becomes authorized by filing an \"Addition of Electronic or Remote Online Notary\" amendment to their account on sosbiz.idaho.gov, and that remote online notarization technology must comply with IDAPA 34.07.01.",
          "A signer outside the United States faces extra conditions. The record must relate to a matter before a U.S. court or government body, or involve property within U.S. jurisdiction or a transaction substantially connected with the United States, and signing must not be prohibited by the country where the signer is located.",
          "The statute permits remote notarization. It does not require any title company or lender to offer it. Ask the closing agent early whether your closing can use it."
        ],
        "claims": [
          "cl-remote-notarization-satisfies-appearance",
          "os-ron-idaho-notary-conditions",
          "os-ron-certificate-and-recording-retention",
          "os-sos-remote-online-notary-registration"
        ]
      },
      {
        "heading": "Can someone in Idaho sign for me with a power of attorney?",
        "body": [
          "Idaho's Uniform Power of Attorney Act, Idaho Code title 15 chapter 12, governs this. Under 15-12-105, a power of attorney must be signed by the principal, or by another individual in the principal's conscious presence at the principal's direction. The signature is presumed genuine if the principal acknowledges it before a notary public or another individual authorized to take acknowledgments.",
          "A power of attorney signed outside Idaho can be valid in Idaho. Under 15-12-106(3), it is valid if its execution complied with the law of the jurisdiction that determines its meaning and effect, or with the federal requirements for a military power of attorney. Unless another statute says otherwise, a photocopy or electronically transmitted copy has the same effect as the original.",
          "What the agent can do depends on the document. Under 15-12-204, unless the power of attorney says otherwise, language granting general authority over real property lets the agent sell, exchange, convey with or without covenants or warranties, quitclaim, release or otherwise dispose of an interest in real property.",
          "Under 15-12-104, a power of attorney created under the Act is durable unless it expressly says it ends if the principal becomes incapacitated.",
          "Community property has its own rule. Idaho Code 32-912 allows one spouse, by express power of attorney, to give the other complete power to sell, convey or encumber community property. Whether a particular document grants enough authority for your sale is a question for an attorney and the title company."
        ],
        "claims": [
          "os-poa-execution-signature-presumed-genuine",
          "os-poa-out-of-state-execution-valid",
          "os-poa-general-real-property-authority-to-sell",
          "os-poa-durable-unless-stated",
          "dv-power-of-attorney-exception"
        ]
      },
      {
        "heading": "Does the power of attorney have to be recorded?",
        "body": [
          "Yes, before the deed the agent signs can be recorded. Idaho Code 55-806 says an instrument executed by an attorney in fact must not be recorded until the power of attorney authorizing it is filed for record in the same office. That requirement sits in Idaho's recording chapter, not in the Uniform Power of Attorney Act.",
          "Revoking a recorded power has its own rule. Idaho Code 55-814 says a recorded instrument containing a power to convey or execute instruments affecting real property is not revoked by any act of the person who gave it, unless the revocation is also acknowledged or proved, certified and recorded in the same office.",
          "The Ada County Recorder's Office says it has no blank forms and points people to title companies for the forms to record. It accepts original documents in person, by mail, or by eRecording, which is available through title companies.",
          "[How a property sale closes in Idaho](/guides/how-a-property-sale-closes-in-idaho) explains recording and the title company's part in a sale."
        ],
        "claims": [
          "os-poa-must-be-recorded-before-deed",
          "os-poa-revocation-must-be-recorded",
          "sp-rec-ada-erecording-title-companies"
        ]
      },
      {
        "heading": "Will the title company accept a power of attorney?",
        "body": [
          "Idaho law sets a timeline, with exceptions. Idaho Code 15-12-120 says a person presented with an acknowledged power of attorney must either accept it or request an agent's certification, a translation or an opinion of counsel within seven business days. It may not require an additional or different form of power of attorney for authority granted in the one presented.",
          "The same section lists cases where a person is not required to accept. They include a good-faith belief that the power is not valid or that the agent lacks authority for the act requested.",
          "Under 15-12-119, a person who in good faith accepts an acknowledged power of attorney may rely on the presumption that the signature is genuine. A person asked to accept one may request, and rely on, the agent's certification under penalty of perjury of any factual matter about the principal, the agent or the power of attorney. If the person gives the reason in writing, it may also request an opinion of counsel on a question of law.",
          "A power of attorney ends when the principal dies. Idaho Code 15-12-110 lists death among the events that terminate it, along with revocation and the document's own terms. If the owner has died, [the Idaho probate guide](/guides/selling-a-house-in-probate-in-idaho) covers a sale through an estate."
        ],
        "claims": [
          "os-poa-acceptance-seven-business-days",
          "os-poa-good-faith-reliance-and-certification",
          "os-poa-terminates-on-death"
        ]
      },
      {
        "heading": "Does Idaho tax my gain if I no longer live there?",
        "body": [
          "Idaho taxes a nonresident's Idaho-source income, and the statute treats a sale of Idaho real property as an Idaho source. Idaho Code 63-3026A says that for nonresident individuals, Idaho taxable income includes only the parts derived from or related to sources within Idaho. It counts income from the ownership or disposition of any interest in real property located in Idaho as Idaho-source income.",
          "The Idaho State Tax Commission says gross income includes gains from property sales. It says nonresidents must file if their total gross income from Idaho sources is more than $2,500, and it identifies Form 43 as the return for nonresidents with Idaho-source income and for part-year residents.",
          "If you moved during the year of the sale, the Tax Commission describes a part-year resident as including an Idaho resident who changed domicile to or from Idaho during the tax year. For a part-year resident, Idaho taxes all income received while living in Idaho and any income from Idaho sources received while not living in Idaho. Which status applies to you is a question for a tax professional.",
          "The federal home-sale exclusion has its own tests. IRS Topic 701 says a seller may qualify to exclude up to $250,000 of gain, or up to $500,000 on a joint return. In general the seller must have owned the home for at least 24 months and used it as a residence for at least 24 months within the 5 years ending on the date of sale.",
          "This page does not cover state withholding at closing or a credit from your new home state. Ask the title company and a tax professional. [Our guide to Idaho taxes on a home sale](/guides/taxes-when-you-sell-a-house-in-idaho) covers the Idaho capital gains deduction and basis."
        ],
        "claims": [
          "cg-id-3026a-nonresident-real-property-source",
          "cg-istc-residency-what-idaho-taxes",
          "cg-istc-idaho-source-income-property",
          "os-istc-form-43-nonresident-return",
          "os-istc-part-year-resident-taxes",
          "cg-irs-exclusion-250k-500k",
          "cg-irs-ownership-and-use-tests"
        ]
      },
      {
        "heading": "Does FIRPTA withholding apply to my sale?",
        "body": [
          "Only if the seller is a foreign person under federal tax law, which is a question for a tax professional; the withholding and the seller's certification that avoids it are explained in [how a property sale closes in Idaho](/guides/how-a-property-sale-closes-in-idaho)."
        ],
        "claims": [
          "cl-firpta-buyer-withholds-15-percent"
        ]
      },
      {
        "heading": "What happens to my homeowner's exemption when I move out?",
        "body": [
          "Idaho's property-tax homeowner's exemption depends on the house being your primary home. Idaho Code 63-602G allows it only if the homestead is owner-occupied and used as the owner's primary dwelling place. The section defines that as the single place where an owner has a true, fixed and permanent home and principal establishment, and to which the owner intends to return when absent.",
          "An owner needs to apply only once while they received the exemption the previous year on a valid application and still occupy the same homestead as their primary dwelling. The Ada County Assessor says that once approved, you need to reapply only if you move or if ownership changes, and that taxpayers can qualify for an exemption on only one home.",
          "Claiming the exemption on a new home while the Idaho house still has it carries its own rules and penalties, set out in our [property tax guide](/guides/idaho-property-taxes-when-you-sell).",
          "Whether your move or a rental ends the exemption on your Idaho house is a question for the Ada County Assessor. When the house sells, the Assessor says the new owner must file their own application."
        ],
        "claims": [
          "os-homestead-requires-primary-dwelling",
          "pt-homestead-apply-once-conditions",
          "ada-homeowners-exemption-deadline",
          "os-ada-exemption-one-home",
          "pt-homestead-double-claim-penalty",
          "pt-ada-new-owner-must-apply"
        ]
      },
      {
        "heading": "Signing with us from another state",
        "body": [
          "If you live out of state, tell us how you plan to sign when you [contact us](/contact), so the title company can plan for it. A direct sale suits an owner who would rather not manage showings, repairs and a buyer's financing from a distance.",
          "A listing can still be the better route from a distance, if the house is in good shape and someone nearby can look after it until it sells. We cannot draft or review a power of attorney, advise you on Idaho or federal tax, or arrange a notary for you. An Idaho attorney, a tax professional and the title company can."
        ],
        "claims": []
      }
    ]
  },

  "selling-a-house-in-a-flood-zone-in-ada-county": {
    "intro": [
      "A house in a FEMA special flood hazard area can be sold like any other house, but two rules follow it. Federal law bars regulated and federal agency lenders from making a loan on a building in a mapped special flood hazard area unless it carries flood insurance, so a financed buyer will have to buy a policy. Separately, each city and Ada County set their own limits on large improvements to buildings in the floodplain, and the thresholds differ: Garden City and Star use 50 percent of the building's value, while Eagle uses 40 percent.",
      "This page describes what federal law, FEMA, Idaho's disclosure statute and local codes say. It is not legal or insurance advice and it is not applied to your property. Our business is buying houses, and we cannot tell you which flood zone your house is in, how to answer a disclosure question, or what a policy will cost. The floodplain office for your address, a licensed insurance agent and an Idaho attorney can."
    ],
    "sections": [
      {
        "heading": "How do I find out if my house is in a flood zone?",
        "body": [
          "Look the address up on FEMA's flood map, or ask the local floodplain administrator. FEMA's FloodSmart site names both routes: the FEMA Flood Map Service Center online, or the local floodplain administrator.",
          "Which local office answers depends on where the property sits. Ada County says owners can search FEMA's Map Service Center or contact its office to find out whether a property is in a floodplain or floodway. Its floodplain permits cover unincorporated Ada County. Inside a city, the city's own staff handle it.",
          "In Boise, Planning and Development Services staff at (208) 608-7100 can provide the depth of flooding in an area and a completed FEMA elevation certificate if one is available for the property. Meridian Public Works will, on request, say whether a property is in or out of a special flood hazard area or floodway and share any flooding history it has for the site. Meridian also tells owners to check msc.fema.gov to see whether a property was removed from the floodplain by a Letter of Map Revision. [Eagle](/sell-my-house-fast-eagle-id) publishes elevation certificates searchable by address.",
          "A short answer from a map can miss something. Ada County says some areas of the county have possible but undetermined flood hazards, where no flood hazard analysis has been done."
        ],
        "claims": [
          "fz-floodsmart-find-map-msc-or-local-administrator",
          "fz-ada-lookup-msc-or-county-and-undetermined-areas",
          "ada-engineering-scope-unincorporated",
          "fz-boise-pds-flood-depth-and-elevation-certificate",
          "meridian-flood-four-creeks",
          "fz-meridian-check-nfhl-and-msc-for-lomr",
          "eagle-flood-dry-creek-and-boise-river"
        ]
      },
      {
        "heading": "Which flood map is current in Ada County?",
        "body": [
          "The countywide FEMA study and maps are dated June 19, 2020. Eagle's flood ordinance adopts FEMA's Flood Insurance Study for Ada County, Idaho and Incorporated Areas, with that date, together with its maps, and Ada County says it adopted new FEMA Flood Insurance Rate Maps in June 2020. Boise's floodplain page gives an earlier date as background: it says FEMA issued new maps and a new study on December 19, 2019.",
          "A countywide date does not settle a single parcel. FEMA can change a map for one property or area by letter. FloodSmart says owners may request a Letter of Map Amendment or a Letter of Map Revision through FEMA's online application. Garden City says FEMA requires the city to review map-change requests before they go to FEMA. FloodSmart and Ada County both point to FEMA's Map Service Center for the map itself, and Meridian points owners there to check for Letters of Map Revision.",
          "Flooding here does not come only from the Boise River. Boise names foothills gulches and intermittent channels on the upper bench. Eagle names Dry Creek. Meridian names Fivemile, Eightmile, Ninemile and Tenmile Creeks, all mapped by FEMA as special flood hazard areas."
        ],
        "claims": [
          "ada-fema-firm-adopted-2020",
          "fz-eagle-fis-dated-june-19-2020",
          "fz-boise-fema-issued-new-firm-2019",
          "fz-floodsmart-loma-lomr-online",
          "fz-gardencity-fema-requires-city-review-of-map-changes",
          "boise-nfip-flood-sources",
          "eagle-flood-dry-creek-and-boise-river",
          "meridian-flood-four-creeks",
          "fz-floodsmart-find-map-msc-or-local-administrator",
          "fz-ada-lookup-msc-or-county-and-undetermined-areas",
          "fz-meridian-check-nfhl-and-msc-for-lomr"
        ]
      },
      {
        "heading": "What do the flood zone letters mean?",
        "body": [
          "FloodSmart describes Zones A, AE, AH, AO, AR and A99 as high-risk flood areas. In communities that take part in the National Flood Insurance Program, it says flood insurance is mandatory in those zones if the mortgage is government-backed.",
          "FloodSmart describes shaded Zone X (and older Zone B) as moderate risk, and unshaded Zone X (and older Zone C) as lower risk, though not without risk. For both it says flood insurance is recommended, which is different from required.",
          "Ada County's own floodplain page lists the zones present in the county, including areas of possible but undetermined hazard. Boise and Eagle each say they take part in the National Flood Insurance Program."
        ],
        "claims": [
          "fz-floodsmart-a-zones-high-risk-x-zones-recommended",
          "fz-ada-lookup-msc-or-county-and-undetermined-areas",
          "boise-nfip-flood-sources",
          "eagle-flood-dry-creek-and-boise-river",
          "fz-meridian-check-nfhl-and-msc-for-lomr"
        ]
      },
      {
        "heading": "Does Idaho's disclosure form ask about flooding?",
        "body": [
          "Not by name. The seller property disclosure form printed in Idaho Code 55-2508 has no question that uses the word flood or asks about a flood zone. Question 5 asks the seller to specify problems with a list of items that includes basement water and drainage. Question 9 asks for any other problems, legal, physical or other, that the seller knows about.",
          "Idaho Code 55-2504 requires the form for most sales of residential property with one to four units unless the transfer is exempt. None of the exemptions in Idaho Code 55-2505 depends on the house being sold as-is. The form is a record of what the seller actually knows. It is not a warranty and not a substitute for inspections.",
          "The disclosure act also states that it does not limit any duty to disclose that arises under another section of Idaho Code or under Idaho common law. If information on the form changes before closing, the seller must amend it.",
          "How any of this applies to a particular flood history is a question for an Idaho attorney. Our guide to [Idaho's seller disclosure form](/guides/idaho-seller-disclosure-when-selling-as-is) covers the form in more detail."
        ],
        "claims": [
          "fz-form-q5-basement-water-drainage",
          "cv-form-q9-other-problems-legal",
          "id-disclosure-required-1-to-4-units",
          "id-disclosure-sixteen-exemptions",
          "id-disclosure-actual-knowledge-not-warranty",
          "id-disclosure-other-duties-preserved",
          "id-disclosure-amend-before-closing"
        ]
      },
      {
        "heading": "Will the buyer's lender require flood insurance?",
        "body": [
          "If the building is in a mapped special flood hazard area and the buyer borrows from a regulated or federal agency lender, yes. Under 42 U.S.C. 4012a, federal regulators must direct regulated lending institutions not to make, increase, extend or renew a loan secured by improved real estate in a special flood hazard area where flood insurance is available unless the building is insured for the term of the loan. The required amount is at least the lesser of the outstanding loan balance or the maximum coverage available. Federal agency lenders are bound by the same condition.",
          "The statute also says flood insurance is not required for a detached structure on residential property that does not serve as a residence. A lender can still set its own terms. FloodSmart says some banks require flood insurance even outside high-risk areas.",
          "The rule follows the loan, not the owner. Boise's floodplain page says mortgage lenders generally require flood insurance in a special flood hazard area, while people who own property outright are not required to buy it. Meridian says the same about mortgages from federally insured institutions.",
          "Homeowners insurance does not fill the gap. FloodSmart says most homeowners policies do not cover flood damage and do not satisfy the mortgage requirement."
        ],
        "claims": [
          "fz-usc-4012a-regulated-lenders",
          "fz-usc-4012a-federal-agency-lenders-and-detached",
          "fz-floodsmart-sfha-government-backed-required",
          "fz-boise-lenders-generally-require-owners-outright-not",
          "fz-meridian-check-nfhl-and-msc-for-lomr"
        ]
      },
      {
        "heading": "Who tells the buyer the house is in a flood zone?",
        "body": [
          "Federal law puts a notice duty on the buyer's lender. Under 42 U.S.C. 4104a, regulators must require a regulated lender making a loan on improved real estate in a special flood hazard area to notify the purchaser in writing of the flood hazard a reasonable period before the purchase agreement is signed. The lender may instead obtain satisfactory assurances that the seller has notified the purchaser.",
          "The notice must describe the flood insurance purchase requirements and state that coverage can be bought through the National Flood Insurance Program and is also available from private insurers. The statute does not give a number of days.",
          "One more fact can follow the house. FloodSmart says a property that has received federal disaster assistance must carry flood insurance to qualify for future assistance, and that this requirement is tied to the property. A buyer of a home that once got disaster aid is required to have flood insurance. Whether and how a seller should tell a buyer about past aid is a question for an attorney."
        ],
        "claims": [
          "fz-usc-4104a-lender-notice-to-purchaser",
          "fz-floodsmart-disaster-aid-requirement-runs-with-property"
        ]
      },
      {
        "heading": "Can my flood insurance policy go to the buyer?",
        "body": [
          "FEMA says it can. FloodSmart's agent guidance says that when a home is sold, the NFIP flood insurance policy for the building can be transferred to the new buyer. An NFIP brochure for real estate professionals says a seller can transfer the policy to the new owner whether or not a mortgage is involved.",
          "The same brochure says there is no waiting period when flood insurance is first bought in connection with making, increasing, extending or renewing a mortgage loan.",
          "These sources do not explain how a transfer is processed or what it costs. The agent who services the policy can answer that."
        ],
        "claims": [
          "fz-nfip-policy-transfers-to-buyer",
          "fz-nfip-transfer-no-wait-brochure"
        ]
      },
      {
        "heading": "What is the substantial improvement rule in each city?",
        "body": [
          "Each jurisdiction writes its own, and the numbers differ. A rule in one city does not apply across the line in the next.",
          "Garden City: improvements worth 50 percent or more of the building's value must meet new-development standards, and [selling in Garden City](/sell-my-house-fast-garden-city-id) sets out how the city measures that value.",
          "Star: its flood ordinance defines substantial improvement as work costing 50 percent or more of the structure's market value before construction starts. New residential construction and substantial improvements in special flood hazard areas must have the lowest floor at or above the base flood elevation plus two feet. Star says development in certain flood zones needs a Flood Plain Development Permit.",
          "Eagle: its code sets the line at 40 percent of the structure's market value before construction starts. It also counts substantial damage at 40 percent, or flood damage on two occasions in ten years averaging 20 percent or more each time. New construction and substantial improvement of a home must have the lowest finished floor at the base flood elevation plus two feet, and the lowest floor, including basement and crawl space, at least one foot above the base flood elevation.",
          "Boise: the city's residential building code says construction in flood hazard areas, including substantial improvement and repair of substantial damage, must follow the Flood Hazard regulations of the Boise Development Code. We did not locate Boise's threshold, so this page states none. Ask Boise Planning and Development Services.",
          "Unincorporated Ada County: any development in the floodplain needs a Floodplain Development Permit. The county says the lowest floor, including basements and crawlspaces, generally must stay at least one foot above the base flood elevation. In the floodway, an Idaho-licensed professional engineer must show the work will not raise the flood elevation. We did not locate the county's improvement threshold.",
          "Meridian and Kuna: we did not locate a threshold for either city. Ask the city's floodplain staff.",
          "These rules matter to a seller because they shape what a buyer can do with the house after closing. This page does not calculate a threshold for any property."
        ],
        "claims": [
          "gardencity-floodplain-50-percent-improvement-rule",
          "star-flood-substantial-improvement-and-freeboard",
          "star-flood-zone-building-permit-question",
          "fz-eagle-substantial-improvement-40-percent",
          "fz-eagle-residential-elevation-standards",
          "fz-boise-building-code-defers-to-development-code-flood-regs",
          "ada-floodplain-development-permit",
          "fz-ada-lowest-floor-one-foot-above-bfe",
          "fz-ada-elevation-certificate-engineer-or-surveyor"
        ]
      },
      {
        "heading": "A financed buyer or a cash sale for a house in a flood zone",
        "body": [
          "A buyer who finances can still buy a house in a special flood hazard area by carrying flood insurance, and an existing NFIP policy can go with the house. For a house in good repair, with a policy in force, that keeps the open market a workable route.",
          "Where the lender's insurance requirement, a past flood or a city's substantial improvement rule is what puts financed buyers off, a cash sale is the other route. We buy in mapped special flood hazard areas with our own capital, so no buyer's lender, and no lender's flood insurance condition, stands in that sale. The Idaho Code 55-2505 exemptions decide whether the disclosure form applies either way, and an attorney can check your transfer against them."
        ],
        "claims": [
          "id-disclosure-sixteen-exemptions",
          "fz-nfip-policy-transfers-to-buyer",
          "fz-usc-4012a-regulated-lenders"
        ]
      }
    ]
  },

  "selling-a-house-with-a-co-owner-in-idaho": {
    "intro": [
      "When every co-owner agrees, an Idaho house is sold the ordinary way, with each owner signing. When one co-owner will not sell, Idaho Code 6-501 lets one or more co-owners who hold and are in possession of the property bring a partition action, and under 6-512 the court divides the property or, if it cannot be divided without great prejudice to the owners, may order it sold. A court-ordered sale is made by referees at public auction to the highest bidder under 6-524.",
      "This page describes what Idaho statutes and IRS instructions say. Whether you can force a sale, what your share is worth, and what a court would order are questions for an Idaho attorney who has read your deed."
    ],
    "sections": [
      {
        "heading": "How can two or more people own one Idaho house?",
        "body": [
          "Idaho treats shared ownership as a tenancy in common unless the deed says otherwise. Idaho Code 55-508 says every interest in real estate granted or devised to two or more persons, other than executors or trustees as such, is a tenancy in common unless the grant or devise expressly declares otherwise. Idaho Code 55-104 makes an interest held by several persons an interest in common unless it was acquired in partnership, declared a joint interest when it was created, or acquired as community property.",
          "Married owners have a further option. Idaho Code 15-6-401 provides for community property with right of survivorship, which exists only where the deed expressly declares it and passes the house to the [surviving spouse](/guides/selling-a-house-after-a-spouse-dies-in-idaho) on a death. Under 15-6-402, a divorce or annulment, unless the court orders otherwise, turns those interests into tenancies in common. That is how former spouses who kept a survivorship deed can become ordinary co-owners.",
          "The deed shows which form you hold. A title company or an attorney reading it is the place to start, because everything below depends on it."
        ],
        "claims": [
          "sv-cointerests-in-common-unless-declared",
          "sv-interest-in-common-unless-declared-joint",
          "sv-cpwros-transfers-to-surviving-spouse",
          "sv-cpwros-termination-affidavit-and-divorce"
        ]
      },
      {
        "heading": "Does every co-owner have to sign to sell the whole house?",
        "body": [
          "Each owner's interest passes by that owner's own signature or an authorized agent's. Idaho Code 55-601 says a conveyance of an estate in real property may be made by an instrument in writing subscribed by the party disposing of it, or by an agent authorized in writing. A buyer of the whole house therefore needs every owner's interest conveyed.",
          "Spouses face a stricter rule for community real estate. Idaho Code 32-912 says neither spouse may sell, convey or encumber it unless the other joins in the sale agreement and the deed. If the house is a married owner's homestead, Idaho Code 55-1007, added in 2025, also requires the other spouse's consent, which [Idaho's homestead exemption from creditors](/guides/idaho-homestead-exemption-from-creditors) explains. Our guide to [selling a house during a divorce in Idaho](/guides/selling-a-house-during-a-divorce-in-idaho) covers that rule and the court orders that can surround it.",
          "Several sellers also means several tax forms. The IRS instructions for Form 1099-S require a separate form for each of multiple transferors, and require the filer, at or before closing, to ask the transferors how the gross proceeds are allocated among them. The request and the answer do not have to be in writing. If no allocation comes back, or the co-owners give conflicting ones, each owner's form reports the total unallocated gross proceeds. Agreeing the split before closing avoids that."
        ],
        "claims": [
          "cl-deed-writing-subscribed-grantee-address",
          "dv-both-spouses-join-community-real-estate",
          "hs-spouse-consent-to-convey",
          "co-1099s-multiple-transferors-allocation"
        ]
      },
      {
        "heading": "Can one co-owner buy the others out, or sell only their own share?",
        "body": [
          "The partition chapter assumes one owner's share can carry its own lien. Under Idaho Code 6-518, a lien on the undivided interest of one co-owner becomes, if the property is partitioned, a charge only on the share assigned to that owner, after that share's part of the partition costs.",
          "A buyout between co-owners is one of the transfers Idaho exempts from the seller property disclosure form. Idaho Code 55-2505 lists \"A transfer from one (1) co-owner to one (1) or more other co-owners\". A sale of the whole house to an outside buyer is a different transfer, and the ordinary rules for [Idaho's seller disclosure form](/guides/idaho-seller-disclosure-when-selling-as-is) apply to it.",
          "What a buyer of a single share can do afterwards, and what that share is worth, are outside what these statutes say. Ask an attorney before anyone signs a deed for one share."
        ],
        "claims": [
          "co-lien-on-undivided-interest",
          "id-disclosure-sixteen-exemptions"
        ]
      },
      {
        "heading": "What is a partition action, and who can file one in Idaho?",
        "body": [
          "A partition action is a lawsuit asking a court to divide co-owned real property or to sell it. Idaho Code 6-501 says that when several cotenants hold and are in possession of real property as parceners, joint tenants or tenants in common, an action may be brought by \"one (1) or more of such persons\" for a partition according to their respective rights, and for a sale of the property if partition cannot be made without great prejudice to the owners.",
          "The complaint must set out the interests of all persons in the property, known or unknown, as specifically as the plaintiff knows them, under 6-502. Recorded interests come into the case. Section 6-503 says a person with a conveyance or lien need not be made a party unless it appears of record, and under 6-510 a court that learns of unpaid liens of record must either bring those lienholders in or appoint a referee to find out what is still owed.",
          "Filing also reaches the county record. Under 6-504 the plaintiff must, immediately after filing, file with the recorder of each county where the property sits a copy of the complaint or a notice of the pending action describing the property. From the time of that filing it is deemed notice to all persons."
        ],
        "claims": [
          "co-partition-who-may-file",
          "co-complaint-sets-out-interests",
          "co-lienholders-of-record-parties",
          "co-unpaid-liens-referee",
          "co-lis-pendens-notice"
        ]
      },
      {
        "heading": "Will the court divide the property or order the house sold?",
        "body": [
          "The statute starts from division. Idaho Code 6-512 says that if it is established to the court's satisfaction that the property, or any part of it, is so situated that partition cannot be made without great prejudice to the owners, the court may order a sale. Otherwise the court must order a partition according to the parties' rights and appoint three referees to carry it out. With the parties' consent, 6-546 lets the court appoint a single referee instead of three.",
          "A division does not have to come out exactly even. Where it cannot be made equal, 6-541 lets the court order one party to pay another compensation for the difference, and gives the court power in all cases to make compensatory adjustments between the parties according to the ordinary principles of equity.",
          "Whether a particular house can be divided without great prejudice is decided on the evidence in that case. This page cannot predict it."
        ],
        "claims": [
          "co-sale-if-great-prejudice-three-referees",
          "co-single-referee-consent",
          "co-unequal-partition-compensation"
        ]
      },
      {
        "heading": "How does a court-ordered partition sale work?",
        "body": [
          "It is a public auction. Idaho Code 6-524 says all sales of real property by referees under the partition chapter must be made at public auction to the highest bidder, after notice published as for a sale on execution. The notice must state the terms of sale and any prior estate, charge or lien the property will stay subject to.",
          "The referees cannot buy. Under 6-532, neither referee, nor anyone acting for their benefit, can be interested in a purchase, and a sale contrary to that section is void. A co-owner can bid. Section 6-535 says that when a party entitled to a share becomes the purchaser, the referees may take that party's receipt for the part of the proceeds that belongs to them.",
          "The sale needs the court's confirmation. Under 6-534, if the court confirms it, an order directs the referees to execute the conveyances. Section 6-536 then requires those conveyances to be recorded in the county where the property sits, and makes them a bar against the named parties, unknown parties served by publication, anyone claiming under them, and anyone holding an unrecorded deed or lien when the action began."
        ],
        "claims": [
          "co-referee-sale-public-auction",
          "co-referees-cannot-buy",
          "co-party-may-purchase-receipt",
          "co-confirmation-conveyance",
          "co-conveyance-recorded-bar"
        ]
      },
      {
        "heading": "Who pays the costs of a partition, and how is the money divided?",
        "body": [
          "Idaho Code 6-520 sets the order for the proceeds of a sale of encumbered property: first its share of the general costs of the action, then the costs of the reference, then the liens in order of priority, and the remainder among the owners according to their respective shares. Under 6-522 the referees distribute the proceeds as the court directs, and if no direction is given the money is paid into court or deposited as the court directs.",
          "The costs are shared as well. Idaho Code 6-545 says the costs of partition, including reasonable counsel fees spent by any party for the common benefit, referees' fees and other disbursements, are paid by the parties in proportion to their interests. They may be written into the judgment, and then they are a lien on each share. Where the litigation is between only some of the parties, the court may make those parties bear its expense.",
          "In a court sale, then, liens of record are paid before any owner, and the costs of the action and of the referees come out before the owners' shares are figured."
        ],
        "claims": [
          "co-proceeds-application-order",
          "co-proceeds-distribution",
          "co-costs-apportioned"
        ]
      },
      {
        "heading": "What about rent, upkeep and damage between co-owners?",
        "body": [
          "We did not find an Idaho statute that sets out how co-owners account to each other for rent collected or expenses paid outside a partition case. Inside one, 6-541 gives the court power to make compensatory adjustments between the parties under the ordinary principles of equity. The statute does not list what those adjustments cover.",
          "One statute does speak to co-owners directly. Idaho Code 6-201 says that if a joint tenant or tenant in common commits waste on the property, any person aggrieved by the waste may bring an action, and the judgment may be for treble damages. The statute does not define waste. Whether anything that has happened to your house counts is a question for your attorney."
        ],
        "claims": [
          "co-unequal-partition-compensation",
          "co-waste-treble-damages"
        ]
      },
      {
        "heading": "Does Idaho have a separate partition law for inherited property?",
        "body": [
          "We found no enacted version. In 2023, Senate Bill 1090 proposed adding the Uniform Partition of Heirs Property Act to the Idaho Code as a new chapter 16 of Title 15. The Legislature's current list of Title 15 chapters ends at chapter 15, and the partition chapter, Title 6, chapter 5, has no heirs property sections.",
          "Where a will leaves a house to two or more people, 55-508 makes them tenants in common unless the will expressly declares otherwise. How an heir receives a deed in the first place, and why a buyer from an heir is protected, are covered in [selling an inherited house in Idaho](/guides/selling-an-inherited-house-in-idaho)."
        ],
        "claims": [
          "co-uphpa-2023-bill-not-in-code",
          "sv-cointerests-in-common-unless-declared"
        ]
      },
      {
        "heading": "When co-owners agree, and when a buyout or the court comes first",
        "body": [
          "A direct sale fits co-owners who already agree: every owner on title is ready to sign, and what you need is a buyer and a date that suits all of you. We buy in any condition with our own capital, and the sale closes through a local title company on a date the owners choose together.",
          "When the owners do not agree, a sale to us cannot fix that. We cannot make a co-owner sign, and a direct sale does not replace a partition action or an attorney. A buyout between the co-owners may settle it without any outside buyer, and it is worth raising with your attorney before a partition case is filed. And if the owners can agree and the house is in good shape, putting it on the open market should net the owners more than a direct sale would."
        ]
      }
    ]
  },

  "how-to-estimate-a-house-value-in-idaho": {
    "intro": [
      "In Idaho you estimate a house's value by combining sources, because the sale price is not a required element of a recorded deed. The usual ones are the assessor's market value on your annual notice, an agent's opinion of price, a broker price opinion and a licensed appraisal. A broker price opinion must say that it is not an appraisal, and the assessor's figure is an estimate of market value as of January 1, not a price anyone paid.",
      "This page describes what Idaho statutes, Ada County and federal agencies say. It is not legal advice and it is not a valuation of any property. A question about a particular sale is one for an Idaho attorney or a licensed appraiser."
    ],
    "sections": [
      {
        "heading": "Why can't you look up what the house next door sold for?",
        "body": [
          "You can see who owns it and what was recorded. Whether you can see a price depends on the documents, because Idaho does not make the price a required part of a deed. Idaho Code 31-2419 opens every book of record, map, survey and other paper in a county recorder's office to inspection by anyone, without charge. Idaho Code 55-601, which says what a conveyance must contain, requires a signed writing and the buyer's name and complete mailing address. The price is not among those elements.",
          "County assessors describe the consequence themselves. One Idaho assessor calls Idaho a non-disclosure state and says its office depends heavily on the public to provide sales information. The Ada County Assessor says the sales information it uses is gathered from the Multiple Listing Service, property owners, realtors, builders, developers and independent appraisers.",
          "Licensees are one route to the prices that are known. Idaho's brokerage agency law says information generally disseminated in the marketplace is not confidential client information, and that a \"sold\" price of real property is not confidential client information either. That is a statement about an agent's duty of confidentiality. It does not oblige anyone to give you a list of sales."
        ],
        "claims": [
          "cl-recorder-records-open-without-charge",
          "cl-deed-writing-subscribed-grantee-address",
          "idaho-deed-content-requirement-omits-price",
          "cl-idaho-non-disclosure-state",
          "hv-ada-sales-information-sources",
          "hv-sold-price-not-confidential"
        ]
      },
      {
        "heading": "How close is the assessor's value to what a house would sell for?",
        "body": [
          "It is meant to be market value, within a tolerance the law itself sets. Idaho Code 63-205 requires taxable property to be assessed every year at market value for assessment purposes as of 12:01 a.m. on January 1. The Ada County Assessor says that value comes from an appraisal process that includes analyzing construction costs, reviewing recent sales data, and may require a personal visit to the property. The Assessor also says it does not set a value: it estimates what a typical buyer would reasonably pay on January 1.",
          "The Assessor's glossary defines market value as the most probable price, as of a specified date, for which the property should sell after reasonable exposure in a competitive market, with buyer and seller each acting prudently and knowledgeably and neither under undue duress.",
          "Two statutes explain why the figure for your own house is an estimate. Idaho Code 63-208 requires the median ratio of assessed value to market value, for each category of property tested, to fall within 90% to 110% of market value. The test is run on a category, so your house can sit outside that band while the county still complies. Idaho Code 63-314 adds that each year, property not appraised that year is indexed to current market value using market transactions, so in a given year your figure may come from an index rather than from anyone looking at the house."
        ],
        "claims": [
          "pt-assessment-as-of-jan-1",
          "hv-ada-assessed-value-method",
          "ada-assessor-does-not-set-value",
          "hv-ada-glossary-market-value",
          "idaho-assessment-ratio-band-90-110",
          "idaho-appraisal-cycle-five-years"
        ]
      },
      {
        "heading": "What does your Ada County assessment notice tell you about value?",
        "body": [
          "It gives three years of the county's opinion of your own parcel. Idaho Code 63-308 requires the notice to state the current year's market value for assessment purposes together with the previous two years' values, so you can see which way the county's figure has moved. The Ada County Assessor says owners can view and download their notices from its online property records.",
          "If you think the figure is higher than the house would probably sell for, the Assessor encourages you to submit market information and says the appraiser assigned to the property will consider it. It lists the typical kinds: a realtor's comparative market analysis, copies of independent appraisals done for sales or refinance, and repair estimates.",
          "The formal appeal, its June deadline and what it means in the year of a sale are in [Idaho property taxes when you sell](/guides/idaho-property-taxes-when-you-sell)."
        ],
        "claims": [
          "pt-assessment-notice-first-monday-june",
          "pt-ada-notices-online",
          "hv-ada-market-evidence-types"
        ]
      },
      {
        "heading": "What the FHFA House Price Index can and cannot tell you",
        "body": [
          "It tells you how prices have moved, not what one house is worth. The Federal Housing Finance Agency describes its House Price Index as a broad measure of the movement of single-family house prices. It is a weighted, repeat-sales index: it measures average price changes in repeat sales or refinancings of the same properties, using single-family mortgages bought or securitized by Fannie Mae or Freddie Mac since January 1975.",
          "FHFA says it publishes indexes for every metropolitan statistical area in the United States, and its all-transactions metro file carries a series labelled \"Boise City, ID\". The type of index matters. FHFA's flagship index leaves out non-conforming and non-conventional mortgages, and its sample excludes condominiums, cooperatives, multi-unit properties and planned unit developments. The all-transactions index adds appraisal values from refinance mortgages to that purchase data.",
          "The index is an average across many properties, so it is not a measure of any one house, its condition or the work done to it. This page quotes no index figures. Read them from FHFA directly, for the series and the quarters you need."
        ],
        "claims": [
          "hv-fhfa-hpi-broad-measure-repeat-sales",
          "hv-fhfa-every-msa",
          "hv-fhfa-boise-city-series",
          "hv-fhfa-purchase-only-exclusions",
          "hv-fhfa-all-transactions-adds-appraisals"
        ]
      },
      {
        "heading": "What is a licensed appraisal in Idaho?",
        "body": [
          "It is an opinion or conclusion of value of identified real estate, which is how Idaho's Real Estate Appraisers Act defines an appraisal. Idaho Code 54-4103 makes it unlawful to appraise, to hold oneself out as an appraiser, or to perform an appraisal of real estate in Idaho, without first being licensed or certified by the Real Estate Appraiser Board, subject to exceptions in 54-4105 that the next two sections cover. The Act describes an appraisal assignment as one in which the appraiser acts as a disinterested third party rendering an unbiased opinion of value.",
          "The credential sets the scope. A state certified residential appraiser may appraise residential property of four or fewer units without regard to transaction value or complexity. A state licensed residential appraiser is limited to one to four noncomplex units with a transaction value under $1,000,000, and complex one to four units under $250,000. The Board's page on the Division of Occupational and Professional Licenses site links to a license search.",
          "An appraisal can also arrive through the buyer's lender. The CFPB says a lender generally requires a form of appraisal when a buyer borrows to buy a home. When that appraisal comes in below the sale price, the CFPB tells the buyer the lower value can often be used to negotiate a price reduction, and that the buyer may want to cancel if the seller will not reduce, depending on the contract."
        ],
        "claims": [
          "hv-appraisal-definition-and-assignment",
          "hv-appraisal-license-required",
          "hv-appraiser-credential-scope",
          "hv-dopl-appraiser-license-search",
          "dc-cfpb-lender-appraisal-and-repairs",
          "dc-cfpb-low-appraisal-renegotiate-or-cancel"
        ]
      },
      {
        "heading": "How is a broker price opinion different from an agent's pricing advice?",
        "body": [
          "Both come from real estate licensees, and Idaho treats them differently. The Appraisers Act does not apply to a licensed broker, associate broker or salesperson who, in the ordinary course of business, gives an opinion of the price of real estate for the purpose of a prospective listing or sale, as long as they do not present themselves as a licensed or certified appraiser. That is the price advice an agent gives before taking a listing.",
          "A broker price opinion is defined separately. Idaho Code 54-2004 calls it a written price opinion of the estimated price for identified real property, prepared by an actively licensed broker or associate broker for a purpose other than a prospective listing or sale. Under 54-4105 the broker may charge a fee for one, and it must be in writing and contain set items: its intended purpose, a description of the property, the basis of reasoning including the market data used, any assumptions, any interest the broker has, and the broker's name, signature and date.",
          "It must also carry two disclaimers. One says that, unless the broker is licensed under the Appraisers Act, it is not intended to meet the uniform standards of professional appraisal practice. The other says it is not an appraisal of market value, and that a licensed or certified appraiser should be used if an appraisal is wanted. A broker price opinion may not be used as an appraisal, or in place of one, in a federally related transaction."
        ],
        "claims": [
          "hv-licensee-listing-price-opinion-exempt",
          "hv-bpo-definition",
          "hv-bpo-contents-and-limits"
        ]
      },
      {
        "heading": "Can you put your own number on your house?",
        "body": [
          "Yes. The Appraisers Act says it does not prohibit a property owner from expressing a personal opinion of the value of the owner's own property. The same subsection lets a lender form and express an opinion of collateral value in the ordinary course of business, as long as it is not presented as an appraisal of market value.",
          "Whoever makes the estimate, the methods are the same family. The Ada County Assessor's glossary names three common approaches to value for real property: cost, income and market, and describes the market approach as comparison to similar properties that have sold in the open market. The State Tax Commission's rules say all three are considered for all property. For a house, the market approach depends on knowing what similar houses sold for, which is where the public record is thinnest, as the first section of this page explains."
        ],
        "claims": [
          "hv-owner-and-lender-opinions",
          "hv-ada-glossary-approaches",
          "idaho-three-approaches-considered-for-all-property"
        ]
      },
      {
        "heading": "Where a direct offer sits beside these estimates",
        "body": [
          "A direct offer is a price to buy, not a valuation. Our number is what we would pay for the house as it stands, and the method behind it is set out on [how we calculate an offer](/how-we-calculate-an-offer). It is not an appraisal or an opinion of what the house would bring on the open market, so set it beside the estimates on this page rather than in place of them.",
          "If you need an independent opinion of value, that is what the Appraisers Act calls an appraisal assignment, and it is work for a licensed or certified appraiser. If the house is in good shape and you have time, listing it will often bring more than a direct sale, and a licensee's opinion of price is the usual starting point. [Direct sale or listing](/cash-offer-vs-listing-idaho) sets the two routes side by side."
        ],
        "claims": [
          "hv-appraisal-definition-and-assignment"
        ]
      }
    ]
  },

  "seller-closing-costs-in-idaho": {
    "intro": [
      "An Idaho seller's closing costs are a short list of line items, and each one is set in a different place: the mortgage payoff by the servicer, the fee to record the release of the deed of trust by Idaho Code 31-3205, title insurance by rates filed with the Idaho Department of Insurance, any commission by the written listing agreement, and the property tax, HOA and utility balances by the county, the association and the city. When the buyer is borrowing, federal rules require the settlement agent to give the seller a disclosure of the seller's side of the transaction no later than the day of closing.",
      "This page describes what Idaho statutes, Ada County, the CFPB and federal regulations say. It is not legal or tax advice and it is not applied to your sale. No statute read for this page decides who pays most of these costs in a particular sale; the purchase contract and the closing instructions do, and an Idaho attorney or the title company can explain yours."
    ],
    "sections": [
      {
        "heading": "Where will I see my closing costs listed?",
        "body": [
          "On the settlement statement the closing agent prepares. When the buyer is financing the purchase with a closed-end consumer loan secured by the property, 12 CFR 1026.19(f)(4) requires the settlement agent to give the seller the Closing Disclosure items that relate to the seller's transaction, reflecting its actual terms, no later than the day of consummation. If something in the 30 days after closing makes that disclosure wrong and changes the amount the seller actually paid, the settlement agent must send a corrected one within 30 days of learning of it.",
          "The same rule puts a ceiling on each charge. The amount imposed on the seller for any settlement service may not exceed the amount the service provider actually received for it, except as the regulation itself provides.",
          "That rule is written for a sale where the buyer has that kind of loan. In a sale without one, the document is the settlement statement the title company prepares, and it is worth asking for a draft before the closing day.",
          "The settlement agent named on the statement is also the person the IRS instructions make responsible for reporting the sale on Form 1099-S, which is why the closing agent asks for your taxpayer identification number. That reporting step, and the exception for some home sales, are covered in [how a property sale closes in Idaho](/guides/how-a-property-sale-closes-in-idaho)."
        ],
        "claims": [
          "scc-ecfr-1026-19-seller-closing-disclosure",
          "scc-ecfr-1026-19-seller-charge-cap",
          "cl-1099s-reports-real-estate-sales",
          "cl-1099s-tin-requested-at-closing"
        ]
      },
      {
        "heading": "What does it cost to pay off the mortgage at closing?",
        "body": [
          "Usually a different figure from the balance on your last statement. The CFPB says the payoff amount is what it takes to satisfy the loan and pay off the debt completely, that it differs from the current balance, that it includes interest due through the day the loan is paid off, and that it may include fees charged and not yet paid.",
          "The figure comes from the servicer's payoff statement, and how quickly the servicer must send one is covered in [how a property sale closes in Idaho](/guides/how-a-property-sale-closes-in-idaho).",
          "Some loans add a prepayment penalty. The CFPB says it is a fee some lenders charge when a borrower pays off all or part of a mortgage early, that a borrower who has one agreed to it at closing, and that not all mortgages have one. It says a penalty typically applies only when the whole balance is paid off within a specific number of years, for example because the home is sold or refinanced. The loan documents say whether yours has one."
        ],
        "claims": [
          "sk-cfpb-payoff-differs-from-balance",
          "scc-cfpb-prepayment-penalty"
        ]
      },
      {
        "heading": "What does it cost to release the deed of trust?",
        "body": [
          "A recording fee for the reconveyance, plus the steps that produce it. Idaho Code 45-1514 says that once the obligation secured by a deed of trust is performed, the trustee, on the beneficiary's written request, shall reconvey the property to the grantor. If that does not happen, Idaho Code 45-1202 and 45-1203 let a title insurer or title agent that has paid the loan in full, or holds satisfactory evidence of payment, record a reconveyance itself. It waits at least 30 days after payment, sends the beneficiary or servicer a notice of intent, and may record if no objection arrives within the 60 days that follow.",
          "Idaho Code 31-3205 sets the county recorder's fee for a reconveyance of a trust deed, or a release of a mortgage, at $15.00 for an instrument of 30 pages or less, with $3.00 for each page beyond 30. The statute says recorder's fees are paid by the party procuring the recorder's services. It does not say whether that is the seller, the buyer or the title company in a given sale. Ada County's fee schedule lists the same $15.00 for a deed of reconveyance, including a partial reconveyance."
        ],
        "claims": [
          "sk-reconveyance-on-performance",
          "sk-title-agent-may-reconvey",
          "sk-title-agent-reconveyance-30-and-60-days",
          "scc-idcode-31-3205-reconveyance-poa-fees",
          "scc-idcode-31-3205-paid-by-party-procuring",
          "scc-ada-reconveyance-poa-fees"
        ]
      },
      {
        "heading": "What do the other documents in a sale cost to record?",
        "body": [
          "Each has its own line in Ada County's fee schedule. The county charges $15.00 to record a deed of up to 30 pages, and two other documents bring fees of their own when a sale needs them.",
          "If an agent signs the deed for the seller under a power of attorney, Idaho Code 55-806 says the deed must not be recorded until the power of attorney is filed for record in the same office. Both Idaho Code 31-3205 and Ada County set the fee for recording a power of attorney at $25.00 for up to 30 pages.",
          "A substitution of trustee recorded as its own document is $10.00. A reconveyance that includes the substitution in the same instrument falls in the $15.00 reconveyance category instead.",
          "Ada County also says a document that cannot take a recording label needs a cover sheet, and that this may increase the recording fee."
        ],
        "claims": [
          "cl-ada-deed-recording-fee",
          "os-poa-must-be-recorded-before-deed",
          "scc-idcode-31-3205-reconveyance-poa-fees",
          "scc-ada-reconveyance-poa-fees",
          "ada-recorder-deed-ink-and-cover-sheet"
        ]
      },
      {
        "heading": "Who pays for title insurance in Idaho?",
        "body": [
          "No Idaho statute read for this page says. What the law does set is whether it is required and how it is priced. The Idaho Department of Insurance says title insurance is not required in Idaho, though a lender may require a lender's policy. It describes an owner's policy as protecting against losses from ownership problems that arose before the purchase and were not known at the time.",
          "The price is filed with the state. Under Idaho Code 41-2707, every title insurer files its schedule of rates, its policy classifications and its rules with the Director of the Department of Insurance, and a filing is available for public inspection for 30 days after it is filed. Idaho Code 41-2708(3) bars a title company or title agent from quoting or charging anyone less than the currently filed rate. The only discount the section allows is for a bona fide employee's residence.",
          "Closing and escrow charges sit under the same section. It reads Idaho's ban on rebates and illegal inducements to include underwriting premium, agent's commission, abstracting charges, title examination fees, closing charges, escrow fees, trustee fees and foreclosure fees. Anyone giving or receiving a rebate, an illegal inducement or a reduction in rate in violation of the section is liable for three times its amount. Idaho also treats a title company's escrow and closing work as part of the business of title insurance."
        ],
        "claims": [
          "vb-doi-find-title-agent",
          "tp-doi-title-insurance-protects-buyer-pre-purchase",
          "scc-idcode-41-2707-filing-public-inspection",
          "cl-title-filed-rate-floor",
          "scc-idcode-41-2708-rebate-scope",
          "cl-title-business-includes-escrow-closing"
        ]
      },
      {
        "heading": "Is the real estate commission set by Idaho law?",
        "body": [
          "No. Idaho Code 54-2050 requires every brokerage representation agreement to be in writing. A seller's agreement must contain conspicuous and definite beginning and expiration dates, the price and terms, and all fees or commissions. The section requires the commission to be written into the agreement. It does not set a rate, and this page does not state a typical one.",
          "A buyer's agent works under an agreement of its own. The same section requires each buyer representation agreement to state all of the buyer's financial obligations, including fees or commissions, and the manner in which any fee or commission will be paid to the broker. Whether a seller pays any part of a buyer's broker fee is not something the section decides.",
          "In a sale to a direct buyer with no agent on either side, there is no representation agreement, so there is no commission line from one."
        ],
        "claims": [
          "dc-listing-agreement-in-writing",
          "dc-listing-agreement-fees-element",
          "scc-idcode-54-2050-buyer-agreement-fees"
        ]
      },
      {
        "heading": "How is property tax handled when an Idaho house sells mid-year?",
        "body": [
          "The year's tax attaches early and is billed late. The Ada County Assessor gives January 1 as the lien date for real property. Under Idaho Code 63-903, the tax is due in full by December 20 of the year it is levied, or in two halves, the first by December 20 and the second by June 20, if the first half is paid in full on time.",
          "Ada County's Treasurer adds the detail that matters at a closing: both installments pay for the same tax year. Its own table shows the pattern: the installment due December 20 covers January to June of that tax year, and the installment due the following June 20 covers July to December of the same year. A house that sells in the spring can close with last year's second half still open and the current year's tax not yet billed.",
          "The Treasurer says a missed December installment draws a 2% late charge plus interest at 1% per month from the following January 1. No statute read for this page divides the year between seller and buyer; the purchase contract does. The exemption, the billing calendar and delinquent taxes are covered in [Idaho property taxes when you sell](/guides/idaho-property-taxes-when-you-sell)."
        ],
        "claims": [
          "pt-ada-lien-date-jan-1",
          "pt-taxes-due-dec-20-two-halves",
          "scc-ada-installments-same-tax-year",
          "pt-ada-late-charge-and-interest-rates"
        ]
      },
      {
        "heading": "Which HOA and city utility balances come out of the proceeds?",
        "body": [
          "Any the association or the city is owed. An Idaho HOA's statement of a member's account is free and binds the association to its amounts, and [selling a house with an HOA in Idaho](/guides/selling-a-house-with-an-hoa-in-idaho) covers the statement, transfer fees, liens and fines.",
          "City utility balances can stay with the house as well. Meridian says any debt at the property for city services is the owner's, whoever used the services. [Garden City](/sell-my-house-fast-garden-city-id) says utility debts stay with the property, and that the title company gives the city the new owner's name and the closing date so it can report any outstanding balance. Other cities and districts in Ada County set their own rules."
        ],
        "claims": [
          "ln-hoa-statement-of-account",
          "meridian-utility-debt-stays-with-property",
          "gardencity-utility-debt-stays-transfer-at-closing"
        ]
      },
      {
        "heading": "Which of these costs a direct sale changes",
        "body": [
          "The commission line can drop out, when no agent is involved on either side. The payoff, the recording fees, the property tax and any HOA or utility balances are settled at closing whoever buys the house, and on a sale to us that happens through a local title company on the date you choose. Ask any buyer, us included, to put the closing costs you would pay in writing, so you can set them beside the line items above.",
          "When the house would pass a buyer's inspection and a lender's appraisal without a repair list, and you can wait out a listing, a listing is likely to leave you more even after the commission. [Cash offer vs listing](/cash-offer-vs-listing-idaho) runs that arithmetic. Which costs a contract should put on you, whether a payoff figure is right, and what tax the sale leaves you owing are questions for an Idaho attorney, the title company or a tax professional, not for a buyer."
        ],
        "claims": []
      }
    ]
  },
};

export function guideContentFor(slug: string): GuideContent | undefined {
  return guideContent[slug];
}
