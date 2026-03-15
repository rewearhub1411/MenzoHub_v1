import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MiniCart from "@/components/MiniCart";
import PromoBanner from "@/components/PromoBanner";
import NewsletterPopup from "@/components/NewsletterPopup";
import AuthInitializer from "@/components/AuthInitializer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MenzoHub | Premium Essentials for the Modern Man",
  description: "Discover curated premium clothing, essentials, and luxury streetwear at MenzoHub. Crafted for excellence and designed for the modern style-conscious man.",
  keywords: ["MenzoHub", "Men's Fashion", "Premium Essentials", "Streetwear", "Luxury Clothing", "Men's Style"],
  openGraph: {
    title: "MenzoHub | Premium Essentials",
    description: "Premium clothing for the modern individual.",
    url: "https://menzohub.com",
    siteName: "MenzoHub",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MenzoHub | Premium Essentials",
    description: "Premium clothing for the modern individual.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-zinc-900 selection:text-white dark:selection:bg-white dark:selection:text-zinc-900 flex min-h-screen flex-col`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ClothingStore",
              "name": "MenzoHub",
              "image": "https://menzohub.com/logo.png",
              "@id": "https://menzohub.com",
              "url": "https://menzohub.com",
              "telephone": "",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "ITI Chungi Naka, Katangi Road",
                "addressLocality": "Jabalpur",
                "addressRegion": "MP",
                "postalCode": "482002",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 23.1815,
                "longitude": 79.9101
              },
              "sameAs": [
                "https://www.instagram.com/menzohub.jbp_official/"
              ]
            })
          }}
        />
        <AuthInitializer />
        <PromoBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MiniCart />
        <NewsletterPopup />
      </body>
    </html>
  );
}
