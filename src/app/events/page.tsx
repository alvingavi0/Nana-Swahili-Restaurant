import React from "react";
import Link from "next/link";
import { Music, Users, Utensils, Sparkles, Calendar } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig, assetsManifest } from "@/lib/site-config";
import { SwahiliPattern } from "@/components/brand/SwahiliPattern";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { SmartVideo } from "@/components/ui/SmartVideo";
import { EnquiryForm } from "@/components/events/EnquiryForm";

export const metadata = buildPageMetadata({
  title: "Events, Friday Jazz Nights & Private Dining",
  description:
    "Host celebrations, corporate dinners, group Swahili platters, or reserve your Friday Jazz Night table at Nana Swahili Restaurant in Westlands, Nairobi.",
  path: "/events",
});

export default function EventsPage() {
  return (
    <div className="bg-[#FAF5EB] min-h-screen">
      <section className="hero-gradient relative overflow-hidden text-[#FAF5EB]">
        <SwahiliPattern variant="backdrop" className="absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#EAB32E]/40 bg-[#2B0810] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#EAB32E]">
                <Music className="h-3.5 w-3.5" aria-hidden="true" />
                Live Music &amp; Gatherings
              </span>
              <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
                Friday Jazz Nights &amp; Private Dining
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#FAF5EB]/85">
                {siteConfig.events.fridayJazz.summary} Plus intimate private spaces for birthdays, family feasts, and corporate dinners in Westlands.
              </p>
            </div>
            <div className="lg:col-span-5">
              <SmartVideo
                mp4Src={assetsManifest.videos["vid-events-jazz"].mp4Src}
                posterSrc={assetsManifest.videos["vid-events-jazz"].posterSrc}
                posterBlurDataURL={assetsManifest.videos["vid-events-jazz"].posterBlurDataURL}
                alt={assetsManifest.videos["vid-events-jazz"].alt}
                title={assetsManifest.videos["vid-events-jazz"].title}
                priorityPoster
                ambientLoop={false}
                controls
                aspectClass="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="rounded-3xl border border-[#EAB32E]/35 shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        {/* Highlights */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="overflow-hidden rounded-3xl border border-[#DFD0BA] bg-white shadow-xs">
            <MediaSlot slotId="jazz-cocktails-still" aspectClass="aspect-[16/10]" sizes="(max-width: 768px) 100vw, 33vw" />
            <div className="p-6 space-y-3">
              <Music className="h-6 w-6 text-[#B11723]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#1A1415]">
                Friday Jazz Nights
              </h2>
              <p className="text-sm text-[#58494C] leading-relaxed">
                Every Friday from 6:30 PM. Smooth live jazz, Happy Hour cocktails for two, and full dinner service under the Westlands sky.
              </p>
              <Link
                href="/reservations"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B11723] hover:underline"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book a Friday Table
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#DFD0BA] bg-white shadow-xs">
            <MediaSlot slotId="corporate-dinner" aspectClass="aspect-[16/10]" sizes="(max-width: 768px) 100vw, 33vw" />
            <div className="p-6 space-y-3">
              <Users className="h-6 w-6 text-[#B11723]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#1A1415]">
                Private Dining &amp; Celebrations
              </h2>
              <p className="text-sm text-[#58494C] leading-relaxed">
                Dedicated group seating for birthdays, bridal showers, family reunions, and executive corporate dinners with 100% halal menus.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#DFD0BA] bg-white shadow-xs">
            <MediaSlot slotId="corporate-buffet" aspectClass="aspect-[16/10]" sizes="(max-width: 768px) 100vw, 33vw" />
            <div className="p-6 space-y-3">
              <Utensils className="h-6 w-6 text-[#B11723]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#1A1415]">
                Group &amp; Sharing Platters
              </h2>
              <p className="text-sm text-[#58494C] leading-relaxed">
                Curated tables featuring Beef &amp; Chicken Pilau, Coconut Curries, Biryani, Spiced Goat Ribs, Beef Skewers, Samosas, and Mahamri.
              </p>
            </div>
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#8A5A00]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Tailored Group Proposals
            </div>
            <h2 className="font-display text-3xl font-bold text-[#1A1415]">
              Plan your celebration or corporate dinner
            </h2>
            <p className="text-sm sm:text-base text-[#58494C] leading-relaxed">
              Share your preferred date, guest count, and platter wishes. Our Westlands events coordinator will reply quickly with custom menu &amp; table options.
            </p>
            <MediaSlot
              slotId="private-dining"
              aspectClass="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="rounded-3xl border border-[#DFD0BA]"
            />
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
