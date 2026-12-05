import { loadSite } from "@/lib/cms/loader";
import { img } from "@/lib/media";

/* Stable business identity and website graph, without unsupported review ratings. */
export default function StructuredData() {
  const site = loadSite();
  const base = site.seo.url.replace(/\/$/, "");
  const agency = base + "/#agency";
  const person = base + "/#dean";
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        "@id": agency,
        name: "Dean On Deck Cruise Travel",
        alternateName: "On Deck",
        description: site.seo.description,
        url: base + "/",
        logo: new URL(img(site.brand.logo), base).href,
        image: new URL(site.seo.ogImage, base).href,
        founder: { "@id": person },
        sameAs: [site.social.instagram, site.social.facebook, site.social.tiktok].filter(Boolean),
        knowsAbout: ["Cruise travel", "Virgin Voyages", "Luxury cruises", "Family cruises", "LGBTQ+ cruises"]
      },
      {
        "@type": "Person",
        "@id": person,
        name: "Dean Satterfield",
        jobTitle: "Cruise Travel Advisor",
        worksFor: { "@id": agency },
        url: base + "/about/"
      },
      {
        "@type": "WebSite",
        "@id": base + "/#website",
        name: "Dean On Deck Cruise Travel",
        url: base + "/",
        publisher: { "@id": agency },
        inLanguage: "en-US"
      }
    ]
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
