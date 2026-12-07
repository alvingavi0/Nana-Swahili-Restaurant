"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, CalendarCheck, MapPin } from "lucide-react";
import { buildWhatsAppUrl, getPrimaryLocation, siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export function MobileBottomBar() {
  const primary = getPrimaryLocation();
  const whatsappUrl = buildWhatsAppUrl(
    "Jambo Nana Swahili Restaurant! I would like to ask about dining or ordering."
  );

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#EAB32E]/25 bg-[#0D090A]/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 text-[#FAF5EB] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1.5">
        <a
          href={`tel:${siteConfig.contact.phone}`}
          onClick={() => trackEvent("call_click", { source: "mobile_bar" })}
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[11px] font-medium text-[#FAF5EB]/90 transition hover:bg-white/10"
        >
          <Phone className="h-4 w-4 text-[#EAB32E]" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { source: "mobile_bar" })}
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[11px] font-medium text-[#FAF5EB]/90 transition hover:bg-white/10"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/reservations"
          onClick={() => trackEvent("reserve_click", { source: "mobile_bar" })}
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl bg-[#C81E2B] px-1 py-1.5 text-[11px] font-semibold text-white shadow-sm transition hover:bg-[#A71622]"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span>Reserve</span>
        </Link>

        <a
          href={primary.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[11px] font-medium text-[#FAF5EB]/90 transition hover:bg-white/10"
        >
          <MapPin className="h-4 w-4 text-[#EAB32E]" aria-hidden="true" />
          <span>Directions</span>
        </a>
      </div>
    </nav>
  );
}
