"use client";

import { useEffect, useState } from "react";
import { renderInline } from "@/lib/cms/markdown";
import type { SectionProps } from "@/lib/cms/types";

type TravelContent = {
  eyebrow: string;
  heading: string;
  lede: string;
  emptyMessage: string;
  ctaLabel: string;
  ctaHref: string;
  voyages: { name: string; dates: string; route: string; href: string; departureDate?: string; bookingHref?: string; nights?: number; image?: string; imageAlt?: string }[];
};

export default function TravelWithDean({ id, content }: SectionProps) {
  const c = content as TravelContent;
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    const refresh = () => setToday(new Intl.DateTimeFormat("en-CA", {timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date()));
    refresh();
    const timer = setInterval(refresh, 60000);
    return () => clearInterval(timer);
  }, []);
  const voyages = today ? c.voyages.filter(v => {
    if (!v.departureDate || !/^\d{4}-\d{2}-\d{2}$/.test(v.departureDate)) return false;
    const days = (Date.parse(v.departureDate) - Date.parse(today)) / 86400000;
    return days >= 0;
  }).sort((a,b) => a.departureDate!.localeCompare(b.departureDate!)) : [];
  return (
    <section className="band band--shell2 travel-together" data-cms-id={id}>
      <div className="wrap">
        <div className="sec-head center">
          <p className="log log--center" data-cms-field="eyebrow">{c.eyebrow}</p>
          <h1 className="display h-lg" data-cms-field="heading">{renderInline(c.heading)}</h1>
          <p className="lede" data-cms-field="lede">{c.lede}</p>
        </div>
        {voyages.length ? (
          <div className="travel-voyages" data-cms-field="voyages">
            {voyages.map((v) => (
              <article className="line-card" key={`${v.name}-${v.dates}`} style={{display:"flex",gap:"1rem",alignItems:"flex-start"}}>
                {v.image && <div style={{flex:"0 0 32%",maxWidth:160}}><img src={v.image} alt={v.imageAlt || v.name} loading="lazy" style={{width:"100%",aspectRatio:"3 / 4",objectFit:"cover",borderRadius:8}} /></div>}
                <div style={{flex:1,minWidth:0}}> 
                <span className="k">{v.dates}</span>
                <h2>{v.name}</h2>
                {v.nights && <p style={{fontWeight:600}}>{v.nights} {v.nights === 1 ? "night" : "nights"}</p>}
                <p>{v.route}</p>
                {(Date.parse(v.departureDate!) - Date.parse(today!)) / 86400000 > 3 && v.bookingHref && <a className="btn btn-scarlet" href={v.bookingHref}>Let’s Go Book! →</a>}
                {(Date.parse(v.departureDate!) - Date.parse(today!)) / 86400000 <= 3 ? <><a className="btn btn-scarlet" href="tel:+16178999774">Last-minute availability — Contact Dean →</a><p>Subject to availability and cruise line booking deadlines.</p></> : <a className="cl-alt" href={v.href}>Ask Dean about this voyage →</a>}
              </div>
              </article>
            ))}
          </div>
        ) : <p className="travel-note" data-cms-field="emptyMessage">{c.emptyMessage}</p>}
        <div className="travel-cta">
          <p>Feeling spontaneous? Contact me directly for last-minute availability, subject to cruise line booking deadlines.</p>
          <a className="cl-alt" href="tel:+16178999774">Contact Dean →</a>
          <a className="btn btn-scarlet" href={c.ctaHref} data-cms-field="ctaLabel">{c.ctaLabel} →</a>
        </div>
      </div>
    </section>
  );
}
