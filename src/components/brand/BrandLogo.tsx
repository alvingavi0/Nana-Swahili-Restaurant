import React from "react";
import Link from "next/link";
import { assetsManifest, siteConfig } from "@/lib/site-config";
import { FlameMotif } from "./FlameMotif";

interface BrandLogoProps {
  tone?: "light" | "dark";
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
}

/**
 * Renders the exact supplied Nana Swahili Restaurant logo from /public/assets/ when configured
 * in src/data/assets.json (never recolored, cropped, or distorted).
 * When /assets has not yet been populated, renders a clean editorial wordmark slot.
 */
export function BrandLogo({
  tone = "light",
  showTagline = false,
  size = "md",
}: BrandLogoProps) {
  const suppliedSrc = assetsManifest.logos.nanaMain;

  const sizeClass =
    size === "lg" ? "h-16" : size === "sm" ? "h-10" : "h-12";

  if (suppliedSrc) {
    return (
      <Link
        href="/"
        className="inline-flex items-center gap-3 focus-visible:rounded-md"
        aria-label={`${siteConfig.brand.name} — ${siteConfig.brand.tagline}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={suppliedSrc}
          alt={`${siteConfig.brand.name} logo`}
          className={`${sizeClass} w-auto max-w-[240px] object-contain`}
        />
      </Link>
    );
  }

  const isLightOnDark = tone === "light";

  return (
    <Link
      href="/"
      data-logo-slot="public/assets/brand/nana-logo.png"
      className="group inline-flex items-center gap-3 focus-visible:rounded-md"
    >
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C81E2B] text-white font-display text-lg font-bold shadow-sm ring-2 ring-[#EAB32E]/60"
      >
        N
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-script text-xl sm:text-2xl tracking-tight ${
            isLightOnDark ? "text-[#FAF5EB]" : "text-[#1A1415]"
          }`}
        >
          Nana
        </span>
        <span
          className={`mt-0.5 text-[10px] font-bold uppercase tracking-[0.22em] ${
            isLightOnDark ? "text-[#EAB32E]" : "text-[#B11723]"
          }`}
        >
          Swahili Restaurant
        </span>
        {showTagline && (
          <span
            className={`mt-0.5 text-[11px] italic ${
              isLightOnDark ? "text-[#FAF5EB]/80" : "text-[#58494C]"
            }`}
          >
            {siteConfig.brand.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}

export function BbqLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const suppliedSrc = assetsManifest.logos.bbqByNana;
  const sizeClass =
    size === "lg" ? "h-16" : size === "sm" ? "h-10" : "h-12";

  if (suppliedSrc) {
    return (
      <div className="inline-flex items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={suppliedSrc}
          alt="BBQ by Nana logo"
          className={`${sizeClass} w-auto max-w-[240px] object-contain`}
        />
      </div>
    );
  }

  return (
    <div
      data-logo-slot="public/assets/brand/bbq-by-nana-logo.png"
      className="inline-flex items-center gap-2.5"
    >
      <FlameMotif className={size === "lg" ? "h-11 w-11" : "h-8 w-8"} />
      <div className="flex flex-col leading-none">
        <span className="font-slab text-xl sm:text-2xl font-bold tracking-tight text-[#1C1917]">
          BBQ <span className="text-[#B91C1C]">by Nana</span>
        </span>
        <span className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#78350F]">
          Choma • Steaks • Grills
        </span>
      </div>
    </div>
  );
}
