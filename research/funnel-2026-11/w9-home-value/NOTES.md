# w9-home-value: NEW guide `how-to-estimate-a-house-value-in-idaho` (prefix hv-)

Body words: 1,781 (intro + headings + bodies). Title 38 chars, description 152 chars.
guide.json carries `"sell": ["sell-house-as-is-idaho"]` and a plain-text `handoff` (no link, no em
dash, no promise). Cluster "closing".

## New sources
idcode-54-2083 (also defined in w9-fsbo; merge dedupes by id), idcode-54-4103, 54-4104, 54-4105,
ada-assessor-glossary (also in w9-offer-calc), fhfa-hpi-overview, fhfa-hpi-faq,
fhfa-hpi-at-metro-csv, dopl-real-estate-appraiser-board. Reused registry copies included for
claimsSupported: ada-assessor-assessment-notices-appeals, idcode-54-2004.

## Traps
1. **Never "Idaho hides sale prices".** The page says the price is not a required element of the deed
   (55-601), pairs it with 31-2419 (records open to all, free) and quotes an assessor's own
   "non-disclosure state" wording. Ada's assessor says it gathers sales from MLS, owners, realtors,
   builders, developers and independent appraisers.
2. **54-2083(6)** says a sold price is not *confidential client information*. That limits an agent's
   confidentiality duty; it does not oblige anyone to disclose. The page says exactly that.
3. **63-208 90-110% band** is a median for a category, not a promise about one parcel (stated).
4. **Ada's appeals page quotes a "clear and convincing evidence" burden** that conflicts with
   Idaho Code 63-502 (preponderance, registry claim pt-boe-burden-preponderance). The page mentions
   neither; it links to the property-tax guide for the burden. The property-tax guide already cites
   63-502. Worth flagging to the owner: the county page may be quoting an older standard.
5. **FHFA.** No index values are quoted. The "Boise City, ID" claim rests on FHFA's all-transactions
   metro CSV (cached; about 4 MB, the largest file this wave adds to the cache). If that size is a
   problem, drop claim hv-fhfa-boise-city-series and the phrase "its all-transactions metro file
   carries a series labelled 'Boise City, ID'", and retitle the section "What the FHFA House Price
   Index can tell you". Which counties make up the Boise City MSA (an OMB delineation) is not sourced,
   so the page does not say Ada County is in it. The purchase-only series exists only for the 100
   most populous MSAs; the page does not claim a purchase-only Boise series.
6. **Appraisal licensing.** 54-4103 is stated with a pointer to the 54-4105 exceptions (listing price
   opinions, BPOs, owner's own opinion, lender collateral opinions). County assessment appraisers are
   certified by the Tax Commission (54-4105(1)); the page does not discuss that.
7. **Credential thresholds** ($1,000,000 / $250,000) are 54-4104(15) as in force; federal lending
   thresholds are separate and not covered.
8. Section on assessment notices overlaps the property-tax guide's June section by design only in one
   sentence each for 63-308 and 63-501A, then links down. Kept short to avoid cannibalising it.
9. "Where we fit": owner-confirmed facts only; says we make offers, not valuations; never promises a
   value or appraisal; says listing often brings more for a house in good shape.

## Could not source / left out
- Any public Ada County sales-price dataset (the Assessor's dashboard page renders no text without JS).
- CFPB/ECOA right to a copy of the appraisal (buyer-side; not needed).
- Automated valuation models: no Idaho primary source found; omitted.
