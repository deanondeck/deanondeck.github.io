"use client";

import { useEffect, useState } from "react";
import { submitForm } from "@/lib/forms";
import { renderInline } from "@/lib/cms/markdown";
import type { SectionProps } from "@/lib/cms/types";

const hostedVoyages: Record<string, string> = {
  "Dominican Republic & Bimini New Year's 2026-12-30": "Dominican Republic & Bimini New Year's — Scarlet Lady — Dec 30, 2026 – Jan 4, 2027 — 5 nights",
  "Mexico & Bimini Beach Club 2027-01-04": "Mexico & Bimini Beach Club — Scarlet Lady — Jan 4–9, 2027 — 5 nights",
  "Sisters at Sea 2027-02-13": "Sisters at Sea — Valiant Lady — February 13–20, 2027 — 7 nights",
  "Key West & Bimini Beach Club 2027-03-04": "Key West & Bimini Beach Club — Brilliant Lady — March 4–8, 2027 — 4 nights",
  "Pacific Coastal: LA to Vancouver 2027-05-02": "Pacific Coastal: LA to Vancouver — Brilliant Lady — May 2–11, 2027 — 9 nights",
  "Italy & French Riviera 2027-09-02": "Italy & French Riviera — Resilient Lady — September 2–12, 2027 — 10 nights",
  "Red Hot Sailing Club Voyage from Miami 2027-11-08": "Red Hot Sailing Club Voyage from Miami — Valiant Lady — November 8–13, 2027 — 5 nights",
  "Alaska: Hubbard, Inside Passage & Juneau 2028-05-01": "Alaska: Hubbard, Inside Passage & Juneau — Brilliant Lady — May 1–11, 2028 — 10 nights",
  "Scandinavia & Stockholm Overnight 2028-07-19": "Scandinavia & Stockholm Overnight — Valiant Lady — July 19–31, 2028 — 12 nights",
  "Arctic Circle & Norwegian Fjords 2028-08-14": "Arctic Circle & Norwegian Fjords — Valiant Lady — August 14–25, 2028 — 11 nights"
};

const prideOptions = [
  { name: "Atlantis Events", path: "/pride-at-sea/atlantis-events/", description: "Gay cruises and resort vacations with themed entertainment." },
  { name: "Brand g Vacations", path: "/pride-at-sea/brand-g-vacations/", description: "LGBTQ+ river cruises, ocean voyages and land tours." },
  { name: "VACAYA", path: "/pride-at-sea/vacaya/", description: "Adults-only cruises and resort escapes for the LGBTQ+ community and allies." },
  { name: "Tryst Cruises", path: "/pride-at-sea/tryst-cruises/", description: "Luxury gay cruise charters with nightlife and live entertainment." },
];

type PlanContent = {
  fixedLine?: string;
  priorityAccess?: boolean;
  eyebrow: string;
  heading: string;
  lede: string;
  aside: {
    log: string;
    notes: { strong: string; text: string }[];
    note: string;
    lines: { k: string; label: string; href: string; external?: boolean }[];
  };
};

