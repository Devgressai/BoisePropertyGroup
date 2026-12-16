/**
 * Business scope, stated by the owner (2026-09-10), as four property groups.
 *
 * "What the property is" is asked here; "why the owner is selling" is a
 * separate, optional section (Situations). A seller should be able to find
 * their property type without naming a hardship.
 *
 * The unit count is on the page ON PURPOSE. Search treats "sell rental property
 * Boise" as a wholly residential query and "sell apartment building Boise" as a
 * mixed one, so a multifamily line written in landlord-exit language reads as
 * another residential listing and competes with our own house pages. Rent roll
 * and NOI are what mark it as commercial. Do not add "tired of managing
 * tenants", "no repairs, no fees" or equivalent to the multifamily line.
 * See data/commercial/queries/commercial-query-ownership.json.
 *
 * ⚠️ THE FOUR PHOTOGRAPHS ARE ILLUSTRATIVE (generated, 2026-12-16; see
 * Hero.tsx). Each shows a kind of property, not a property we bought and not
 * a place in Ada County. The alt text says only what is in the frame. Do not
 * caption them.
 */
import Image from "next/image";
import Link from "next/link";
import { entryFor } from "@/lib/seo/registry";

const GROUPS = [
  {
    t: "Houses and small rentals",
    lines: ["Any condition, as it stands", "Inherited or in probate", "Rentals up to a fourplex, occupied or vacant"],
    href: "/sell-house-as-is-idaho",
    cta: "Selling a house as-is",
    img: "/images/home/buy-house.webp",
    alt: "A single-story ranch house with a garage and a front lawn",
  },
  {
    t: "Manufactured homes",
    lines: ["On their own land", "Sold as they stand"],
    href: "/sell-manufactured-home-idaho",
    cta: "Selling a manufactured home",
    img: "/images/home/buy-manufactured.webp",
    alt: "A manufactured home on a grassy lot with a gravel driveway",
  },
  {
    t: "Land and lots",
    lines: ["Raw parcels and acreage", "Infill and buildable lots", "Parcels with access, easement or floodplain questions"],
    href: "/sell-land-idaho",
    cta: "Selling land",
    img: "/images/home/buy-land.webp",
    alt: "An open grass field beside a gravel track and a wire fence",
  },
  {
    t: "Multifamily and commercial",
    lines: ["Multifamily, five units and up, priced on rent roll and NOI", "Office buildings", "Industrial, flex and yard space"],
    href: "/commercial",
    cta: "The commercial side",
    img: "/images/home/buy-commercial.webp",
    alt: "A two-story apartment building with exterior stairs and a parking area",
  },
];

export default function WhatWeBuy() {
  return (
    <section className="section bg-[var(--bpg-sand)]" aria-labelledby="what-we-buy">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow text-[var(--bpg-warm)]">What we buy</p>
          <h2 id="what-we-buy" className="display-lg mt-4 text-[var(--bpg-ink)]">
            Four kinds of property, in Ada County.
          </h2>
          <p className="lede mt-5 text-[var(--bpg-muted)]">
            We buy as it stands, so condition does not rule a property out. Not every property
            fits, and we will say so when one does not.
          </p>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GROUPS.map((g) => (
            <li key={g.t} className="card card-lift flex flex-col overflow-hidden">
              <div className="relative aspect-[4/3] bg-[var(--bpg-tint)]">
                <Image
                  src={g.img}
                  alt={g.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="serif text-[1.2rem] font-semibold leading-snug text-[var(--bpg-ink)]">{g.t}</h3>
                <ul className="mt-3 flex-1 space-y-1.5 text-[0.95rem] leading-snug text-[var(--bpg-muted)]">
                  {g.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                {entryFor(g.href) && (
                  <Link
                    href={g.href}
                    className="group mt-3 inline-flex min-h-[44px] items-center gap-2 text-[0.95rem] font-bold text-[var(--bpg-accent-ink)] no-underline"
                  >
                    <span className="group-hover:underline group-hover:underline-offset-4">{g.cta}</span>
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[0.95rem] text-[var(--bpg-muted)]">
          The full criteria are on{" "}
          <Link href="/what-we-buy" className="font-semibold text-[var(--bpg-ink)] underline decoration-[var(--bpg-accent)] underline-offset-4">
            what we buy
          </Link>
          . We buy in Boise, Meridian, Eagle, Kuna, Star, Garden City and unincorporated Ada County.
        </p>
      </div>
    </section>
  );
}
