import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import FinalCTA from "@/components/FinalCTA";
import OfferMath from "@/components/OfferMath";
import NextSteps from "@/components/NextSteps";
import EvidenceAppendix from "@/components/seo/EvidenceAppendix";
import Inline from "@/lib/content/Inline";
import OfferForm from "@/components/OfferForm";
import ArticleBody, { LinkList } from "@/components/seo/ArticleBody";
import { NOT_ADVICE, type TopicPage } from "@/data/topic-pages";
import { guideBySlug } from "@/data/guides";
import { guideContentFor } from "@/data/guide-content";
import { citedClaims } from "@/lib/seo/topicIndexation";
import { publishedPlaces, publishedTopics } from "@/lib/seo/registry";

/**
 * Template for BOFU situation pages and MOFU decision pages. Same skeleton as a
 * guide — answer-first intro, sourced sections, evidence appendix — with the
 * offer form high on situation pages, where the reader has come to sell.
 */
export default function TopicPageView({ page }: { page: TopicPage }) {
  const guides = page.guides
    .map(guideBySlug)
    .filter((g): g is NonNullable<typeof g> => !!g && !!guideContentFor(g.slug));
  const places = page.kind === "situation" ? publishedPlaces() : [];
  /** Sibling selling pages, and the pages that help a seller decide. */
  const situations = publishedTopics("situation").filter((t) => t.slug !== page.slug);
  const decisions = publishedTopics("decision").filter((t) => t.slug !== page.slug);
  const parent = page.kind === "situation" ? { href: "/what-we-buy", label: "What we buy" } : { href: "/how-it-works", label: "How it works" };
  const fmt = (d: string) =>
    new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

  return (
    <>
      <Navbar />
      <main id="main" className="pb-20 lg:pb-0">
        <header className="glow border-b border-[var(--bpg-border)] py-16 sm:py-20">
          <div className="wrap">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[var(--bpg-muted)]">
              <Link href="/" className="no-underline hover:text-[var(--bpg-ink)]">Home</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link href={parent.href} className="no-underline hover:text-[var(--bpg-ink)]">{parent.label}</Link>
            </nav>
            <p className="eyebrow text-[var(--bpg-warm)]">{page.eyebrow}</p>
            <h1 className="display-xl mt-4 max-w-[20ch] text-[var(--bpg-ink)]">{page.h1}</h1>
            <p className="mt-5 text-sm text-[var(--bpg-muted)]">
              Updated <time dateTime={page.updated}>{fmt(page.updated)}</time>
            </p>
            <div className="mt-7 max-w-[44rem] space-y-4">
              {page.intro.map((p, i) => (
                <p key={p.slice(0, 40)} className={i === 0 ? "lede text-[var(--bpg-ink)]" : "text-sm leading-relaxed text-[var(--bpg-muted)]"}>
                  <Inline text={p} />
                </p>
              ))}
              <p className="text-sm leading-relaxed text-[var(--bpg-muted)]">{NOT_ADVICE}</p>
            </div>
            {page.kind === "situation" && (
              <>
                {/* The address bar sits in the hero, as on the place pages: on a
                    1,300-word page the full form is several screens down. */}
                <div data-offer-form className="mt-9 max-w-[34rem]">
                  <OfferForm bar />
                </div>
                <p className="mt-4 text-sm text-[var(--bpg-muted)]">
                  <Link href="/how-we-calculate-an-offer" className="underline underline-offset-4 hover:text-[var(--bpg-ink)]">How we price an offer</Link>
                </p>
              </>
            )}
          </div>
        </header>

        <ArticleBody sections={page.sections}>
          <div className="mt-16 space-y-10 border-t-2 border-[var(--bpg-ink)] pt-8">
              <LinkList heading="The law in full" cols={1} items={guides.map((g) => ({ href: `/guides/${g.slug}`, label: g.h1 }))} />
              <LinkList heading="Where we buy" cols={3} items={places.map((p) => ({ href: `/${p.slug}`, label: p.name }))} />
              <LinkList heading={page.kind === "situation" ? "Other situations" : "Selling in a particular situation"} cols={2} items={situations.map((t) => ({ href: `/${t.slug}`, label: t.h1 }))} />
              <LinkList heading="Before you decide" cols={1} items={decisions.map((t) => ({ href: `/${t.slug}`, label: t.h1 }))} />
          </div>
        </ArticleBody>

        {page.tool === "offer-math" && <div className="no-count"><OfferMath compact={page.slug !== "how-we-calculate-an-offer"} /></div>}
        <EvidenceAppendix claims={citedClaims(page)} />
        <NextSteps path={`/${page.slug}`} />
        <FinalCTA />
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
