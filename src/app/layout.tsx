import type { Metadata, Viewport } from "next";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/700.css";
import "@fontsource/pacifico/400.css";
import "@fontsource/zilla-slab/600.css";
import "@fontsource/zilla-slab/700.css";
import "./globals.css";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildRestaurantJsonLd, getSiteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const viewport: Viewport = {
  themeColor: "#0D090A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${siteConfig.brand.name} — ${siteConfig.brand.onlineBrand} | Westlands, Nairobi`,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description:
    "Women-owned, halal-certified modern Swahili restaurant at Four Greenway, Westlands Road, Nairobi. Authentic coastal pilau, coconut curries, biryani, BBQ by Nana, Friday Jazz Nights & cashless dining.",
  keywords: [
    "Swahili restaurant Westlands",
    "best pilau Nairobi",
    "BBQ Westlands",
    "halal restaurant Westlands Nairobi",
    "Dine with Nana",
    "Nana Swahili Restaurant",
    "Friday Jazz Nights Nairobi",
    "Maharagwe ya Nazi Nairobi",
  ],
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/media/brand/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/media/brand/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/media/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName: `${siteConfig.brand.name} (${siteConfig.brand.onlineBrand})`,
    images: [
      {
        url: "/media/brand/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nana Swahili Restaurant — Bringing joy to food in Westlands, Nairobi",
      },
      {
        url: "/media/brand/og-square.jpg",
        width: 1200,
        height: 1200,
        alt: "Nana Swahili Restaurant — Dine with Nana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/media/brand/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <JsonLd data={buildRestaurantJsonLd()} />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileBottomBar />
      </body>
    </html>
  );
}
