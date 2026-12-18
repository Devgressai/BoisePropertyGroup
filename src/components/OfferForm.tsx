"use client";

import AddressInput from "./AddressInput";
import { useEffect, useId, useRef, useState } from "react";
import {
  SITUATIONS,
  TIMELINES,
  CONTACT_PREFS,
  ROLES,
  SITUATION_FROM_PATH,
  EMAIL_RE,
  CONSENT_CONTACT,
  normalizePhone,
  type LeadContext,
} from "@/lib/lead";
import { IconPin } from "./Icons";
import { site, hasPhone } from "@/data/site";

/** A request that has not answered in this long is treated as failed, so the seller is not left watching a spinner. */
const TIMEOUT_MS = 20_000;
const FALLBACK = hasPhone ? ` You can also call ${site.phone}.` : "";
const SEND_FAILED = `That did not send. Nothing was lost: please try again.${FALLBACK}`;
/** Shown on a 429. Retrying would only add to the count, so it points to the phone instead. */
const RATE_LIMITED = hasPhone
  ? `We've had several requests from this connection in the last hour. Please call ${site.phone} and we'll take it from there.`
  : "We've had several requests from this connection in the last hour. Please try again later.";
/** Session key holding the first page of the visit and the linking site's host. */
const ENTRY_KEY = "bpg-entry";

/**
 * Where this visit started, for the lead email. Read once from sessionStorage
 * (set on the first page that renders a form); never a cookie, never sent
 * unless the form is submitted. Disclosed on /privacy-policy.
 */
function readEntry(): { firstPage: string; refHost: string } {
  const none = { firstPage: "", refHost: "" };
  try {
    const saved = window.sessionStorage.getItem(ENTRY_KEY);
    if (saved) return { ...none, ...(JSON.parse(saved) as object) };
    let refHost = "";
    try {
      const h = document.referrer ? new URL(document.referrer).host : "";
      refHost = h && h !== window.location.host ? h : "";
    } catch {
      refHost = "";
    }
    const entry = { firstPage: window.location.pathname, refHost };
    window.sessionStorage.setItem(ENTRY_KEY, JSON.stringify(entry));
    return entry;
  } catch {
    return none;
  }
}

/**
 * Two steps, deliberately.
 *
 * CRO: the first ask is the smallest one that still qualifies a lead — the
 * address. It is SENT on submit, so a seller who stops there is still a lead.
 * Name, contact details and the situation come second, after the seller has
 * committed, and go as a follow-up email carrying the same lead id.
 *
 * `context` exists because the confirmation copy was making a promise that is
 * false on half the site: it said we would look at COMPARABLE SALES, which is
 * how a house is valued and is precisely what the commercial pages explain
 * does NOT happen above four units.
 *
 * Copy rule: only owner-confirmed business facts. Reply within 24 hours is
 * owner-confirmed (2026-12-18).
 *
 * WHAT THE VISITOR IS TOLD (redesign, 2026-11-13). Step 1 sends the address to
 * us, and the line under the field says so before the button is pressed; the
 * privacy policy says the same. Step 2 can go back to correct the address
 * without losing anything typed, and a corrected address reuses the lead id so
 * the two emails stay one enquiry. The thank-you appears only after the server
 * confirms it accepted the details. A request with no street address (land) is
 * accepted as a parcel number and nearest city.
 */
