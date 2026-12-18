import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/meta";
import NextSteps from "@/components/NextSteps";
import PageSchema from "@/components/seo/PageSchema";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import FinalCTA from "@/components/FinalCTA";
import Link from "next/link";
import TopicList from "@/components/TopicList";
import { criteria } from "@/data/criteria";

const TITLE = "What We Buy in Ada County: Houses, Rentals, Land, Commercial";
const DESCRIPTION =
  "What we buy in Boise, Ada County and the Treasure Valley: houses in any condition, rentals, multifamily, office, industrial, and land with problems attached.";

export const metadata: Metadata = pageMetadata({ path: "/what-we-buy", title: TITLE, description: DESCRIPTION });

export default function WhatWeBuyPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="pb-20 lg:pb-0">
        <header className="glow border-b border-[var(--bpg-border)] py-16 sm:py-20">
          <div className="wrap">
            <p className="eyebrow text-[var(--bpg-warm)]">Criteria</p>
            <h1 className="display-xl mt-4 max-w-[16ch] text-[var(--bpg-ink)]">What we buy</h1>
            <p className="lede mt-6 max-w-[44rem] text-[var(--bpg-muted)]">
              Houses in any condition, small rentals, manufactured homes on their own land or a rented
              lot, land of any size, multifamily of five units and up, office, industrial and yards, in
              Ada and Canyon counties. If yours does not fit, we will tell you.
            </p>
          </div>
        </header>

        <div className="wrap py-16">
          <dl className="max-w-[52rem] divide-y divide-[var(--bpg-border)] border-y border-[var(--bpg-border)]">
            {criteria.map((c) => (
              <div key={c.label} className="grid gap-2 py-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
                <dt className="serif text-[1.25rem] font-semibold text-[var(--bpg-ink)]">{c.label}</dt>
                <dd className="leading-relaxed text-[var(--bpg-muted)]">
                  {c.value}
                  {c.href && (
                    <>
                      {" "}
                      <Link href={c.href} className="font-semibold text-[var(--bpg-ink)] underline decoration-[var(--bpg-accent)] underline-offset-4">{c.cta}</Link>.
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <TopicList kind="situation" heading="By situation" lede="Inherited, as-is, tenanted, divorcing, behind on payments, land and manufactured homes. Each page sets out the Idaho rules for that sale." />
        <NextSteps path="/what-we-buy" />
        <FinalCTA />
      </main>
      <Footer />
      <MobileCTA />
      <PageSchema path="/what-we-buy" name={TITLE} description={DESCRIPTION} type="WebPage" />
    </>
  );
}
