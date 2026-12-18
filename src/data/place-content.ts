import type { ArticleTable } from "@/components/seo/DataTable";
/**
 * Hand-written content, one entry per place that has earned a page.
 *
 * COPY RULES (docs/DECISIONS.md, PROJECT-CONTROL/CONTENT-STATUS.md):
 * - No SEO filler. No "Whether you're…", "In today's…", "Look no further".
 * - Precise entities. Never "our area", "the region", "local homeowners".
 * - One claim, one section. A fact stated twice is a page restating itself.
 * - Every factual assertion traces to a claim id in data/idaho/evidence/.
 * - Information, not legal advice.
 * - No shared frame across cities (audit 2026-12-11). Each intro opens on a
 *   different fact and takes a different shape; the census figures live in the
 *   stat tiles, not the prose. Each page has ONE closing section, headed with
 *   that city's own situation. A state-law rule (43-706, 40-1406, COMPASS
 *   projections) is never restated city by city: link the page that owns it.
 *
 * A place absent from this map renders a short template and stays noindex.
 */
export interface Section {
  heading: string;
  body: string[];
  /** Optional sourced comparison table; every figure in it must come from this page's claims. */
  table?: ArticleTable;
  /** Claim ids this section rests on. Kept for audit, not rendered. */
  claims?: string[];
}

export interface PlaceContent {
  intro: string[];
  sections: Section[];
}

