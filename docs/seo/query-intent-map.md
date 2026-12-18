# Query → Canonical Route Map

**Refreshed 2026-12-17** against the 71 live routes (strategy review, `boise-property-strategy/01` §3 and `02` §7; that folder is local only). The 2026-09 version named six routes that were never built, and it still routed "stop foreclosure" to a sales page. This version replaces it.

**Status: no search-volume data.** Demand evidence is GSC impressions only, and about 23% of those come from a rank tracker (upkeep checkup 2026-12-15). Nothing here carries a volume figure.

## Doctrine

1. **One page owns one intent.** Synonymous phrasings map to the same page; they do not each get a URL.
2. **Guide = law, sell page = sale mechanics, place page = city-only facts.** No topic is covered on two pages. A sell page summarises the law in ≤2 sentences and links down to its guide.
3. **A situation with a city modifier belongs to the situation page** ("sell probate house boise" → `/sell-probate-house-idaho`). Place pages list situations and link to them; they never target them. *(This replaces the 2026-09 doctrine "a city page and a city+situation page are the same intent", which predates the ownership rule.)*
4. **No combo, neighbourhood or city×situation pages.** On a sibling site in the same metro, 110 such pages earned 0 clicks while guides earned 208 (28 days to 2026-08-31). A sub-area modifier goes inside an existing page, and only once GSC shows it.
5. **A page with no owner row is not a page.** If no row below maps to it, it does not get built.
6. **Banned as target phrases:** anything the claims gate bans as a promise (`tests/topics.test.ts`), e.g. "stop foreclosure", "no fees", "we pay closing costs". Such a phrasing may appear only as the subject of a guide ("how foreclosure can be stopped"), never as a BOFU promise.

## Ownership table

