import React from "react";
import Link from "next/link";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { buildPageMetadata } from "@/lib/seo";
import { galleryItems, siteConfig } from "@/lib/site-config";
import { SwahiliPattern } from "@/components/brand/SwahiliPattern";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";

export const metadata = buildPageMetadata({
  title: "Photo Gallery — Dishes, Terrace & Friday Jazz Nights",
  description:
    "Explore food photography, indoor dining spaces, outdoor garden seating, and Friday Jazz Nights at Nana Swahili Restaurant in Westlands, Nairobi.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <div className="bg-[#FAF5EB] min-h-screen">
      <section className="hero-gradient relative overflow-hidden text-[#FAF5EB]">
        <SwahiliPattern variant="backdrop" className="absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#EAB32E]">
                Visual Showcase
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
                Inside Nana Swahili Restaurant
              </h1>
              <p className="mt-2 max-w-xl text-base text-[#FAF5EB]/85">
                Food, cozy indoor corners, outdoor terrace tables, and lively Friday Jazz evenings. Click any frame to inspect full-size.
              </p>
            </div>
            <div className="flex gap-3">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#EAB32E]/45 bg-[#2B0810] px-5 py-2.5 text-sm font-bold text-[#EAB32E] hover:bg-[#4A0D19]"
              >
                <InstagramIcon className="h-4 w-4" />
                {siteConfig.contact.instagramHandle}
              </a>
              <Link
                href="/reservations"
                className="inline-flex min-h-[46px] items-center rounded-full bg-[#C81E2B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#A71622]"
              >
                Book a Table
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 pb-20 sm:px-6 lg:px-8">
        <GalleryLightbox items={galleryItems} />
      </section>
    </div>
  );
}
