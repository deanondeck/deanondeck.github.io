"use client";

import { useState } from "react";
import { img } from "@/lib/media";
import VirginAccommodations from "./VirginAccommodations";
import SilverseaFleetPreview, { SilverseaAccessibility } from "./SilverseaFleetPreview";
import SilverseaSuites from "./SilverseaSuites";
import RoyalAccommodations from "./RoyalAccommodations";
import CelebritySuites from "./CelebritySuites";
import FleetOfferButton, { FleetPageTools } from "./FleetOfferButton";
import { renderInline } from "@/lib/cms/markdown";
import type { SectionProps } from "@/lib/cms/types";

/* /cruises — the fleet, one line per band (modeled on the reference's simple
   stacked cruises page). Virgin rides the navy flagship band; the extended
   fleet alternates on paper. The cruise-line list is global (edited in Site
   Settings) so the header "Book a voyage" menu and this page stay in sync. */

type Action = {
  label: string;
  href: string;
  variant: "scarlet" | "ghost" | "ink";
  arrow?: boolean;
};
type CruisesContent = {
  silversea?: { heading: string; intro: string; included: string[]; tiers: {title: string; items: string[]}[]; note: string };
  royal?: { heading: string; intro: string; included: string[]; tiers: { title: string; items: string[] }[]; stateroomTitle: string; stateroomText: string; note: string };
  rockstar?: { eyebrow: string; heading: string; intro: string; includedTitle: string; includedItems: string[]; regular: string; nonItems: string[]; coreTitle: string; coreItems: string[]; megaTitle: string; megaItems: string[]; note: string; cta: string };
  hero: { eyebrow: string; heading: string; lede: string };
  cta: { eyebrow: string; heading: string; lede: string; actions: Action[] };
};

function PridePhoto({ src, alt, style, loading }: { src: string; alt: string; style?: React.CSSProperties; loading?: "lazy" | "eager" }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div role="img" aria-label={alt + " — photograph unavailable"} style={{ width: "100%", aspectRatio: "4/3", display: "grid", placeItems: "center", background: "#eee8df", color: "#51463b", textAlign: "center", padding: 12, ...style }}>Photograph coming soon</div>;
  return <img src={src} alt={alt} style={style} loading={loading} onError={() => setFailed(true)} />;
}

