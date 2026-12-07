import React from "react";
import Link from "next/link";
import { Clock, MapPin, Phone, ShieldCheck, Music } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { getPrimaryLocation, siteConfig } from "@/lib/site-config";
import { SwahiliPattern } from "@/components/brand/SwahiliPattern";
import { ReservationForm } from "@/components/reservations/ReservationForm";
import { MediaSlot } from "@/components/ui/MediaSlot";

export const metadata = buildPageMetadata({
  title: "Reserve a Table — Westlands, Nairobi",
  description:
    "Book your lunch, dinner, outdoor terrace, private dining, or Friday Jazz Night table at Nana Swahili Restaurant, Four Greenway, Westlands Road, Nairobi.",
  path: "/reservations",
});

export default function ReservationsPage() {
  const primary = getPrimaryLocation();

  return (
    <div className="bg-[#FAF5EB] min-h-screen">
      <section className="hero-gradient relative overflow-hidden text-[#FAF5EB]">
        <SwahiliPattern variant="backdrop" className="absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#EAB32E]">
            Dine with Nana
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
            Reserve a Table
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#FAF5EB]/85">
            Reservations are recommended for lunch, dinner, and Friday Jazz Nights. Request your table below and confirm instantly on WhatsApp if you prefer.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ReservationForm />
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl border border-[#DFD0BA] bg-white p-6 space-y-4 shadow-xs">
              <h2 className="font-display text-xl font-bold text-[#1A1415]">
                Good to know before you arrive
              </h2>
              <div className="space-y-3 text-sm text-[#58494C]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B11723]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#1A1415]">{primary.name}:</strong>{" "}
                    {primary.addressLine}, {primary.city}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B11723]" aria-hidden="true" />
                  <span>{siteConfig.hours.displaySummary}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Music className="mt-0.5 h-4 w-4 shrink-0 text-[#B11723]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#1A1415]">Friday Jazz Nights:</strong> Live jazz from 6:30 PM; book outdoor terrace seats early.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B11723]" aria-hidden="true" />
                  <span>
                    100% halal-certified kitchen, vegetarian options, free parking, free Wi-Fi, cashless payments (Till {siteConfig.payments.mpesaTill}).
                  </span>
                </div>
              </div>

              <div className="border-t border-[#F1E6D4] pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8A5A00]">
                  Need same-hour seating?
                </p>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2B0810] px-4 py-3 text-sm font-bold text-[#EAB32E] hover:bg-[#4A0D19]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#DFD0BA] bg-white shadow-xs">
              <MediaSlot
                slotId="outdoor-terrace"
                aspectClass="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <p className="px-5 py-3 text-xs font-medium text-[#58494C]">
                Breezy outdoor balcony seating available alongside cozy indoor booths.
              </p>
            </div>

            <div className="rounded-3xl border border-[#DFD0BA] bg-[#F1E6D4]/70 p-6 space-y-2">
              <h3 className="font-display text-lg font-bold text-[#1A1415]">
                Planning a party of 10+ or corporate event?
              </h3>
              <p className="text-sm text-[#58494C]">
                Check out our private dining spaces and custom Swahili sharing platters.
              </p>
              <Link
                href="/events"
                className="inline-block pt-1 text-sm font-bold text-[#B11723] underline underline-offset-2"
              >
                Go to Events &amp; Private Dining &rarr;
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
