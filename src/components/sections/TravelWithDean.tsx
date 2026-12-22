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
    const refresh = () => { const parts = new Intl.DateTimeFormat("en-CA", {timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date()); const get = (type: string) => parts.find(p => p.type === type)?.value; setToday(`${get("year")}-${get("month")}-${get("day")}`); };
    refresh();
    const timer = setInterval(refresh, 60000);
    return () => clearInterval(timer);
  }, []);
  const voyages = today ? c.voyages.filter(v => {
    if (!v.departureDate || !/^\d{4}-\d{2}-\d{2}$/.test(v.departureDate)) return false;
    const days = (Date.parse(v.departureDate) - Date.parse(today)) / 86400000;
    return days >= 0;
  }).sort((a,b) => a.departureDate!.localeCompare(b.departureDate!)) : [];
  const years = Array.from(new Set(voyages.map(v => v.departureDate!.slice(0,4))));
  return (
    <section className="band band--shell2 travel-together" data-cms-id={id}>
      <div className="wrap">
        <div className="sec-head center">
          <p className="log log--center" data-cms-field="eyebrow">{c.eyebrow}</p>
          <h1 className="display h-lg" data-cms-field="heading">{renderInline(c.heading)}</h1>
          <p className="lede" data-cms-field="lede">{c.lede}</p>
        </div>
        <style>{`.travel-together .travel-voyages{display:block;width:100%}.travel-together .travel-year-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.5rem}.travel-together .travel-year-grid .line-card{min-width:0;margin:0;display:flex;flex-direction:column;gap:1rem}.travel-together .travel-year-grid img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:8px}.travel-together .travel-year-grid .line-card--pride{position:relative;border-top-color:transparent}.travel-together .line-card--pride::before{content:'';position:absolute;inset:-3px -1px auto;height:3px;border-radius:3px 3px 0 0;background:linear-gradient(90deg,#e92439,#ff8c00,#ffde00,#15a64a,#2864df,#9a26c7)}.travel-together .line-card--pride .pride-photo{box-sizing:border-box;padding:2px;border-radius:8px;background:linear-gradient(90deg,#e92439,#ff8c00,#ffde00,#15a64a,#2864df,#9a26c7);aspect-ratio:16/9}.travel-together .line-card--pride .pride-photo img{height:100%;border-radius:6px}.travel-together .travel-extra{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.5rem;margin-top:2rem}.travel-together .travel-cta{margin:2rem 0;text-align:center}.travel-together .travel-cta .btn,.travel-together .travel-extra .btn{display:inline-flex;align-items:center;justify-content:center;width:fit-content;max-width:100%;box-sizing:border-box;min-height:44px;height:auto;padding:.55rem 1rem;font-size:.75rem;font-weight:600;letter-spacing:.04em;white-space:normal;text-align:center;align-self:flex-start}@media(max-width:900px){.travel-together .travel-year-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.travel-together .travel-year-grid,.travel-together .travel-extra{grid-template-columns:minmax(0,1fr)}}`}</style>
        <div>
        {voyages.length ? (
          <div className="travel-voyages" data-cms-field="voyages">
            {years.map((year,index) => <details key={year} open={year === "2027" || (!years.includes("2027") && index === 0)} style={{marginBottom:"1rem"}}><summary style={{cursor:"pointer",fontSize:"1.25rem",fontWeight:600,padding:"0.75rem"}}>{year}</summary>
            <div className="travel-year-grid">
            {voyages.filter(v => v.departureDate!.startsWith(year)).map((v) => (
              <article className={v.image === "/img/voyages/pride2027-key-west.webp" ? "line-card line-card--pride" : "line-card"} key={`${v.name}-${v.dates}`}>
                {v.image && <div className={v.image === "/img/voyages/pride2027-key-west.webp" ? "pride-photo" : undefined} style={{width:"100%"}}><img src={v.image} alt={v.imageAlt || v.name} loading="lazy" /></div>}
                <div style={{flex:1,minWidth:0,display:"flex",flexDirection:"column"}}> 
                <span className="k">{v.dates}</span>
                <h2>{v.name}</h2>
                {v.nights && <p style={{fontWeight:600}}>{v.nights} {v.nights === 1 ? "night" : "nights"}</p>}
                <p style={{marginBottom:"auto"}}>{v.route}</p>
                {(Date.parse(v.departureDate!) - Date.parse(today!)) / 86400000 > 3 && v.bookingHref && <a className="btn btn-scarlet" href={v.bookingHref} style={{display:"flex",justifyContent:"center",alignItems:"center",boxSizing:"border-box",width:"85%",maxWidth:"100%",minHeight:"44px",height:"auto",whiteSpace:"normal",textAlign:"center",padding:"0.55rem 0.5rem",fontSize:"0.72rem",fontWeight:600,letterSpacing:"0.04em",marginTop:"0.5rem",marginBottom:"0.5rem"}} target="_blank" rel="noopener noreferrer">View Live Prices &amp; Book →</a>}
                {(Date.parse(v.departureDate!) - Date.parse(today!)) / 86400000 <= 3 ? <><a className="btn btn-scarlet" href="tel:+16178999774">Last-minute availability — Contact Dean →</a><p>Subject to availability and cruise line booking deadlines.</p></> : <a className="cl-alt" href={v.href}>Ask Dean about this voyage →</a>}
              </div>
              </article>
            ))}</div></details>)}
          </div>
        ) : <p className="travel-note" data-cms-field="emptyMessage">{c.emptyMessage}</p>}
        <div className="travel-cta">
          <p>Feeling spontaneous? Contact me directly for last-minute availability, subject to cruise line booking deadlines.</p>
          <a className="btn btn-scarlet" href={c.ctaHref} data-cms-field="ctaLabel">{c.ctaLabel} →</a>
        </div>
        </div>
        <aside className="travel-extra">
          <article className="line-card"><h2>The On Deck Edit</h2><p>Monthly cruise inspiration, selected offers and upcoming adventures.</p><a className="cl-alt" href="/plan/?interest=newsletter">Ask about The On Deck Edit →</a></article>
          <article className="line-card"><h2>Where Should We Sail Next?</h2><p>Have a dream destination? Interested in a birthday celebration at sea or a future group adventure? Share your ideas with me.</p><a className="btn btn-scarlet" href="/plan/?interest=group-adventure">Help Plan Our Next Adventure →</a></article>
        </aside>
      </div>
    </section>
  );
}
