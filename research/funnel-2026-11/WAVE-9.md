# Wave 9: 1,300-word floor + four new pages (2026-12-10)

Read `BRIEF.md`, then `WAVE-6.md`, then `WAVE-8.md`. Every rule in them applies. This file overrides them only where stated.

## Why this wave exists

The owner set a rule on 2026-12-10: **every indexable content page carries at least 1,300 words of hand-written body**. It must be unique, custom and high end. No duplicate pages, no cannibalisation and no scripted pages.

Body words are counted by `countWords()` in `src/lib/seo/indexation.ts` over intro + section headings + section bodies. Link markup is stripped. Tables, the sources appendix, link lists and the as-is block do NOT count.

- **Deepened pages must reach at least 1,450 body words** once your additions are placed, to leave a margin for later trims.
- **New pages run 1,500 to 2,300 body words.**
- Padding is a failure. If the sourced, new ground runs out, stop and say so in NOTES.md. A sourced 1,380 beats a padded 1,500. Report the shortfall instead of filling it.

## Overrides

- **Dates.** `accessedDate`, `verifiedOn`, `published` and `updated` = **2026-12-10**.
- **Folders.** One folder per page, under `research/funnel-2026-11/<folder>/`, named in the table below.
- **Ownership rule (the anti-cannibalisation rule).**
  - SELL pages (`/sell-*`, `topic-pages.ts`, kind `situation`) own "we buy / sell it / what the sale itself involves". This covers payoffs, who signs, what closes, what a buyer needs to see, and how condition and the situation change the transaction.
  - GUIDES (`/guides/*`) own "how the law works / what the rules are / who decides".
  - PLACE pages own facts true only inside that city's limits.
  - A sell page may mention a guide's subject in ONE sentence plus a link. It never restates the guide.
- **Not scripted.** Do not add a section that could be pasted onto a sibling page with the nouns swapped. Banned as generic section types: "Documents to gather", "What to expect at closing", "Why choose us", "How fast can you close", "Benefits of a cash sale". Every heading must name something specific to this page's situation or place. Before writing, read the other pages in your job and the pages each one links to. Your sections must not overlap theirs either.
- **Business facts.** The only business facts you may state are the owner-confirmed ones in BRIEF.md and WAVE-6.md. "A three-week close is realistic" is owner-confirmed (2026-12-08). Never state or imply transaction history, reviews, staff or a named person. Never type an offer-model rate or percentage: those prose figures are generated from `src/lib/offer-math.ts`.
- **Phrases tests reject** (any residential page):
  - no fees
  - we pay/cover closing costs
  - stop (the) foreclosure (unless negated)
  - we do not assign
  - cash in N days
  - guaranteed offer/sale/close
  - we've bought/purchased/closed
  - years of experience
  - trusted by
  - free valuation/appraisal
  - instant offer
  - we appraise
  - "we buy houses"
  - em dashes
- **Sources.** Primary only, as in BRIEF.md. Before minting a source id, check BOTH `data/idaho/sources/ada-county-sources.json` AND `data/commercial/sources/commercial-sources.json`. Reuse the existing id when the URL is already there. A residential copy of a commercial-only URL gets a distinct id.
- **Verify.** `node scripts/validation/verify-quotes.mjs research/funnel-2026-11/<folder>/claims.json` must report fully verified for EVERY folder. PARTIAL counts as a fail.

## Deliverables per folder

- `sources.json`, `claims.json` and `NOTES.md`, as in BRIEF.md.
- For a **deepened page**: `additions.json`, as in WAVE-8.md. Each `insertAfter` names an existing heading copied exactly, or null (which places the section before the page's closing "Where we fit" / "with us" section). Place pages MUST give an explicit `insertAfter`. `introAddition` stays null.
  - Add 3 to 6 sections, as many as the word floor needs.
  - Put `"currentWords"` and `"wordsAdded"` (body words of your sections incl. headings) at the top level of additions.json.
- For a **new page**: `guide.json`, as in BRIEF.md. A sell page's `guide` object also carries:
  - `"eyebrow"`: a short label;
  - `"guides"`: the existing guide slugs it links down to, most relevant first.
  - `intro[0]` is the direct answer. A sell page ends with a section headed "Selling a … to us" or "Where we fit, and where we do not".

## Jobs (one agent per row; each agent owns ALL folders in its row)

| Agent | Folder | Page (current body words) | Prefix |
|---|---|---|---|
| 1 distress | w9-foreclosure-sell | sell `sell-house-before-foreclosure-idaho` (972) | fx- |
| | w9-taxes-sell | sell `sell-house-delinquent-property-taxes-idaho` (965) | tx- |
| | w9-foreclosure-vs-tax | guide `idaho-foreclosure-vs-property-tax-delinquency` (938) | fvt- |
| 2 estate | w9-inherited-sell | sell `sell-inherited-house-idaho` (875) | ih- |
| | w9-probate-sell | sell `sell-probate-house-idaho` (908) | ps- |
| | w9-inherited-guide | guide `selling-an-inherited-house-in-idaho` (1,200) | ig- |
| 3 co-ownership | w9-divorce-sell | sell `sell-house-divorce-idaho` (993) | ds- |
| | w9-co-owner | NEW guide `selling-a-house-with-a-co-owner-in-idaho` | co- |
| 4 occupancy | w9-vacant-sell | sell `sell-vacant-house-idaho` (858) | vs- |
| | w9-rental-sell | sell `sell-rental-property-idaho` (970) | rs- |
| | w9-utilities | guide `utilities-when-you-sell-a-house-in-ada-county` (951) | ut- |
| 5 condition | w9-as-is-sell | sell `sell-house-as-is-idaho` (983) | ai- |
| | w9-liens-sell | sell `sell-house-with-liens-idaho` (1,116) | ls- |
| | w9-manufactured-sell | sell `sell-manufactured-home-idaho` (865) | ms- |
| 6 places | w9-garden-city | place `sell-my-house-fast-garden-city-id` (1,109) | gc2- |
| | w9-eagle | place `sell-my-house-fast-eagle-id` (1,122) | eg2- |
| 7 pricing | w9-fsbo | guide `selling-a-house-by-owner-in-idaho` (915) | fs2- |
| | w9-home-value | NEW guide `how-to-estimate-a-house-value-in-idaho` | hv- |
| | w9-offer-calc | decision `how-we-calculate-an-offer` (1,074) | oc- |
| 8 new pages | w9-fire-sell | NEW sell `sell-fire-damaged-house-idaho` | fsl- |
| | w9-closing-costs | NEW guide `seller-closing-costs-in-idaho` | scc- |

The per-agent prompt names the uncovered ground to research. Treat it as a starting list. Drop anything you cannot source.
