import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/meta";
import NextSteps from "@/components/NextSteps";
import PageSchema from "@/components/seo/PageSchema";
import { itemListSchema } from "@/lib/seo/schema";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import FinalCTA from "@/components/FinalCTA";
import { guides, GUIDE_GROUPS } from "@/data/guides";

const TITLE = "Idaho Home Selling Guides: Probate, Foreclosure, Taxes";
const DESCRIPTION =
  "Idaho statutes and Ada County rules on probate sales, foreclosure and tax deeds, tenants, disclosure and closing, each quoted from its source and dated.";

const GROUPS = GUIDE_GROUPS;

export const metadata: Metadata = pageMetadata({ path: "/guides", title: TITLE, description: DESCRIPTION });

export default function GuidesHub() {
  return (
    <>
      <Navbar />
      <main id="main" className="pb-20 lg:pb-0">
        <header className="glow border-b border-[var(--bpg-border)] py-16 sm:py-20">
          <div className="wrap">
            <p className="eyebrow text-[var(--bpg-warm)]">Idaho property</p>
            <h1 className="display-xl mt-4 max-w-[14ch] text-[var(--bpg-ink)]">Guides</h1>
            <p className="lede mt-6 max-w-[46rem] text-[var(--bpg-muted)]">
              Each guide quotes the Idaho statute or Ada County source it relies on, with the date we
              checked it. They are grouped by the situation a seller is in, and each group opens with
              what decides which guide in it you need.
            </p>
          </div>
        </header>

        <div className="wrap py-16">
          {GROUPS.map((grp) => {
            const list = guides.filter((g) => grp.clusters.includes(g.cluster));
            if (list.length === 0) return null;
            return (
              <section key={grp.h} aria-labelledby={`g-${grp.id}`} className="mb-14 scroll-mt-28 last:mb-0">
                <h2 id={`g-${grp.id}`} className="eyebrow border-b border-[var(--bpg-ink)] pb-3 text-[var(--bpg-warm)]">{grp.h}</h2>
                <p className="mt-4 max-w-[46rem] leading-relaxed text-[var(--bpg-muted)]">{grp.intro}</p>
                <ol className="grid gap-x-12 md:grid-cols-2">
                  {list.map((g) => (
                    <li key={g.slug} className="border-b border-[var(--bpg-border)]">
                      {/*
                       * Short title only (audit 2026-12-11). Cards used to repeat each guide's
                       * H1 and meta description, so the hub matched every guide's own query
                       * and Google showed it above the FSBO guide for that guide's query.
                       */}
                      <Link href={`/guides/${g.slug}`} className="group block h-full py-5 no-underline">
                        <h3 className="text-[1.15rem] font-semibold leading-snug text-[var(--bpg-ink)] group-hover:underline group-hover:decoration-[var(--bpg-accent)] group-hover:underline-offset-4">{g.title}</h3>
                      </Link>
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}

          <p className="mt-12 max-w-[60ch] text-sm leading-relaxed text-[var(--bpg-muted)]">
            These pages describe Idaho statutes and Ada County procedures and cite their sources.
            They are not legal advice and are not applied to your circumstances.
          </p>
        </div>
        <NextSteps path="/guides" />
        <FinalCTA />
      </main>
      <Footer />
      <MobileCTA />
      <PageSchema
        path="/guides"
        name={TITLE}
        description={DESCRIPTION}
        type="CollectionPage"
        extra={[itemListSchema("/guides", GROUPS.flatMap((grp) => guides.filter((g) => grp.clusters.includes(g.cluster))).map((g) => ({ name: g.h1, href: `/guides/${g.slug}` })))]}
      />
    </>
  );
}
