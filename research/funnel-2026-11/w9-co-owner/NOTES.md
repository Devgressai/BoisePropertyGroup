# w9-co-owner: notes for the reviewer

Page: NEW guide `selling-a-house-with-a-co-owner-in-idaho`, cluster `estate`. 1,867 body words (intro + headings + bodies, links stripped). Title 40 chars, description 155.

## Sources and claims
- 20 new claims (co-), 21 new sources: 18 Idaho Code sections (6-201, 6-501, 6-502, 6-503, 6-504, 6-510, 6-512, 6-518, 6-520, 6-522, 6-524, 6-532, 6-534, 6-535, 6-536, 6-541, 6-545, 6-546), `idleg-2023-s1090` (bill page), `idleg-2023-s1090-text` (printed bill PDF) and `idcode-title-15-chapters` (Title 15 index). `irs-i1099s` is reused and appears only to add claimsSupported.
- Reused claims: sv-cointerests-in-common-unless-declared, sv-interest-in-common-unless-declared-joint, sv-cpwros-transfers-to-surviving-spouse, sv-cpwros-termination-affidavit-and-divorce, cl-deed-writing-subscribed-grantee-address, dv-both-spouses-join-community-real-estate, id-disclosure-sixteen-exemptions.
- Every Title 6 section page showed a single version with no future-dated amendment. History notes copied verbatim.
- verify-quotes: fully verified, 0 partial, 0 not found.
- The S1090 PDF was extracted with `scripts/research/extract-pdf-text.mjs`, which re-wrote all 68 extracted texts under data/idaho/raw/extracted (new file 588daf6e99b4b815.txt). Check the others are unchanged in the diff.

## UPHPA (heirs property)
- The only Idaho bill found is S1090 (2023), which would have added chapter 16 to Title 15. Its status page lists two actions (02/13 introduced; 02/14 reported printed, referred to Judiciary & Rules) and nothing later. Those strings are &#160;-encoded in the cache, so they are cited, not quoted.
- The Title 15 index (2026-12-10) ends at chapter 15. The Title 6 ch. 5 index (6-501 to 6-547) has no heirs property sections.
- Later sessions (2024 to 2026) were checked only by web search, which is not a primary source. The page says "we found no enacted version" and nothing stronger. Claim is MEDIUM.

## Could NOT source (left out or flagged)
- **Accounting between co-owners for rent and expenses.** No Idaho statute found outside partition. The page says so plainly and cites only 6-541 (equity adjustments inside a partition) and 6-201 (waste, treble damages). Idaho case law on cotenant accounting, ouster and contribution was NOT read. An attorney should read this section.
- **Selling one undivided share.** No statute says it in terms. The page cites only that the partition chapter contemplates a conveyance of "some part" (6-503) and a lien on an undivided interest (6-518), plus 55-601. It makes no statement about what a share buyer can do.
- **Partition in kind vs sale standard.** "Great prejudice" case law was not read; the page says the court decides on the evidence.
- Execution-sale notice periods (Title 11) were not read; no notice period is stated.
- Partition-sale tax treatment, and whether each unmarried co-owner can use the home-sale exclusion, were not researched.
- The 55-601 inference ("a buyer of the whole house therefore needs every owner's interest conveyed") is a reading of 55-601 with 55-508, not a quotation.

## Business facts
- "Where we fit" uses only owner-confirmed facts: own capital, local title company, seller-chosen date, any condition, three weeks realistic, trustees and co-trustees, occupant in the house. It does NOT say we buy a single co-owner's fractional share; that is not owner-confirmed and should not be added without the owner.

## Overlap
- The guide owns partition law. The divorce sell page owns the divorce sale. The only shared ground is a one-sentence pointer to 32-912 with a link to the divorce guide, and the 1099-S rule (multiple transferors here; spouses-at-closing on the sell page).
- The inherited guide is linked for deeds of distribution and buyer protection, not restated.
- `guide.sell` = ["sell-inherited-house-idaho", "sell-house-divorce-idaho"]; `handoff` is plain text with no link, em dash or promise.
