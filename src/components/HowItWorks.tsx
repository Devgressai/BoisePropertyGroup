import Image from "next/image";
import Link from "next/link";

/**
 * The process in four steps. The long version lives on /how-it-works.
 *
 * Time labels are deliberately conditional. The owner has confirmed the seller
 * picks the date and that three weeks is realistic; no response-time or
 * same-day promise has been confirmed, so none appears here.
 */
const STEPS = [
  { t: "You send the address", d: "Then a name and a phone number. That is all we ask to start." },
  { t: "We send a number", d: "It comes from four lines: the value after the work, the cost of the work, the holding costs and our margin." },
  { t: "You decide", d: "No obligation. Take it to family, get a second opinion, compare it with listing." },
  { t: "A local title company closes it", d: "It closes on the date you pick. Three weeks is realistic." },
];

export default function HowItWorks() {
  return (
    <section className="section bg-[var(--bpg-sand)]" aria-labelledby="how-it-works">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        {/* Illustrative photograph (generated, 2026-12-16; see Hero.tsx). No caption. */}
        <div className="photo relative aspect-[4/3] shadow-[var(--bpg-shadow-lift)] lg:aspect-[5/6]">
          <Image
            src="/images/home/people-kitchen.webp"
            alt="Two people at a kitchen table looking over paperwork together and smiling"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-[58%_center]"
          />
        </div>

        <div>
          <div className="section-head">
            <p className="eyebrow text-[var(--bpg-warm)]">The process</p>
            <h2 id="how-it-works" className="display-lg mt-4 text-[var(--bpg-ink)]">
              Four steps, from the address to the money.
            </h2>
          </div>

          <ol className="mt-8">
            {STEPS.map((s, i) => (
              <li key={s.t} className="grid grid-cols-[2.75rem_1fr] gap-x-4 border-t border-[var(--bpg-border)] py-5 last:border-b">
                <span
                  aria-hidden="true"
                  className="serif flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bpg-primary)] text-[1.05rem] font-extrabold leading-none text-white"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="serif text-[1.2rem] font-semibold leading-snug text-[var(--bpg-ink)]">{s.t}</h3>
                  <p className="mt-1.5 leading-relaxed text-[var(--bpg-muted)]">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#offer" className="btn btn-primary">
              Start with the address <span aria-hidden="true">→</span>
            </a>
            <Link href="/how-it-works" className="text-sm font-semibold text-[var(--bpg-ink)] underline decoration-[var(--bpg-accent)] underline-offset-4">
              The full process, step by step
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
