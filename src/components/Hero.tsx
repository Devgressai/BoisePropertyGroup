import Image from "next/image";
import Link from "next/link";
import OfferForm from "./OfferForm";
import { IconCalendar, IconHouse, IconShield, IconWallet } from "./Icons";
import { site, hasPhone } from "@/data/site";

/**
 * Hero (2026-12-16, green reskin): the copy on white, a photograph beside it.
 *
 * ⚠️ THE PHOTOGRAPH IS ILLUSTRATIVE. It was generated
 * (scripts/design/generate-home-images.mjs) at the owner's request for a
 * happier page with people in it, which reverses the 2026-11-13 rule that the
 * site carries no generated pictures. The people do not exist and the house is
 * not one we bought. So it carries no caption, no names and no place, and the
 * alt text only says what is in the frame. Never caption it as sellers, as
 * staff, as a purchase or as a Boise street. A real photograph from the owner
 * replaces it the day one exists.
 *
 * ⚠️ THE FACT STRIP IS OWNER-CONFIRMED FACTS, NOT MARKETING.
 * Own capital, closing through a local title company, the seller choosing the
 * date and any condition were each confirmed by the owner (2026-09-13) as true
 * and publishable. Nothing may join them that has not cleared the same bar,
 * in particular nothing about volume, speed records or past sellers, of which
 * this business has no publishable record.
 */
const FACTS = [
  { q: "Whose money is it?", t: "Our own capital", d: "No lender to wait on", Icon: IconWallet },
  { q: "Who holds it?", t: "A local title company", d: "Neutral escrow, not us", Icon: IconShield },
  { q: "Who sets the date?", t: "You do", d: "Three weeks is realistic, or take three months", Icon: IconCalendar },
  { q: "What condition?", t: "Any", d: "Sold as it stands", Icon: IconHouse },
];

const PHOTO = "/images/home/hero-couple.webp";
const PHOTO_ALT = "A smiling couple standing on the front lawn of a single-story house on a sunny day";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      {/* Wide screens: the photograph fills the right of the band and fades into
          the white copy column. Decorative here; the stacked layout below
          carries the alt text once. `sizes` is wider than the box on purpose:
          object-cover enlarges the picture to the band's height, so a file
          sized to the box arrives soft. */}
      <div aria-hidden="true" className="hero-photo-mask absolute inset-y-0 right-0 -z-10 hidden w-[66%] xl:block">
        <Image src={PHOTO} alt="" fill priority sizes="(min-width: 1280px) 120vw, 1px" className="object-cover object-[72%_42%]" />
      </div>

      <div className="wrap pt-10 sm:pt-14 xl:pt-20">
        <div className="max-w-[40rem] xl:max-w-[37rem]">
          <p className="eyebrow text-[var(--bpg-warm)]">Direct property buyer &middot; Boise, Idaho</p>
          <h1 className="display-xl mt-5 text-[var(--bpg-ink)] [text-wrap:balance]">
            We buy houses for cash in{" "}
            <span className="text-[var(--bpg-primary)]">Boise and Ada County.</span>
          </h1>
          <p className="lede mt-6 text-[var(--bpg-muted)]">
            Houses, land, small rentals, multifamily and commercial property, bought as-is with our
            own capital. The method behind our offers is published, so you can check the arithmetic.
          </p>

          <div id="offer" data-offer-form className="mt-8 scroll-mt-28">
            <OfferForm bar />
          </div>

          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[var(--bpg-accent-ink)]">
            {hasPhone && (
              <a href={site.phoneHref} className="no-underline hover:underline">
                Or call {site.phone}
              </a>
            )}
            <Link href="#offer-math" className="no-underline hover:underline">
              See how an offer is calculated <span aria-hidden="true">↓</span>
            </Link>
          </p>
        </div>

        {/* Below xl the photograph sits under the copy. */}
        <div className="photo relative mt-10 aspect-[4/3] shadow-[var(--bpg-shadow)] sm:aspect-[16/9] xl:hidden">
          <Image src={PHOTO} alt={PHOTO_ALT} fill sizes="(min-width: 1280px) 1px, 100vw" className="object-cover object-[76%_40%]" />
        </div>

        <dl className="relative mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--bpg-radius)] border border-[var(--bpg-border)] bg-[var(--bpg-border)] shadow-[var(--bpg-shadow-lift)] lg:grid-cols-4 xl:mt-14">
          {FACTS.map((f) => (
            <div key={f.t} className="flex items-start gap-3.5 bg-white px-4 py-5 sm:px-6 sm:py-6">
              <span className="chip hidden bg-[var(--bpg-tint)] text-[var(--bpg-primary)] sm:inline-flex">
                <f.Icon />
              </span>
              <div>
                <dt>
                  <span className="eyebrow block !text-[0.66rem] text-[var(--bpg-warm)]">{f.q}</span>
                  <span className="serif mt-1 block text-[1.15rem] font-extrabold leading-snug text-[var(--bpg-ink)]">{f.t}</span>
                </dt>
                <dd className="mt-0.5 text-[0.86rem] leading-snug text-[var(--bpg-muted)]">{f.d}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
      <div className="h-10 xl:h-14" />
    </section>
  );
}
