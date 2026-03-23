import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MiniCart from "@/components/MiniCart";
import PromoBanner from "@/components/PromoBanner";
import NewsletterPopup from "@/components/NewsletterPopup";
import AuthInitializer from "@/components/AuthInitializer";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "MenzoHub | Premium Men's Wear | Bold & Royal",
  description: "Experience power and royalty with MenzoHub. Premium men's wear designed for the modern man. Bold streetwear and sophisticated semi-formal collections.",
  keywords: ["MenzoHub", "Men's Fashion", "Premium Men's Wear", "Streetwear", "Luxury Clothing", "Men's Style", "Lion Logo Brand"],
  openGraph: {
    title: "MenzoHub | Premium Men's Wear",
    description: "Upgrade your style with MenzoHub's premium collections.",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased selection:bg-primary selection:text-white flex min-h-screen flex-col">
        <ThemeProvider>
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
        </ThemeProvider>
      </body>
    </html>
  );
}
