import type { Metadata } from "next";
import RevealObserver from "@/components/RevealObserver";
import ScrollToTop from "@/components/ScrollToTop";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { getSectionComponent } from "@/lib/sections/registry";
import { buildPageStyleCss } from "@/lib/cms/styles";
import {
  listPageSlugs,
  loadPage,
  loadSite,
  paramsToSlug,
  pathForSlug,
  slugToParams,
} from "@/lib/cms/loader";

/* Single data-driven route for every page on the site.

   Each page is a JSON file under `content/pages/`. This optional catch-all
   pre-renders all of them at build time (static export), rendering their
   ordered section instances through the registry. Home is `index.json` (`/`);
   every other file maps to `/<slug>`. New pages added by the admin panel appear
   automatically on the next build — no code change. */

type Params = { slug?: string[] };

export function generateStaticParams(): Params[] {
  return listPageSlugs().map((slug) => ({ slug: slugToParams(slug) }));
}

// Only serve the pages we generated; anything else 404s (required for export).
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const key = paramsToSlug(slug);
  const page = loadPage(key);
  const site = loadSite();
  const { meta } = page;

  const description = meta.description ?? site.seo.description;
  const ogImage = meta.ogImage ?? site.seo.ogImage;
  const ogImageAlt = ogImage.includes("dean-on-deck-sharing-card-2026-12.png")
    ? "Dean On Deck Cruise Travel sharing card with Dean’s illustrated portrait, sunset ocean, red hammock, and signature brand messaging."
    : "Dean On Deck Cruise Travel";
  const canonical = key === "index" ? "/" : `${pathForSlug(key).replace(/\/$/, "")}/`;

  return {
    title: meta.title,
    description,
    alternates: { canonical },
    twitter: {
      card: "summary_large_image",
      title: meta.ogTitle ?? meta.title,
      description: meta.ogDescription ?? description,
      images: [{ url: ogImage, alt: ogImageAlt, width: 1200, height: 630, type: "image/png" }],
    },
    openGraph: {
      title: meta.ogTitle ?? meta.title,
      description: meta.ogDescription ?? description,
      url: canonical,
      siteName: site.seo.siteName,
      type: (meta.ogType as "website") ?? "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const key = paramsToSlug(slug);
  const page = loadPage(key);
  const site = loadSite();
  const isSubpage = key !== "index";
  const cmsCss = buildPageStyleCss(page.sections);

  return (
    <>
      {cmsCss ? (
        <style
          data-cms-styles=""
          dangerouslySetInnerHTML={{ __html: cmsCss }}
        />
      ) : null}
      <SiteHeader subpage={isSubpage} site={site} />
      <main id="top">
        {page.sections
          .filter((s) => !s.hidden)
          .map((section) => {
            const Section = getSectionComponent(section.type);
            if (!Section) return null;
            return (
              <Section
                key={section.id}
                id={section.id}
                content={section.content}
                site={site}
              />
            );
          })}
      </main>
      <SiteFooter subpage={isSubpage} site={site} />
      <RevealObserver />
      <ScrollToTop />
      <style>{`.mobile-advisor-bar{display:none}@media(max-width:760px){body{padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))}.mobile-advisor-bar{position:fixed;bottom:0;left:0;right:0;z-index:55;display:flex;gap:8px;justify-content:center;background:#091b30;padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px));border-top:1px solid #d9a84e}.mobile-advisor-bar a{flex:1;max-width:220px;text-align:center;padding:10px 8px;border-radius:4px;text-decoration:none;font-size:14px;font-weight:600;color:white;border:1px solid #d9a84e}.mobile-advisor-bar a:first-child{background:#7e243b}.mobile-advisor-bar a:focus-visible{outline:2px solid white;outline-offset:2px}button[aria-label="Back to top"]{bottom:calc(78px + env(safe-area-inset-bottom,0px)) !important}}`}</style>
      <nav className="mobile-advisor-bar" aria-label="Contact Dean"><a href="/plan/">Ask Dean</a><a href="https://wa.me/16178999774?text=Hi%20Dean!%20I%27m%20interested%20in%20planning%20a%20cruise%20and%20would%20love%20your%20help%20exploring%20my%20options." target="_blank" rel="noopener noreferrer">WhatsApp</a></nav>
    </>
  );
}
