import { img } from "@/lib/media";
import type { CSSProperties } from "react";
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
    image: "instagram/2026-12-09-hammock-post.jpg",
    alt: "Dean relaxing in a red hammock on a cruise ship",
    href: "https://www.instagram.com/p/DgwDznuCPGr/",
    label: "December 9 website launch post",
  },
  {
    image: "instagram/2026-12-07-wave-sale.jpg",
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
        <div className="insta-feed" aria-label="Recent Instagram posts">
          {instagramPosts.map((post) => (
            <a
              className="insta-feed-post"
              href={post.href}
              key={post.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={post.label}
              style={{ "--insta-image": `url("${img(post.image)}?v=20261211a")` } as CSSProperties}
            >
              <img src={`${img(post.image)}?v=20261211a`} alt={post.alt} loading="eager" decoding="async" />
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
