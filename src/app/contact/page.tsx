import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Wifi,
  Car,
  CreditCard,
  AlertTriangle,
} from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildWhatsAppUrl,
  getEnabledLocations,
  getPrimaryLocation,
  siteConfig,
} from "@/lib/site-config";
import { SwahiliPattern } from "@/components/brand/SwahiliPattern";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { LocationMapEmbed } from "@/components/ui/LocationMapEmbed";

export const metadata = buildPageMetadata({
  title: "Contact & Locations — Westlands Road & Kilimani, Nairobi",
  description:
    "Directions, opening hours, phone, WhatsApp (+254 712 105 127), BBQ order line (0741 305 098), free parking, Wi-Fi, and cashless payment details for Nana Swahili Restaurant.",
  path: "/contact",
});

export default function ContactPage() {
  const locations = getEnabledLocations();
  const primary = getPrimaryLocation();

  return (
    <div className="bg-[#FAF5EB] min-h-screen">
      <section className="hero-gradient relative overflow-hidden text-[#FAF5EB]">
        <SwahiliPattern variant="backdrop" className="absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#EAB32E]">
            Visit Us in Nairobi
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
            Contact &amp; Locations
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#FAF5EB]/85">
            Find our Westlands flagship at Four Greenway, Westlands Road — with complimentary on-site parking, fast Wi-Fi, and indoor or terrace seating.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 pb-20 sm:px-6 lg:px-8 space-y-12">
        {/* Direct Contact Strip */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`tel:${siteConfig.contact.phone}`}
            className="rounded-2xl border border-[#DFD0BA] bg-white p-5 transition hover:border-[#C81E2B]"
          >
            <Phone className="h-5 w-5 text-[#B11723]" aria-hidden="true" />
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#8A5A00]">
              Main Restaurant Line
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#1A1415]">
              {siteConfig.contact.phoneDisplay}
            </p>
          </a>

          <a
            href={buildWhatsAppUrl("Jambo Nana Swahili Restaurant!")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-[#DFD0BA] bg-white p-5 transition hover:border-[#166534]"
          >
            <MessageCircle className="h-5 w-5 text-[#166534]" aria-hidden="true" />
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#8A5A00]">
              WhatsApp Reservations &amp; Orders
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#1A1415]">
              {siteConfig.contact.phoneDisplay}
            </p>
          </a>

          <a
            href={`tel:${siteConfig.contact.bbqPhone}`}
            className="rounded-2xl border border-[#DFD0BA] bg-[#F6EFE2] p-5 transition hover:border-[#B91C1C]"
          >
            <Phone className="h-5 w-5 text-[#B91C1C]" aria-hidden="true" />
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
              BBQ by Nana Direct
            </p>
            <p className="mt-1 font-slab text-lg font-bold text-[#1C1917]">
              {siteConfig.contact.bbqPhoneDisplay}
            </p>
          </a>

          <a
            href={siteConfig.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-[#DFD0BA] bg-white p-5 transition hover:border-[#C81E2B]"
          >
            <InstagramIcon className="h-5 w-5 text-[#B11723]" />
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#8A5A00]">
              Instagram
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#1A1415]">
              {siteConfig.contact.instagramHandle}
            </p>
          </a>
        </div>

        {/* Data-Driven Locations Array + Hours */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#1A1415]">
              Our Branches
            </h2>

            {locations.map((loc) => (
              <article
                key={loc.id}
                className="rounded-3xl border border-[#DFD0BA] bg-white p-6 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-[#B11723]" aria-hidden="true" />
                      <h3 className="font-display text-xl font-bold text-[#1A1415]">
                        {loc.name}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm text-[#58494C]">
                      {loc.addressLine}, {loc.city}, {loc.country}
                    </p>
                  </div>
                  <a
                    href={loc.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-full bg-[#2B0810] px-4 py-2 text-xs font-bold text-[#EAB32E] hover:bg-[#4A0D19]"
                  >
                    Get Directions
                  </a>
                </div>

                {!loc.confirmed && loc.statusNote && (
                  <p className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-900 border border-amber-200">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                    <span>{loc.statusNote}</span>
                  </p>
                )}

                <ul className="space-y-1.5 pt-1 text-xs sm:text-sm text-[#58494C]">
                  {loc.amenities.map((a) => (
                    <li key={a} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B11723]" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-3xl border border-[#DFD0BA] bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-[#B11723]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-[#1A1415]">
                  Opening Hours
                </h2>
              </div>
              <ul className="divide-y divide-[#F1E6D4] text-sm">
                {siteConfig.hours.schedule.map((row) => (
                  <li key={row.days} className="flex items-center justify-between py-2.5 gap-3">
                    <span className="font-semibold text-[#1A1415]">{row.days}</span>
                    <span className="text-[#58494C]">{row.display}</span>
                  </li>
                ))}
              </ul>
              {siteConfig.hours.TODO_CONFIRM_WITH_OWNER && (
                <p className="rounded-xl bg-[#FAF5EB] p-3 text-xs text-[#58494C] border border-[#DFD0BA]">
                  <strong>Hours Note:</strong> Reported daily roughly 7:00 AM – 10:00 PM (some listings report 10:00 AM or 11:00 AM openings). Call {siteConfig.contact.phoneDisplay} to confirm early breakfast seating.
                </p>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#DFD0BA] bg-white p-4 text-xs">
                <Car className="h-5 w-5 text-[#B11723]" aria-hidden="true" />
                <p className="mt-2 font-bold text-[#1A1415]">Free On-Site Parking</p>
                <p className="mt-0.5 text-[#58494C]">Available for Westlands diners</p>
              </div>
              <div className="rounded-2xl border border-[#DFD0BA] bg-white p-4 text-xs">
                <Wifi className="h-5 w-5 text-[#B11723]" aria-hidden="true" />
                <p className="mt-2 font-bold text-[#1A1415]">Complimentary Wi-Fi</p>
                <p className="mt-0.5 text-[#58494C]">Work-friendly lunch tables</p>
              </div>
              <div className="rounded-2xl border border-[#DFD0BA] bg-white p-4 text-xs">
                <CreditCard className="h-5 w-5 text-[#B11723]" aria-hidden="true" />
                <p className="mt-2 font-bold text-[#1A1415]">100% Cashless</p>
                <p className="mt-0.5 text-[#58494C]">Till {siteConfig.payments.mpesaTill} &amp; Cards</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#DFD0BA] bg-white shadow-xs">
              <MediaSlot
                slotId="westlands-interior"
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <p className="px-5 py-3 text-xs font-medium text-[#58494C]">
                Inside our sunlit Westlands dining room at Four Greenway, Westlands Road.
              </p>
            </div>

            <LocationMapEmbed
              title="Westlands location map for Nana Swahili Restaurant"
              address={`${primary.addressLine}, Nairobi`}
              osmEmbedBounds={primary.osmEmbedBounds}
              lat={primary.coordinates.lat}
              lng={primary.coordinates.lng}
              googleMapsUrl={primary.googleMapsUrl}
              heightClass="h-72"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
