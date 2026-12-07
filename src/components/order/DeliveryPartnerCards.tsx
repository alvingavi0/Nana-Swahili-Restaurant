"use client";

import React, { useState } from "react";
import { ExternalLink, Phone, MessageCircle, Copy, Check, Flame, CreditCard } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export function DeliveryPartnerCards() {
  const [copiedTill, setCopiedTill] = useState(false);

  const handleCopyTill = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.payments.mpesaTill);
      setCopiedTill(true);
      setTimeout(() => setCopiedTill(false), 2500);
    } catch {
      // Clipboard blocked on insecure context
    }
  };

  return (
    <div className="space-y-10">
      {/* Direct Ordering Cards */}
      <div className="grid gap-5 md:grid-cols-3">
        <div className="flex flex-col justify-between rounded-3xl border-2 border-[#C81E2B] bg-white p-6 shadow-sm">
          <div>
            <span className="inline-flex rounded-full bg-[#C81E2B] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Fastest &bull; Zero App Markup
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-[#1A1415]">
              Direct WhatsApp &amp; Phone Order
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#58494C]">
              Order straight from our Westlands kitchen for pickup or local delivery rider dispatch. Pay seamlessly via M-Pesa Till.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-2.5">
            <a
              href={buildWhatsAppUrl(
                "Jambo Nana Swahili Restaurant! I would like to place a food order:"
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { source: "order_page" })}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#166534] px-5 py-3 text-sm font-bold text-white hover:bg-[#14532D]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order via WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.contact.phone}`}
              onClick={() => trackEvent("call_click", { source: "order_page" })}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#DFD0BA] bg-[#FAF5EB] px-5 py-3 text-sm font-bold text-[#1A1415] hover:border-[#C81E2B]"
            >
              <Phone className="h-4 w-4 text-[#B11723]" aria-hidden="true" />
              Call {siteConfig.contact.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border-2 border-[#1C1917] bg-[#F6EFE2] p-6 shadow-sm">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#1C1917] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FAF5EB]">
              <Flame className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
              BBQ by Nana Dedicated Line
            </span>
            <h2 className="mt-4 font-slab text-2xl font-bold text-[#1C1917]">
              Choma, Steaks &amp; Ribs Order
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#58494C]">
              Ordering T-Bone, Beef Skewers, Goat Ribs, Wings, or Grilled Salmon? Call the dedicated BBQ by Nana grill desk.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-2.5">
            <a
              href={`tel:${siteConfig.contact.bbqPhone}`}
              onClick={() => trackEvent("bbq_order_click", { source: "order_page" })}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#B91C1C] px-5 py-3 text-sm font-bold text-white hover:bg-[#991B1B]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call BBQ: {siteConfig.contact.bbqPhoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl(
                "Jambo BBQ by Nana! I would like to order from the grill menu:",
                true
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#1C1917] bg-white px-5 py-3 text-sm font-bold text-[#1C1917] hover:bg-[#1C1917] hover:text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#166534]" aria-hidden="true" />
              WhatsApp BBQ Line
            </a>
          </div>
        </div>

        {/* Cashless M-Pesa Till Box */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#EAB32E]/40 bg-[#2B0810] p-6 text-[#FAF5EB] shadow-sm">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#EAB32E]">
              <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
              100% Cashless Restaurant
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-white">
              M-Pesa Buy Goods Till
            </h2>
            <p className="mt-2 font-display text-4xl font-bold tracking-wider text-[#EAB32E] tabular-nums">
              {siteConfig.payments.mpesaTill}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#FAF5EB]/80">
              Also accepted: {siteConfig.payments.methods.join(", ")}.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyTill}
            className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#EAB32E] px-5 py-3 text-sm font-bold text-[#0D090A] transition hover:bg-[#F5CD6B]"
          >
            {copiedTill ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Till {siteConfig.payments.mpesaTill} Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy Till Number {siteConfig.payments.mpesaTill}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Delivery App Partners */}
      <div className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#1A1415]">
            Delivery Partner Apps
          </h2>
          <p className="mt-1 text-sm text-[#58494C]">
            Order through your preferred Nairobi delivery app (links marked provisional until live store URLs are confirmed).
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {siteConfig.deliveryPartners.map((partner) => (
            <div
              key={partner.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DFD0BA] bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#1A1415]">
                    {partner.name}
                  </h3>
                  {partner.isPlaceholderUrl && (
                    <span className="rounded-full bg-[#F1E6D4] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#8A5A00]">
                      Store Link Pending
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-[#58494C]">{partner.eta}</p>
                {partner.isPlaceholderUrl && (
                  <p className="mt-2 text-xs text-[#58494C]/80">{partner.note}</p>
                )}
              </div>

              <a
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("delivery_click", { partner: partner.name })}
                className="mt-5 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#DFD0BA] bg-[#FAF5EB] px-4 py-2.5 text-sm font-bold text-[#1A1415] transition hover:border-[#C81E2B] hover:bg-[#C81E2B] hover:text-white"
              >
                Open {partner.name}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
