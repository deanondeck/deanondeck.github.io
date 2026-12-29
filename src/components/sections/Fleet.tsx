import { img } from "@/lib/media";
import { renderInline } from "@/lib/cms/markdown";
import type { SectionProps } from "@/lib/cms/types";

type FleetItem = { k: string; t: string; d: string; href?: string; img?: string };
type FleetContent = {
  eyebrow: string;
  heading: string;
  lede: string;
  items: FleetItem[];
  coming: string;
  ctaLabel: string;
  ctaHref: string;
};

/* "Discover Unique Voyages" — the old site's beyond-Virgin portfolio. */
export default function Fleet({ id, content, site }: SectionProps) {
  const c = content as FleetContent;
  return (
    <section className="band band--shell2" id="fleet" data-cms-id={id}>
      <style>{`
        @property --pride-orbit-angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
        @keyframes pride-panel-orbit { to { --pride-orbit-angle: 360deg; } }
        #fleet .pride-panel-border {
          position: absolute; inset: 0; z-index: 2; pointer-events: none; box-sizing: border-box;
          padding: 3px;
          background: conic-gradient(from var(--pride-orbit-angle, 0deg), #ff1744, #ff9100, #ffe700, #00cf57, #2196ff, #b12aff, #ff1744);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor; mask-composite: exclude;
          animation: pride-panel-orbit 8s linear infinite;
        }
        #fleet .pride-panel-glow {
          position: absolute; inset: 1px; z-index: 1; pointer-events: none;
          box-shadow: inset 0 0 10px 2px rgba(255, 255, 255, .35);
        }
        @media (prefers-reduced-motion: reduce) { #fleet .pride-panel-border { animation: none; } }
      `}</style>
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="log" data-cms-field="eyebrow">{c.eyebrow}</p>
          <h2 className="display h-lg" data-cms-field="heading">{renderInline(c.heading)}</h2>
          <p className="lede" data-cms-field="lede">{c.lede}</p>
        </div>
        <nav className="cruise-strip" aria-label="Explore cruise lines" data-cms-field="items">
          {c.items.map((item) => {
            const line = site.cruiseLines.find((entry) => entry.name === item.t);
            const photo = item.img ?? line?.img;
            return (
              <a className="cruise-panel" href={item.href ?? `/cruises/#${line?.id ?? "top-cruises"}`} key={item.t}>
                {photo && <img src={img(photo)} alt="" loading="lazy" />}
                {item.t === "Pride at Sea and Beyond" && (
                  <><span aria-hidden="true" className="pride-panel-glow" /><span aria-hidden="true" className="pride-panel-border" /></>
                )}
                <span className="cruise-panel-copy">
                  <span className="cruise-panel-k">Explore · {item.k}</span>
                  <span className="cruise-panel-title">{item.t}</span>
                  <span className="cruise-panel-desc">{item.d}</span>
                  <span className="cruise-panel-arrow" aria-hidden="true">Explore →</span>
                </span>
              </a>
            );
          })}
        </nav>
        <p className="coming reveal" data-cms-field="coming">{renderInline(c.coming)}</p>
        <div className="fleet-cta reveal">
          <a className="btn btn-ink" href={c.ctaHref} data-cms-field="ctaLabel">
            {c.ctaLabel} <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
