import type { Metadata } from "next";
import { Fraunces, Public_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Hidayah Care Australia — Guided by care",
    template: "%s | Hidayah Care Australia",
  },
  description:
    "Household tasks, personal care and community access delivered on behalf of " +
    "registered NDIS providers in Melbourne's north — and directly for " +
    "self- and plan-managed NDIS participants.",
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: site.name,
    url: site.url,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/brand/icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/brand/apple-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AU"
      className={`${fraunces.variable} ${publicSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        {/* Organization structured data — helps Google associate the
            brand, contact email and service area with the site.

            Everything asserted here must be verified, because this is the
            form machines trust most. `knowsLanguage` used to list five
            community languages that have never been confirmed against the
            actual workforce; it was removed rather than restated as
            machine-readable fact, and goes back once the list is confirmed
            (see the flag in content/pages/home.ts). `areaServed` used to say
            Australia, then Victoria; it now matches the pages, which say
            Melbourne's north. There is no telephone: the site publishes
            email only. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["Organization", "LocalBusiness"],
              name: site.name,
              url: site.url,
              email: site.email,
              slogan: site.tagline,
              areaServed: { "@type": "City", name: "Melbourne", containedInPlace: { "@type": "State", name: "Victoria" } },
              identifier: {
                "@type": "PropertyValue",
                name: "ABN",
                value: site.abn.replace(/\s/g, ""),
              },
            }),
          }}
        />
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
