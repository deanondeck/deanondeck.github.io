import { img } from "@/lib/media";
import type { SectionProps } from "@/lib/cms/types";

type InstagramCtaContent = {
  script: string;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
};

const instagramPosts = [
  {
    image: "instagram/2026-12-10-southern-caribbean.webp",
    alt: "Virgin Voyages Southern Caribbean sailings for 2028–2029",
    href: "https://www.instagram.com/dean__on__deck/p/DgyK-n6peH_/",
    label: "December 10 Southern Caribbean post",
  },

  {
    image: "",
    alt: "Virgin Voyages hammock sea day",
    href: "https://www.instagram.com/p/DgwDznuCPGr/",
    label: "December 9 Virgin Voyages hammock post",
  },
  {
    image: "instagram/2026-12-01-beach-post.jpg",
    alt: "Virgin Voyages WAVE 2027 Sale post",
    href: "https://www.instagram.com/dean__on__deck/p/DgqTUv9JBTT/",
    label: "December 7 WAVE 2027 Sale post",
  },
];

/* The old site's "Follow the journey 🌊" Instagram band, now showing three
   recent existing posts linked to their original Instagram permalinks. */
export default function InstagramCta({ id, content }: SectionProps) {
  const c = content as InstagramCtaContent;
  return (
    <section className="band band--black insta" data-cms-id={id}>
      <div className="wrap insta-grid reveal">
        <div className="insta-feed" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }} aria-label="Recent Instagram posts">
          {instagramPosts.map((post) => !post.image ? (
            <div key={post.href} style={{ minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <iframe src="https://www.instagram.com/p/DgwDznuCPGr/embed/" title={post.label} loading="lazy" style={{ width: "100%", height: "280px", border: 0, background: "#fff" }} />
              <a href={post.href} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textAlign: "center", fontSize: "12px", padding: "6px" }}>View post on Instagram ↗</a>
            </div>
          ) : (
            <a
              className="insta-feed-post"
              href={post.href}
              key={post.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={post.label}
            >
              <img src={`${img(post.image)}?v=20261210b`} alt={post.alt} loading="eager" decoding="async" />
            </a>
          ))}
        </div>
        <div className="insta-body">
          <span className="script" data-cms-field="script">{c.script}</span>
          <h2 className="display h-md" style={{ marginBottom: "1rem" }} data-cms-field="heading">
            {c.heading}
          </h2>
          <p data-cms-field="body">
            {c.body}
          </p>
          <a href={c.ctaHref} target="_blank" rel="noopener noreferrer" className="btn btn-light" data-cms-field="ctaLabel">
            {c.ctaLabel} <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
