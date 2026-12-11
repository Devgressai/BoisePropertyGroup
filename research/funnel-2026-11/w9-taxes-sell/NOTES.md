# w9-taxes-sell: notes (2026-12-10)

Page: sell `sell-house-delinquent-property-taxes-idaho` (topic-pages.ts). 965 body words + 805 added = 1,770.

## What was added
Five sections: why paying the current bill does not pause an older delinquency (63-903(7), 63-1002) with the Treasurer's notice months; what the county's delinquent figure is made of (63-201 late charge, 63-1001 interest not on collection costs, 63-1002 costs, 63-1005(3) tax deed costs); getting the figure for a closing date (Treasurer's calculator page, 63-1005(4) itemized notice); what redemption after a tax deed restores (63-1007 redemption deed and post-deed taxes, 63-1010); and hardship cancellation (63-711 plus Ada County's hardship form).

13 new claims (tx-), 7 new sources: idcode-63-201, idcode-63-1001, idcode-63-1002, idcode-63-1010, idcode-63-711, ada-treasurer-late-payment-calculator, ada-hardship-application-2024 (PDF; text extracted to data/idaho/raw/extracted/4d45d598bfc81afd.txt). idcode-63-201 is also in w9-foreclosure-vs-tax with identical content.

Reused existing sources: idcode-63-903, idcode-63-1005, idcode-63-1007, ada-treasurer-tax-dates. Add the new tx- claim ids to their claimsSupported at merge.

## Not covered, and why
- Payment plans: the Ada County Treasurer publishes none for real property that I could find. It has a manufactured-home payment extension form only (not used). Partial payments are already on the page.
- Proration of the current year's tax at closing: no Idaho statute or Ada County source sets it; the property-tax guide already says it is a contract term. Left out.
- How a title company orders or pays a delinquent tax payoff: no primary source. The page keeps to the existing owner-confirmed line that the title company pays the county from the price.
- 63-1006 hearing/appeal details and 63-1011: legal process (guide ground), not added.
- 63-1009 (tax deed free of recorded liens) is used on the foreclosure-vs-tax guide, not here, to avoid overlap.

## Traps for a reviewer
- 63-1001 calls a delinquency "a sale to the county tax collector". That is a legal characterisation; the prose does not say the house has been sold.
- The 2% applies to each delinquent half per the Treasurer, not per the statute's wording; the prose attributes it to the Treasurer.
- "Accrues daily" is the Treasurer's phrase; the statute says 1% per month.
- The January/July notice months come from calendar headings on the Treasurer's dates page; the quoted sentences sit under those headings (see claim notes).
- Hardship cancellation is discretionary. The prose says "at their discretion" and that the applicant carries the burden; never imply it is likely.
- The hardship form's two-column PDF layout interleaves in extraction. The last quoted fragment joins the certification line to the adjacent notary jurat. It verifies, but a reviewer reading the PDF will see them side by side, not in one line.
- The redemption section ends by sending the reader to an attorney and the title company for how a sale fits a redemption. Keep that.
