import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";
import MessengerChat from "@/components/MessengerChat";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600", "700", "900"],
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tambayan News — Trending Philippines & Southeast Asia News",
    template: "%s | Tambayan News"
  },
  description:
    "Real-time trending news from the Philippines and Southeast Asia, aggregated from trusted publishers. Join the conversation on our Facebook page.",
  openGraph: {
    type: "website",
    siteName: "Tambayan News",
    title: "Tambayan News — Trending Philippines & Southeast Asia News",
    description:
      "Real-time trending news from the Philippines and Southeast Asia, curated and updated throughout the day.",
    url: SITE_URL,
    locale: "en_PH"
  },
  twitter: {
    card: "summary_large_image",
    title: "Tambayan News",
    description: "Trending Philippines & Southeast Asia news, updated all day."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Tambayan News",
    url: SITE_URL,
    description:
      "Aggregated trending news from the Philippines and Southeast Asia.",
    publisher: {
      "@type": "Organization",
      name: "Tambayan News",
      sameAs: [process.env.NEXT_PUBLIC_FB_PAGE_URL].filter(Boolean)
    }
  };

  return (
    <html lang="en-PH" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        <MessengerChat />
        <Analytics />
      </body>
    </html>
  );
}
