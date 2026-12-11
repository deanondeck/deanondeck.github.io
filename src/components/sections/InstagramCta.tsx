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

import instagramFeed from "@/data/instagram-feed.json";

type InstagramPost = {
  id: string;
  image: string;
  alt: string;
  href: string;
  label: string;
};

const instagramPosts = instagramFeed.posts as InstagramPost[];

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
              style={{ "--insta-image": `url("${img(post.image)}?v=${post.id}")` } as CSSProperties}
            >
              <img src={`${img(post.image)}?v=${post.id}`} alt={post.alt} loading="eager" decoding="async" />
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
