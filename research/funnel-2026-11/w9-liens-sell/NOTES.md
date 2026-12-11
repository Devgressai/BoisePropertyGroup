# w9-liens-sell: NOTES (2026-12-10)

Page: sell `sell-house-with-liens-idaho` (topic-pages.ts). Body words 1,116 before; additions 698 (headings included); about 1,814 after placement.

## What was added (transaction side only)
1. **Which liens are filed with the Secretary of State instead of the county.** State-agency liens (Labor, Health and Welfare, Tax Commission) go to the Secretary of State under Title 45 ch. 19. Federal liens on real property go to the county recorder (45-202(b)). The child-support "two tracks" stay in the liens guide, covered here by one sentence and a link.
2. **What if a judgment creditor cannot be found** (Idaho Code 10-1115). This is payment into the court clerk, who then releases and satisfies the judgment. The guide covers 10-1110/10-1111, and those are not restated.
3. **How an Idaho state tax lien is cleared at a sale.** The Tax Commission's liens page covers pay-off for clear title, the five-year life with continuation, the release filed at the Secretary of State, and joint liability. The page also cites 45-1908 (30-day release duty, including Health and Welfare for child support) and 63-3055 (partial release, discretionary).
4. **What the IRS asks to see before discharge.** Pub 783 lists the attachments: purchase agreement, title report, closing statement and an appraisal by a disinterested third party. Approval brings a conditional commitment letter. Under (b)(2)(A) the certificate issues after payment, proof of divestiture and the final settlement statement. The page already had the 45 days and Form 14135, and the guide had the discharge bases, so neither is repeated.

## Sources
New: `idsos-ucc-other-lien-filings-faq`, `istc-liens`, `idcode-45-1908`, `idcode-63-3055`, `idcode-45-202`, `idcode-10-1115`. All statute pages show a single version, with no future-dated amendment. History notes were copied verbatim.
Reused: `irs-pub-783` (Rev. 12-2022, already cached and extracted). I did not re-check irs.gov for a newer revision of Pub 783 or Form 14135. **Re-check before publishing.**

## Traps
- Pub 783 claims: pdftotext -layout interleaves the two columns, so each `...` join may bridge a column break. Every fragment sits on one column line. This is the same caveat as the existing ln-irs-* claims.
- 63-3055 is "may". The page says the Commission decides, and it must never say a partial payment will release the house.
- 45-1908's 30 days is the agency's filing deadline, not a promise of processing time.
- The page says the SOS filings "can be searched online at sosbiz.idaho.gov, separately from the Ada County record". It does **not** say whether title companies search them. No source covers that.
- 10-1115 does not say how "the amount due" is computed (interest, costs). The page sends that to an attorney.
- The 10-1115 section heading contains an em dash (`&#8212;`). It is not quoted.

## Could not source / left out
- **IRC 6325(b) statute text.** uscode.house.gov returned 404, and govinfo served an error page. That junk cache was moved to the Trash. Pub 783 states the 6325(b) bases in the IRS's own words, through existing claims, so the statute is not quoted.
- **Idaho Code 32-1218** (named in the prompt) is "review and modification of support orders". It has nothing on liens, so it was not used, and its cache file was trashed.
- **An IDHW page on requesting a child-support lien payoff or release for a sale.** I found none. The page relies on 45-1908 and the existing 7-1206 claim instead.
- **Short payoff or partial release by private lienholders.** I found no primary source. The page's existing "if the liens come to more than the house is worth" section already sends this to an attorney.
