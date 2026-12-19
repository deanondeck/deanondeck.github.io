import type { Metadata } from "next";
import Script from "next/script";
import { Noto_Serif, Corinthia, Montserrat, Oswald, Cormorant_Garamond } from "next/font/google";
import StructuredData from "@/components/StructuredData";
import { loadSite } from "@/lib/cms/loader";
import "./globals.css";
import "./celebrity.css";

/* Deployment retry after transient Google font fetch error.\n   Reference pairing (happyjetsetter.com): Noto Serif carries every heading,
   Corinthia supplies the handwritten flourishes; body copy rides the system
   sans stack (set in globals.css — no webfont needed). */
const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const silverseaType = Cormorant_Garamond({ variable: "--font-silversea", subsets: ["latin"], weight: ["500", "600"], display: "swap" });

const brandType = Oswald({ variable: "--font-brand-condensed", subsets: ["latin"], weight: ["500"], display: "swap" });

const virginType = Montserrat({ variable: "--font-virgin-preview", subsets: ["latin"], weight: ["600", "700", "800"], display: "swap" });

const corinthia = Corinthia({
  variable: "--font-corinthia",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

/* Site-wide metadata defaults. Per-page overrides (title, description,
   canonical, OG) come from each page's `meta` block via generateMetadata in
   the catch-all route. */
export function generateMetadata(): Metadata {
  const site = loadSite();
  const ogImageUrl = `${site.seo.url}${site.seo.ogImage}`;
  const ogImageAlt = "Dean On Deck Cruise Travel sharing card with Dean’s illustrated portrait, sunset ocean, red hammock, and signature brand messaging.";
  return {
    metadataBase: new URL(site.seo.url),
    verification: { other: { "msvalidate.01": "75A6C563882ADCE2996BC80DA6CB663B" } },
    title: site.seo.title,
    description: site.seo.description,
    keywords: site.seo.keywords,
    robots: { index: new URL(site.seo.url).hostname !== "deanondeck.github.io", follow: true },
    alternates: { canonical: "/" },
    openGraph: {
      title: site.seo.ogTitle,
      description: site.seo.ogDescription,
      url: site.seo.url,
      siteName: site.seo.siteName,
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: site.seo.ogTitle,
      description: site.seo.ogDescription,
      images: [{ url: ogImageUrl, alt: ogImageAlt, width: 1200, height: 630, type: "image/png" }],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${notoSerif.variable} ${corinthia.variable} ${virginType.variable} ${brandType.variable} ${silverseaType.variable} antialiased`}
    >
      <head>
        <script src="https://analytics.ahrefs.com/analytics.js" data-key="j9eHghxKXLNJOffCR2rryg" async />
      </head>
      <body>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-CM4FE769SL" strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-CM4FE769SL');
        `}</Script>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
