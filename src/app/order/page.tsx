import React from "react";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { SwahiliPattern } from "@/components/brand/SwahiliPattern";
import { DeliveryPartnerCards } from "@/components/order/DeliveryPartnerCards";
import { MediaSlot } from "@/components/ui/MediaSlot";

export const metadata = buildPageMetadata({
  title: "Order & Delivery — Uber Eats, Glovo, Bolt Food & Direct",
  description:
    "Order Nana Swahili Restaurant delivery across Westlands & Nairobi via Uber Eats, Glovo, Bolt Food, WhatsApp, or BBQ by Nana (0741 305 098). Pay cashless with M-Pesa Till 8445536.",
  path: "/order",
});

export default function OrderPage() {
  return (
    <div className="bg-[#FAF5EB] min-h-screen">
      <section className="hero-gradient relative overflow-hidden text-[#FAF5EB]">
        <SwahiliPattern variant="backdrop" className="absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#EAB32E]">
            Fresh Swahili Food Delivered
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
            Order Delivery or Pickup
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#FAF5EB]/85">
            Browse our{" "}
            <Link href="/menu" className="font-bold text-[#EAB32E] underline underline-offset-2">
              full menu
            </Link>{" "}
            or{" "}
            <Link href="/bbq" className="font-bold text-[#EAB32E] underline underline-offset-2">
              BBQ by Nana
            </Link>
            , then order directly or through your favourite Nairobi delivery app.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 pb-20 sm:px-6 lg:px-8 space-y-12">
        <DeliveryPartnerCards />

        <div className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#1A1415]">
            Packed fresh from our Westlands &amp; Kilimani kitchens
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { slot: "delivery-bowls", label: "Freshly packed Swahili Biryani & Curry bowls" },
              { slot: "delivery-rider", label: "Partner riders & direct dispatch" },
              { slot: "kilimani-promo", label: "Kilimani branch delivery (0741 305 098)" },
            ].map((item) => (
              <div
                key={item.slot}
                className="overflow-hidden rounded-2xl border border-[#DFD0BA] bg-white shadow-xs"
              >
                <MediaSlot
                  slotId={item.slot}
                  aspectClass="aspect-[4/3]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <p className="p-4 text-sm font-semibold text-[#1A1415]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
