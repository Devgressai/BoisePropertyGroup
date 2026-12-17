import Image from "next/image";
import OfferForm from "./OfferForm";
import { site, hasPhone } from "@/data/site";
import type { LeadContext } from "@/lib/lead";

/**
 * The closing band is deep green: the one dark surface on the page besides
 * the calculator and the footer, with the address bar on it.
 *
 * It has no id="offer" of its own when the page already carries one higher up
 * (the homepage hero, /contact) — two would make the navbar button a coin toss.
 *
 * `photo` (homepage only) sets a photograph in the left half. It is
 * illustrative (generated, 2026-12-16; see Hero.tsx): no caption, no names,
 * and never described as people who sold to us.
 */
export default function FinalCTA({
  anchor = true,
  photo = false,
  context = "residential",
}: {
  anchor?: boolean;
  photo?: boolean;
  /** Commercial pages pass "commercial" so the lead is routed and worded as one. */
  context?: LeadContext;
}) {
  const body = (
    <>
      <hr className={`rule-accent ${photo ? "" : "centered"}`} />
      <h2 className="display-lg mt-6 text-[var(--bpg-on-navy)]">Start with the address.</h2>
      <p className="lede mt-5 text-[var(--bpg-on-navy-muted)]">
        We look at the parcel and the property, then come back with a number and the working
        behind it. No obligation. If listing would net you more, we will say so.
      </p>
      <div data-offer-form className={`mt-9 max-w-[36rem] text-left ${photo ? "" : "mx-auto"}`}>
        <OfferForm bar dark context={context} />
      </div>
      {hasPhone && (
        <p className="mt-8 text-[1.05rem] text-[var(--bpg-on-navy-muted)]">
          Rather talk it through?{" "}
          <a href={site.phoneHref} className="font-semibold text-[var(--bpg-brass)] no-underline hover:underline">
            Call {site.phone}
          </a>
        </p>
      )}
      <p className={`${hasPhone ? "mt-4" : "mt-8"} text-sm text-[var(--bpg-on-navy-muted)]`}>
        Serving {site.market.cities.join(", ")} and unincorporated {site.market.county}.
      </p>
    </>
  );

  if (photo) {
    return (
      <section id={anchor ? "offer" : undefined} className="glow-close scroll-mt-24">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[260px] sm:min-h-[360px] lg:min-h-[560px]">
            <Image
              src="/images/home/people-moving.webp"
              alt="Two people carrying moving boxes along a front path on a sunny day, laughing"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[62%_30%]"
            />
          </div>
          <div className="px-5 py-16 sm:px-10 sm:py-20 lg:py-24 lg:pl-16 lg:pr-[max(1.25rem,calc((100vw-var(--bpg-maxw))/2+1.25rem))]">
            <div className="max-w-[36rem]">{body}</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={anchor ? "offer" : undefined} className="glow-close scroll-mt-24 py-20 sm:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-[42rem] text-center">{body}</div>
      </div>
    </section>
  );
}
