import React from "react";
import Link from "next/link";
import { Wine, Sparkles, CalendarCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { getMenuBySection, siteConfig, assetsManifest } from "@/lib/site-config";
import { DrinksExplorer } from "@/components/drinks/DrinksExplorer";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { SmartVideo } from "@/components/ui/SmartVideo";

export const metadata = buildPageMetadata({
  title: "Drinks, Cocktails, Happy Hour, Wine & Bar Menu",
  description:
    "Explore the moody bar menu at Nana Swahili Restaurant Westlands: Happy Hour 2-for-1 cocktails, Kenyan Dawa, Sangria jars, mocktails, French & Kenyan wines, spirits, beers, shakes & fresh juices.",
  path: "/drinks",
});

export default function DrinksPage() {
  const barItems = getMenuBySection("drinks");
  const mainItems = getMenuBySection("main");
  const softAndCafeItems = mainItems.filter(
    (item) =>
      item.category === "Shakes, Juices & Softs" ||
      item.subcategory === "Tea & Coffee"
  );

  return (
    <div className="bar-moody-surface min-h-screen text-[#FAF5EB]">
      <section className="border-b border-[#EAB32E]/25">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#EAB32E]/40 bg-[#2B0810] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#EAB32E]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {siteConfig.hours.happyHour.display}
              </span>
              <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
                The Bar, Cocktails &amp; Refreshments
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#FAF5EB]/80">
                From Nairobi&rsquo;s classic honey-lime <strong>Dawa</strong> and sharing <strong>Sangria Jars</strong> to zero-proof mocktails, curated wines, single-shot &amp; bottle spirits, cold Kenyan beers, fresh tropical juices, and milkshakes.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/reservations"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#EAB32E] px-6 py-3 text-sm font-bold text-[#0D090A] hover:bg-[#F5CD6B]"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  Reserve for Happy Hour &amp; Jazz
                </Link>
                <Link
                  href="/menu"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <Wine className="h-4 w-4 text-[#EAB32E]" aria-hidden="true" />
                  Food Menu
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SmartVideo
                mp4Src={assetsManifest.videos["vid-drinks-bar"].mp4Src}
                posterSrc={assetsManifest.videos["vid-drinks-bar"].posterSrc}
                posterBlurDataURL={assetsManifest.videos["vid-drinks-bar"].posterBlurDataURL}
                alt={assetsManifest.videos["vid-drinks-bar"].alt}
                title={assetsManifest.videos["vid-drinks-bar"].title}
                priorityPoster
                ambientLoop
                aspectClass="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="rounded-3xl border border-[#EAB32E]/35 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { slot: "drinks-bar", caption: "Spicy Pineapple Margarita" },
            { slot: "drinks-bartender-pour", caption: "Signature Cocktails Mixed Fresh" },
            { slot: "drinks-wine-lamp", caption: "Evening Wine Service" },
          ].map((b) => (
            <div
              key={b.slot}
              className="overflow-hidden rounded-2xl border border-white/12 bg-white/[0.03]"
            >
              <MediaSlot
                slotId={b.slot}
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
              <p className="px-4 py-2.5 text-xs font-semibold text-[#EAB32E]">
                {b.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 pb-20 sm:px-6 lg:px-8">
        <DrinksExplorer
          barItems={barItems}
          softAndCafeItems={softAndCafeItems}
        />
      </section>
    </div>
  );
}
