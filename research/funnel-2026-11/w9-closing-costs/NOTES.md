# NOTES: seller-closing-costs-in-idaho (prefix scc-), Wave 9

Dates 2026-12-10. New TOFU guide, cluster "closing". About 1,940 body words (countWords method). Title 43 chars,
description 158. 10 new claims, 3 new sources (idcode-31-3205, ecfr-12-cfr-1026-19, cfpb-prepayment-penalty).
sources.json also carries five EXISTING registry entries (idcode-41-2707, idcode-41-2708, idcode-54-2050,
ada-property-records, ada-treasurer-faq) copied verbatim with the new scc- claim ids added to claimsSupported;
merge-funnel-topic.mjs dedupes by id and only unions claimsSupported, so nothing else changes.
verify-quotes: fully verified (0 partial, 0 not found).

Reused claims: sk-cfpb-payoff-differs-from-balance, sk-payoff-statement-seven-business-days,
sk-reconveyance-on-performance, sk-title-agent-may-reconvey, sk-title-agent-reconveyance-30-and-60-days,
cl-ada-deed-recording-fee, os-poa-must-be-recorded-before-deed, ada-recorder-deed-ink-and-cover-sheet,
vb-doi-find-title-agent, tp-doi-title-insurance-protects-buyer-pre-purchase, cl-title-filed-rate-floor,
cl-title-business-includes-escrow-closing, dc-listing-agreement-in-writing, dc-listing-agreement-fees-element,
pt-ada-lien-date-jan-1, pt-taxes-due-dec-20-two-halves, pt-ada-late-charge-and-interest-rates,
ln-hoa-statement-of-account, hoa-transfer-fee-only-if-ccrs-authorize, meridian-utility-debt-stays-with-property,
gardencity-utility-debt-stays-transfer-at-closing, cl-1099s-reports-real-estate-sales, cl-1099s-tin-requested-at-closing.

Links (4): /guides/how-a-property-sale-closes-in-idaho, /guides/idaho-property-taxes-when-you-sell,
/guides/selling-a-house-with-an-hoa-in-idaho, /cash-offer-vs-listing-idaho. guide.json carries
"sell": ["sell-house-as-is-idaho"] and a plain-text handoff (merge-funnel-topic.mjs does not copy sell/handoff into
guides.ts; place them by hand).

## Ownership
The closing guide owns deed contents, notarization, recording as notice, escrow regulation, 1099-S and FIRPTA; this
page mentions 1099-S in one sentence with a link and does not touch FIRPTA. The decision page owns the listing vs
direct comparison and the offer-model rates; no rate or percentage from offer-math is typed here. The property-tax
guide owns the exemption and the billing calendar; this page adds only the Ada Treasurer's "both installments are the
same tax year" table and links down.

## What I could NOT source (left out)
- **Real estate transfer tax.** No Idaho State Tax Commission page or statute found that says, in words, whether
  Idaho imposes one. A 2008 bill (S1400) would have added Idaho Code 63-307A stating legislative intent not to impose
  one, but the bill page shows it stalled in House committee and the section does not exist (404; not in the
  chapter 3 index). The topic is omitted entirely, as instructed. Do not add "Idaho has no transfer tax" without a
  primary source.
- **Commissions are negotiable.** Neither Idaho Code 54-2050/54-2085 nor the 2025 IREC Agency Disclosure Brochure
  (cached and read in full) says so. IREC January 2025 minutes discussed adding that language; the final 2025
  brochure does not contain it. The page says only that the statute requires the fee in writing and sets no rate.
  No typical percentage is stated.
- **Actual title insurance rates.** 41-2707 makes filings publicly inspectable for 30 days; no DOI rate lookup was
  found. No rate stated.
- **Who customarily pays** the owner's title policy, escrow fee, recording fees or the tax proration in Idaho. No
  primary source; the page says no statute read decides it and the contract does.
- **Escrow/closing fee amounts.** None sourced.

## Traps
1. 31-3205 dollar amounts are not in the HTML text (hidden inputs); they are quoted from the chapter PDF. Dot leaders
   in that quote make verify-quotes check it as several fragments; each was found.
2. Ada property-records cache dates from 2026-09-09 (existing registry source). Its amounts match the statute.
3. 1026.19(f)(4) applies only where the buyer has a covered closed-end consumer mortgage. The page says the rule
   "is written for" that case and does not describe the statement in a cash sale beyond "the settlement statement
   the title company prepares".
4. The Ada Treasurer table is for the 2025 tax year and the primary roll only; the page names the year. The en-dash
   entity in the month ranges is why the quote is fragmented.
5. 41-2708(3) brings escrow and closing charges within the anti-rebate rule; it does NOT make escrow fees filed
   rates. Prose keeps them separate.
6. "Any closing costs that fall to you in a sale to us are stated in the written offer" mirrors the existing
   cash-offer-vs-listing-idaho page; owner should confirm it is still accurate. The page never says we pay closing
   costs or charge no fees.
7. "No statute read for this page divides the year between seller and buyer; the purchase contract does" mirrors
   the property-tax guide's intro. Attorney may want to confirm.
