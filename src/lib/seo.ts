import type { Metadata } from "next";
import { getPrimaryLocation, siteConfig } from "./site-config";

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";
}

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const baseUrl = getSiteUrl();
  const canonical = `${baseUrl}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: `${siteConfig.brand.name} — ${siteConfig.brand.onlineBrand}`,
      locale: "en_KE",
      type: "website",
      images: [
        {
          url: `${baseUrl}/media/brand/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${baseUrl}/media/brand/og-image.jpg`],
    },
  };
}

export function buildRestaurantJsonLd() {
  const baseUrl = getSiteUrl();
  const primary = getPrimaryLocation();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Restaurant",
        "@id": `${baseUrl}/#restaurant`,
        name: siteConfig.brand.name,
        alternateName: siteConfig.brand.onlineBrand,
        description: siteConfig.brand.positioning,
        url: baseUrl,
        logo: `${baseUrl}/media/brand/nana-logo-full.png`,
        image: [
          `${baseUrl}/media/brand/og-image.jpg`,
          `${baseUrl}/media/images/hero/nana-westlands-interior-wide.jpg`,
          `${baseUrl}/media/images/menu/swahili-mains/beef-pilau-plated.jpg`,
        ],
        telephone: siteConfig.contact.phone,
        servesCuisine: ["Swahili", "Kenyan Coastal", "BBQ", "Continental", "Seafood"],
        priceRange: "KES 1,000 - 2,000",
        acceptsReservations: true,
        paymentAccepted: siteConfig.payments.methods.join(", "),
        hasMenu: `${baseUrl}/menu`,
        sameAs: [siteConfig.contact.instagramUrl],
        address: {
          "@type": "PostalAddress",
          streetAddress: primary.addressLine,
          addressLocality: primary.neighborhood,
          addressRegion: primary.city,
          addressCountry: "KE",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: primary.coordinates.lat,
          longitude: primary.coordinates.lng,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "07:00",
            closes: "22:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: siteConfig.rating.score,
          reviewCount: siteConfig.rating.reviewCount,
        },
      },
      {
        "@type": "MusicEvent",
        "@id": `${baseUrl}/events#friday-jazz`,
        name: siteConfig.events.fridayJazz.title,
        description: siteConfig.events.fridayJazz.summary,
        image: `${baseUrl}/media/images/events/jazz-nights-friday.jpg`,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        eventSchedule: {
          "@type": "Schedule",
          repeatFrequency: "P1W",
          byDay: "https://schema.org/Friday",
          startTime: "18:30:00+03:00",
        },
        location: {
          "@type": "Place",
          name: siteConfig.brand.name,
          address: {
            "@type": "PostalAddress",
            streetAddress: primary.addressLine,
            addressLocality: primary.neighborhood,
            addressRegion: primary.city,
            addressCountry: "KE",
          },
        },
        organizer: {
          "@type": "Organization",
          name: siteConfig.brand.name,
          url: baseUrl,
        },
      },
    ],
  };
}
