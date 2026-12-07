"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { MediaSlot } from "@/components/ui/MediaSlot";

export interface SignatureCardData {
  id: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  badge: string;
  imageId: string;
  href: string;
}

export function SignatureCarousel({ items }: { items: SignatureCardData[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 380);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B11723]">
            Signature Kitchen Highlights
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1A1415] sm:text-4xl">
            Coastal classics &amp; char-grilled favourites
          </h2>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous signature dish"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFD0BA] bg-white text-[#1A1415] shadow-sm transition hover:border-[#C81E2B] hover:text-[#C81E2B]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next signature dish"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFD0BA] bg-white text-[#1A1415] shadow-sm transition hover:border-[#C81E2B] hover:text-[#C81E2B]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-label="Signature dishes carousel"
        tabIndex={0}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
      >
        {items.map((dish) => (
          <article
            key={dish.id}
            className="group flex w-[82vw] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#DFD0BA] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <MediaSlot
              slotId={dish.imageId}
              aspectClass="aspect-[16/11]"
              sizes="(max-width: 640px) 82vw, 340px"
            />
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full bg-[#F1E6D4] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#8A5A00]">
                    {dish.badge}
                  </span>
                  <span className="tabular-nums text-sm font-bold text-[#B11723]">
                    {dish.priceLabel}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#1A1415]">
                  {dish.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#58494C]">
                  {dish.subtitle}
                </p>
              </div>

              <Link
                href={dish.href}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B11723] hover:text-[#1A1415]"
              >
                Explore on menu
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