export const placeContent: Record<string, PlaceContent> = {
  "sell-my-house-fast-eagle-id": {
    intro: [
      "An Eagle house pays a sewer district, has its trash collected by Hardin Sanitation and draws its water from either the city or Veolia, so selling one means closing out up to three accounts with three different bodies. This page sets out how each of them behaves at a sale, and then the Eagle rules a buyer will ask about: the backflow test, building plans the city no longer keeps, the historic register, Dry Creek flooding and the impact-fee exemption for a replacement house. We buy Eagle houses for cash, in whatever condition they are in.",
    ],
    sections: [
      {
        heading: "Two neighbours can be on two different water utilities",
        body: [
          "Water service in Eagle is split by area, and the split does not follow anything visible from the street. The City of Eagle Water Department provides water to approximately 3,800 households in the city, mainly in a listed set of subdivisions. In separately designated areas of Eagle, residents may receive water from Veolia instead, the private utility formerly known as SUEZ.",
          "Veolia's part has its own history. It acquired Eagle Water Company, and its Commission-approved tariff keeps a separate rate schedule for the Eagle Water Service Area, covering customers in the area formerly served by Eagle Water Company as of January 1, 2022. Veolia also bills a 1 percent City of Eagle franchise fee under Eagle Ordinance No. 414.",
          "Which of the two serves a given house is a question for the utilities. A subdivision name, or what the neighbours pay, does not settle it.",
        ],
        claims: ["eagle-water-split-city-and-veolia", "eagle-veolia-acquired-eagle-water-company"],
      },
      {
        heading: "City of Eagle Water customers owe a backflow test every June",
        body: [
          "An Eagle house on City of Eagle Water with a backflow assembly must have that assembly tested every year by a State of Idaho certified tester. For 2026 the city set the deadline for certified results at June 16, and it cites a state drinking water rule under which an untested assembly has its water service discontinued.",
          "The city says cross connections are commonly found between drinking water and irrigation systems, so a house with sprinklers tied into its water line is the usual case. It places the responsibility on the owner from the water meter onward, including every cost of installing, maintaining and testing the device. A house that stood empty through the spring can miss the June date without anyone noticing, so the test record is worth pulling before a buyer's inspector asks for it. The city's page covers its own customers; a house on Veolia's system is outside it.",
        ],
        claims: ["eg2-eagle-water-backflow-annual-test"],
      },
      {
        heading: "Three services, four possible providers",
        body: [
          "Eagle has three utility services and four organisations that may provide them, because the city does not bundle water, sewer and trash into one municipal bill. Hardin Sanitation has collected trash and recycling for every Eagle home and business since January 1, 2023. The Eagle Sewer District provides sewer. Water comes from either the City of Eagle Water Department or Veolia, depending on location. Some properties are still on a private well and a septic system, with no water or sewer account at all.",
          "A house on city water has account terms of its own. Each new customer is billed a service deposit on the first statement, a set-up fee applies to every account being transferred or set up, and the outgoing owner's deposit is applied to the final bill with any remainder refunded. Bills are due on the 14th, and delinquent fees follow a week later. A buyer will ask which providers serve the house, and the last set of bills answers that faster than anyone's memory.",
          "Irrigation is a separate supply again: Settlers Irrigation District delivers irrigation water to the South Eagle area.",
        ],
        claims: ["eagle-utilities-from-four-providers", "eagle-water-deposit-and-transfer-fee", "settlers-district-coverage"],
      },
      {
        heading: "The Eagle Sewer District bill rose to $65 a month in December 2026",
        body: [
          "From December 1, 2026, the Eagle Sewer District's monthly service fee is $65, up from $45. The district's board set the increase at a public hearing on August 10, 2026, and one reason it gives is the rising cost of treatment charged by its partner, the City of Boise. An older bill, or the district's own FAQ page, still shows the $45 figure.",
          "An unpaid sewer balance in Eagle does not stay a utility matter for long. The district will send a tenant a copy of the bill on request, but says that does not relieve the property owner of responsibility for clearing delinquent accounts before its July tax certification. Each July, citing Idaho Code 42-3212(l), it certifies balances over $102.00 to the home's property tax. How other utilities behave at a sale is in [utilities when you sell a house in Ada County](/guides/utilities-when-you-sell-a-house-in-ada-county).",
          "New building pays a separate charge. The district raised its connection fee to $10,301 per equivalent residential unit from December 1, 2026, excluding Valnova, which has its own schedule. A district sewer permit is needed before the City of Eagle or Ada County will issue a building permit inside district boundaries, so a buyer planning to build on an Eagle lot is carrying that figure in their numbers.",
        ],
        claims: ["eg2-esd-monthly-fee-65-december-2026", "eg2-esd-owner-responsible-july-tax-certification", "eg2-esd-connection-fee-and-permit-before-building-permit"],
      },
      {
        heading: "The building plans may no longer exist",
        body: [
          "Eagle keeps building permits in an online records repository, alongside agendas, contracts and other documents, and publishes its weekly building permit reports there too.",
          "The plans behind a permit may be gone. Eagle treats residential building plans as eligible for destruction two years after the certificate of occupancy, and under Resolution 25-15 residential plans for permits with a certificate of occupancy issued before August 1, 2023 are eligible for destruction. For an older Eagle house, a buyer asking for the original drawings may be asking for something the city no longer holds. When you do file a request, Idaho Code gives the city three working days to respond, and up to ten if it needs more time.",
        ],
        claims: ["eagle-residential-plans-not-retained"],
      },
      {
        heading: "Historic designation in Eagle can hold up a demolition for 180 days",
        body: [
          "An Eagle property with historic designation, or with designation pending, needs a building department permit before it is demolished, remodeled, rehabilitated or renovated. The Historic Preservation Commission may delay that permit for up to 180 days while it negotiates with the owner over a way to preserve the property. The owner of a designated property, or of one inside a designated historic district, must also not let it fall into disrepair that damages its exterior.",
          "Two lists are worth keeping apart. The city clerk keeps the register and map of properties designated under the code, open to public review. The commission separately publishes a Municipal Registry of sites it has deemed historically significant. The clerk's register is the record of designation, so for an older Eagle house it is the list to check before a buyer plans a teardown.",
        ],
        claims: ["eg2-historic-alteration-permit-180-days", "eg2-historic-minimum-maintenance", "eg2-historic-register-and-registry"],
      },
      {
        heading: "Flooding comes from the creek as well as the river",
        body: [
          "The City of Eagle identifies two sources of flooding in the city: Dry Creek and the Boise River. Its Planning and Zoning Department administers the Flood Control Ordinance alongside the Eagle Zoning Ordinance, the Land Subdivision Ordinance and the Comprehensive Plan.",
          "The city participates in the National Flood Insurance Program, which is what makes federally backed flood insurance available to property owners and tenants. It also publishes elevation certificates that can be searched by address. A buyer's lender or insurer may ask about that document, and it is quicker to look up before listing than during escrow. What a flood zone means for a sale is in [selling a house in a flood zone in Ada County](/guides/selling-a-house-in-a-flood-zone-in-ada-county).",
        ],
        claims: ["eagle-flood-dry-creek-and-boise-river", "eagle-planning-scope"],
      },
      {
        heading: "Building a new Eagle house means seven kinds of impact fee",
        body: [
          "Eagle collects development impact fees on new development for seven kinds of public facility, all due when the building permit or manufactured home installation permit is issued. The city's own fee funds police, park and pathway facilities. A fire impact fee goes to the Eagle Fire District or the Star Fire Protection District. Since Ordinance 955 of November 17, 2025, the city also collects jail, coroner and emergency medical services impact fees on all new development in the city and passes them to Ada County.",
          "Replacing a house is treated differently from adding one. Eagle City Code 7-6-3 exempts replacing an existing home, a manufactured or mobile home included, with another on the same lot when the number of service units does not increase. Remodels that add none are exempt, and so is [rebuilding the same floor space within two years of a fire](/guides/selling-a-fire-damaged-house-in-ada-county). The exemption has to be claimed when the building permit is applied for, or it is deemed waived.",
          "The amounts are in the city's fee schedule. The point for a seller is the gap between buyers: one replacing a tired house can claim the exemption, and one adding units to the same lot cannot. That difference shows up in what each can offer.",
        ],
        claims: ["eg2-impact-fees-city-park-pathway-police", "eg2-impact-fees-fire-two-districts", "eg2-impact-fees-county-jail-coroner-ems", "eg2-impact-fee-replacement-exemption-must-be-claimed"],
      },
      {
        heading: "Selling an Eagle house with gaps in its paper trail",
        body: [
          "A direct sale suits an Eagle house whose records have holes a buyer's lender or inspector would chase: drawings the city has already destroyed, a backflow assembly with no certified test on file, or a sewer balance running up to the district's July certification. A cash purchase takes those as they are, and nothing on the house has to be repaired first.",
          "An Eagle house with its tests current, its accounts paid and its permits easy to find is a different case. It can go to the open market, where several buyers can bid, and a seller with no deadline should try that route.",
          "If a direct sale fits, we fund it from our own capital, close through a local title company on a date you set, and three weeks is realistic; [how we calculate an offer](/how-we-calculate-an-offer) shows how the figure is reached.",
        ],
        claims: [],
      },
    ],
  },

  "sell-my-house-fast-kuna-id": {
    intro: [
      "Kuna writes the house sale into its utility code: the buyer's application for city service is handed over at the title company that closes the purchase. The city runs water, sewer and its own pressurized irrigation district, takes trash orders at City Hall, and can record a lien once a utility account is more than 90 days behind. We buy Kuna houses for cash, including ones with a city balance or an irrigation assessment still owing, which are normally settled at closing.",
    ],
    sections: [
      {
        heading: "One city bill, and what happens to it at closing",
        body: [
          "Kuna's Utility Billing office bills water, sewer and trash collection, and it is also the first stop for irrigation billing and for connecting or disconnecting service. Refuse is collected by J&M Sanitation, but service is ordered through Kuna City Hall. The meters belong to the city and only city employees may turn them on or off.",
          "The sale itself is written into Kuna City Code. Section 7-7-5 has the new owner's utility application handed over at the title company where the purchase closes, to be completed before or at closing, and the title company sends the city a copy of the deed with it. Section 7-7-20 sets a refundable $100.00 deposit on each account that is non-transferable: the seller's deposit is applied to the seller's final balance and the rest refunded, and the buyer posts a new one.",
          "The paperwork therefore takes care of itself at the title company. The figure worth checking beforehand is the balance on the account.",
        ],
        claims: ["kuna-city-bills-water-sewer-trash-irrigation", "kuna-utility-application-at-title-company", "kuna-utility-deposit-100-nontransferable"],
      },
      {
        heading: "Unpaid city utilities can become a lien on the house",
        body: [
          "In Kuna the account follows the property, not the person who ran the taps. Under Kuna City Code 7-7-6b the owner of the real property stays financially responsible for city utility charges even when a tenant or property manager receives the bills. The service contract the owner signs consents to a lien for delinquent charges, recorded with the Ada County Recorder, and under 7-7-18 the city attorney may record it once an account is more than 90 days delinquent.",
          "An account that fell that far behind may therefore already show up as [a recorded lien](/sell-house-with-liens-idaho) when the title company searches the property.",
        ],
        claims: ["kuna-utility-charges-lien-on-property"],
      },
      {
        heading: "Pressurized irrigation is a city system here",
        body: [
          "Kuna runs pressurized irrigation as a city service, which its code names the Kuna Municipal Irrigation District. Next door in [Meridian](/sell-my-house-fast-meridian-id) the city does not. City Water Department staff operate the gravity and pressurized systems, and the season starts when the Boise-Kuna and New York irrigation districts allow delivery, generally mid-to-late April.",
          "The annual irrigation assessment can be spread across nine equal monthly payments on the city bill, October through June. Under Kuna City Code 7-7-7, a new account opened after October pays the months already past, so a buyer closing in the spring picks up the season to date. Where an HOA common lot has its own irrigation assessment and the HOA has not paid it by May 31, each account owner has agreed to pay a share.",
          "Water rights are pooled. Section 7-8-4 treats every landowner in the city system's service area as having consented to pooling their water rights for delivery, unless they make a written demand for delivery under their own appurtenant right by March 1. The code also bars city irrigation water from going to land outside city limits.",
        ],
        claims: ["kuna-city-runs-pressurized-irrigation", "kuna-irrigation-assessment-nine-payments", "kuna-irrigation-water-rights-pooled"],
      },
      {
        heading: "Outside the city system, an irrigation district sends the bill",
        body: [
          "Not every parcel near Kuna is on the city system. The code keeps city irrigation inside city limits, and a lateral crossing a parcel may belong to an irrigation district instead. The Boise Project Board of Control is the operating agent for five irrigation districts, including Boise-Kuna, managing facilities transferred from the U.S. Bureau of Reclamation and delivering water to their landowners.",
          "District assessments carry a statutory lien that is usually cleared at closing; the [utilities guide](/guides/utilities-when-you-sell-a-house-in-ada-county) explains how it works. An irrigation bill on a Kuna property is worth reading before you sell, whichever body sends it.",
        ],
        claims: ["boise-project-five-districts", "id-irrigation-assessment-lien-survives-sale"],
      },
      {
        heading: "Drinking water: the city, or one of four small private systems",
        body: [
          "Kuna's drinking water comes from wells owned and operated by the City of Kuna, though not every house near Kuna is on them.",
          "Federal records list four other active community water systems with a Kuna mailing address, all privately owned and on groundwater. The largest is Desert View Estates Water Corp, at 650 people and 213 connections; North Hills Mobile Village, Hi View Water and Forrey Heights each serve between 49 and 63 people. A mailing address is not a service area, so a property near Kuna can be on one of these rather than the city. The water bill tells you which system a house is on.",
        ],
        claims: ["kuna-city-owned-wells", "kuna-small-private-water-systems"],
      },
      {
        heading: "A fence needs a permit",
        body: [
          "Kuna's list of residential work that needs a building permit includes the obvious, such as a new house, a mobile home, an accessory dwelling unit and additions, and several things owners routinely do without one: decks over 30 inches above grade, retaining walls over 4 feet including the footing, heating and air-conditioning work, fireplaces and wood stoves, relocating or demolishing a structure, and the installation of fences.",
          "Kuna lists fences without a height threshold. [Star](/sell-my-house-fast-star-id), by contrast, requires a permit only for fences over six feet, so what a neighbour in another city was allowed to do is no guide. Detached storage buildings under 200 square feet are exempt in Kuna.",
        ],
        claims: ["kuna-permit-triggers-include-fences", "star-building-permit-triggers"],
      },
      {
        heading: "How to look a Kuna parcel up",
        body: [
          "Kuna's FAQ points to three routes. The city will show a resident the services and utilities in and around their own parcel, though it does not publish maps of large sections of the network. A parcel's zone can be read from the city's official Zoning Map or its interactive map. And copies of city records are requested on a Request for Public Records form returned to Kuna City Hall, where fees may apply.",
          "Boundaries are a separate question. Kuna's own advice is that the best way to find property lines is a professional survey. Before hiring one, look for corner pins or stakes, and the Ada County Assessor's Office may hold a copy showing the size of the property and the lots around it. Do not assume that fence lines or street curbs follow property lines.",
        ],
        claims: ["kuna-parcel-utility-and-records-lookups", "kuna-property-lines-survey-guidance"],
      },
      {
        heading: "What the zone allows, and who gets told",
        body: [
          "Kuna assigns a zone to every property inside city limits, and Kuna Municipal Code 5-3-2 holds the Official Land Use Table. A use marked 'P' is permitted, 'S' needs a Special Use Permit, and a use that is not listed is prohibited in that zone.",
          "When something needs a public hearing, Kuna notifies property owners within 300 feet of the subject property in writing, at least fifteen days beforehand. If you own near a parcel being rezoned or developed, that notice is how you would hear about it; if you are [selling land](/sell-land-idaho) for development, it is part of the timeline your buyer faces.",
        ],
        claims: ["kuna-land-use-table-convention", "kuna-hearing-notice-300ft-15days"],
      },
      {
        heading: "The east side is planned for industry",
        body: [
          "Two overlays shape what Kuna expects on particular ground. The East Kuna Industrial Overlay District is intended for large-scale industrial development with more intensive uses than near the city core, and the city keeps separate water and sewer fee schedules for the Kuna East Industrial system. The Downtown Overlay District is meant for a mix of retail, office and residential use.",
          "Kuna also has two urban renewal districts: Kuna West, approved by the City Council on November 17, 2020 under Ordinance 2020-32, and Kuna East, approved on November 1, 2022 under Ordinance No. 2022-34. The city's position is that forming a district does not raise taxes; values inside it are split into a base and an increment, and the tax on the increment funds public infrastructure within the district. Whether a particular parcel lies inside either district is a question for the city.",
        ],
        claims: ["kuna-east-industrial-overlay-and-utility-schedules", "kuna-two-urban-renewal-districts"],
      },
      {
        heading: "Selling a Kuna house with a city lien on record",
        body: [
          "A cash sale fits a Kuna house where the city has already recorded a utility lien, the irrigation assessment has fallen behind, or a fence, deck or retaining wall went up without the permit Kuna requires. Each one is either a payoff at closing or a question from a buyer's inspector, and a cash buyer prices it in rather than asking for it to be fixed.",
          "A Kuna house with a paid-up account and its permits on file can go to market with a financed buyer in mind, and listing it lets more people compete for it.",
          "Our offer is made with our own capital, the title company that takes Kuna's utility application closes the sale on the date you choose, and [how we calculate an offer](/how-we-calculate-an-offer) shows how the figure is built.",
        ],
        claims: [],
      },
    ],
  },

  "sell-my-house-fast-meridian-id": {
    intro: [
      "Meridian runs its own drinking water and sewer, leaves pressurized irrigation to irrigation districts, and treats an unpaid city utility balance as a debt of the property rather than of the person who ran it up.",
      "Those three facts decide most of what a Meridian seller has to settle before closing, and each has a section below, followed by the creek flood maps, impact fees and permit records a buyer will ask about. We buy Meridian houses for cash, in any condition.",
    ],
    sections: [
      {
        heading: "The city runs the water, from deep wells",
        body: [
          "Meridian's drinking water comes from the City of Meridian's own Water Division. The city draws it from 25 large-capacity groundwater wells, between 400 and 800 feet deep, tapping the Snake River Plain Aquifer System under the city. A drinking water question about a city-served property therefore goes to the city itself.",
        ],
        claims: ["meridian-city-water-from-aquifer-wells"],
      },
      {
        heading: "Utility debt stays with the property",
        body: [
          "In Meridian, debt for city utility services belongs to the property. City of Meridian utility accounts do not travel with the customer, any debt at the property for city services is the property owner's responsibility regardless of who used the services, and when the property is sold to another owner the account number changes. How the other cities handle this is set out in [utilities when you sell a house in Ada County](/guides/utilities-when-you-sell-a-house-in-ada-county).",
          "[For a landlord](/sell-rental-property-idaho), that means a tenant's unpaid city utility balance is the owner's to clear. The city offers optional tenant billing, but only when both the tenant and the owner or property manager have filed their forms, and the landlord still receives any delinquent notices for the property.",
          "At closing, the title, mortgage or finance company handling the sale has to request a final billing option from the city's Utility Billing office. The city says those requests are required so it can provide a final assessment for the property at the time of ownership transfer, so an open balance becomes a line on the settlement statement.",
        ],
        claims: ["meridian-utility-debt-stays-with-property", "meridian-final-utility-bill-at-ownership-transfer"],
      },
      {
        heading: "What water and sewer cost",
        body: [
          "After a 4.2 percent increase that took effect on October 1, 2026, the city's fee schedule lists a water base fee of $7.05 and a usage charge of $2.25 per 1,000 gallons, and a sewer base fee of $10.02 and a usage charge of $6.23 per 1,000 gallons. Turning water on costs $32.00.",
          "Sewer usage costs nearly three times what water usage does per 1,000 gallons, which is worth knowing when a vacant or rental property's bills look out of line. Rates are reset by the city, so treat these as the October 2026 figures rather than a quote.",
        ],
        claims: ["meridian-water-sewer-rates-october-2026"],
      },
      {
        heading: "Irrigation water is a separate system, run by districts",
        body: [
          "The city does not control any surface water. Most Meridian subdivisions have pressurized irrigation systems along the back-lot lines, mostly fed by ditch water that is not safe to drink, and those systems are not owned or operated by the City of Meridian. The city lists Nampa & Meridian, Settlers, Boise-Kuna and Pioneer among the irrigation providers operating in Meridian, and Nampa & Meridian is one of five districts operated through the Boise Project Board of Control.",
          "Where Nampa & Meridian Irrigation District built the subdivision system under contract, the district owns it and maintains the pump station and main line to the first valve off the main; the sprinkler system on the lot is the homeowner's. Its assessment is for the water right allocated to the land, not for the water used, and the district says the property owner is ultimately responsible for paying it, whether or not a mortgage company has been paying it. Land holding water rights in a second district gets a tax notice from both.",
          "Idaho law makes an unpaid assessment a lien on the land, which the [utilities guide](/guides/utilities-when-you-sell-a-house-in-ada-county) explains. Land with no access to irrigation water can petition for an exclusion, signed by every deeded owner.",
          "To find out who serves a lot, the district's own advice is to start with the bill, because water can come from an irrigation district or be serviced by a city, and then the Idaho Department of Water Resources' Irrigation Organizations Map, which does not show city-serviced water.",
        ],
        claims: ["meridian-pressurized-irrigation-not-city", "boise-project-five-districts", "nmid-runs-subdivision-pressure-systems", "nmid-assessment-on-water-right-owner-liable", "id-irrigation-assessment-lien-survives-sale", "nmid-which-district-lookup"],
      },
      {
        heading: "Easements run along the lot lines",
        body: [
          "Meridian lots usually carry public utility, drainage and irrigation easements: typically 10 feet wide along the street and rear yards and 5 feet along each side yard, and wider where the purpose calls for it. Those strips carry lot drainage and the pressurized irrigation lines, and utility providers, the irrigation districts included, are allowed into them.",
          "The practical issue for a seller is a shed, a fence or a planting bed built across one of those strips, which a buyer's surveyor may well notice.",
        ],
        claims: ["meridian-easements-10ft-5ft"],
      },
      {
        heading: "Four creeks carry the flood risk",
        body: [
          "In Meridian the mapped flood hazard follows creeks. The city's watershed has four creeks mapped by FEMA as Special Flood Hazard Areas: Fivemile, Eightmile, Ninemile and Tenmile Creeks.",
          "On request, Meridian Public Works will say whether a property is in or out of a Special Flood Hazard Area or a floodway, give base flood elevation data, share any recorded history of flooding at the site, and provide copies of Elevation Certificates for properties permitted through the city. A buyer's lender may well ask the flood question; the city can answer it from its own records. Our guide to [selling a house in a flood zone in Ada County](/guides/selling-a-house-in-a-flood-zone-in-ada-county) covers lenders, insurance and disclosure.",
        ],
        claims: ["meridian-flood-four-creeks"],
      },
      {
        heading: "Part of the line to the street is yours",
        body: [
          "In Meridian a homeowner or business owner is responsible for maintaining and repairing a portion of the water and sewer lines that run from the property to the street. The city maintains the lines in the public right of way; if a problem is on the owner's side of the property line, the owner calls a plumber.",
          "Wastewater itself is treated by the city at its Wastewater Resource Recovery Facility. Stormwater questions go to the Ada County Highway District instead.",
        ],
        claims: ["meridian-private-sewer-lateral-owner-responsibility", "meridian-city-wastewater-treatment"],
      },
      {
        heading: "Looking up a Meridian permit record",
        body: [
          "Meridian's Building Services handles structural, fire, electrical, mechanical and plumbing permits inside the city, from application through field inspection, including remodels, fences, sheds and garages. Its permit information is searchable online without an account, and a free public user account gives a fuller search. Anything else goes to the City Clerk, who is the city's custodian of records and receives public records requests.",
          "If you are not sure whether a past project was permitted, that search is the place to start. It can show whether a garage conversion or patio cover ever had a permit, and what follows if it did not is in [unpermitted work in Ada County](/guides/selling-a-house-with-unpermitted-work-in-ada-county).",
        ],
        claims: ["cv-meridian-building-services-scope", "meridian-permit-records-online"],
      },
      {
        heading: "Two lines on the tax bill inside an urban renewal district",
        body: [
          "Some Meridian property sits inside an urban renewal district, and its tax bill looks different. The city explains that such a property shows two line items, one for the base and one for the increment, but that the total charged is the same as for a property in the same taxing districts outside one. Districts close within 20 years of being created.",
          "The Meridian Development Corporation lists five districts with the years each was created and is due to end: Downtown (2002, scheduled to sunset in 2026), Ten Mile (2016 to 2036), Union (2020 to 2040), and Northern Gateway and Linder (both 2021 to 2041). Their boundaries are drawn on maps in the founding documents, which is where a particular parcel can be checked.",
        ],
        claims: ["meridian-urd-two-tax-line-items", "r2-meridian-mdc-five-districts-sunsets"],
      },
      {
        heading: "Impact fees scale with the size of a new home",
        body: [
          "Meridian charges parks, fire and police impact fees on each new dwelling unit, banded by its climate-controlled floor area. For a unit of 1,701 to 2,500 square feet, the city's current fee schedule lists $4,119 for parks, $995 for fire and $402 for police. For an apartment building the band is set by the average size of its units.",
          "Those fees fall on whoever builds, so they matter most to a seller of land or of a lot a buyer plans to build on.",
        ],
        claims: ["r2-meridian-impact-fees-by-floor-area"],
      },
      {
        heading: "Selling a Meridian house as-is after a tenant leaves a utility balance",
        body: [
          "Meridian's rules put two costs on the owner that a seller may not see coming: a departed tenant's unpaid city utility bill, and repairs to the sewer or water line on the owner's side of the property line. A direct sale suits a Meridian rental or inherited house carrying either one, because the cost is counted in the price and the house is bought as it stands.",
          "If the account is current, the lateral works and the permits are on record, a listing exposes the house to more buyers, and that route deserves a look first.",
          "Our own capital funds the purchase, the title company requests Meridian's final bill and closes on the date you pick, and [how we calculate an offer](/how-we-calculate-an-offer) sets out the arithmetic.",
        ],
        claims: [],
      },
    ],
  },

  "sell-my-house-fast-garden-city-id": {
    intro: [
      "Garden City counts roughly 1,700 properties in its regulatory floodplain, and on average the Boise River reaches flood stage at the Glenwood Bridge, 7,000 cubic feet per second, once every five years. Most of this page is therefore about the city's flood rules, followed by its utility bill, its permit penalties and the River Zone along the water. We buy Garden City houses for cash, flood zone included.",
    ],
    sections: [
      {
        heading: "The 50 percent rule in the flood hazard area",
        body: [
          "In Garden City's Special Flood Hazard Area, any reconstruction, rehabilitation, addition or other improvement to a building that equals or exceeds 50 percent of the building's value must meet the same standards as new development.",
          "A buyer planning a major renovation is therefore taking on more than the renovation. Past that threshold the whole building has to be brought up to new-construction flood standards, which changes what the project costs and therefore what that buyer can pay. How the building's value is set for that test is the city's decision.",
          "Smaller work can still need the city. A floodplain application is required before working in the floodplain or floodway, before removing or damaging vegetation within 25 feet of the river or on the riverside of the greenbelt or nature path, and to request a Letter of Map Change to a flood map.",
        ],
        claims: ["gc2-1700-properties-regulatory-floodplain", "gardencity-floodplain-50-percent-improvement-rule"],
      },
      {
        heading: "Two floods in ten years can count as substantial damage",
        body: [
          "In Garden City, a house can cross the flood code's damage line without one large loss. Garden City Code counts flood damage on two separate occasions within ten years as substantial damage when the repairs at each event average 25 percent or more of the structure's market value before the damage. A legal nonconforming house in the flood hazard area may stay as it is until it has substantial damage or becomes a substantial improvement.",
          "Market value in this part of the code means the building alone, without the land, outbuildings or other improvements on the lot. The code allows it to be set by an independent certified appraisal, by depreciated replacement cost or by tax assessed values, and it does not say which one the city uses on a given permit. Once the line is crossed, a rebuilt or substantially improved house must have its lowest floor, basement included, at least two feet above the base flood elevation.",
          "The paperwork matters as much as the floor height. The code presumes a structure without its finished construction elevation certificate to be in violation until that documentation is provided. The city keeps elevation certificates on file and gives copies at no charge to residents, insurance agents, real estate agents and mortgage lenders, so the one for your address is worth requesting before a buyer's lender does.",
        ],
        claims: ["gc2-flood-substantial-damage-repeat-25-percent", "gc2-flood-market-value-building-only", "gc2-flood-residential-floor-two-feet", "gc2-flood-no-elevation-certificate-presumed-violation", "gc2-elevation-certificates-free-copies"],
      },
      {
        heading: "Water and sewer are the city's, but the pipes on the lot are the owner's",
        body: [
          "Garden City's water and sewer come from the Garden City Water and Sewer System, a public system fed by city wells and treated with small amounts of disinfectant and low doses of polyphosphate. The city cannot deal with plumbing inside a building, but it can deal with the water line from the street to the meter.",
          "Garden City Code puts the pipes on private ground on the owner. A water customer pays to maintain the line from the house to the connection at the meter yoke. The property owner maintains the sewer service pipes on the lot at their own expense, and the code says so expressly for a house the owner rents or leases to someone else.",
          "Two more rules travel with the house. Each separate building must connect to the water main through its own service line and meter unless the city council allows a shared one. A utility service connection also binds the owner and every later owner to the city's water rules, both current ones and any the council adopts later.",
          "A house still on septic is the narrower case. Where a city sewer is adjacent, the code declares a septic tank within city limits a nuisance for the council to abate, requires connection within 90 days of written notice that connection is required, and makes occupying a building in violation a misdemeanor. The 90 days start with the city's written notice.",
        ],
        claims: ["gardencity-city-water-and-sewer-system", "gardencity-wells-and-street-to-meter", "gc2-owner-maintains-service-lines", "gc2-meter-per-building-and-connection-binds-owners", "gc2-septic-nuisance-connect-90-days"],
      },
      {
        heading: "The city bill follows the house, and the title company tells the city",
        body: [
          "Garden City bills water, sewer and trash on one statement, in arrears. Its Utility Billing Department puts the sale rule plainly in its letter to new owners: debts for utility bills stay with the property and do not travel with the customer. The title company gives the city the buyer's name and the closing date, the city reports any outstanding balance on the property, and the account moves into the buyer's name on that closing date, with charges starting immediately even if the buyer moves in later. The seller's final bill runs through the last date of ownership or occupancy.",
          "[A landlord has one more step](/sell-rental-property-idaho). Every renter must complete a Renters Agreement with the city and pay a security deposit, so a rental changing hands with a tenant in place has an account arrangement to carry over as well as a lease.",
        ],
        claims: ["gardencity-utility-debt-stays-transfer-at-closing", "gardencity-renters-agreement-deposit"],
      },
      {
        heading: "Work done without a permit has a utility consequence",
        body: [
          "Garden City is direct about [unpermitted work](/guides/selling-a-house-with-unpermitted-work-in-ada-county). It may lead to the city discontinuing utility services to the property, an infraction with a fine of up to $100, and double the permit fees. Anyone caught more than twice in a calendar year can face a misdemeanor and a year's ban from working inside city limits, and emergency work still needs a permit, pulled within one working day if it happens after hours.",
          "For a seller, the record matters more than the fine, and copies of city records are requested from the City Clerk on the city's own form.",
        ],
        claims: ["gardencity-work-without-permit-consequences", "gardencity-wells-and-street-to-meter"],
      },
      {
        heading: "Zoning, and an overlay worth checking",
        body: [
          "Garden City's Planning Division handles annexation, zoning, conditional use permits, design review, signage and subdivisions inside the city.",
          "The uses allowed in each [zoning district](/commercial/commercial-districts) are set out in Garden City Code Table 8-2B-1, with further conditions on some uses under Code 8-2C. A property can also sit in the Neighborhood Commercial Node overlay district, whose allowed uses are in Table 8-3A-1. District letters here mean what Garden City's code says they mean, and they do not carry over from neighbouring cities.",
        ],
        claims: ["gardencity-zoning-table-and-ncn-overlay", "gardencity-planning-scope"],
      },
      {
        heading: "A grandfathered use in Garden City lapses after twelve months",
        body: [
          "A use that predates a zoning change can continue in Garden City, but it can be lost by standing empty. Under Garden City Code 8-1B-3, a nonconforming use that stops for twelve consecutive months is deemed abandoned unless the owner has declared an intent to continue it, as Idaho Code 67-6538 and the city's procedures describe. After ten consecutive years it is abandoned whatever was declared. Starting another use, opening utility service for another use or getting approval to change the use ends it too.",
          "That matters most for an estate or a rental left vacant, such as an older duplex in a district that no longer allows one. Damage is the second risk. A nonconforming building that is destroyed or substantially damaged must meet the current code when it is rebuilt, while lesser damage can be restored to the old condition if work starts within twelve months.",
          "The city adds that a use which existed but was never lawfully permitted is not a legal nonconforming use. Proof can include a permit naming the use, tax records, rent receipts and utility statements showing the time and amount of use, and the city reviews it through a Non-Conforming Status Determination Application. Whether a particular use qualifies is the city's call. Companies asking about a property can also request a zoning certification letter, and the city asks them to send their specific questions with the request.",
          "Lot size has a rule of its own. A lot on a plat recorded before August 9, 1988 counts as conforming even if it is smaller than today's minimum, while unplatted parcels in multiple ownerships get no entitlement until a subdivision is approved and recorded.",
        ],
        claims: ["gc2-nonconforming-use-lapses-twelve-months", "gc2-nonconforming-structure-rebuild-twelve-months", "gc2-nonconforming-proof-and-determination", "gc2-zoning-certification-letter", "gc2-pre-1988-plat-lots-conforming"],
      },
      {
        heading: "Riverfront lots: the River Zone and the Greenbelt fence line",
        body: [
          "On a lot along the Boise River, Garden City's newest river rules decide what can be added near the water. The Boise River Natural Resource article, adopted by Ordinance 1057-25 on July 28, 2025, applies to all property within 70 feet of the river's ordinary high-water mark, or containing a wetland, tributary, side channel or habitat. Existing legal nonconforming structures can stay unless they are unsafe or the property is substantially improved.",
          "Closest to the water is the River Zone: the land between the Greenbelt or Nature Path and the river, or 25 feet from the ordinary high-water mark, or the mapped floodway, whichever is greater. Nonpublic structures, fencing included, are not allowed there. Improved access to the river needs a conditional use permit or a council designation, and it is granted only for public use, not for the private use of an individual or a subdivision.",
          "The Greenbelt sets a fence line of its own. Fences and retaining walls are prohibited within five feet of the Greenbelt or Nature Path travel way. Between five and 15 feet, a fence is limited to three and one-half feet. The exception is a fence of six feet or less that is either screened from the path with landscaping or built see-through with landscaping in front of it. Private steps down to the water, or a tall fence against the path, are not things a buyer of a riverfront lot can count on adding.",
        ],
        claims: ["gc2-river-article-applies-within-70-feet", "gc2-river-zone-definition", "gc2-river-zone-no-private-structures-or-access", "gc2-greenbelt-fence-limits"],
      },
      {
        heading: "A Garden City floodplain house past the 50 percent line",
        body: [
          "Garden City's flood code bites hardest on an older house in the hazard area that needs heavy work, or one that has flooded twice in ten years. Once repairs or improvements cross the city's line, the rebuilt house must sit two feet above the base flood elevation, and any buyer has to price that work. A cash purchase takes the house as it stands, in the flood zone and before any of it is done.",
          "A floodplain house that needs only light work, with its elevation certificate on file, sits well short of that line and suits an ordinary listing, where more buyers can bid on it.",
          "The title company tells the city the closing date you choose, the account moves to the buyer that day, and the purchase is funded from our own capital; the makeup of the figure is on [how we calculate an offer](/how-we-calculate-an-offer).",
        ],
        claims: ["gc2-flood-residential-floor-two-feet"],
      },
    ],
  },

  "sell-my-house-fast-ada-county": {
    intro: [
      "This page is for property in Ada County that lies outside Boise, Meridian, Eagle, Kuna, Star and Garden City. COMPASS estimates that 11.4% of the county's residents live on that unincorporated ground, where Ada County writes the zoning, issues the building permits and answers code complaints.",
      "A house inside one of the six cities has its own page, linked below. The county-wide offices still matter to every seller, and the Ada County Recorder, which holds the public record for the whole county, is covered here. We buy houses and land in unincorporated Ada County for cash, in any condition.",
    ],
    sections: [
      {
        heading: "City limits are a layer on the Assessor's map",
        body: [
          "The quickest way to tell whether a parcel is inside a city is the Ada County Assessor's online map, which carries city limits as a layer over every parcel in the county, alongside parcel boundaries, streets, Records of Survey and subdivision plats.",
          "The answer decides which government a seller deals with. Ada County's planning division processes land use applications only in unincorporated Ada County, and the county's building code applies only there. County code enforcement follows the same line and expressly does not enforce violations inside city limits, where each city runs its own.",
        ],
        claims: ["ada-assessor-maintains-parcel-gis", "ada-planning-unincorporated-only", "cv-ada-building-code-applies-unincorporated", "ada-code-enforcement-unincorporated-only"],
      },
      {
        heading: "An Area of City Impact is county ground planned with a city",
        body: [
          "Most unincorporated land near a city sits inside an Area of City Impact: unincorporated land that Ada County plans in conjunction with the adjoining city. By COMPASS estimates, 78.8% of the people living on unincorporated land, roughly 50,143, are inside one. Only about 13,467 people live in unincorporated areas outside every ACI, many of them in the planned communities of Avimor, Cartwright Ranch, Dry Creek Ranch and Hidden Springs.",
          "A parcel inside an ACI is on county jurisdiction today, while its long-range planning is shared with the city next door, and a buyer of edge-of-city land will look at both. The four planned communities sit outside every ACI and are on county jurisdiction for planning and permitting.",
        ],
        claims: ["ada-area-of-city-impact", "ada-planned-communities-outside-aci"],
      },
      {
        heading: "Ordinance 1002 replaced the county zoning code in late 2025",
        body: [
          "The county zoning code that governs unincorporated land today is Ordinance No. 1002, which the Board approved on October 28, 2025. Development Services says the county updated its zoning ordinance in November 2025, and the new Title 8 repealed and replaced every earlier county zoning ordinance on the date it was published. Anything a seller was told about county zoning before then rests on a code that has since been replaced.",
          "Under the new code, dividing a lot or parcel into two or more lots for sale or for building is a subdivision, and a recorded plat counts as one. Selling off part of a rural parcel is therefore a subdivision question from the first split, and [selling land or acreage in Ada County](/guides/selling-land-or-acreage-in-ada-county) covers lot splits in full.",
        ],
        claims: ["ada-zoning-ordinance-updated-november-2025", "ld2-ada-subdivision-two-lots"],
      },
      {
        heading: "A county building permit stays with the property",
        body: [
          "In unincorporated Ada County a building permit is issued to the property owner and remains tied to the property when ownership changes. The county requires a permit before anyone builds, enlarges, alters, repairs, moves or demolishes a building or changes its occupancy. Its exempt list includes one-story sheds of up to 200 square feet, fences up to six feet where no other land use rule applies, low decks of 30 inches or less that are not the required exit, and re-roofing or re-siding a one- or two-family house. Electrical and plumbing work needs separate permits from the State of Idaho (DOPL).",
          "Permit history comes from the county. Development Services lists 2024 building permits by half-month and keeps an archive by year back to 2005, and development exhibits and plans are requested on the county's General Request Form, worded as specifically as possible. Work started without a required permit carries an investigative fee equal to the permit fee before the county will accept an application, and paying it does not legitimise the work; [unpermitted work in Ada County](/guides/selling-a-house-with-unpermitted-work-in-ada-county) covers what follows.",
        ],
        claims: ["cv-ada-permit-required-tied-to-property", "cv-ada-exempt-work-list", "cv-ada-electrical-plumbing-permits-state", "cv2-ada-permit-records-archive", "cv2-ada-records-general-request-form", "cv-ada-investigative-fee-work-without-permit"],
      },
      {
        heading: "Code complaints and nuisance notices outside the cities",
        body: [
          "Ada County Code Enforcement handles land use and building code complaints on unincorporated land, and the complaining party stays anonymous. A confirmed violation brings a written notice and a deadline for the fix; if the deadline passes, the Prosecuting Attorney can take the owner to District Court in a civil case.",
          "The county's nuisance ordinance runs alongside that process, except on property zoned in a rural area district. Its notice gives the owner and occupant 15 days to abate. The cost of abatement, including county-hired contractors and investigation, falls on whoever owns, occupies or controls the property, and attaches to the property as a lien if it goes unpaid, so an unpaid abatement bill stays with the land.",
        ],
        claims: ["ada-code-enforcement-unincorporated-only", "cv-ada-code-enforcement-notice-and-cure", "cv2-ada-nuisance-scope-and-fifteen-days", "cv2-ada-nuisance-costs-lien"],
      },
      {
        heading: "One highway district, and the private roads the county reviews",
        body: [
          "Ada County has one highway district, and the county government controls no roads of its own. Idaho law allows only one countywide highway district to operate in a county whose voters formed one; Ada County Development Services says it controls no roadway infrastructure, and the Ada County Highway District leads transportation projects and maintains the county's Master Street Map.",
          "Private roads are where a rural seller meets the county instead. Its engineering and surveying division reviews private roads, along with drainage plans, hillside applications, floodplain permits and property boundary adjustments, in unincorporated Ada County. Access in more depth is covered in [who owns the roads and access on Ada County land](/guides/selling-land-or-acreage-in-ada-county).",
        ],
        claims: ["achd-one-district-per-county", "achd-is-ada-district", "ada-engineering-scope-unincorporated"],
      },
      {
        heading: "Wells and septic answer to Central District Health",
        body: [
          "Septic systems in Ada County are permitted by Central District Health, a public health district covering Ada, Boise, Elmore and Valley counties, so a septic question goes to the health district rather than to the county building division.",
          "CDH says a lender often requests a mortgage survey before a sale, to locate the well or septic system and check the water and sewage systems. Its July 2026 fee schedule lists $178 for a well-only, septic-only or combined survey, plus a $20 lab fee wherever a well is tested. CDH also says a private well owner is responsible for safe drinking water, and that a sale can require a water test if the lender or buyer asks for one. The rest is in [selling a house with a well or septic in Ada County](/guides/selling-a-house-with-a-well-or-septic-in-ada-county).",
        ],
        claims: ["ada-septic-authority-cdh", "ws-cdh-mortgage-survey-lender-request", "ws-cdh-mortgage-survey-fees-july-2026", "ws-cdh-well-owner-responsible-testing"],
      },
      {
        heading: "Floodplain rules on unincorporated land",
        body: [
          "Any development in a mapped floodplain on unincorporated land takes an Ada County Floodplain Development Permit. FEMA's Flood Insurance Rate Maps designate the floodplain and floodway, Ada County adopted new maps in June 2020, and an owner can search them through FEMA's Map Service Center or ask the county. Parts of the county have never had a flood hazard study, and the county describes their hazard as possible but undetermined.",
          "The county's general rule is that the lowest floor of a structure in the floodplain, basements and crawlspaces included, stays at least one foot above the base flood elevation. Floodway work is harder still, because an engineer licensed in Idaho has to certify that it will not raise the water level. An elevation certificate, completed by an Idaho-licensed engineer or land surveyor, records that height, usually once from the plans and again after construction. Inside a city the city's own flood rules apply, and [selling a house in a flood zone in Ada County](/guides/selling-a-house-in-a-flood-zone-in-ada-county) covers lenders and insurance.",
        ],
        claims: ["ada-floodplain-development-permit", "fz-ada-lookup-msc-or-county-and-undetermined-areas", "ada-fema-firm-adopted-2020", "fz-ada-lowest-floor-one-foot-above-bfe", "fz-ada-elevation-certificate-engineer-or-surveyor"],
      },
      {
        heading: "Canals on rural parcels",
        body: [
          "Ada County's own map shows 27 separate irrigation entities in the county: irrigation districts, ditch companies, lateral associations, water companies and a drainage district. Title to the Boise Project's transferred works, from Diversion Dam and the New York Canal to roughly 1,500 miles of canals, laterals and drains, remains with the United States, so a canal across a rural parcel may sit on federally titled works.",
        ],
        claims: ["ada-27-irrigation-entities", "boise-project-federal-title"],
      },
      {
        heading: "Assessor, Treasurer and Recorder serve every parcel",
        body: [
          "Three county offices serve every Ada County property, inside a city or out. The Assessor values non-exempt property at market value as of January 1. The Treasurer collects the tax for every taxing district, the cities and schools included, and also serves as ex officio public administrator for the estates of people who die with nobody to administer them. The Recorder holds the documents.",
          "Exemption, appeal and proration questions are covered in [Idaho property taxes when you sell](/guides/idaho-property-taxes-when-you-sell), an overdue tax bill in [foreclosure versus property tax delinquency](/guides/idaho-foreclosure-vs-property-tax-delinquency), and an estate with no one to act for it in [selling a probate house](/sell-probate-house-idaho).",
        ],
        claims: ["ada-assessment-market-value-jan-1", "ada-treasurer-ex-officio-tax-collector", "ada-treasurer-ex-officio-public-administrator"],
      },
      {
        heading: "Every Ada County deed is a public record at the Recorder",
        body: [
          "Every deed and other ownership document for property anywhere in Ada County is recorded with the Ada County Recorder, since Idaho Code 55-808 sends every recordable instrument to the recorder of the county that holds the land. Under Idaho Code 31-2419 the books and papers in the Recorder's office are open during office hours for anyone to inspect, without charge.",
          "Searching is easier than viewing. The Recorder's online tool finds records by instrument number, party name or parcel number where one is available, but deeds are currently blocked from online viewing and download, so a copy of a deed is ordered from the office, and not every document can be bought through the website.",
          "The Assessor takes ownership from those recordings rather than from any separate filing, so a sale reaches its records through the deed. A recording made after January 1 does not show in the assessment records until the following assessment year.",
        ],
        claims: ["cl-record-in-county-where-situated", "ada-recorder-maintains-ownership-documents", "cl-recorder-records-open-without-charge", "ft-ada-recorder-online-search", "cl-ada-deeds-blocked-online", "ada-assessor-ownership-from-recordings"],
      },
      {
        heading: "Redact personal information before anything is recorded",
        body: [
          "Whoever submits a document for recording in Ada County must strip out personal identifying information first, such as Social Security numbers, dates of birth and account numbers. The Recorder's office says plainly that finding and redacting that information is not its job, and once a document is recorded it joins a record anyone may inspect.",
          "That matters most with papers a family or an estate prepares without a title company, because nobody downstream will catch the number before it becomes public.",
        ],
        claims: ["ada-recorder-pii-redaction-is-submitter-duty", "cl-recorder-records-open-without-charge"],
      },
      {
        heading: "What the Recorder's Office does and does not supply",
        body: [
          "Blank forms are not stocked at the Recorder's Office; it sends people to title companies for those. Originals can be brought in, mailed, or sent by eRecording through a title company, and the office will notarise a document it is about to record.",
          "It does not send anyone a deed or title when a loan is paid off, though it can provide a copy of the recorded deed. Its fee schedule puts any deed that transfers or affects ownership, from a warranty or quitclaim deed to a probate deed, in one category, at $15.00 for the first 30 pages and $3.00 for each page after that. Documents must be in dark blue or black ink so they scan, and one with no room for a recording label needs a cover sheet.",
        ],
        claims: ["sp-rec-ada-erecording-title-companies", "sp-rec-ada-notary-and-deed-category", "ada-recorder-no-forms-no-deed-mailed", "cl-ada-deed-recording-fee", "ada-recorder-deed-ink-and-cover-sheet"],
      },
      {
        heading: "Selling a rural Ada County house or parcel directly",
        body: [
          "A direct sale fits unincorporated property that is hard for a financed buyer to close on: a house on a well and septic that a lender's survey will examine, a parcel carrying an open county code case or a nuisance abatement bill, a manufactured home on owned land, or floodplain ground with no elevation certificate. Each of those is priced as found. A manufactured home converted to real property cannot be moved off the land without the consent of everyone with an interest in it, which [selling a manufactured home in Idaho](/guides/selling-a-manufactured-home-in-idaho) explains.",
          "A well-kept house in Hidden Springs, Avimor or another planned community, with a clean record, generally suits a listing, where more buyers can compete for it. Acreage that may be worth more divided than whole is a case for a land-use consultant or surveyor before any sale.",
          "Where a direct sale is the right fit, we buy with our own capital through a local title company on the day you pick, three weeks is a realistic timeline, and the basis of the figure is on [how we calculate an offer](/how-we-calculate-an-offer).",
        ],
        claims: ["id-manufactured-home-removal-requires-consent"],
      },
    ],
  },

  "sell-my-house-fast-boise-id": {
    intro: [
      "In Boise a private utility regulated by the state supplies the drinking water, the city bills sewer and trash, and a sewer deferral recorded against a house generally falls due when the house is sold.",
      "Add a zoning code replaced in December 2023, ten historic districts and a foothills fire overlay, and two Boise houses a few streets apart can face very different rules at a sale. This page goes through them one at a time. We buy Boise houses as they are, for cash.",
    ],
    sections: [
      {
        heading: "The foothills overlay changes what a buyer can do",
        body: [
          "Boise maintains a Wildland Urban Interface Overlay covering land at higher risk of wildland fire. Its provisions apply to all new structures and additions built after its effective date, and to renovations that increase an existing structure's gross floor area by more than 49 percent. Interior-only renovations are excepted regardless of area.",
          "For a seller in the foothills that threshold matters more than it first appears. A buyer planning a modest addition may stay outside it; a buyer planning to grow the house by half does not, and their construction costs change accordingly. It is a question worth answering before you price the property.",
        ],
        claims: ["boise-wui-overlay-district"],
      },
      {
        heading: "Sewer connection is mandatory, and there may be a second fee",
        body: [
          "Residential and commercial buildings in Boise must connect to the city sewer system, which Public Works operates across more than 1,000 miles of pipe. That is a straightforward contrast with unincorporated Ada County, where on-site septic is permitted under Central District Health.",
          "Less well known is the assessment fee. Boise charges a one-time assessment, separate from the connection fee, for properties that have never been developed or never connected. The city names three cases where it will likely apply: building on a lot being split, building on a previously undeveloped lot, and connecting an existing building to sanitary sewer.",
          "If you are selling an infill lot or a parcel you have split, that fee lands on your buyer's numbers and therefore on your price. The city publishes no amounts, so the figure for a particular lot has to come from the city. A new lot also needs an address, which the Ada County Assessor assigns for every parcel in the county.",
          "Connection fees themselves went up recently. Boise began adjusting them on October 1, 2024, phasing to full cost of service over three years, after leaving them unchanged since 2014. Residential connection fees now scale with the square footage of the home and apply to new or expanding houses, multifamily units and accessory dwelling units, so a buyer planning an ADU or a larger replacement house is pricing a different fee than the one a neighbour paid a few years ago.",
          "A Boise house still on septic is not stuck there by default, but it cannot simply ask for a pipe either. The city builds sewer extensions alongside Ada County Highway District projects, at property owners' request, or where there is evidence of significant septic problems, and approval turns on how many residents sign a petition agreeing to pay and connect, the cost and length of the line, and whether funds are available.",
        ],
        claims: ["boise-sewer-connection-required", "boise-sewer-assessment-fee-undeveloped", "ada-septic-authority-cdh", "ada-assessor-maintains-parcel-gis", "boise-sewer-connection-fees-phased-2024", "boise-sewer-extension-by-petition"],
      },
      {
        heading: "Flooding here has three sources",
        body: [
          "Boise participates in the National Flood Insurance Program because of flood threats from the Boise River, from foothills gulches, and from several intermittent stream channels on the upper bench. Properties nowhere near the river can sit in a mapped hazard area for the second or third reason.",
          "The city's floodplain page notes that FEMA issued new Flood Insurance Rate Maps and a Flood Insurance Study on December 19, 2019. Boise's building code sends all construction in flood hazard areas, substantial improvement and repair of substantial damage included, to the Flood Hazard regulations of the Boise Development Code as well as the building code. For a property in a floodplain, Planning and Development Services can give the depth of flooding in the area and a completed FEMA elevation certificate if one exists for the address. A property's flood zone comes from the current FEMA map for that address.",
        ],
        claims: ["boise-nfip-flood-sources", "fz-boise-fema-issued-new-firm-2019", "fz-boise-building-code-defers-to-development-code-flood-regs", "fz-boise-pds-flood-depth-and-elevation-certificate"],
      },
      {
        heading: "The zoning code was replaced in December 2023",
        body: [
          "Boise replaced its zoning code outright. The City Council approved a modern zoning code after community testimony and revisions, and it took effect on 1 December 2023.",
          "That matters to a seller for a simple reason. Owners carry an understanding of what their lot allows, usually formed when they bought, and for anyone who bought before the end of 2023 that understanding was formed under a different code. What can be added, what can be built and what uses are allowed may have changed.",
          "The effect varies by district and by parcel, and a given property may have gained something, lost something or neither. The current code is the one to read.",
        ],
        claims: ["boise-modern-zoning-code-effective-2023"],
      },
      {
        heading: "Short-term rental licensing ended in May 2026",
        body: [
          "Until recently a Boise short-term rental needed a city license. On 12 May 2026 the City Council approved repeal of the short-term rental ordinance to align with a change in Idaho law on local regulation of short-term rentals, and from 18 May 2026 a city license is no longer required.",
          "For a buyer weighing a Boise house as a short-term rental, that removes one layer. The city says it will keep enforcing nuisance, noise, parking, safety and occupancy rules consistent with state law and city code. Selling a long-term rental with tenants in place is a different question, covered in [selling a Boise rental with tenants in place](/sell-rental-property-idaho).",
        ],
        claims: ["boise-str-license-repealed-2026"],
      },
      {
        heading: "Impact fees exempt a like-for-like replacement house",
        body: [
          "Boise charges development impact fees to cover the cost new development places on regional parks, local parks, fire response and policing. They vary by project: new residential development pays parks, fire and police fees, while commercial development pays only fire and police.",
          "The exemptions are where the difference between buyers is decided. The city exempts replacing a residential unit, [a manufactured home](/guides/selling-a-manufactured-home-in-idaho) included, with another on the same lot, as long as the number of service units does not increase. Remodeling that adds no service units is exempt, and so is rebuilding the same floor area after a fire or other catastrophe if it is ready to occupy within two years.",
          "So a buyer who plans to replace an old house with one new house is in a different position from a buyer who plans to put more units on the same lot. The second carries fees the first does not, and that shows up in what each can pay. The amounts are in a separate city fee schedule, which changes when the underlying study is updated.",
        ],
        claims: ["boise-impact-fees-by-development-type", "boise-impact-fee-replacement-exemption"],
      },
      {
        heading: "Demolition is a permitted process, with a reuse step built in",
        body: [
          "A teardown in Boise goes through a building permit, and the application includes a material and waste management plan with photographs of the building and the materials in it.",
          "The city then emails reuse and recycling companies about what is available and allows up to five business days for them to respond before salvage is arranged. A building inspector sets a bond, and any hazardous materials have to be abated under the applicable EPA and other requirements.",
          "If you are selling an older house on a lot a buyer values for what could replace it, that timeline and that bond are part of the buyer's cost, and so part of the price.",
        ],
        claims: ["boise-demolition-waste-plan-and-reuse-window"],
      },
      {
        heading: "Ten historic districts, and a review for exterior changes",
        body: [
          "Boise has ten designated historic districts. Six are residential: East End, East Main Street, Harrison Boulevard, Hays Street, North End and Warm Springs Avenue. Three are commercial, and one, Spaulding Ranch, is agricultural.",
          "Inside them, most exterior changes beyond standard maintenance need a Certificate of Appropriateness: new construction, additions, accessory buildings, and changes such as siding and windows. The level of review depends on the district, the property's status and the scope of the work.",
          "Two cautions. Whether a particular house sits inside a historic district is answered by the city's address lookup, whatever people call the neighbourhood. And the review covers most exterior changes rather than every one, but a buyer planning to re-side or re-window a house in one of these districts is taking on a review as well as a project, and a seller who knows that can price it in.",
        ],
        claims: ["boise-ten-historic-districts", "boise-historic-certificate-of-appropriateness"],
      },
      {
        heading: "Drinking water comes from a regulated private utility",
        body: [
          "In Boise the water company and the city are different organisations. Drinking water is supplied by privately owned utilities regulated by the Idaho Public Utilities Commission, chiefly Veolia Water Idaho and, for a much smaller area, Capitol Water Corporation. Both bill a 3 percent City of Boise franchise fee to customers inside city limits, for Veolia under City of Boise Ordinance No. 5623.",
          "The two are very different in scale. In 2023 the Commission described Veolia as providing service to Boise City and surrounding areas, with approximately 105,000 customers across [Ada County](/sell-my-house-fast-ada-county); its annual report that year put Veolia at 105,445 customers and Capitol Water at 3,019. Those are 2023 figures, and Veolia's customers extend beyond the city, so neither number is a count of Boise households.",
          "Their water comes from different places too. Veolia runs two treatment plants, Columbia and Marden, alongside dozens of wells, and federal records classify its primary source as surface water. Capitol Water supplies groundwater from four primary wells and a backup well. The City of Boise, for its part, states that 70 percent of Boise's drinking water supply comes from groundwater, which measures something different from the federal classification.",
          "For a seller the practical point is simple. Which utility serves a property is a question for the utility rather than city hall, and a buyer taking over service deals with a company whose rates a state commission approves.",
        ],
        claims: ["boise-drinking-water-private-utilities", "boise-water-utility-customer-counts-2023", "boise-veolia-surface-and-groundwater", "boise-capitol-water-wells"],
      },
      {
        heading: "The city bill, and what to settle before closing",
        body: [
          "Boise bills sewer and trash itself, through Boise Utility Billing, whose online self-service Escrow Tool gives instant escrow quotes on many residential accounts. Sewer deferrals are handled separately: a payoff request needs a signed Borrower's Authorization, and the city answers within 3 business days.",
          "A sewer deferral is an agreement under Boise City Code 10-2-8 to pay the sewer connection fees in installments instead of up front; for an existing house the term can run up to fifteen years, with interest at the Wall Street Journal prime rate on the day it is signed. The city records the agreement with the Ada County Recorder, so it shows up on a title search. Unless the department agrees otherwise in writing, what is still owed plus interest falls due in full when the property is sold or otherwise transferred, and the unpaid amount is a lien due on sale.",
          "Two billing rules explain bills that look wrong. Sewer usage is charged on winter water use, measured from October 15 to April 15, which the city treats as indoor use only. A house on a private well is billed on the number of residents, with a default of four. Unpaid charges carry a late payment charge of 1.5% per month.",
          "A house that will stand empty while it is sold can go on the city's vacancy status on strict terms, which are set out on [selling a vacant house in Idaho](/sell-vacant-house-idaho).",
        ],
        claims: ["boise-escrow-quote-and-sewer-deferral-payoff", "r2-boise-sewer-fee-deferral-due-on-sale", "boise-sewer-billed-on-winter-water-use", "boise-utility-vacancy-six-months"],
      },
      {
        heading: "The city runs irrigation in fourteen subdivisions, not the rest",
        body: [
          "Pressure irrigation in Boise is a second water system, separate from drinking water. The City of Boise operates and bills it in a short list of subdivisions: Azure #1, #2 and #3, Darien, Bradford, Graystone #1 and #2, Steamboat, Linshire, Whidby, Chaucer, Eronel, Palm Court and Ashbrook. Anywhere else in the city, irrigation water belongs to an irrigation district or canal company, and the city publishes an address lookup showing whose boundary a house falls inside.",
          "A district's charge behaves differently from a city bill: its assessment can become a lien on the land, covered in [utilities when you sell a house in Ada County](/guides/utilities-when-you-sell-a-house-in-ada-county). Whether the assessment arrives on its own notice or on the county tax bill depends on the district.",
        ],
        claims: ["boise-city-pressure-irrigation-selected-subdivisions", "id-irrigation-assessment-lien-survives-sale", "id-irrigation-flat-rate-on-county-roll"],
      },
      {
        heading: "Geothermal heat, from two different systems",
        body: [
          "The City of Boise runs a geothermal heating system serving buildings mainly downtown and on the Boise State University campus. Separately, the Boise Warm Springs Water District provides geothermal heating to homes and businesses in the East End.",
          "If you are selling an older East End house, find out whether it is on the district's system and what that account looks like. A buyer will want to know who supplies the heat, and here the answer is a water district rather than the city.",
        ],
        claims: ["boise-geothermal-city-and-warm-springs-district"],
      },
      {
        heading: "Where a Boise permit history lives",
        body: [
          "For work inside Boise city limits, the PDS Records Center holds the construction record: residential permits, certificates of occupancy, subdivision plats, case files and older material on microfiche, released through a public records request. Permit reports can also be run in PDS Online. The city says Idaho records law prohibits it from creating records, lists included, so a request works best when it names the address and the record you want.",
          "Code compliance is a separate record. Boise's case lookup tool shows closed code compliance cases only; an open case does not appear there, and more on a closed one may be available by public records request.",
          "Unfinished work has a route too. Boise City Code 9-1B-14 lets a building permit be transferred to another party who brings the original holder's signed consent to the transfer and to the conditions of the approval, for a clerical fee. A house sold mid-project does not have to start its permit from nothing.",
        ],
        claims: ["boise-pds-records-center-permit-history", "cv-boise-case-lookup-closed-cases-only", "cv-boise-permit-transfer"],
      },
      {
        heading: "Harris Ranch carries a district of its own",
        body: [
          "Houses in Harris Ranch sit inside Harris Ranch Community Infrastructure District No. 1, formed in 2010 under Idaho Code Title 50 Chapter 31 and legally separate from the City of Boise. It covers land zoned under the Harris Ranch Specific Plan, SP-01.",
          "The district raises money three ways: a bond levy and an administrative levy, both based on property value, and a special assessment based on the size of the property. Once a special assessment is set it can rise by no more than 2% a year, up to a cap of 10%. A buyer looking at a Harris Ranch house will ask what those come to, so it helps to have the figures from your own records before listing.",
        ],
        claims: ["r2-boise-harris-ranch-cid-three-taxes"],
      },
      {
        heading: "Urban renewal districts, named by the agency that runs them",
        body: [
          "Capital City Development Corporation, Boise's redevelopment agency, lists four active urban renewal districts: 30th Street, Shoreline, Gateway East and State Street. Two older ones have closed. River Myrtle-Old Boise, set up in 1996, sunset in September 2025, and Westside sunset in September 2026.",
          "The agency publishes its boundaries as maps rather than lists of parcels, so for a property near one of those four corridors the agency's map is the place to check.",
        ],
        claims: ["r2-boise-ccdc-active-and-sunset-districts"],
      },
      {
        heading: "Selling a Boise house with a sewer deferral on the title",
        body: [
          "A Boise sewer deferral is recorded with the county and, unless the city agrees otherwise in writing, comes due in full on sale, so it appears on the title search however the house is sold. The balance is normally paid off at closing from the sale proceeds.",
          "A direct sale fits a Boise house that carries costs a buyer has to plan around: a foothills lot under the fire overlay, a historic-district house that needs new siding or windows, or an older house a buyer wants for the lot and would have to take down through the city's permit and reuse process.",
          "A well-kept Boise house outside the overlays, with its permits on record, has every reason to go to market first, where a listing puts it in front of the most buyers.",
          "If a cash sale is the better fit, we use our own capital, the closing works from the city's escrow quote and deferral payoff on the date you name, and [how we calculate an offer](/how-we-calculate-an-offer) explains the arithmetic.",
        ],
        claims: ["r2-boise-sewer-fee-deferral-due-on-sale"],
      },
    ],
  },

  "sell-my-house-fast-star-id": {
    intro: [
      "Star's water and sewer belong to the Star Sewer & Water District, a separate body from the city that settles a seller's final bill through escrow. A small part of Star also lies in Canyon County rather than Ada, the city adopted park and police impact fees in April 2026, and its flood code asks for two feet above the base flood elevation. We buy Star houses for cash, in any condition.",
    ],
    sections: [
      {
        heading: "Star sits in two counties, and the county offices follow the line",
        body: [
          "The Census place-to-county relationship file records Star as lying in both Ada County and Canyon County. The Census Bureau's Vintage 2024 population estimates put 18,155 of Star's 18,208 residents in the Ada County part and 53 in the Canyon County part.",
          "For a property in the Ada County part, the Ada County Assessor values it, the Ada County Recorder holds the deed and the Ada County Treasurer collects the tax as ex officio tax collector for every district, the city and the schools included. In the Canyon County part those offices are Canyon County's. Notice of a trustee's sale in Idaho must be published in each county where the property is situated, which for a Canyon-side Star property means Canyon County. Land use inside Star is the city's, through its own development code.",
        ],
        claims: ["ada-star-spans-two-counties", "ada-growth-divergence-2020-2024", "ada-treasurer-ex-officio-tax-collector", "id-trustee-sale-publication", "ada-cities-administer-own-land-use"],
      },
      {
        heading: "Water and sewer come from a district, not the city",
        body: [
          "Star's water and sewer come from the Star Sewer & Water District, which the city lists as its provider and which is a separate entity from the City of Star. Whether the district serves a particular parcel is for the district to confirm.",
          "On a sale the district works through the title company. The title company asks the district for a utility assessment on the property, and that figure decides what escrow collects from the buyer or holds back from the seller. Once the deal closes, the title company sends the district the payment, the warranty deed and the transfer paperwork, and the district's FAQ says this usually reaches it seven to ten days after closing. Service stays on throughout. The seller's final bill is paid out of escrow, and the district refunds anything collected beyond what was owed. It also asks sellers to file its Stop Service Form so the details are right.",
        ],
        claims: ["star-water-sewer-separate-district", "star-sswd-transfer-through-escrow"],
      },
      {
        heading: "An unpaid district bill stays with the house",
        body: [
          "The district says plainly that sewer and water charges belong to the property, not to whoever ran up the usage. If a previous owner leaves a final bill unpaid, the next owner inherits it. A landlord can have the account put in a tenant's name, but stays ultimately responsible for every charge billed to the property.",
          "Idaho law gives that teeth. Under Idaho Code 42-3212(l), a water and sewer district's charges become delinquent 30 days after their due date, the district certifies them to the county tax collector no later than August 1, and they go onto the tax roll to be collected like any other district tax, with the lien dating from the day the charge went delinquent. An old district balance can therefore surface on the property tax bill rather than as a utility notice.",
        ],
        claims: ["star-sswd-charges-follow-property"],
      },
      {
        heading: "Irrigation water comes from someone else again",
        body: [
          "The Star Sewer & Water District supplies household water only. Its rules, under Resolution 2024-3, bar using that water on lawns where another irrigation source exists. In most subdivisions the homeowners' association runs a pressurized irrigation system, so the sprinklers are a third account on top of water and sewer.",
          "Outside a subdivision the list of possible suppliers is long. The city's own irrigation contact sheet names eleven: Farmer's Union Ditch Company, the Middleton Irrigation Association and Middleton Mill Ditch Company, Pioneer Ditch Company and Little Pioneer Ditch Company, Flake Ditch Company, Canyon County Water Company, Settlers Irrigation District, Ada County Drainage District #2, Nampa & Meridian Irrigation District and Pioneer Irrigation District.",
          "Settlers describes its own western boundary as Star Road. It delivers to 13,187 acres of agricultural and urban land through a 20-mile canal and 95 miles of laterals, running from the Boise River diversion at Ann Morrison Park south to Franklin Road and north to the Lower Bench. Title to the Boise Project's transferred works remains with the United States, so a lateral crossing a parcel near Star can sit on federally titled infrastructure. Which entity serves a given parcel is a real question with a real answer, and the city's list does not settle it.",
        ],
        claims: ["star-sswd-domestic-water-only", "star-irrigation-entities-city-list", "settlers-district-coverage", "boise-project-federal-title"],
      },
      {
        heading: "Impact fees were adopted in April 2026",
        body: [
          "Star's park and police impact fees are no longer a proposal. The City Council adopted them on April 7, 2026, in Ordinance Nos. 431-2026 and 433-2026, now Star City Code 7-3D and 7-3E. The fee is a condition of development approval and is collected when the building permit is issued.",
          "The building department's fee page lists the residential charges collected at permit. Among them: a Star Parks Impact Fee of $4,695.76, a Star Police Impact Fee of $680.88, a Star Fire Impact Fee of $2,152 and an Ada County Highway District impact fee of $5,803 for a detached single-family house. New construction also needs a sewer and water permit from the district, filed with the plans, and the district's fee table lists a residential permit application fee of $11,450.00. Treat these as listed figures on the day we read them, not a quote for any lot.",
          "The exemptions matter as much as the amounts. Star's park fee ordinance exempts replacing a house, or a manufactured home, with one new house on the same lot when the number of service units stays the same, along with remodels that add no units and rebuilding the same floor space within two years of a fire. So an empty lot and a tired house on the same street can carry very different costs for a buyer who plans to build, and that shows up in what each buyer can pay.",
        ],
        claims: ["star-impact-fees-adopted-2026", "star-sswd-new-construction-permit-fee", "star-impact-fee-replacement-exemption"],
      },
      {
        heading: "Flood zone does not mean no building permit",
        body: [
          "Star's planning department addresses this directly: development within certain flood zones requires a Flood Plain Development Permit and must meet the City's Flood Hazard Ordinance. Being [in a flood zone](/guides/selling-a-house-in-a-flood-zone-in-ada-county) does not by itself prevent a building permit. The city asks owners to make an appointment with the planning department to have a property evaluated for flood zone location rather than determining it themselves.",
          "The standard is set high. Star's flood ordinance treats work costing half or more of the building's pre-project market value as a substantial improvement, and a home built or substantially improved in a special flood hazard area, a manufactured home included, has to put its lowest floor at the flood protection elevation, which Star defines as the base flood elevation plus two feet. A buyer planning a major renovation of an older house in a mapped zone is pricing that elevation work too.",
        ],
        claims: ["star-flood-zone-building-permit-question", "star-flood-substantial-improvement-and-freeboard"],
      },
      {
        heading: "A one-time administrative split, without a public hearing",
        body: [
          "Star allows an original parcel to be divided once, administratively, into no more than two lots, parcels or sites, for transfer of ownership or for development. The process does not require a public hearing unless the city requires the applicant to plat the division.",
          "For anyone [holding land in Star](/sell-land-idaho) that is a materially cheaper and faster path than a plat. This is Star's rule; other cities set their own.",
        ],
        claims: ["star-one-time-administrative-division"],
      },
      {
        heading: "Temporary living quarters for family",
        body: [
          "Star permits temporary living quarters in some cases to house an immediate family member, where the need is justified by health, employment or upkeep of the property. The structure may be permitted for two years and may not remain more than six.",
          "On [inherited property](/sell-inherited-house-idaho), or a parcel where [a relative's manufactured home](/sell-manufactured-home-idaho) has been in place for years, it is worth finding out whether that permit exists and when it runs out.",
        ],
        claims: ["star-temporary-family-living-quarters"],
      },
      {
        heading: "Work that needs a permit in Star",
        body: [
          "Star publishes its own list of what needs a building permit, and several items on it are things owners often do without one: re-roofing, replacing more than 100 square feet of siding, replacing windows or doors where the openings are enlarged or reduced, decks 30 or more inches above grade, sheds or outbuildings of 200 square feet or larger, fences over six feet, retaining walls over four feet, setting a manufactured home, and demolition. A concrete slab of any size does not need one.",
          "This is Star's list, and the other cities keep their own. Work missing from the record is covered in [unpermitted work in Ada County](/guides/selling-a-house-with-unpermitted-work-in-ada-county).",
        ],
        claims: ["star-building-permit-triggers"],
      },
      {
        heading: "Finding the permit record, while it still exists",
        body: [
          "Star's permit portal can be searched by permit number or by address, and a permit's page shows its inspections. Plans are on the portal only for permits submitted after January 2024. Older plans need a public records request through the City Clerk's Office.",
          "The catch is retention. The building department says it is only required to keep residential permitting records for two years, so for an older Star house the paper trail a buyer asks about may simply not be there. Look it up before listing, and keep whatever you have from the original build or later work.",
        ],
        claims: ["star-permit-records-portal-and-retention"],
      },
      {
        heading: "A homeowner permit assumes you will live there",
        body: [
          "Star lets a homeowner pull a building permit on a primary or secondary residence without registering as a contractor, on specific terms. The homeowner has to do all the work on that permit, and has to plan on living in the residence within 12 months of completing the project. Otherwise a licensed contractor must pull the permit.",
          "That matters for repairs before a sale. An owner fixing up a Star house in order to sell it, rather than to live in it, does not fit the homeowner route as the city describes it.",
        ],
        claims: ["star-homeowner-permit-must-occupy"],
      },
      {
        heading: "The ZIP code does not decide which city you are in",
        body: [
          "In a city growing as fast as Star, mailing addresses and municipal boundaries drift apart, and Star makes the point itself. A Certificate of Occupancy names the city actually responsible for permitting, inspections and code compliance, which can differ from the city associated with the property's ZIP code, because ZIP codes are managed by the Postal Service for mail delivery and do not follow municipal boundaries.",
          "Which city's code governs a parcel is therefore answered from the record rather than the envelope.",
        ],
        claims: ["star-certificate-of-occupancy-city-vs-zip"],
      },
      {
        heading: "A Star house whose district balance has reached the tax roll",
        body: [
          "A cash sale suits a Star house where the district has already certified an unpaid balance to the tax roll, the permit papers from the original build are gone, or a buyer would face the 2026 impact fees to build anything new. Those costs travel with the house, and a direct sale counts them in the price instead of asking the seller to clear them first.",
          "A newer Star house with a current district account and its permit record still on the portal is the opposite case. It can be listed, and a listing gives more buyers the chance to compete for it.",
          "Escrow at a local title company handles the district's utility assessment, we fund the purchase ourselves, you set the closing date, and the method behind the figure is on [how we calculate an offer](/how-we-calculate-an-offer).",
        ],
        claims: [],
      },
    ],
  },
};

export function contentFor(slug: string): PlaceContent | undefined {
  return placeContent[slug];
}
