"use client";

import { useEffect, useState } from "react";
import { img } from "@/lib/media";
import { submitForm } from "@/lib/forms";
import { renderInline } from "@/lib/cms/markdown";
import type { SectionProps } from "@/lib/cms/types";

type Status = "idle" | "submitting" | "success" | "error";

type ContactLine = { k: string; label: string; href: string; external?: boolean };
type ContactContent = {
  compact?: boolean;
  eyebrow: string;
  heading: string;
  image: string;
  asideIntro: string;
  lines: ContactLine[];
};

export default function Contact({ id, content }: SectionProps) {
  const c = content as ContactContent;
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const cruiseLines = ["Virgin Voyages","Viking","Silversea","Royal Caribbean","Celebrity Cruises","Atlantis Events","Brand g Vacations","Tryst Cruises","VACAYA","Not sure yet"];
  const [cruiseLine,setCruiseLine] = useState("");
  useEffect(() => { const selected = new URLSearchParams(window.location.search).get("cruiseLine") || ""; if (["Virgin Voyages","Viking","Silversea","Royal Caribbean","Celebrity Cruises","Atlantis Events","Brand g Vacations","Tryst Cruises","VACAYA","Not sure yet"].includes(selected)) setCruiseLine(selected); }, []);

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    setError("");

    const data = Object.fromEntries(new FormData(form).entries());
    const result = await submitForm("Contact form", data);

    if (result.ok) {
      setStatus("success");
      form.reset();
      setCruiseLine("");
    } else {
      setError(result.error);
      setStatus("error");
    }
  }

  if (c.compact) {
    return (
      <section className="band contact contact--compact" id="contact" data-cms-id={id}>
        <div className="wrap">
          <p className="log" data-cms-field="eyebrow">{c.eyebrow}</p>
          <h2 className="display h-lg" data-cms-field="heading">{renderInline(c.heading)}</h2>
          <p className="lede" data-cms-field="asideIntro">{c.asideIntro}</p>
          <div className="contact-actions">
            <a className="btn btn-scarlet" href="/plan/">Let’s plan your cruise →</a>
            <a className="cl-alt" href="tel:+16178999774">Call (617) 899-9774</a>
            <a className="cl-alt" href="mailto:deanondeck1@gmail.com">Email Dean</a>
            <a className="cl-alt" href="https://wa.me/16178999774" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            <a className="cl-alt" href="https://dot.cards/deanondeck" target="_blank" rel="noopener noreferrer">Dot Digital Business Card</a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="band contact" id="contact" data-cms-id={id}>
      <div className="contact-media">
        <img src={img(c.image)} alt="" data-cms-field="image" />
      </div>
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="log" data-cms-field="eyebrow">{c.eyebrow}</p>
          <h2 className="display h-lg" data-cms-field="heading">{renderInline(c.heading)}</h2>
        </div>
        <div className="contact-grid">
          <form className="form reveal d1" onSubmit={handleSubmit}>
            <div className="row">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" required />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required />
              </div>
            </div>
            <div className="row">
              <div className="field">
                <label htmlFor="phone">Phone — WhatsApp preferred</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" aria-describedby="phone-help" required />
                <small id="phone-help">Please include your country code.</small>
              </div>
              <div className="field">
                <label htmlFor="dest">Destination</label>
                <input id="dest" name="destination" type="text" placeholder="Caribbean, Greece…" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="contact-cruise-line">Which cruise line are you interested in?</label><select id="contact-cruise-line" name="cruiseLine" value={cruiseLine} onChange={e=>setCruiseLine(e.target.value)}><option value="">Select a cruise line</option>{cruiseLines.map(line=><option key={line} value={line}>{line}</option>)}</select></div><div className="field"><label htmlFor="msg">What&apos;s sparking your interest?</label>
              <textarea id="msg" name="message" placeholder="Tell me about the trip you're dreaming up…" />
            </div>
            <button type="submit" className="btn btn-scarlet" disabled={status === "submitting"}>
              {status === "submitting" ? "Sending…" : "Send Dean a message"}{" "}
              <span className="arrow">→</span>
            </button>

            {status === "success" && (
              <p className="form-status is-success" role="status" aria-live="polite">
                Thanks — your inquiry was submitted successfully, and an email notification was sent to Dean. For a quicker response, you can also <a href="tel:+16178999774">call or text (617) 899-9774</a> or <a href="https://wa.me/16178999774" target="_blank" rel="noopener noreferrer">message Dean on WhatsApp</a>.
              </p>
            )}
            {status === "error" && (
              <p className="form-status is-error" role="alert" aria-live="assertive">
                {error} You can also <a href="tel:+16178999774">call or text (617) 899-9774</a> or <a href="mailto:deanondeck1@gmail.com">email Dean</a>.
              </p>
            )}
          </form>
          <aside className="contact-aside reveal d2" data-cms-field="lines">
            <p style={{ marginTop: 0 }} data-cms-field="asideIntro">{c.asideIntro}</p>
            {c.lines.map((line) => (
              <div className="line" key={line.k}>
                <span className="k">{line.k}</span>
                <a
                  href={line.href}
                  {...(line.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {line.label}
                </a>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
