# w9-utilities — notes (Wave 9, agent 4 occupancy)

Guide: `utilities-when-you-sell-a-house-in-ada-county` (src/data/guide-content.ts). Current 951; +864 in 4 sections = 1,815.
verify-quotes: 1338/1338 fully verified, 0 partial. Strict own-source check: all 16 ut- claims match.
City-by-city structure kept; all 4 sections chained after "Garden City: the account transfers on the closing date" (explicit insertAfter; guide has no closing section).

## Sections
1. Irrigation district assessments: 43-701 assessment book; NMID owner responsibility; 43-706 first lien DESCRIBED ONLY, then "a question for the title company or an attorney"; 43-701B/D flat rate; Title 43 = districts only (ditch companies/lateral associations not covered).
2. Two district calendars: 43-707 Dec 20 / June 20 default; NMID matches; Settlers' own calendar (Jan / Apr 15 / Jun 20 lien, 2% + 1%/mo, Recorder list and redemption); Settlers no-water and exclusion rules.
3. Who bills trash, city by city: Boise (city bills, Republic collects/start-stop), Meridian (Republic, city bill; 9-1-5 owner primarily responsible + lien; reverts on vacancy), Garden City (mandatory, payment order), Kuna (J&M), Eagle (Hardin, already in guide), Star (Republic listed).
4. Power and gas: Idaho Power FAQ (no fee to stop, final bill, transfer-on-date, landlord CSA); Intermountain Gas (online start/stop/transfer, free CSA).

## New sources (10): idcode-43-701, idcode-43-707, settlers-levy-assessment, settlers-homeowners, boise-ub-residential-page, meridian-trash-page, gardencity-code-4-2 (Chrome dump), idaho-power-start-stop-faq, intgas-property-owners-landlords, intgas-start-stop-transfer
Reused claims: nmid-assessment-on-water-right-owner-liable, ld2-irrigation-district-assessment-first-lien, id-irrigation-flat-rate-on-county-roll, ada-27-irrigation-entities, settlers-district-coverage, kuna-city-bills-water-sewer-trash-irrigation, eagle-utilities-from-four-providers. Existing sources reused by new claims (add ut- ids to claimsSupported): nmid-faq-page, boise-ub-terms-page, meridian-utility-billing-rental-properties, star-utilities, eagle-utilities-overview-page.

## Risks
- 43-706: no buyer-inherits wording; the "purchaser at such sale" sentence is not used. Keep it that way.
- Settlers' published calendar differs from 43-707's default; both attributed separately, not reconciled.
- Idaho Power and Intermountain Gas pages never mention a sale, closing or title company; prose says so. Customer pages, not tariffs.
- Star utilities claim quote includes phone numbers for verifiability; prose must not show them.
- Meridian 9-1-5 text is read from the city's Rental Properties page, not the codified code.

## Shortfalls
- Boise Project Board of Control and Boise-Kuna Irrigation District assessment calendars: no primary page found.
- Unincorporated Ada County trash: no county source found; omitted.
- Who bills trash in Star, and whether it is mandatory: Star page is a contact list only.
