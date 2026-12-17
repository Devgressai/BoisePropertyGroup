import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/meta";
import NextSteps from "@/components/NextSteps";
import PageSchema from "@/components/seo/PageSchema";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import FinalCTA from "@/components/FinalCTA";
import { site, hasLegalEntity, hasPhone } from "@/data/site";

const TITLE = "About Boise Property Group: Ada County Home Buyers";
const DESCRIPTION =
  "Boise Property Group buys houses in Ada County with its own capital, in any condition, closing through a local title company on the date you choose.";

export const metadata: Metadata = pageMetadata({ path: "/about", title: TITLE, description: DESCRIPTION });

/**
 * HONESTY CONSTRAINT ON THIS PAGE.
 *
 * No track record, no assets under management, no fund, no years in business,
 * no transaction count, no team bios. None of it exists yet and none may be
 * implied. What CAN be said is what we buy, how we underwrite, and why this
 * market — all of which is either policy or sourced evidence.
 */
export default function About() {
  return (
    <>
      <Navbar />
      <main id="main" className="pb-20 lg:pb-0">
        <header className="glow border-b border-[var(--bpg-border)] py-16 sm:py-20">
          <div className="wrap">
            <p className="eyebrow text-[var(--bpg-warm)]">About</p>
            <h1 className="display-xl mt-4 max-w-[18ch] text-[var(--bpg-ink)]">
              A direct property buyer in Ada County.
            </h1>
          </div>
        </header>

        <div className="wrap py-16 sm:py-20">
          <div className="border-b border-[var(--bpg-border)]">
            <section className="grid gap-x-12 gap-y-4 border-t border-[var(--bpg-border)] py-10 md:grid-cols-[15rem_1fr]">
              <h2 className="display-md text-[var(--bpg-ink)]">What we are</h2>
              <div className="max-w-[44rem] space-y-4 text-[1.05rem] leading-[1.75] text-[#28372F]">
                <p className="leading-relaxed">
                  We buy property directly in Ada County and the Treasure Valley: houses and small
                  rentals, multifamily of five units and up, office and industrial, and land with
                  access, easement or floodplain questions. We use our own capital.
                </p>
                <p className="leading-relaxed">
                  For a seller that means an offer that closes on a date you choose, through a local
                  title company, with the house in whatever condition it is in. A three-week close is
                  realistic when you want one. For a broker it means a buyer who will look at a
                  building that does not show well.
                </p>
              </div>
            </section>

            <section className="grid gap-x-12 gap-y-4 border-t border-[var(--bpg-border)] py-10 md:grid-cols-[15rem_1fr]">
              <h2 className="display-md text-[var(--bpg-ink)]">Why Ada County</h2>
              <div className="max-w-[44rem] space-y-4 text-[1.05rem] leading-[1.75] text-[#28372F]">
                <p className="leading-relaxed">
                  Because the county is several property markets inside one assessor&rsquo;s
                  jurisdiction: Star grew 61.4% between the 2020 census and the 2024 estimate, while
                  Boise grew 1.0%. The detail, city by city, is on{" "}
                  <Link href="/sell-my-house-fast-ada-county" className="underline decoration-[var(--bpg-border-strong)] underline-offset-4">selling a house in Ada County</Link>.
                </p>
              </div>
            </section>

            <section className="grid gap-x-12 gap-y-4 border-t border-[var(--bpg-border)] py-10 md:grid-cols-[15rem_1fr]">
              <h2 className="display-md text-[var(--bpg-ink)]">How we work</h2>
              <div className="max-w-[44rem] space-y-4 text-[1.05rem] leading-[1.75] text-[#28372F]">
                <p className="leading-relaxed">
                  Every figure about Idaho law or Ada County names its source, and each one was
                  checked against a stored copy of the source page rather than remembered. Example
                  figures are labelled as examples. Where the evidence is thin or disputed, the page
                  says so or does not make the claim.
                </p>
                <p className="leading-relaxed">
                  We price property the same way. The four numbers behind an offer are on{" "}
                  <Link href="/how-we-calculate-an-offer" className="underline decoration-[var(--bpg-border-strong)] underline-offset-4">how we calculate an offer</Link>.{" "}
                  <Link href="/guides" className="underline decoration-[var(--bpg-border-strong)] underline-offset-4">The guides</Link>{" "}
                  set out what Idaho law says about probate sales, foreclosure timelines and selling
                  with tenants.
                </p>
              </div>
            </section>

            <section className="grid gap-x-12 gap-y-4 border-t border-[var(--bpg-border)] py-10 md:grid-cols-[15rem_1fr]">
              <h2 className="display-md text-[var(--bpg-ink)]">What we will not claim</h2>
              <div className="max-w-[44rem] space-y-4 text-[1.05rem] leading-[1.75] text-[#28372F]">
                <p className="leading-relaxed">
                  We will not claim transactions we have not closed, reviews nobody wrote, or awards
                  nobody gave us. We would rather show you the arithmetic than manufacture a track
                  record.
                </p>
                <p className="leading-relaxed">
                  {hasLegalEntity
                    ? `${site.name} is a trade name of ${site.legalEntity}. We buy`
                    : `${site.name} buys`}{" "}
                  in Ada County and, selectively, wider across the Treasure Valley, and we are
                  buying now.
                </p>
              </div>
            </section>

            <section className="grid gap-x-12 gap-y-4 border-t border-[var(--bpg-border)] py-10 md:grid-cols-[15rem_1fr]">
              <h2 className="display-md text-[var(--bpg-ink)]">Reaching us</h2>
              <div className="max-w-[44rem] space-y-4 text-[1.05rem] leading-[1.75] text-[#28372F]">
                {hasPhone && (
                  <p className="leading-relaxed">
                    Call or text{" "}
                    <a href={site.phoneHref} className="font-semibold text-[var(--bpg-ink)]">{site.phone}</a>.
                  </p>
                )}
                <p className="leading-relaxed">
                  The offer form on this site comes to our own inbox. We do
                  not pass enquiries to other buyers or to marketing companies; the{" "}
                  <a href="/privacy-policy">privacy policy</a> sets out exactly what is collected and which services carry it.
                </p>
                <p className="leading-relaxed">
                  Checking a buyer before you sign anything is sensible, and Idaho gives you the
                  tools: see <a href="/how-to-check-a-cash-buyer-in-idaho">how to check a cash buyer in Idaho</a>.
                </p>
                <p className="leading-relaxed">
                  Ask and we will send you a proof-of-funds letter before you sign anything.
                </p>
              </div>
            </section>
          </div>
        </div>
        <NextSteps path="/about" />
        <FinalCTA />
      </main>
      <Footer />
      <MobileCTA />
      <PageSchema path="/about" name={TITLE} description={DESCRIPTION} type="AboutPage" />
    </>
  );
}
