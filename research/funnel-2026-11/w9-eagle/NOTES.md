# w9-eagle: deepen `sell-my-house-fast-eagle-id` (2026-12-10)

Body words: 1,122 now, +762 from four sections, 1,884 once placed.
11 new claims (`eg2-`), 9 new sources. verify-quotes: every quote traced (11 of 11).

## Sections and anchors
| insertAfter | New heading |
|---|---|
| Two neighbours can be on two different water utilities | City of Eagle Water customers owe a backflow test every June |
| Four providers means four accounts to close | The Eagle Sewer District bill rose to $65 a month in December 2026 |
| The building plans may no longer exist | Historic designation in Eagle can hold up a demolition for 180 days |
| The city plans its own ground, but not its own roads | Building a new Eagle house means seven kinds of impact fee |

None of these topics is added to the Garden City page (w9-garden-city), which gets flood damage, service lines, nonconforming uses and the River Zone instead.

## Capture
- Eagle City Code is on amlegal (`eagleid`), which returns 403 to fetch-source.mjs. Sections were captured through Chrome over CDP with a per-tab UA override and cached with `fetchedVia: chrome-cdp` plus a `note`. The pages show "2026 S-23 (current)". The overview says the code is current through Ord. 972, passed 5-12-2026.
- An amlegal section page renders its neighbouring sections. One cached page therefore covers 7-6-3 to 7-6-5 (node 9472), another covers 7-6-18 to 7-6-21 (node 17122), and a third covers 8-9-7 to 8-9-12 (node 4441). Separate captures of 7-6-4, 7-6-18, 7-6-20, 7-6-21 and 8-9-12 were also cached. They are harmless but not cited.
- The Eagle Sewer District site (eaglesewer.org) serves the normal fetcher. Its two notices are PDFs, extracted to committed text.

## Traps for a reviewer
- **Sewer fee is time-sensitive.** The dated notice says $45 rose to $65 on December 1, 2026. The district's General FAQs page still says $45. The page states the new figure and says older material shows $45. The $102.00 tax-certification threshold comes from that same older FAQ, so the claim is MEDIUM. Re-check it after the rate change settles.
- **Connection fee is for new building only.** $10,301 per ERU from December 1, 2026, with Valnova excluded. The page presents it as a cost a building buyer carries. It never says a seller pays it.
- **Backflow applies to City of Eagle Water only.** The page says a house on Veolia's system is outside the city's program. The June 16 deadline is the 2026 date and is reset yearly.
- **Impact fee count is seven.** City police, parks and pathways; fire (Eagle Fire District or Star Fire Protection District); and Ada County jail, coroner and EMS, the last three added by Ord. 955 (11-17-2025). No amounts are given because the fee schedule was not read. The city's "Development Impact Fees" menu link goes to a 2023 fire fee resolution PDF (23-29). It was not read.
- **Historic registry vs designation.** 8-9 applies to property "given historic designation" by ordinance. The HPC's Municipal Registry lists sites the commission has "deemed historically significant". Whether a registry listing is a designation was not established, and the page says so. Never tell a reader their house is designated.
- **Overlap risk with w9-utilities.** Agent 4 is deepening `utilities-when-you-sell-a-house-in-ada-county`. If that guide adds the Eagle Sewer District's July certification or the $65 fee, one of the two pages should drop it and link instead. The Eagle section links down to the guide.
- **Eagle's 40 percent flood threshold was deliberately not added.** It is the most Eagle-specific seller fact, but the flood guide already states it in full (fz-eagle-* claims), and the Eagle page already links there.

## Could NOT source (left out)
- **Foothills / hillside development rules.** No hillside or foothills provision was found in Title 8 chapters 2 or 3. Avimor and Spring Valley have their own development codes (Titles 11A and 11B), which were not read.
- **Avimor and Spring Valley Community Infrastructure Districts.** The launch-admin.com pages carry meeting calendars only, with no levy, boundary or bond text.
- **Downtown / CBD overlay design rules for houses.** Not read.
- **Eagle Sewer District account transfer at sale.** The district's site has no transfer or closing procedure: no form, no FAQ answer and no escrow guidance. The page says nothing about how the account moves at closing.
- **Veolia (Eagle Water Service Area) transfer terms.** Still not read, as in the 2026-11-18 notes.
- **City water household count.** /417/Water now says about 3,300 households, /419 says about 3,800 (the existing claim), and /366 said about 3,400. None of these is used in the new copy. The existing claim may need re-dating.

## Business facts used
None beyond what the page already states.
