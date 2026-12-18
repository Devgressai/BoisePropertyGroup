import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/meta";
import NextSteps from "@/components/NextSteps";
import TopicList from "@/components/TopicList";
import PageSchema from "@/components/seo/PageSchema";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import FinalCTA from "@/components/FinalCTA";
import Link from "next/link";
import { OFFER_RATES } from "@/lib/offer-math";

const LINK = "underline decoration-[var(--bpg-accent)] underline-offset-4";

const TITLE = "How Selling Your House for Cash Works in Boise, Idaho";
const DESCRIPTION =
  "Address to closing in four steps: we price your Boise house, show the arithmetic, buy with our own capital and close at a local title company on your date.";

export const metadata: Metadata = pageMetadata({ path: "/how-it-works", title: TITLE, description: DESCRIPTION });

const STEPS: { n: string; t: string; d: React.ReactNode[] }[] = [
  {
    n: "01",
    t: "You give us the address",
    d: [
      "You send the address, then a name and a phone number, and we reply within 24 hours. Before we ask anything more, we pull the parcel record, the assessed value and its history, comparable sales, and what the property is: zoning, lot, structure, and whether it sits in a mapped floodplain or an overlay.",
      <>
        The parcel record, assessed value, zoning and floodplain maps are public. Sale prices are
        not, because an Idaho deed does not have to state the price. That is why{" "}
        <Link href="/guides/how-to-estimate-a-house-value-in-idaho" className={LINK}>estimating a house&rsquo;s value in Idaho</Link>{" "}
        takes more than a records search. We would rather do that work than make you describe the property.
      </>,
    ],
  },
  {
    n: "02",
    t: "We work out a number",
    d: [
      <>
        The number comes from the four lines set out on{" "}
        <Link href="/how-we-calculate-an-offer" className={LINK}>how we calculate an offer</Link>. Our
        margin in that method is {+(OFFER_RATES.margin * 100).toFixed(2)}% of the value after the work.
      </>,
      "For income property, the number rests on the rent roll, the vacancy and the operating expenses as they are, rather than what a pro forma claims.",
    ],
  },
  {
    n: "03",
    t: "You decide",
    d: [
      <>
        Asking for a number carries no obligation, and neither does hearing it. Take it to family or
        an agent, and set it against{" "}
        <Link href="/cash-offer-vs-listing-idaho" className={LINK}>what listing would net</Link>. Saying
        no costs you nothing.
      </>,
      <>
        Checking any buyer before you sign is sensible. The questions to ask are in{" "}
        <Link href="/how-to-check-a-cash-buyer-in-idaho" className={LINK}>how to check a cash buyer in Idaho</Link>.
      </>,
    ],
  },
  {
    n: "04",
    t: "You choose the date, and we close",
    d: [
      "If you accept, we sign a purchase agreement and open escrow with a local title company. We tell you which title company before you sign, and we deposit earnest money of 1 to 3 percent of the price with it. We fund the purchase with our own capital, so there is no buyer's mortgage to approve.",
      "We pay all the closing costs, and we never ask you for money before closing.",
      "Timing is yours: a fast close where speed is the point, or months where it is not. A three-week close is realistic when you want one. We buy in any condition, so there is no repair list to work through before closing day.",
      <>
        The title company runs the closing itself. The steps it takes are in{" "}
        <Link href="/guides/how-a-property-sale-closes-in-idaho" className={LINK}>how a property sale closes in Idaho</Link>.
      </>,
    ],
  },
];

export default function HowItWorks() {
  return (
    <>
      <Navbar />
      <main id="main" className="pb-20 lg:pb-0">
        <header className="glow border-b border-[var(--bpg-border)] py-16 sm:py-20">
          <div className="wrap">
            <p className="eyebrow text-[var(--bpg-warm)]">Process</p>
            <h1 className="display-xl mt-4 max-w-[18ch] text-[var(--bpg-ink)]">How selling your house to us works</h1>
            <p className="lede mt-6 max-w-[44rem] text-[var(--bpg-muted)]">
              You send the address, we send a number, you decide, and a local title company closes on
              the date you pick. A three-week close is realistic.
            </p>
          </div>
        </header>

        <div className="wrap py-16 sm:py-20">
          <ol>
            {STEPS.map((s) => (
              <li key={s.n} className="grid gap-x-10 gap-y-2 border-t border-[var(--bpg-border)] py-10 last:border-b md:grid-cols-[5rem_1fr]">
                <span className="serif text-[2.2rem] leading-none text-[var(--bpg-accent)]" aria-hidden="true">{s.n}</span>
                <div className="max-w-[46rem]">
                  <h2 className="display-md text-[var(--bpg-ink)]">{s.t}</h2>
                  <div className="mt-4 space-y-4 text-[1.05rem] leading-[1.75] text-[#28372F]">
                    {s.d.map((p, i) => <p key={i}>{p}</p>)}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <TopicList kind="decision" heading="Before you decide" lede="The method from step 02 and the comparison from step 03." />
        <NextSteps path="/how-it-works" />
        <FinalCTA />
      </main>
      <Footer />
      <MobileCTA />
      <PageSchema path="/how-it-works" name={TITLE} description={DESCRIPTION} type="WebPage" />
    </>
  );
}
