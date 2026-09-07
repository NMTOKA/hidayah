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

const SITE_URL = "https://hidayahhealthcare.com.au";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hidayah Health Care Australia — Guided by care",
    template: "%s | Hidayah Health Care Australia",
  },
  description:
    "Aged care, disability and NDIS support delivered with respect for who you are. " +
    "Support at Home, CHSP, private care and healthcare staffing across Australia.",
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "Hidayah Health Care Australia",
    url: SITE_URL,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/brand/favicon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AU"
      className={`${fraunces.variable} ${publicSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        {/* Organization structured data — helps Google associate the
            brand, phone number and service area with the site. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["Organization", "MedicalBusiness"],
              name: site.name,
              url: site.url,
              telephone: site.phone,
              slogan: site.tagline,
              areaServed: { "@type": "Country", name: "Australia" },
              knowsLanguage: ["en", "ar", "tr", "ur", "so", "bn"],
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
