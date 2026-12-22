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
        "@type": "Organization",
        legalName: "On Deck LLC",
        "@id": agency,
        name: "Dean On Deck Cruise Travel",
        alternateName: "On Deck",
        description: site.seo.description,
        url: base + "/",
        logo: new URL(img(site.brand.logo), base).href,
        image: new URL(site.seo.ogImage, base).href,
        founder: { "@id": person },
        sameAs: [site.social.instagram, site.social.facebook, site.social.tiktok, site.social.googleReviews, "https://www.bing.com/maps/search?ss=id.ypid%3AYN24A61275CF56E99B"].filter(Boolean),
        telephone: "+1-617-899-9774",
        email: "deanondeck1@gmail.com",
        areaServed: [{ "@type": "Country", name: "United States" }, { "@type": "State", name: "Massachusetts" }, { "@type": "State", name: "Florida" }],
        knowsAbout: ["Cruise travel", "Virgin Voyages", "Adults-only cruises", "Luxury cruises", "Family cruises", "LGBTQ+ cruises", "Silversea", "Royal Caribbean", "Celebrity Cruises", "Atlantis Events", "Brand g Vacations", "VACAYA", "Tryst Cruises"]
      },
      {
        "@type": "Person",
        "@id": person,
        name: "Dean Satterfield",
        jobTitle: "Cruise Travel Advisor",
        knowsAbout: ["Virgin Voyages", "Cruise planning", "Adults-only cruises", "LGBTQ+ cruises"],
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
