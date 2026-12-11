# w9-fsbo: deepen `selling-a-house-by-owner-in-idaho` (prefix fs2-)

Body words: 915 before, 1,013 added in 4 sections (about 1,928 after). `existingSectionEdit` in
additions.json carries a one-sentence link from the existing pricing section to the new value guide
(w9-home-value). apply-additions.py cannot place it; the merger appends it by hand. It is not counted.
The pricing section itself is NOT expanded, per the brief.

## Ownership split (three pages, one agent)
- This page: selling without an agent (who may help, the contract, fair housing, wire fraud).
- `how-to-estimate-a-house-value-in-idaho` (new): estimating value. This page links to it only.
- `how-we-calculate-an-offer`: what goes into our offer.

## Sources fetched (all cached under data/idaho/raw/cache/)
Idaho Code 54-2083, 54-2084, 54-2085, 54-2086, 9-505, 67-5909, 67-5910 (no future-dated versions on
any page); 42 U.S.C. 3603 and 3604 (govinfo, USCODE-2024); FBI IC3 PSA I-071218-PSA.
Also cached but not cited: 54-2087, 54-2088, 9-503.

## Traps a reviewer should check
1. **Federal owner exemption is narrow.** 3603(b)(1) drops away if any broker/agent sales services are
   used. The page's per-service-help section and the fair housing section therefore pull against each
   other on purpose; the fair housing section states the condition plainly. Never summarise as
   "owners are exempt".
2. **Idaho Human Rights Act has no owner-sale exception.** 67-5909(8) names "an owner or any other
   person engaging in a real estate transaction"; 67-5910(7) limits (8) only for two rental cases;
   67-5910(8) is a religious-institution preference, not an owner exception. The page says "none is
   written for an individual owner selling a house". An attorney should confirm that reading.
   Idaho's protected list for (8) differs from the federal one (no familial status; disability yes,
   age no). The page lists Idaho's separately.
3. **42 U.S.C. 1982** (1866 Act) is not covered. Omitted deliberately; it would need case law to explain.
4. **Who may draft the agreement.** No Idaho statute found that says who may or may not draft a
   purchase agreement for an owner. The page states only 9-505 (writing, subscribed) and 54-2003
   (no license for an owner), and 54-2085 when a brokerage is involved. It does not claim an owner
   may draft one; it sends contract questions to an attorney.
5. **Wire-fraud source is a 2018 alert.** Stated as "a 2018 alert". Statistics omitted. FTC's closing
   scam page (consumer.ftc.gov HELOC article) returned 404 to fetch-source.mjs; the CFPB "mortgage
   closing scams" blog is archived and buyer-facing, so not used.
6. **Idaho Department of Finance escrow page** not fetched: existing claim
   vb-irec-escrow-and-title-regulators already states DOF's jurisdiction, and the page already covers
   earnest money with existing vb-/cl- claims.
7. **Per-service fees.** 54-2086(4) allows a separate fee per service. No fee amounts are sourced or stated.
8. Existing heading "How do you price it when Idaho does not publish sale prices?" is close to the
   phrasing the brief forbids ("Idaho hides sale prices"). Suggested replacement in additions.json.
9. guides.ts entry for this slug still says updated 2026-11-26 and its description does not mention
   fair housing or wire fraud. The merger may want to refresh `updated` to 2026-12-10.

## Could not source / left out
- Boise city fair housing ordinance (would be a city-only rule; not researched, not stated).
- Any statement that IREC forms or a "standard" Idaho purchase agreement exist.
