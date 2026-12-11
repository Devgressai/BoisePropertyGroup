# w9-as-is-sell: NOTES (2026-12-10)

Page: sell `sell-house-as-is-idaho` (topic-pages.ts). Body words 983 before; additions 724 (headings included); about 1,707 after placement.

## What was added
Five sections. Four explain why condition narrows the buyer pool. They cover FHA's Minimum Property Requirements, VA's MPRs, Fannie Mae's C5/C6 ratings, and who those rules bind. The fifth is a short "what an as-is clause leaves in place" section. It summarises 55-2514/2516/2517 by reusing existing claims, in two sentences with a link to the disclosure guide. That guide owns disclosure liability, and the section does not restate it.

## Sources
- `hud-handbook-4000-1`: Handbook 4000.1 **Update 18** (issued 2026-08-12). It is the "currently published version" linked from hud.gov/hudclips/handbooks/housing. The first URL tried (`/sites/dfiles/OCHCO/documents/4000.1hsgh.pdf`) is a stale 2019 version. It was fetched and then moved to the Trash. Do not cite that URL. The PDF text was extracted with the same pdftotext command extract-pdf-text.mjs uses, written only to `data/idaho/raw/extracted/c16c441317d3fca2.txt`. I did not re-run the whole script, so other extracted files were not rewritten. The Property Acceptability Criteria subsection carries its own effective date, (11/10/2026).
- `va-pamphlet-26-7-ch12`: the old benefits.va.gov WARMS URLs return 404. The current chapter is on VA's KnowVA system, linked from VA's 2026-06-25 news release. That page renders client-side and returns 404 to fetch-source.mjs. I captured it with headless Chrome `--dump-dom` (desktop UA) and wrote it to the fetch-source cache path. Its meta.json says `fetchedVia: chrome-headless-dump-dom`, the same method code-violations/NOTES.md describes. Re-running fetch-source with `force` gives a 404, not a different page. The news release is also cached (035edf4047541556.html) for provenance but is not cited.
- `fanniemae-sel-b4-1-3-06`: Selling Guide topic dated 06/04/2025. Set to source tier 2 (a GSE contract guide), matching `freddiemac-mf-guide-glossary` in the commercial registry.

## Correction to the brief
The prompt said "C5/C6 require repair". Fannie Mae's guide says **only C6** does. C1 to C5 are expressly "eligible in 'as is' condition". The page says so (claim `ai-fnm-c1-to-c5-eligible-as-is`).

## Traps for a reviewer
- The page never says cash buyers are "exempt". It says what each rule governs: homes insured by FHA, loans VA guarantees, loans Fannie Mae buys. It then states the owner-confirmed fact that we buy with our own capital.
- Fannie Mae's rule governs loans **sold to Fannie Mae**. A lender keeping a loan in portfolio is outside it, so the prose says "a loan sold to Fannie Mae", not "a conventional loan".
- The VA waiver is "will consider", and the page keeps that wording. 203(k) is included as a balancing fact (a financed buyer can still buy a house that needs work). No 203(k) limits are stated.
- The one inference in prose: "if an FHA appraiser reports defects on a house the seller has decided not to repair, someone still has to correct them before that buyer's lender can approve the house." It follows directly from ai-fha-reject-or-correct-before-approval, with the conditional kept.

## Could not source / left out
- IRC-style statutory text for FHA MPRs (24 CFR 200.926 and following) was not needed. The handbook is HUD's own operative text.
- Any figure for how many buyers use FHA, VA or conventional loans. None is sourced, so the page makes no "most buyers" claim.