export default function PlanVoyage({ id, content, site }: SectionProps) {
  const c = content as PlanContent;
  const [line, setLine] = useState(c.fixedLine ?? "");
  const [extras, setExtras] = useState("");
  const [sailing, setSailing] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    if (c.fixedLine) return;
    const selected = query.get("line");
    if (query.get("interest") === "travel-with-dean") {
      setExtras("I’m interested in joining Dean on a future voyage. Please share upcoming sailing options.");
      const voyage = query.get("voyage");
      const details = voyage && Object.prototype.hasOwnProperty.call(hostedVoyages, voyage) ? hostedVoyages[voyage] : "";
      if (details) {
        setSailing(details);
        setExtras("I’m interested in sailing with Dean on this voyage.");
        setLine("Virgin Voyages");
      } else {
        setLine("Not sure yet");
      }
    }
    const suite = query.get("suite");
    if (suite && selected === "Celebrity Cruises") {
      setExtras(`I’m interested in the ${suite} on Celebrity Cruises. Please help me confirm which ships offer it, the layout and benefits for my sailing, and current pricing.`);
    }
    if (selected && ["Virgin Voyages","Viking","Silversea","Royal Caribbean","Celebrity Cruises","Atlantis Events","Brand g Vacations","Tryst Cruises","VACAYA","Not sure yet"].includes(selected)) {
      setLine(selected);
    }
  }, [site.cruiseLines, c.fixedLine]);

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    setError("");
    const data = Object.fromEntries(new FormData(form));
    if (c.fixedLine) {
      data.cruiseLine = c.fixedLine;
      data.inquiryType = c.priorityAccess ? "Priority access" : "Cabin inquiry";
      data.landingPage = window.location.pathname;
      const query = new URLSearchParams(window.location.search);
      for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
        const value = query.get(key);
        if (value) data[key] = value.slice(0, 200);
      }
    }
    const result = await submitForm("Plan a voyage", data);
    if (result.ok) {
      setStatus("success");
      form.reset();
      setLine(c.fixedLine ?? "");
      setExtras("");
      setSailing("");
    } else {
      setError(result.error);
      setStatus("error");
    }
  }

  return (
    <section className="band band--ink plan" id="plan" data-cms-id={id}>
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="log" data-cms-field="eyebrow">{c.eyebrow}</p>
          <h1 className="display h-lg" data-cms-field="heading">{renderInline(c.heading)}</h1>
          <p className="lede" data-cms-field="lede">{c.lede}</p>
        </div>
        <div className="plan-grid">
          <form className="form reveal d1" onSubmit={handleSubmit}>
            <div className="row">
              <div className="field">
                <label htmlFor="p-name">Your name</label>
                <input id="p-name" name="fullname" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="p-email">Email</label>
                <input id="p-email" name="email" type="email" autoComplete="email" required />
              </div>
            </div>
            <div className="row">
              <div className="field">
                <label htmlFor="p-phone">Phone (optional)</label>
                <input id="p-phone" name="phone" type="tel" autoComplete="tel" aria-describedby="p-phone-help" />
                <small id="p-phone-help">If you prefer a call or WhatsApp, please include your number and country code.</small>
              </div>
              <div className="field">
                <label htmlFor="p-line">Cruise line</label>
                <select id="p-line" name="cruiseLine" value={line} disabled={Boolean(c.fixedLine)} onChange={(e) => setLine(e.target.value)} required>
                  <option value="">Choose a line</option>
                  {["Virgin Voyages","Viking","Silversea","Royal Caribbean","Celebrity Cruises","Atlantis Events","Brand g Vacations","Tryst Cruises","VACAYA","Not sure yet"].map(name => <option key={name} value={name}>{name}</option>)}
                </select>
              </div>
            </div>
            <div className="row">
              <div className="field"><label htmlFor="p-travelers">Travelers (optional)</label><input id="p-travelers" name="travelers" type="number" min="1" /></div>
              <div className="field"><label htmlFor="p-budget">Total trip budget (optional)</label><input id="p-budget" name="budget" placeholder="e.g. $4,000 USD" /></div>
            </div>
            <div className="field"><label htmlFor="p-contact">Preferred contact (optional)</label><select id="p-contact" name="contactPreference" defaultValue=""><option value="">No preference</option><option>Email</option><option>Phone</option><option>WhatsApp</option></select></div>
            {line === "Viking" && <p className="plan-note">Viking agency approval is pending. Inquiries are for research only; no reservation, fare or agency attribution is confirmed.</p>}
            {line === "Virgin Voyages" && (
              <div className="field">
                <label htmlFor="p-experience">How would you like to sail?</label>
                <select id="p-experience" name="virginExperience" required defaultValue="">
                  <option value="">Choose your Virgin experience</option>
                  <option value="Mega RockStar">Mega RockStar</option>
                  <option value="RockStar">RockStar</option>
                  <option value="Non-RockStar">Non-RockStar</option>
                  <option value="Help me choose">Help me choose</option>
                </select>
                <small>A preference, not a reservation. Dean will confirm suite availability and pricing.</small>
              </div>
            )}
            {line === "Atlantis Events" && (
              <div className="atlantis-note">
                <strong>A quick note for Atlantis guests</strong>
                <p>Atlantis advised Dean that guests who booked directly within the past four years generally must continue booking directly. We’ll confirm eligibility before you book. When calling, request Dean Satterfield at On Deck Agency.</p>
                <div className="field">
                  <label htmlFor="p-atlantis">Have you booked directly with Atlantis within the last four years?</label>
                  <select id="p-atlantis" name="atlantisBookingHistory" required>
                    <option value="">Please choose</option><option>No</option><option>Yes</option><option>Not sure</option>
                  </select>
                </div>
              </div>
            )}
            <div className="field">
              <label htmlFor="p-sailing">Destination, dates or sailing you have in mind</label>
              <textarea id="p-sailing" name="sailing" value={sailing} onChange={(e) => setSailing(e.target.value)} placeholder="A Caribbean getaway, Alaska, the Mediterranean—or help me choose…" required={!c.priorityAccess} />
            </div>
            <div className="field">
              <label htmlFor="p-extras">What would you like help with? (optional)</label>
              <textarea id="p-extras" name="extras" value={extras} onChange={(e) => setExtras(e.target.value)} placeholder="Cabin preferences, group size, a special occasion, or an existing booking question" />
              <small>For your privacy, please do not include sensitive personal or payment information. <a href="/website-privacy.html">Privacy policy</a>.</small>
            </div>
            {c.fixedLine && <p className="plan-note">Tell me a little about the cruise you're looking for, and I'll personally help you explore your options. This inquiry does not reserve a cabin.</p>}
            <p className="plan-note">Dean personally replies, usually the same business day.</p>
            <button type="submit" className="btn btn-scarlet" disabled={status === "submitting"}>
              {status === "submitting" ? "Sending…" : c.priorityAccess ? "Join Dean’s Tryst Priority Access List" : c.fixedLine ? `Ask Dean About ${c.fixedLine}` : "Send Dean my cruise ideas"} <span className="arrow">→</span>
            </button>
            {status === "success" && <p className="form-status is-success" role="status">Your inquiry was submitted successfully. Dean will be in touch. For a prompt reply, please call or text (617) 899-9774 or email deanondeck1@gmail.com.</p>}
            {status === "error" && <p className="form-status is-error" role="alert">{error} You can also <a href="tel:+16178999774">call or text (617) 899-9774</a> or <a href="mailto:deanondeck1@gmail.com">email Dean</a>.</p>}
          </form>
          <aside className="plan-aside reveal d2" data-cms-field="aside">
            <p className="log">{c.aside.log}</p>
            <ul className="plan-notes">{c.aside.notes.map((n) => <li key={n.strong}><strong>{n.strong}</strong> {n.text}</li>)}</ul>
            <p className="plan-note">{c.aside.note}</p>
            {c.aside.lines.map((item) => <div className="line" key={item.k}><span className="k">{item.k}</span><a href={item.href} {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{item.label}</a></div>)}
            {prideOptions.some(option => option.name === c.fixedLine) && (
              <nav aria-label="More Pride at Sea options">
                <p className="log">Explore more Pride at Sea &amp; Beyond</p><p><a className="cl-alt" href="https://www.facebook.com/groups/1150517030925451/" target="_blank" rel="noopener noreferrer">Join Pride at Sea &amp; Beyond on Facebook ↗</a></p>
                <ul className="plan-notes">
                  {prideOptions.filter(option => option.name !== c.fixedLine).map(option => (
                    <li key={option.path}><a className="cl-alt" href={option.path}>{option.name}</a> — {option.description}</li>
                  ))}
                </ul>
                <p className="plan-note"><a className="cl-alt" href="/cruises/#pride-at-sea-and-beyond">Compare Pride cruise options</a> or <a className="cl-alt" href="/plan/">plan another cruise with Dean</a>.</p>
              </nav>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
