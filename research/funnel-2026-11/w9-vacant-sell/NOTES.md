# w9-vacant-sell — notes (Wave 9, agent 4 occupancy)

Page: `sell-vacant-house-idaho` (src/data/topic-pages.ts). Current 858 body words; +931 in 4 sections = 1,789.
verify-quotes: 1346/1346 fully verified, 0 partial. Strict own-source check: all 21 vs- claims match their cited source caches.

## Sections (apply with `python3 scripts/research/apply-additions.py w9-vacant-sell`)
1. After "Does the homeowner's exemption end when the house is empty?" — exemption recovery (63-602G(6)), lien, Ada Assessor current-year rule, death carryover, care-facility rule scoped to the property tax reduction program.
2-4. Chained after "Does the city get involved with a vacant house?" — weeds by city; how cities serve an absentee owner; Boise unsafe-building rules (+ Eagle dilapidated building, link to code-violations page, one line on 6-310A + squatters guide link + owner-confirmed occupant fact).
No tenant content added.

## New sources (7): idcode-22-2407, boise-code-4-1-1, boise-code-9-6-2, boise-code-9-11, eagle-code-4-1-1, ada-code-5-9-4, gardencity-code-4-4
All amlegal/ecode360 pages captured with headless Chrome (fetch-source gets 403). Re-fetching them with fetch-source --force will fail; use Chrome again.

## Reused claims
pt-homestead-death-carryover, cv2-ada-nuisance-scope-and-fifteen-days, id-6-310a-remove-unauthorized-persons. Existing sources reused by new claims: boise-code-4-1-4, gardencity-code-4-3, eagle-code-4-1-3, meridian-nuisance-weeds-brochure, idcode-63-602g, idcode-63-701, ada-assessor-homeowners-exemption, boise-code-and-business-license-compliance.

## Registry merge
Add new vs- ids to claimsSupported of the reused existing sources listed above.

## Risks
- 63-602G bona fide purchaser clause deliberately NOT in prose (lien-cessation wording is a title/attorney question). Claim note explains.
- Care-facility rule is 63-701(8)(b), property tax reduction ("circuit breaker") only. Prose says so and says 63-602G borrows only "occupied". Do not let an edit merge the two.
- Meridian brochure is a PDF with column-split text; quotes are fragments (MEDIUM confidence). "Ada County Tax Assessor" fragment is under the 25-char verify floor.
- Boise H-201/H-401 are city amendments; unamended 1976 UHC and 1997 UCADB texts are not online and were not read.
- Ada 5-9-4 excludes rural area districts (5-9-3); prose says "outside rural area zoning".

## Shortfalls / uncited
- No weed-height rule found for Kuna or Star (prose says so).
- No Boise or Ada vacant-building registration ordinance found; none claimed.
- Boise Chapter 4-2 (nuisance property, 0-0-0-4528, cache 597cf19b2f8c3d35) dumped but irrelevant (drug activity); uncited.
