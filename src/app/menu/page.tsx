import React from "react";
import Link from "next/link";
import { Flame, Wine, CalendarCheck } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { getMenuBySection } from "@/lib/site-config";
import { SwahiliPattern } from "@/components/brand/SwahiliPattern";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { MediaSlot } from "@/components/ui/MediaSlot";

export const metadata = buildPageMetadata({
  title: "Menu — Swahili Mains, Pilau, Curries, Breakfast & Grill",
  description:
    "Explore the complete Nana Swahili Restaurant menu in Westlands, Nairobi: Kenyan & Swahili breakfast, coastal pilau, coconut curries, biryani, whole tilapia, steaks, pastas, and snacks.",
  path: "/menu",
});

export default function MenuPage() {
  const mainItems = getMenuBySection("main");

  return (
    <div className="bg-[#FAF5EB] min-h-screen">
      <section className="hero-gradient relative overflow-hidden text-[#FAF5EB]">
        <SwahiliPattern variant="backdrop" className="absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#EAB32E]">
                Single-Kitchen 100% Halal Menu
              </p>
              <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
                Our Swahili &amp; Coastal Menu
              </h1>
              <p className="text-base text-[#FAF5EB]/85">
                Filter effortlessly by category, dietary preference, or budget. Looking for charcoal steaks &amp; ribs? Visit{" "}
                <Link href="/bbq" className="font-bold text-[#EAB32E] underline underline-offset-2">
                  BBQ by Nana
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/reservations"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#C81E2B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#A71622]"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                Reserve a Table
              </Link>
              <Link
                href="/order"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
              >
                Order Delivery
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-8 pb-2 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {[
            { slot: "breakfast-spread", label: "Breakfast & Coffee" },
            { slot: "dish-katlesi", label: "Coastal Starters" },
            { slot: "hero-chicken-fries", label: "Lunch & Dinner" },
            { slot: "breakfast-coffee", label: "Balcony Cafe" },
          ].map((card) => (
            <div
              key={card.slot}
              className="group relative overflow-hidden rounded-2xl border border-[#DFD0BA] bg-white shadow-xs"
            >
              <MediaSlot
                slotId={card.slot}
                aspectClass="aspect-[4/3]"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
              <div className="bg-white px-3 py-2 text-xs font-bold text-[#1A1415]">
                {card.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <MenuExplorer items={mainItems} />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          <Link
            href="/bbq"
            className="flex items-center justify-between gap-4 rounded-2xl border-2 border-[#1C1917] bg-[#F6EFE2] p-6 transition hover:shadow-md"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                <Flame className="h-4 w-4" aria-hidden="true" />
                Grill &amp; Choma Sub-Brand
              </span>
              <h2 className="mt-1 font-slab text-2xl font-bold text-[#1C1917]">
                Explore BBQ by Nana &rarr;
              </h2>
              <p className="mt-1 text-sm text-[#58494C]">
                T-Bone steaks, beef skewers, grilled salmon, lamb chops &amp; chapati wraps.
              </p>
            </div>
          </Link>

          <Link
            href="/drinks"
            className="flex items-center justify-between gap-4 rounded-2xl border border-[#EAB32E]/35 bg-[#0D090A] p-6 text-[#FAF5EB] transition hover:shadow-md"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EAB32E]">
                <Wine className="h-4 w-4" aria-hidden="true" />
                Full Bar &amp; Happy Hour
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Explore Drinks &amp; Cocktails &rarr;
              </h2>
              <p className="mt-1 text-sm text-[#FAF5EB]/75">
                Cocktails with Happy Hour for-2 pricing, mocktails, wines, spirits &amp; beers.
              </p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