export default function OfferForm({
  context = "residential",
  bare = false,
  stack = false,
  bar = false,
  dark = false,
  note,
}: {
  /** Sits on a navy band: the line under the field uses the on-navy text colour. */
  dark?: boolean;
  /** Hero style: one white address bar with the button inside it. */
  bar?: boolean;
  /** Replaces the line under step 1. */
  note?: string;
  context?: LeadContext;
  /** Sits inside a panel that already draws the card, so it draws none of its own. */
  bare?: boolean;
  /** Narrow column: the address field and the button stack at every width. */
  stack?: boolean;
}) {
  const uid = useId();
  const [address, setAddress] = useState("");
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  /** Which step-2 field the current error belongs to, for aria-invalid. */
  const [badField, setBadField] = useState("");
  const [leadId, setLeadId] = useState("");
  /** The address as last accepted by the server, to tell a correction from a plain Back. */
  const [sentAddress, setSentAddress] = useState("");
  const [page, setPage] = useState("");
  const [entry, setEntry] = useState({ firstPage: "", refHost: "" });
  const [d, setD] = useState({
    name: "",
    phone: "",
    email: "",
    contactPref: "call",
    situation: "",
    timeline: "",
    role: "",
    notes: "",
  });
  const [consentContact, setConsentContact] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const trapRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const path = window.location.pathname;
    setPage(path);
    setEntry(readEntry());
    const pre = SITUATION_FROM_PATH[path];
    if (pre && SITUATIONS[context].some((s) => s.value === pre)) setD((x) => ({ ...x, situation: pre }));
  }, [context]);

  useEffect(() => {
    if (step === 2) nameRef.current?.focus();
    if (step === 3) doneRef.current?.focus();
  }, [step]);

  const set = (k: keyof typeof d) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setD((x) => ({ ...x, [k]: e.target.value }));

  async function post(payload: Record<string, unknown>) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch("/api/offer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, context, page, ...entry, website: trapRef.current?.value ?? "" }),
        signal: ctrl.signal,
      });
      const json = (await res.json().catch(() => ({}))) as { leadId?: string; error?: string };
      // Only messages a person can act on are shown; a 5xx gets the generic line.
      const error = res.status === 400 ? json.error : res.status === 429 ? RATE_LIMITED : undefined;
      return { ok: res.ok, leadId: json.leadId, error };
    } finally {
      clearTimeout(timer);
    }
  }

  async function submitAddress(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (address.trim().length < 4) {
      document.getElementById(`${uid}-address`)?.focus();
      return setError("Please enter the property address, or a parcel number and the nearest city.");
    }
    // Back from step 2 with the address unchanged: nothing new to send.
    if (leadId && address.trim() === sentAddress) return setStep(2);
    setBusy(true);
    setError("");
    try {
      const r = await post({ step: 1, address, leadId });
      if (!r.ok) {
        setError(r.error === RATE_LIMITED ? RATE_LIMITED : SEND_FAILED);
        return;
      }
      setLeadId(r.leadId ?? "");
      setSentAddress(address.trim());
      setStep(2);
    } catch {
      setError(SEND_FAILED);
    } finally {
      setBusy(false);
    }
  }

  async function submitDetails(e: React.FormEvent) {
    e.preventDefault();
    // Same rules as the server (lib/lead.ts), checked here first so the seller
    // gets the message without a round trip.
    if (busy) return;
    const fail = (field: string, msg: string) => {
      setBadField(field);
      setError(msg);
      document.getElementById(`${uid}-${field}`)?.focus();
    };
    if (!d.name.trim()) return fail("name", "Please add your name.");
    if (!d.phone.trim() && !d.email.trim()) return fail("phone", "Please add a phone number or an email address.");
    if (d.phone.trim() && !normalizePhone(d.phone)) return fail("phone", "That phone number doesn't look complete. Use ten digits, or + and the country code.");
    if (d.email && !EMAIL_RE.test(d.email.trim())) return fail("email", "That email address doesn't look right.");
    setBadField("");
    setBusy(true);
    setError("");
    try {
      const r = await post({ step: 2, leadId, address, ...d, consentContact });
      // Only the server's own message is shown. A network failure or timeout
      // surfaces as a raw browser string ("Failed to fetch"), so it gets ours.
      if (!r.ok) {
        setError(typeof r.error === "string" && r.error ? r.error : SEND_FAILED);
        return;
      }
      setStep(3);
    } catch {
      setError(SEND_FAILED);
    } finally {
      setBusy(false);
    }
  }

  const errorLine = error && (
    <p id={`${uid}-err`} role="alert" className={`mt-3 text-sm font-medium ${dark && step === 1 ? "text-[#FFD9D4]" : "text-[#A3261C]"}`}>
      {error}
    </p>
  );

  if (step === 3) {
    const first = d.name.trim().split(/\s+/)[0];
    const how = d.contactPref === "email" ? "by email" : d.contactPref === "text" ? "by text" : "by phone";
    return (
      <div ref={doneRef} tabIndex={-1} className={`${bare ? "" : "card p-6 "}text-left outline-none`} aria-live="polite">
        <p className="text-[1.05rem] font-semibold text-[var(--bpg-ink)]">Thanks{first ? `, ${first}` : ""}. Your request reached us.</p>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--bpg-muted)]">
          {context === "commercial"
            ? "We’ll pull the parcel record and the zoning district, then come back to you " + how + " within 24 hours. If it produces income, we’ll ask for a rent roll and a trailing twelve months."
            : "We’ll look at the parcel record and comparable sales, then come back to you " + how + " within 24 hours. This is a request, not an offer yet, and there is no obligation either way."}
        </p>
        <p className="mt-3 text-sm text-[var(--bpg-muted)]">
          {address}{hasPhone && <> · Questions in the meantime: <a href={site.phoneHref} className="font-semibold text-[var(--bpg-ink)]">{site.phone}</a></>}
        </p>
      </div>
    );
  }

  if (step === 2) {
    const lab = "mb-1.5 block text-sm font-medium text-[var(--bpg-ink)]";
    return (
      <form onSubmit={submitDetails} noValidate className={`${bare ? "" : "card p-6 "}text-left`} aria-labelledby={`${uid}-h`}>
        <p id={`${uid}-h`} className="text-[1.05rem] font-semibold text-[var(--bpg-ink)]">
          Got it. We have the address.
        </p>
        <p className="mt-1 text-[0.95rem] text-[var(--bpg-muted)]">
          Where should we send the number? A few details help us get it right the first time.
        </p>
        <p className="mt-2 flex items-baseline gap-3 text-sm text-[var(--bpg-muted)]">
          <span className="min-w-0 truncate" title={address}>{address}</span>
          <button
            type="button"
            onClick={() => { setError(""); setStep(1); }}
            className="-my-3 min-h-[44px] flex-none font-semibold text-[var(--bpg-accent-ink)] underline underline-offset-2"
          >
            Change
          </button>
        </p>
        <p className="mt-1 text-xs text-[var(--bpg-muted)]">Step 2 of 2. Your name, and a phone number or email, are required; the call and text box and everything else are optional.</p>

        <div className="mt-5 grid gap-4">
          <div>
            <label htmlFor={`${uid}-name`} className={lab}>Your name</label>
            <input ref={nameRef} id={`${uid}-name`} className="field" autoComplete="name" value={d.name} onChange={set("name")} required aria-required="true" aria-invalid={badField === "name" || undefined} aria-describedby={badField === "name" ? `${uid}-err` : undefined} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${uid}-phone`} className={lab}>
                Phone <span className="font-normal text-[var(--bpg-muted)]">(or email)</span>
              </label>
              <input id={`${uid}-phone`} className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="Outside the US? Start with +" value={d.phone} onChange={set("phone")} aria-invalid={badField === "phone" || undefined} aria-describedby={badField === "phone" ? `${uid}-err` : undefined} />
            </div>
            <div>
              <label htmlFor={`${uid}-email`} className={lab}>
                Email <span className="font-normal text-[var(--bpg-muted)]">(or phone)</span>
              </label>
              <input id={`${uid}-email`} className="field" type="email" inputMode="email" autoComplete="email" value={d.email} onChange={set("email")} aria-invalid={badField === "email" || undefined} aria-describedby={badField === "email" ? `${uid}-err` : undefined} />
            </div>
          </div>

          <fieldset>
            <legend className={lab}>Best way to reach you</legend>
            <div className="flex flex-wrap gap-2">
              {CONTACT_PREFS.map((o) => (
                <label key={o.value} className={`pill-choice ${d.contactPref === o.value ? "is-on" : ""}`}>
                  <input type="radio" name={`${uid}-pref`} value={o.value} checked={d.contactPref === o.value} onChange={set("contactPref")} className="sr-only" />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>

          {/* Everything below is optional, so it stays folded: the visible form
              is the two things we need (name and phone) and the optional consent box. */}
          <details className="group border-y border-[var(--bpg-border)]">
            <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between text-sm font-medium text-[var(--bpg-ink)] [&::-webkit-details-marker]:hidden">
              Add details about the property <span className="font-normal text-[var(--bpg-muted)]">optional</span>
            </summary>
            <div className="grid gap-4 pb-5 pt-1">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${uid}-sit`} className={lab}>{context === "commercial" ? "Property type" : "Situation"}</label>
              <select id={`${uid}-sit`} className="field" value={d.situation} onChange={set("situation")}>
                <option value="">Choose one (optional)</option>
                {SITUATIONS[context].map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${uid}-time`} className={lab}>When would you like to sell?</label>
              <select id={`${uid}-time`} className="field" value={d.timeline} onChange={set("timeline")}>
                <option value="">Choose one (optional)</option>
                {TIMELINES.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor={`${uid}-role`} className={lab}>You are the…</label>
            <select id={`${uid}-role`} className="field" value={d.role} onChange={set("role")}>
              <option value="">Choose one (optional)</option>
              {ROLES.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${uid}-notes`} className={lab}>
              Anything we should know? <span className="font-normal text-[var(--bpg-muted)]">(optional)</span>
            </label>
            <textarea
              id={`${uid}-notes`}
              className="field min-h-[96px] py-3"
              rows={3}
              maxLength={2000}
              placeholder={context === "commercial" ? "Units or square feet, occupancy, anything on title or zoning…" : "Condition, tenants, deadlines, who else is involved…"}
              value={d.notes}
              onChange={set("notes")}
            />
          </div>
            </div>
          </details>
        </div>

        <div className="mt-5 grid gap-3">
          <label className="flex items-start gap-3 text-[0.82rem] leading-relaxed text-[var(--bpg-muted)]">
            <input id={`${uid}-consent`} type="checkbox" className="mt-0.5 h-5 w-5 flex-none accent-[var(--bpg-ink)]" aria-invalid={badField === "consent" || undefined} checked={consentContact} onChange={(e) => setConsentContact(e.target.checked)} />
            <span>{CONSENT_CONTACT} <span className="text-[var(--bpg-ink)]">(optional)</span></span>
          </label>
          <p className="text-xs leading-relaxed text-[var(--bpg-muted)]">
            How we use your details:{" "}
            <a href="/privacy-policy" target="_blank" className="text-[var(--bpg-accent-ink)] underline underline-offset-2">privacy policy</a>.
          </p>
        </div>

        {errorLine}

        <button type="submit" className="btn btn-primary mt-5 w-full" disabled={busy}>
          {busy ? "Sending…" : "Send my request"}
        </button>
        <p className="mt-3 text-xs leading-relaxed text-[var(--bpg-muted)]">No obligation. Asking for a number does not commit you to anything.</p>
        {hasPhone && (
          <p className="mt-2 text-sm text-[var(--bpg-muted)]">
            Rather talk it through?{" "}
            <a href={site.phoneHref} className="font-semibold text-[var(--bpg-ink)]">Call {site.phone}</a>
          </p>
        )}
      </form>
    );
  }

  return (
    <form onSubmit={submitAddress} noValidate className="w-full">
      <label htmlFor={`${uid}-address`} className="sr-only">
        Property address, or parcel number and city
      </label>
      {bar ? (
        <div className="flex flex-col gap-2 rounded-xl border border-[var(--bpg-border)] bg-white p-2 shadow-[var(--bpg-shadow-form)] focus-within:border-[var(--bpg-primary)] focus-within:ring-[3px] focus-within:ring-[rgba(123,208,160,0.6)] sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-3 pl-3">
            <IconPin className="h-5 w-5 flex-none text-[var(--bpg-primary)]" />
            <AddressInput
              id={`${uid}-address`}
              className="min-h-[48px] w-full bg-transparent text-[1.02rem] text-[var(--bpg-ink)] outline-none placeholder:text-[var(--bpg-muted)]"
              placeholder="Address or parcel number"
              value={address}
              onChange={setAddress}
              noRing
            />
          </div>
          {/* Honeypot — hidden from people, catches naive bots. */}
          <input
            ref={trapRef}
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
          />
          <button type="submit" className="btn btn-primary sm:w-auto" disabled={busy}>
            {busy ? "Sending…" : "Request an offer"} <span aria-hidden="true">→</span>
          </button>
        </div>
      ) : (
      <div className={`flex flex-col gap-3 ${stack ? "" : "sm:flex-row"}`}>
        <AddressInput
          id={`${uid}-address`}
          className="field"
          placeholder="Address or parcel number"
          value={address}
          onChange={setAddress}
        />
        {/* Honeypot — hidden from people, catches naive bots. */}
        <input
          ref={trapRef}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
        />
        <button type="submit" className="btn btn-primary sm:w-auto" disabled={busy}>
          {busy ? "Sending…" : "Request an offer"}
        </button>
      </div>
      )}
      {errorLine}
      <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-[var(--bpg-on-navy-muted)]" : "text-[var(--bpg-muted)]"}`}>
        {note ??
          (context === "commercial"
            ? "This sends the address to us. Next we ask for a name and a phone number or email. No obligation."
            : "This sends the address to us. Next we ask for a name and a phone number or email. No obligation.")}
      </p>
    </form>
  );
}
