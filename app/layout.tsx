import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { SITE } from "../config/site";
import { StoreProvider } from "../lib/store";

/* Self-hosted fonts (fast, no Google Fonts request) */
import "@fontsource-variable/inter";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/noto-sans-devanagari/400.css";
import "@fontsource/noto-sans-devanagari/600.css";
import "@fontsource/noto-sans-gurmukhi/400.css";
import "@fontsource/noto-sans-gurmukhi/600.css";
import "./globals.css";

/* ===================== LOCAL SEO ===================== */
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Rikhi Dry Fruits | Dry Fruits Shop in Civil Lines, Ludhiana · Gift Trays & Hampers",
  description:
    "Rikhi Dry Fruits & Karyana Store: dry fruits shop in Civil Lines, Ludhiana, near Green Park. Badam, kaju, akhrot, jumbo pista, Diwali & wedding gift trays and jar sets. Order on WhatsApp +91 82840 54400.",
  keywords: [
    "dry fruits shop in Ludhiana", "dry fruits near Green Park", "karyana store in Civil Lines Ludhiana",
    "dry fruit gift tray Ludhiana", "Diwali dry fruit hampers Ludhiana", "shagun dry fruit platter Ludhiana",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "en_IN", url: "/", siteName: SITE.name,
    title: "Rikhi Dry Fruits, Civil Lines, Ludhiana",
    description: "Purity you can taste. Trust you can gift. Premium dry fruits & gift trays in Ludhiana.",
    images: [{ url: "/images/brand/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/images/brand/icon-32.png", apple: "/images/brand/icon-180.png" },
  other: { "geo.region": "IN-PB", "geo.placename": "Ludhiana", "geo.position": `${SITE.geo.lat};${SITE.geo.lng}` },
};

export const viewport: Viewport = { themeColor: "#040d20", width: "device-width", initialScale: 1, viewportFit: "cover" };

/* LocalBusiness schema: helps Google show the store in local results.
   ✏️ Add "openingHours": ["Mo-Sa 09:30-21:00"] once your timings are final. */
const schema = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: SITE.name,
  alternateName: "Rikhi Dry Fruit",
  description: "Dry fruits shop in Civil Lines, Ludhiana: almonds, cashews, walnuts, pistachios, gift trays and hampers.",
  url: SITE.url,
  image: `${SITE.url}/images/brand/og-image.jpg`,
  logo: `${SITE.url}/images/brand/icon-512.png`,
  telephone: "+91-82840-54400",
  address: {
    "@type": "PostalAddress", streetAddress: "Main Hambran Rd, Green Park, Civil Lines",
    addressLocality: "Ludhiana", addressRegion: "Punjab", postalCode: "141001", addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  hasMap: SITE.googleMapsUrl,
  areaServed: { "@type": "City", name: "Ludhiana" },
  currenciesAccepted: "INR",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {SITE.gaMeasurementId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaMeasurementId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${SITE.gaMeasurementId}');`}
            </Script>
          </>
        )}
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
