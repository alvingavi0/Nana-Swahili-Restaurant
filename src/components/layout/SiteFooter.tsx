import React from "react";
import Link from "next/link";
import { Phone, MapPin, Clock, CreditCard, ShieldCheck } from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { SwahiliPattern } from "@/components/brand/SwahiliPattern";
import { getEnabledLocations, siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const locations = getEnabledLocations();

  return (
    <footer className="bg-[#0D090A] text-[#FAF5EB] pb-24 md:pb-10">
      <SwahiliPattern variant="divider" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo tone="light" showTagline size="md" />
            <p className="text-sm leading-relaxed text-[#FAF5EB]/75">
              {siteConfig.brand.positioning}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAB32E]/35 bg-[#2B0810] px-3 py-1 text-xs font-medium text-[#EAB32E]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Halal-Certified
              </span>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-[#FAF5EB]">
                Women-Owned
              </span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h2 className="font-display text-base font-semibold text-[#EAB32E]">
              Explore Dining
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF5EB]/80">
              <li>
                <Link href="/menu" className="hover:text-[#EAB32E] transition-colors">
                  Full Swahili &amp; Kitchen Menu
                </Link>
              </li>
              <li>
                <Link href="/bbq" className="hover:text-[#EAB32E] transition-colors">
                  BBQ by Nana (Choma &amp; Steaks)
                </Link>
              </li>
              <li>
                <Link href="/drinks" className="hover:text-[#EAB32E] transition-colors">
                  Cocktails, Happy Hour &amp; Drinks
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#EAB32E] transition-colors">
                  Friday Jazz Nights &amp; Private Dining
                </Link>
              </li>
              <li>
                <Link href="/reservations" className="hover:text-[#EAB32E] transition-colors">
                  Reserve a Table
                </Link>
              </li>
              <li>
                <Link href="/order" className="hover:text-[#EAB32E] transition-colors">
                  Order Delivery
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#EAB32E] transition-colors">
                  Photo Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Locations & Hours */}
          <div className="space-y-4">
            <h2 className="font-display text-base font-semibold text-[#EAB32E]">
              Locations &amp; Hours
            </h2>
            <div className="space-y-3 text-sm text-[#FAF5EB]/80">
              {locations.map((loc) => (
                <div key={loc.id} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EAB32E]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#FAF5EB]">
                      {loc.name}
                      {!loc.confirmed && (
                        <span className="ml-1.5 text-xs font-normal text-[#EAB32E]">
                          (Check availability)
                        </span>
                      )}
                    </p>
                    <p className="text-[#FAF5EB]/75">
                      {loc.addressLine}, {loc.city}
                    </p>
                  </div>
                </div>
              ))}
              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#EAB32E]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#FAF5EB]">
                    {siteConfig.hours.displaySummary}
                  </p>
                  <p className="text-xs text-[#FAF5EB]/60">
                    Call ahead to confirm early morning breakfast hours.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Contact & Cashless Payments */}
          <div className="space-y-4">
            <h2 className="font-display text-base font-semibold text-[#EAB32E]">
              Order, Book &amp; Pay Cashless
            </h2>
            <div className="space-y-2.5 text-sm text-[#FAF5EB]/85">
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="flex items-center gap-2 hover:text-[#EAB32E]"
              >
                <Phone className="h-4 w-4 text-[#EAB32E]" aria-hidden="true" />
                <span>Main &amp; WhatsApp: {siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={`tel:${siteConfig.contact.bbqPhone}`}
                className="flex items-center gap-2 hover:text-[#EAB32E]"
              >
                <Phone className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                <span>BBQ by Nana: {siteConfig.contact.bbqPhoneDisplay}</span>
              </a>
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#EAB32E]"
              >
                <InstagramIcon className="h-4 w-4 text-[#EAB32E]" />
                <span>{siteConfig.contact.instagramHandle}</span>
              </a>
            </div>

            <div className="rounded-xl border border-[#EAB32E]/25 bg-[#1B090E] p-3.5 text-xs">
              <div className="flex items-center gap-2 font-semibold text-[#EAB32E]">
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                <span>Cashless Dining • M-Pesa Till {siteConfig.payments.mpesaTill}</span>
              </div>
              <p className="mt-1.5 leading-relaxed text-[#FAF5EB]/75">
                M-Pesa, Airtel Money, Visa, MasterCard, Amex &amp; Pesapal accepted.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#FAF5EB]/65 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.brand.name} ({siteConfig.brand.onlineBrand}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/contact" className="hover:text-[#FAF5EB]">
              Locations &amp; Directions
            </Link>
            <Link href="/privacy" className="hover:text-[#FAF5EB]">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