export default function Cruises({ id, content, site }: SectionProps) {
  const c = content as CruisesContent;
  const lines = site.cruiseLines;

  return (
    <>
      {/* ---- intro ---- */}
      <section className="band band--black cruises-hero" id="top-cruises" data-cms-id={id} data-cms-field="hero">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="log log--center">{c.hero.eyebrow}</p>
            <h1 className="display h-xl">{renderInline(c.hero.heading)}</h1>
            <p className="lede">{c.hero.lede}</p>
          </div>
          <nav className="cruises-index reveal d1" aria-label="Cruise lines on this page">
            {lines.filter(l => !["atlantis","brand-g","tryst","vacaya","pride-at-sea-and-beyond"].includes(l.id)).map(l => <a key={l.id} href={`#${l.id}`}><span>{l.name}</span><span className="fleet-link-arrow" aria-hidden="true">→</span></a>)}
            <div style={{marginTop:24}}><h3 className="display" style={{margin:"0 0 10px"}}>Pride at Sea and Beyond</h3><div aria-hidden="true" style={{height:3,width:"100%",borderRadius:4,background:"linear-gradient(90deg,#e40303,#ff8c00,#ffed00,#008026,#2448ae,#732982)",marginBottom:8}}/><div style={{paddingLeft:18}}>{[{id:"atlantis",name:"Atlantis Events"},{id:"brand-g",name:"Brand g Vacations"},{id:"tryst",name:"Tryst Cruises"},{id:"vacaya",name:"VACAYA"}].map(l=><a key={l.id} href={`#${l.id}`}><span>{l.name}</span><span className="fleet-link-arrow" aria-hidden="true">→</span></a>)}</div></div>
          </nav>
        </div>
      </section>

      {/* ---- one band per line ---- */}
      {lines.map((l, i) => {
        const flagship = l.id === "virgin";
        const atlantis = l.id === "atlantis";
        const brandG = l.id === "brand-g";
        const royal = l.id === "royal-caribbean";
        const layoutIndex = i - (lines.slice(0, i).some(line => line.id === "viking") ? 1 : 0);
        const band = flagship ? "band--ink" : l.id === "viking" ? "band--shell2" : layoutIndex % 2 ? "band--shell" : "band--shell2";
        return (
          <div key={l.id}>
            {atlantis && (
      <section className="band band--shell2" id="pride-at-sea-and-beyond" style={{scrollMarginTop: "100px", background: "#faf6ed", color: "#14283e", paddingBlock: "clamp(1.5rem, 3.8vw, 3rem)"}}>
        <div className="wrap" style={{textAlign: "center"}}>
          <style>{`#pride-at-sea-and-beyond .pride-divider{width:100%;max-width:825px;margin:0 auto;container-type:inline-size}#pride-at-sea-and-beyond .pride-divider-heading{margin:0;line-height:1;font-weight:400;letter-spacing:normal}#pride-at-sea-and-beyond .pride-divider-title{display:block;font-family:var(--font-silversea),Georgia,serif;font-weight:500;font-size:clamp(2rem,17cqw,8.75rem);line-height:.92;letter-spacing:-.035em;color:#091b3a;white-space:nowrap}#pride-at-sea-and-beyond .pride-divider-script{display:block;font-family:var(--font-corinthia),cursive;font-weight:400;font-size:clamp(1.8rem,15.1cqw,7.8rem);line-height:.88;color:#ad7e26;white-space:nowrap}#pride-at-sea-and-beyond .pride-divider-wave{display:block;width:100%;height:auto;margin:-.65cqw auto 0;clip-path:polygon(0 85%,6% 43%,13% 17%,20% 6%,27% 6%,34% 14%,41% 28%,48% 43%,55% 50%,62% 48%,68% 37%,74% 21%,81% 9%,87% 7%,93% 17%,100% 40%,100% 100%,0 100%)}#pride-at-sea-and-beyond .pride-divider-caption{margin:.65cqw auto 0;font-family:var(--font-silversea),Georgia,serif;font-weight:600;font-size:clamp(1rem,3.6cqw,1.85rem);line-height:1.25;letter-spacing:normal;color:#14283e}`}</style>
          <div className="pride-divider">
            <h2 className="pride-divider-heading"><span className="pride-divider-title">Pride at Sea</span>{" "}<span className="pride-divider-script">and Beyond</span></h2>
            <img className="pride-divider-wave" src="/images/pride/pride-rainbow-wave.webp" alt="" width={900} height={100} loading="lazy" />
            <p className="pride-divider-caption">Extraordinary journeys. Authentic connections.</p>
            <p style={{marginTop:16}}><a className="cl-alt" href="/guides/gay-cruise-comparison/">Compare Atlantis, VACAYA, Brand g and Tryst →</a></p><p style={{marginTop:10}}><a className="cl-alt" href="https://www.facebook.com/groups/1150517030925451/" target="_blank" rel="noopener noreferrer">Join Pride at Sea &amp; Beyond on Facebook ↗</a></p>
          </div>
        </div>
      </section>

            )}
          <section id={l.id} className={`band ${band} cl`}>
            <div className={`wrap cl-grid${flagship ? " cl-grid--virgin" : (l.id === "royal-caribbean" || l.id === "silversea") ? " cl-grid--royal" : ""}${layoutIndex % 2 && l.id !== "royal-caribbean" && l.id !== "silversea" ? " flip" : ""}`}>
              {atlantis ? (
                <div className="atlantis-editorial">
                  <div className="atlantis-editorial-grid">
                    <figure className="atlantis-photo reveal">
                      <img
                        src="https://atlantisevents.com/wp-content/uploads/home-inline-Oasis-Tdance.jpg"
                        alt="Atlantis Events daytime T-dance on a cruise ship pool deck"
                        loading="eager"
                      />
                      <figcaption>Official Atlantis Events photo · onboard T-dance</figcaption>
                    </figure>
                    <div className="atlantis-content reveal d1">
                      <p className="log">{l.k}</p>
                      <div className="atlantis-brandline"><span aria-hidden="true">✦</span>{l.name}</div>
                      <h2 className="display atlantis-heading">Your people.<em>Your kind of voyage.</em></h2>
                      <p className="atlantis-lede">{l.d}</p>
                      <div className="atlantis-moments"><span>Deck parties</span><span>Live entertainment</span><span>LGBTQ+ community</span></div>
                    </div>
                  </div>
                  <div className="atlantis-booking reveal d1">
                    <div className="atlantis-booking-copy">
                      <p className="atlantis-booking-kicker">— BEFORE YOU RESERVE —</p>
                      <h3>A quick booking note.</h3>
                      <p><strong>First time?</strong> Contact Dean to confirm advisor-assisted booking eligibility.</p>
                      <p><strong>Booked directly within four years?</strong> Atlantis generally requires you to continue booking directly. Check with Dean first.</p>
                      <p className="atlantis-fine">Eligibility and agency attribution must be confirmed with Atlantis. If eligible, request <strong>Dean Satterfield · On Deck Agency</strong>.</p>
                    </div>
                    <div className="atlantis-booking-actions">
                      <a className="btn btn-ink" href="https://go.deanondeck.com/Atlantis">Ask Dean About Atlantis <span className="arrow">→</span></a>
                      <FleetOfferButton cruiseLine={l.name} lineId={l.id} />
                    </div>
                  </div>
                </div>
              ) : brandG ? (
                <div className="brandg-editorial">
                  <div className="brandg-photo reveal">
                    <img src="https://www.amadeus-rivercruises.com/fileadmin/_processed_/0/d/csm_Lueftner_Cruises_AMADEUS_Nova_exterior_cruising_03_2d7f279e42.jpg" alt="AMADEUS Nova river cruise ship sailing on the river, photographed from above" loading="lazy" />
                    <span className="brandg-photo-caption">Discover destinations together</span>
                  </div>
                  <div className="brandg-content reveal d1">
                    <p className="log">LGBTQ+ journeys · Culture &amp; Connection</p>
                    <h2 className="display brandg-heading">Brand g Vacations <em>See more. Feel more. Belong.</em></h2>
                    <p className="brandg-lede">Designed for travelers 21 and older, Brand g specializes in luxury gay river cruises, intimate ocean voyages and curated land adventures. Discover remarkable destinations, local culture, and shared experiences.</p>
                    <div className="brandg-highlights">
                      <div><strong>River, sea &amp; land</strong><span>Luxury river cruises, intimate ocean voyages, and curated land adventures.</span></div>
                      <div><strong>Travel with community</strong><span>Connect through small-group experiences and shared adventures.</span></div>
                    </div>
                    <p><a className="btn btn-ink" href="/pride-at-sea/brand-g-vacations/">Ask Dean About Brand g →</a></p><details className="brandg-discover">
                      <summary className="btn btn-ink">Discover the Experience <span aria-hidden="true">→</span></summary>
                      <div className="brandg-discover-copy">
                        <h3>Travel beyond the ordinary</h3>
                        <p>Brand g creates luxury all-LGBT+ journeys for adults 21 and older: full-ship river charters, intimate ocean cruises, and small-group land adventures. Explore the Rhine, Danube, Nile, Mekong and beyond, alongside ocean itineraries and immersive cultural tours. Each journey emphasizes shared discovery, welcoming community, and thoughtful planning.</p>
                      </div>
                    </details>
                    <FleetOfferButton cruiseLine={l.name} lineId={l.id} />
                    <p><a className="cl-alt" href="/pride-at-sea/brand-g-vacations/">Explore Brand g planning options →</a></p>
                  </div>
                </div>
              ) : flagship ? (
                <div className="virgin-editorial">
                  <h2 className="virgin-editorial-eyebrow"><span>Specialty · Adults Only</span></h2>
                  <div className="virgin-editorial-grid">
                    <figure className="virgin-editorial-photo"><img src={img("virgin-sunset-sailing.jpg")} alt="Virgin Voyages ship sailing at sunset" loading="eager" /></figure>
                    <div className="virgin-editorial-content">
                      <div className="virgin-editorial-wordmark"><img src={img("virgin-voyages-horizontal.svg")} alt="Virgin Voyages" loading="eager" width={500} height={250} /></div>
                      <h3>Bold Cruises for Grown-Up Travelers</h3>
                      <p className="virgin-editorial-intro">Adults-only Virgin Voyages cruises with elevated dining, Sea Terrace cabins and RockStar suites. Explore unforgettable destinations with firsthand guidance from Dean, your First Mate.</p>
                      <div className="virgin-editorial-tiers">
                        <a href="#virgin-mega-rockstar" className="virgin-editorial-tier"><span className="virgin-editorial-symbol" aria-hidden="true"><svg viewBox="0 0 64 64" fill="currentColor"><path d="M9 46 5 17l15 13L32 8l12 22 15-13-4 29H9Zm1 5h44v7H10z"/></svg></span><span className="virgin-editorial-tier-copy"><strong>Mega RockStar Suites<sup className="virgin-registered">®</sup></strong><em>Our most exclusive suites with VIP perks and personal service.</em></span><span className="virgin-editorial-arrow">›</span></a>
                        <a href="#virgin-rockstar" className="virgin-editorial-tier"><span className="virgin-editorial-symbol" aria-hidden="true"><svg viewBox="0 0 64 64" fill="currentColor"><path d="m32 5 8.6 17.6L60 25.4 46 39l3.3 19.2L32 49.1 14.7 58.2 18 39 4 25.4l19.4-2.8z"/></svg></span><span className="virgin-editorial-tier-copy"><strong>RockStar Suites<sup className="virgin-registered">®</sup></strong><em>Stylish suites with elevated perks and priority access.</em></span><span className="virgin-editorial-arrow">›</span></a>
                        <a href="#virgin-non-rockstar" className="virgin-editorial-tier"><span className="virgin-editorial-symbol virgin-editorial-symbol--red" aria-hidden="true"><svg viewBox="0 0 64 64" fill="currentColor"><path d="m32 5 8.6 17.6L60 25.4 46 39l3.3 19.2L32 49.1 14.7 58.2 18 39 4 25.4l19.4-2.8z"/></svg></span><span className="virgin-editorial-tier-copy"><strong>Cabins &amp; Sea Terraces</strong><em>Comfortable, modern cabins with all the signature Virgin inclusions.</em></span><span className="virgin-editorial-arrow">›</span></a>
                      </div>
                      <a className="virgin-editorial-cta" href="https://go.deanondeck.com/Book-with-Dean" target="_blank" rel="noopener noreferrer">Book Virgin with Dean attached <span aria-hidden="true">›</span></a>
                      <p><a className="cl-alt" href="/plan/?line=Virgin%20Voyages">Ask Dean first →</a></p>
                      <FleetOfferButton cruiseLine="Virgin Voyages" lineId="virgin" /><p><a className="cl-alt" href="/guides/virgin-voyages-first-mate/">What is a Gold Tier First Mate?</a></p>
                    </div>
                  </div>
                </div>
              ) : (
              <div className="cl-main">
              <figure className="cl-media reveal">
                <img
                  src={l.id === "celebrity" ? "https://www.celebritycruises.com/xcel/cms-images/10d72afd212e856da9af2c4850214faf_05_06_25_WEB_Xcel_Preview_Sailing_Microsite.jpg" : img(flagship ? "virgin-sunset-sailing.jpg" : l.img)}
                  alt={l.id === "celebrity" ? "Celebrity Xcel sailing at sunset in a full side view" : flagship ? "Scarlet Lady sailing into a golden sunset, viewed from above with the full ship and its wake visible" : l.alt}
                  loading={i === 0 || l.id === "celebrity" ? "eager" : "lazy"}
                />
                {l.id === "viking" && <figcaption style={{fontSize: ".75rem", padding: ".4rem 0", lineHeight: 1.4}}><a href="https://commons.wikimedia.org/wiki/File:River_cruise_ship_Viking_Sigrun_-_ENI_07002109_-_on_the_Rhine_in_Cologne-9796.jpg" target="_blank" rel="noopener noreferrer">© Raimond Spekking / Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · cropped to fit.</figcaption>}
              </figure>
              <div className="cl-body reveal d1">
{l.id === "celebrity" ? (
                  <div className="celebrity-intro">
                    <div className="celebrity-intro-brand">
                      <p className="log">{l.k}</p>
                      <h3 className="display h-lg">
                        <img
                          className="celebrity-opening-wordmark"
                          src={img("celebrity/celebrity-x-wordmark.png")}
                          alt="Celebrity Cruises"
                          width={1524}
                          height={325}
                          loading="eager"
                        />
                      </h3>
                    </div>
                    <div className="celebrity-intro-copy">
                      <p className="cl-copy">{l.d}</p>
                      <p className="booking-note celebrity-transfer-note">
                        Contact Dean before reserving so your booking stays connected to my agency. I’ll handle the planning and stand behind you throughout. Already booked? Ask if your reservation can transfer to me. You’ll enter payment and booking details directly with Celebrity.
                      </p>
                      <div className="cl-actions">
                        <a className="btn btn-ink" href={`/plan/?line=${encodeURIComponent(l.name)}`}>
                          {l.bookLabel} <span className="arrow">→</span>
                        </a>
                      </div>
                      {l.browse && (
                        <p className="celebrity-browse">
                          <a className="cl-alt" href={l.browse} target="_blank" rel="noopener noreferrer">
                            Browse {l.name} itineraries (research only) ↗
                          </a>
                        </p>
                      )}
                      <FleetOfferButton cruiseLine={l.name} lineId={l.id} /><p><a className="cl-alt" href="/guides/virgin-vs-celebrity-lgbtq/">Compare Celebrity Cruises and Virgin Voyages →</a></p>

                    </div>
                  </div>
                ) : (
                  <>
                <p className={flagship ? "log log--center" : royal ? "log log--center royal-eyebrow" : l.id === "silversea" ? "log silversea-eyebrow" : "log"}>{l.k}</p>
                {l.id === "silversea" && <a className="silversea-official-logo" href="https://go.deanondeck.com/Silversea" target="_blank" rel="noopener noreferrer" aria-label="Explore Silversea with Dean"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Silversea.png" alt="Silversea official wordmark" loading="lazy" /></a>}
                <h3 className="display h-lg">
                  {l.id === "silversea" ? l.name
                    : royal ? <img className="royal-opening-wordmark" src={img("royal-caribbean/wordmark.png")} alt="Royal Caribbean®" width={3746} height={1556} loading="lazy" />
                    : l.id === "celebrity" ? <img className="celebrity-opening-wordmark" src={img("celebrity/celebrity-x-wordmark.png")} alt="Celebrity Cruises" width={1524} height={325} loading="lazy" />
                    : l.name}
                </h3>
                <p className="cl-copy">{l.d}</p>
                {l.points && (
                  <ul className="checklist">
                    {l.points.filter(p => !flagship || p !== "Ask Dean to check current offers and eligible extras").map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
                {l.id === "viking" && <p className="booking-note">Viking agency registration is pending approval. Contact Dean first about your preferred voyage before making a reservation. Viking’s official site is provided for itinerary research. Inquiries are welcome; no booking, fare, or agency attribution is confirmed until approval.</p>}
                {royal && <p className="booking-note royal-booking-note">Contact Dean first so your booking stays connected to my agency. Tell Dean what you’re looking for; he’ll handle the planning and send your official booking link. Already booked? Ask if your reservation can transfer so he can keep supporting you. You provide payment and booking details directly to Royal Caribbean; Dean On Deck never collects them.</p>}
                {!flagship && <div className="cl-actions">
                  {l.book ? (
                    <>
                      <a
                        className={`btn ${flagship ? "btn-scarlet" : "btn-ink"}`}
                        href={l.book}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {l.bookLabel} <span className="arrow">→</span>
                      </a>

                    </>
                  ) : (
                    <a className="btn btn-ink" href={l.id === "viking" ? "https://go.deanondeck.com/Viking" : `/plan/?line=${encodeURIComponent(l.name)}`}>
                      {l.bookLabel} <span className="arrow">→</span>
                    </a>
                  )}
                </div>}
                {!flagship && <FleetOfferButton cruiseLine={l.name} lineId={l.id} />}
                {l.browse && l.id !== "silversea" && <p><a className="cl-alt" href={l.browse} target="_blank" rel="noopener noreferrer">Browse {l.name} itineraries (research only) ↗</a></p>}
                

                  </>
                )}
              </div>
              </div>
              )}
              {flagship && <VirginAccommodations />}
              {flagship && c.rockstar && (
                <aside id="virgin-accommodations" className="cl-rockstar reveal d1" aria-label="Compare Mega RockStar Suites, RockStar Suites and Cabins & Sea Terraces">
                  <header className="virgin-comparison-heading">
                  <p className="log log--center">{c.rockstar.eyebrow}</p>
                  <h3 className="display h-md">{c.rockstar.heading}</h3>
                  <p>{c.rockstar.intro}</p>
                  <div className="cl-included">
                    <h4>{c.rockstar.includedTitle}</h4>
                    <ul className="virgin-checks">{c.rockstar.includedItems.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
                  </div>
                  </header>
                  <div className="virgin-tier-grid">
                  {[{title: c.rockstar.megaTitle, items: c.rockstar.megaItems}, {title: c.rockstar.coreTitle, items: c.rockstar.coreItems}].map(tier => (
                    <div className="cl-rockstar-tier" id={tier.title === c.rockstar?.megaTitle ? "virgin-mega-rockstar" : "virgin-rockstar"} key={tier.title}>
                      <h4><span className="virgin-comparison-icon" aria-hidden="true">{tier.title === c.rockstar?.megaTitle ? <svg viewBox="0 0 64 64" fill="currentColor"><path d="M9 46 5 17l15 13L32 8l12 22 15-13-4 29H9Zm1 5h44v7H10z"/></svg> : <svg viewBox="0 0 64 64" fill="currentColor"><path d="m32 5 8.6 17.6L60 25.4 46 39l3.3 19.2L32 49.1 14.7 58.2 18 39 4 25.4l19.4-2.8z"/></svg>}</span>{tier.title === c.rockstar?.megaTitle ? "Mega RockStar Suites" : "RockStar Suites"}</h4>
                      <ul className="virgin-checks">{tier.items.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
                    </div>
                  ))}
                  <div className="cl-rockstar-tier" id="virgin-non-rockstar">
                    <h4><span className="virgin-comparison-icon virgin-comparison-icon--red" aria-hidden="true"><svg viewBox="0 0 64 64" fill="currentColor"><path d="m32 5 8.6 17.6L60 25.4 46 39l3.3 19.2L32 49.1 14.7 58.2 18 39 4 25.4l19.4-2.8z"/></svg></span>Cabins &amp; Sea Terraces</h4>
                    <p>{c.rockstar.regular}</p>
                    <ul className="virgin-checks">{c.rockstar.nonItems.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
                  </div>
                  </div>
                  <footer className="virgin-comparison-footer">
                  <p className="booking-note">{c.rockstar.note}</p>
                  <a className="btn btn-ink" href="/plan/?line=Virgin%20Voyages">{c.rockstar.cta} <span className="arrow">→</span></a>
                  </footer>
                </aside>
              )}
              {royal && c.royal && (
                <div className="royal-comparison">
                  <section className="royal-feature royal-icon-feature" id="icon-of-the-seas" aria-labelledby="royal-icon-heading">
                    <figure className="royal-feature-photo">
                      <img src={img("royal-caribbean/icon-surfside.jpg")} alt="Families playing at Splashaway Bay in the Surfside neighborhood on Icon of the Seas" width={1499} height={1000} loading="lazy" />
                      <figcaption>Splashaway Bay · Icon of the Seas</figcaption>
                    </figure>
                    <div className="royal-feature-copy">
                      <p className="log">Family life on board</p>
                      <h3 id="royal-icon-heading">Icon of the Seas</h3>
                      <p>Spend the afternoon in Surfside, a neighborhood built for families. Kids can race down the slides at Splashaway Bay, and little ones have their own splash area at Baby Bay.</p>
                      <p>The three-level <strong>Ultimate Family Townhouse</strong> even has a slide inside the suite. You’ll find it in <strong>Explore Rooms &amp; Suites</strong> below.</p>
                    </div>
                  </section>
                  <section className="royal-feature" aria-labelledby="royal-accommodations-heading">
                    <figure className="royal-feature-photo">
                      <img src={img("royal-caribbean/crown-loft.jpg")} alt="Two-story Crown Loft Suite on Wonder of the Seas" width={1500} height={1000} loading="lazy" />
                      <figcaption>Crown Loft Suite · Wonder of the Seas</figcaption>
                    </figure>
                    <div className="royal-feature-copy">
                      <p className="log">Life on board</p>
                      <h3 id="royal-accommodations-heading">A room worth sailing for</h3>
                      <p>From a private balcony to a three-level family suite, discover a few of our favorite ways to stay at sea.</p>
                      <RoyalAccommodations logo={site.brand.logo} />
                      <p className="royal-rooms-note">Rooms and Royal Suite Class benefits vary by ship and suite. <a href="https://www.royalcaribbean.com/faq/questions/what-are-the-benefits-of-royal-suite-class" target="_blank" rel="noopener noreferrer">See suite benefits ↗</a></p>
                    </div>
                  </section>
                  <div className="royal-loyalty">
                    <div>
                      <p className="log">Crown &amp; Anchor Society</p>
                      <h4>Pinnacle Club</h4>
                      <p>The highest loyalty tier, reached at 700 cruise points.</p>
                    </div>
                    <a href="https://www.royalcaribbean.com/faq/questions/loyalty-program-benefits" target="_blank" rel="noopener noreferrer">See loyalty benefits ↗</a>
                  </div>
                </div>
              )}
              {l.id === "silversea" && <SilverseaFleetPreview />}
              {l.id === "silversea" && <SilverseaAccessibility />}
              {l.id === "silversea" && c.silversea && <SilverseaSuites included={c.silversea.included} note={c.silversea.note} />}
              {l.id === "celebrity" && <CelebritySuites />}
            </div>
          </section>
          {brandG && (
            <section className="band band--shell2" style={{background:"#faf6ed",color:"#14283e"}}><div className="wrap">
          <style>{`.pride-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.pride-card{display:flex;flex-direction:column;align-items:flex-start;background:#fffdf8;border:1px solid #d7c29a;padding:24px;gap:16px}.pride-card p{flex:1}.pride-card .atlantis-moments{display:block;line-height:1.65;font-size:.9rem;color:#526071}.pride-card .atlantis-moments span{display:inline;border:0;padding:0;background:none;border-radius:0}.pride-card .atlantis-moments span+span::before{content:' · ';color:#ab854a;font-weight:700;white-space:pre}.pride-card dialog{margin:auto;box-sizing:border-box}.pride-card dialog p{margin:12px 0}.pride-card dialog h3{margin:20px 0 12px}.pride-card .btn{white-space:normal;font-size:13px}.pride-card h3{font-size:25px;line-height:1.15}.pride-card img{width:100%;aspect-ratio:4/3;object-fit:cover}@media(max-width:1000px){.pride-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.pride-grid{grid-template-columns:1fr}}`}</style>
          <div className="pride-grid">
            {[
              {name:"Tryst Cruises", id:"tryst", description:"Tryst luxury gay cruises bring legendary nightlife to sea, uniting upscale hospitality with world-class DJs, iconic parties, live entertainment and beautiful destinations. Its full-ship charters turn the voyage into a floating Tryst destination, with vibrant social experiences and unforgettable nights.",logo:"/images/pride/tryst-logo.png",photo:"/images/pride/tryst-puerto-vallarta.jpg"},
              {name:"VACAYA", id:"vacaya", description:"VACAYA gay and LGBTQ+ vacations welcome the entire community and allies on adults-only full-ship cruises, intimate small-ship discovery voyages and resort escapes. Expect tailored entertainment, welcoming activities, memorable destinations and the freedom to celebrate, connect or simply relax together.",logo:"/images/pride/vacaya-logo.png",photo:"/images/pride/vacaya-nightlife.jpg"}
            ].map(provider => (
              <article className="pride-card" key={provider.id} id={provider.id === "tryst" || provider.id === "vacaya" ? provider.id : undefined}>
                {provider.id === "tryst" ? <><PridePhoto src={provider.photo} alt="Tryst Hospitality promotional photograph" loading="lazy" /><PridePhoto src={provider.logo} alt="Tryst Cruises logo" loading="lazy" style={{height:70,objectFit:"contain",aspectRatio:"auto"}} /></> : provider.id === "vacaya" ? <><PridePhoto src={provider.photo} alt="VACAYA nighttime deck celebration" loading="lazy" /><PridePhoto src={provider.logo} alt="VACAYA — open sea. open mind." loading="lazy" style={{height:70,objectFit:"contain",aspectRatio:"auto"}} /></> : <PridePhoto src={provider.id === "atlantis" ? "https://atlantisevents.com/wp-content/uploads/home-inline-Oasis-Tdance.jpg" : "https://www.amadeus-rivercruises.com/fileadmin/_processed_/0/d/csm_Lueftner_Cruises_AMADEUS_Nova_exterior_cruising_03_2d7f279e42.jpg"} alt={provider.id === "atlantis" ? "Atlantis Events onboard T-dance" : "AMADEUS Nova river cruise ship"} loading="lazy" />}<h3 className="display">{provider.name}</h3>
                <p>{provider.description}</p>
                {provider.id === "tryst" && <div className="atlantis-moments"><span>Boutique hospitality</span><span>Curated nightlife</span><span>Full-ship charters</span></div>}
                {provider.id === "vacaya" && <div className="atlantis-moments"><span>All LGBTQ+ identities welcome</span><span>Curated experiences</span><span>Big &amp; small ships</span></div>}
                {(provider.id === "vacaya" || provider.id === "tryst") && <a className="btn btn-ink" href={provider.id === "vacaya" ? "https://go.deanondeck.com/VACAYA" : "https://go.deanondeck.com/Tryst"}>Ask Dean About {provider.name} <span className="arrow">→</span></a>}
                {provider.id === "vacaya" ? <><button type="button" className="btn btn-ghost" onClick={() => (document.getElementById("vacaya-details") as HTMLDialogElement)?.showModal()}>Explore VACAYA <span className="arrow">→</span></button><dialog id="vacaya-details" aria-labelledby="vacaya-title" style={{width:"min(760px,94vw)",maxHeight:"90dvh",overflow:"auto",padding:24,border:"1px solid #d7c29a",background:"#fffdf8",color:"#152b43",borderRadius:8}}><form method="dialog" style={{textAlign:"right"}}><button type="submit" aria-label="Close VACAYA details">Close ×</button></form><h2 id="vacaya-title" className="display">Explore VACAYA</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,220px),1fr))",gap:12,margin:"16px 0"}}>{[{"src":"/images/pride/vacaya-escape.jpg","alt":"Guests together on deck"},{"src":"/images/pride/vacaya-entertainment.jpg","alt":"Live entertainment"},{"src":"/images/pride/vacaya-destinations.jpg","alt":"Remarkable destinations"}].map(photo=><figure key={photo.src} style={{margin:0}}><PridePhoto src={photo.src} alt={photo.alt} loading="lazy" style={{width:"100%",aspectRatio:"3/2",objectFit:"cover"}}/><figcaption>{photo.alt}</figcaption></figure>)}</div><p style={{fontSize:12}}>Experiences vary by voyage.</p><p>{provider.description}</p><p>Discover big-ship charters, small-ship adventures, resort escapes, themed celebrations, V-Dances and live entertainment. Experiences and ships vary by departure.</p><p><a className="btn btn-ink" href="https://go.deanondeck.com/VACAYA">Ask Dean About VACAYA →</a></p><p><a href="https://www.myvacaya.com/" target="_blank" rel="noopener noreferrer">Browse VACAYA vacations ↗</a></p><p><a href="https://www.myvacaya.com/press-center/image-logo-downloads/press-materials/" target="_blank" rel="noopener noreferrer">Explore official VACAYA photographs</a></p><form onSubmit={event => {event.preventDefault();const data=new FormData(event.currentTarget);window.location.href="https://wa.me/16178999774?text="+encodeURIComponent("Hi Dean, I am interested in "+String(data.get("cruiseLine"))+". Please contact me about upcoming options.");}}><label htmlFor="pride-cruise-interest">Which cruise line are you interested in?</label><select id="pride-cruise-interest" name="cruiseLine" defaultValue="VACAYA" style={{display:"block",width:"100%",padding:12,margin:"8px 0 16px"}}>{["Virgin Voyages","Viking","Silversea","Royal Caribbean","Celebrity Cruises","Atlantis Events","Brand g Vacations","Tryst Cruises","VACAYA","Not sure yet"].map(name=><option key={name}>{name}</option>)}</select><button type="submit" className="btn btn-ink">Contact Dean on WhatsApp</button></form><p><a href="/pride-at-sea/vacaya/">Contact form</a> · <a href="mailto:deanondeck1@gmail.com">Email Dean</a> · <a href="tel:+16178999774">617-899-9774</a></p></dialog></> : provider.id === "tryst" ? <><button type="button" className="btn btn-ghost" onClick={()=>(document.getElementById("tryst-details") as HTMLDialogElement)?.showModal()}>Explore Tryst <span className="arrow">→</span></button><dialog id="tryst-details" aria-labelledby="tryst-title" style={{width:"min(760px,94vw)",maxHeight:"90dvh",overflow:"auto",padding:24,border:"1px solid #c8a36b",background:"#fffdf8",color:"#152b43",borderRadius:8}}><form method="dialog" style={{textAlign:"right"}}><button type="submit" aria-label="Close Tryst details" style={{color:"inherit"}}>Close ×</button></form><p style={{color:"#80602c",letterSpacing:3}}>— AFTER DARK, AT SEA —</p><h2 id="tryst-title" className="display">Sunlit days. Extraordinary nights.</h2><PridePhoto src={provider.photo} alt="Tryst Hospitality promotional photograph" style={{aspectRatio:"16/9",objectFit:"cover"}}/><p>{provider.description}</p><h3>Two extraordinary escapes</h3><div style={{display:"grid",gap:16,margin:"16px 0 24px"}}><section style={{borderTop:"1px solid #d7c29a",padding:"16px 0"}}><h4 style={{fontSize:20,margin:"0 0 8px"}}>Celebrity Beyond</h4><div style={{color:"#80602c",fontWeight:600,marginBottom:6}}>6 Nights · 7 Days</div><strong>October 31 – November 6, 2027</strong><p>Departing Fort Lauderdale, with Halloween festivities, Puerto Plata, Samaná and Nassau.</p></section><section style={{borderTop:"1px solid #d7c29a",padding:"16px 0"}}><h4 style={{fontSize:20,margin:"0 0 8px"}}>Wonder of the Seas</h4><div style={{color:"#80602c",fontWeight:600,marginBottom:6}}>7 Nights · 8 Days</div><strong>February 4 – 11, 2028</strong><p>Departing Miami, visiting Samaná, San Juan and Philipsburg.</p></section></div><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,180px),1fr))",gap:12,margin:"20px 0"}}>{[{"src":"https://trystcruises.com/wp-content/uploads/2026/11/Image_Daddy_Issues__Masterbeat__STAMP2x.jpg.webp","alt":"Tryst signature parties"},{"src":"https://trystcruises.com/wp-content/uploads/2026/11/Image_World_Famous_Tryst_Brunch2x.jpg.webp","alt":"World-famous Tryst brunch"}].map(photo=><figure key={photo.src} style={{margin:0}}><PridePhoto src={photo.src} alt={photo.alt} loading="lazy" style={{width:"100%",aspectRatio:"3/2",objectFit:"cover"}}/><figcaption style={{color:"#80602c",fontSize:13}}>{photo.alt}</figcaption></figure>)}</div><p style={{fontSize:12}}>Experiences vary by voyage.</p><h3>Signature experiences</h3><p>Adults-only full-ship charters, iconic DJs, drag brunches, poolside celebrations and world-class dining. Programming varies by sailing.</p><p><a className="btn btn-ink" href="https://go.deanondeck.com/Tryst">Ask Dean About Tryst →</a></p><p><a href="https://trystcruises.com/" target="_blank" rel="noopener noreferrer">Browse Tryst sailings ↗</a></p><p><a style={{color:"#80602c"}} href="https://trystcruises.com/experience-2/" target="_blank" rel="noopener noreferrer">Discover official Tryst experiences</a></p><form onSubmit={event=>{event.preventDefault();const data=new FormData(event.currentTarget);window.location.href="https://wa.me/16178999774?text="+encodeURIComponent("Hi Dean, I am interested in "+String(data.get("cruiseLine"))+". Please contact me about upcoming options.");}}><label htmlFor="tryst-cruise-interest">Which cruise line are you interested in?</label><select id="tryst-cruise-interest" name="cruiseLine" defaultValue="Tryst Cruises" style={{display:"block",width:"100%",padding:12,margin:"8px 0 16px",background:"#fffdf8",color:"#201720"}}>{["Virgin Voyages","Silversea","Royal Caribbean","Celebrity Cruises","Atlantis Events","Brand g Vacations","Tryst Cruises","VACAYA","Not sure yet"].map(name=><option key={name}>{name}</option>)}</select><button type="submit" className="btn btn-ink" >Contact Dean on WhatsApp</button></form><p><a style={{color:"#80602c"}} href="/pride-at-sea/tryst-cruises/">Contact form</a> · <a style={{color:"#80602c"}} href="mailto:deanondeck1@gmail.com">Email Dean</a> · <a style={{color:"#80602c"}} href="tel:+16178999774">617-899-9774</a></p></dialog></> : <a className="btn btn-ink" href={provider.id === "atlantis" ? "#atlantis" : provider.id === "brand-g" ? "/pride-at-sea/brand-g-vacations/" : `/#contact`}>{provider.id === "atlantis" ? "Explore Atlantis" : provider.id === "brand-g" ? "Explore Brand g" : "Ask Dean About This Voyage"} <span className="arrow">→</span></a>}
                <FleetOfferButton cruiseLine={provider.name} lineId={provider.id} />
                {(provider.id === "tryst" || provider.id === "vacaya") && <a href={"https://wa.me/16178999774?text="+encodeURIComponent("Hi Dean, I'm interested in "+provider.name+" voyages. Please contact me about upcoming options.")} target="_blank" rel="noopener noreferrer">Or message Dean on WhatsApp ↗</a>}
              </article>
            ))}
          </div>
            </div></section>
          )}
          </div>
        );
      })}



      {/* ---- closing CTA ---- */}
      <section className="band band--black cl-cta" data-cms-id={id} data-cms-field="cta">
        <div className="wrap">
          <div className="sec-head center reveal">
            <p className="log log--center">{c.cta.eyebrow}</p>
            <h2 className="display h-lg">{renderInline(c.cta.heading)}</h2>
            <p className="lede">{c.cta.lede}</p>
            <div className="cl-cta-actions">
              {c.cta.actions.map((a) => (
                <a className={`btn btn-${a.variant}`} href={a.href} key={a.label}>
                  {a.label}
                  {a.arrow && (
                    <>
                      {" "}
                      <span className="arrow">→</span>
                    </>
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
      <FleetPageTools />
    </>
  );
}