| # | Intent | Representative phrasings | Owner | Supporting (link, never target) |
|---|---|---|---|---|
| R1 | City cash sale | sell my house fast {city} · sell house fast {city} idaho | that city's place page (`/sell-my-house-fast-{boise,meridian,eagle,kuna,star,garden-city}-id`) | home, county page, guides' "Where this applies" links |
| R2 | Brand / "we buy houses" | we buy houses (for cash) boise · cash home buyers boise · boise property group | **home** `/` (locked 2026-12-01) | Boise page |
| R3 | County / region | … ada county · … treasure valley | `/sell-my-house-fast-ada-county` | home |
| R4 | As-is / repairs | sell house as is idaho · no repairs · fixer upper · needs major repairs | `/sell-house-as-is-idaho` | place pages may say "as-is" in descriptions, never in title or H1 |
| R5 | Inherited (estate settled or title passed) | sell inherited house idaho · inherited property boise | `/sell-inherited-house-idaho` | `/guides/selling-an-inherited-house-in-idaho` (law) |
| R6 | Probate (estate open) | selling house in probate idaho · probate real estate ada county | `/sell-probate-house-idaho` | `/guides/selling-a-house-in-probate-in-idaho` |
| R7 | Behind on payments | sell before foreclosure boise · behind on mortgage | `/sell-house-before-foreclosure-idaho` | `/guides/idaho-foreclosure-timeline`, `/guides/how-to-avoid-foreclosure-in-idaho` (owns "avoid/stop foreclosure" as a question) |
| R8 | Delinquent property tax | sell house delinquent taxes ada county | `/sell-house-delinquent-property-taxes-idaho` | `/guides/idaho-foreclosure-vs-property-tax-delinquency`, `/guides/idaho-property-taxes-when-you-sell` |
| R9 | Liens / judgments | sell house with liens idaho | `/sell-house-with-liens-idaho` | `/guides/liens-and-judgments-when-selling-in-idaho` |
| R10 | Divorce | sell house during divorce idaho | `/sell-house-divorce-idaho` | `/guides/selling-a-house-during-a-divorce-in-idaho` |
| R11 | Tenants, 1–4 units | sell rental with tenants · sell duplex/triplex/fourplex | `/sell-rental-property-idaho` | `/guides/selling-a-rental-with-tenants-in-idaho` |
| R12 | 5+ units | sell apartment building boise · sell multifamily property | `/commercial/multifamily` | `/sell-rental-property-idaho` states the 4/5 break |
| R13 | Office / industrial / flex / yard | sell industrial property ada county · sell office building boise | `/commercial/industrial`, `/commercial` (hub) | `/commercial/commercial-districts`, `/commercial/how-value-is-determined` |
| R14 | Land, acreage, lots, access/easement/irrigation problems, commercial land | sell land idaho · sell acreage · sell infill lot · landlocked | `/sell-land-idaho` | `/guides/selling-land-or-acreage-in-ada-county`, well/septic and flood guides |
| R15 | Manufactured home on its land | sell manufactured home idaho · sell mobile home on land | `/sell-manufactured-home-idaho` | `/guides/selling-a-manufactured-home-in-idaho` (titled as the law question, keep it so) |
| R16 | Vacant | sell vacant house boise | `/sell-vacant-house-idaho` | property-tax and utilities guides |
| R17 | Code violations / unpermitted work | sell house with code violations | `/sell-house-code-violations-idaho` | `/guides/selling-a-house-with-unpermitted-work-in-ada-county` |
| R18 | Fire damage | sell fire damaged house idaho | `/sell-fire-damaged-house-idaho` | `/guides/selling-a-fire-damaged-house-in-ada-county` (informational title, Wave 9) |
| R19 | Cash vs listing | cash offer vs listing · is a cash offer worth it | `/cash-offer-vs-listing-idaho` | `/guides/seller-closing-costs-in-idaho` owns the line items |
| R20 | How offers are calculated | how do cash buyers calculate offers · 70% rule | `/how-we-calculate-an-offer` | home OfferMath |
| R21 | What is my house worth | how to estimate house value idaho | `/guides/how-to-estimate-a-house-value-in-idaho` | — |
| R22 | Vetting a buyer | is this cash buyer legit · wholesaler idaho | `/how-to-check-a-cash-buyer-in-idaho` | `/guides/foreclosure-rescue-scams-in-idaho` |
| R23 | Idaho law questions (how / who must sign / timeline / is it legal) | e.g. idaho foreclosure timeline · who gets the deposit when a rental sells | the guide that owns the topic (`/guides/*`, 35 live) | its sell page, via the guide's handoff |

**Folded, never build:** `/sell-acreage-idaho`, `/sell-buildable-lot-idaho`, `/sell-difficult-property-idaho` (→ R14); `/sell-house-major-repairs-idaho` (→ R4); `/avoid-foreclosure-idaho` (→ R7 and its guide). The 2026-09 slug `/sell-house-probate-idaho` was built as `/sell-probate-house-idaho`.

## Known overlaps (watch, do not pre-empt)

| Pages | Issue | Act when |
|---|---|---|
| `/` vs Boise page on "we buy houses boise" | R2 gives it to home | Only if GSC on 2027-01-12 shows the two URLs alternating; then change the Boise **description**, not its title or H1 |
| Inherited guide vs inherited sell page | Nearest titles on the site | Only if both rank for one query on 2027-01-12; then retitle the guide to the legal state |
| Probate/divorce queries landing on the foreclosure sell page | Recrawl lag first (Google's copies are from November) | Re-check after the 2026-12-29 recrawl; if it persists, print evidence quotes only on the owning page |
| Code-violation and vacant sell descriptions | They promise the guides' content | Rewrite the descriptions on or after 2027-01-13 (sell pages frozen) |
| City facts in the utilities and flood guides | Breaks guide = law | After 2027-01-12 |

## Open questions

1. Is the rank tracker the owner's? If not, every impression-based demand read is weaker than it looks.
2. Does the business buy manufactured homes on leased lots (home only)? If yes, R15 needs a section; if no, keep "on its land".
3. Does the business buy industrial yard ground with no building? If yes, R13 gets a sourced section on `/commercial/industrial`.
4. Canyon County (including the Canyon part of Star) stays out of scope until the owner says otherwise.
