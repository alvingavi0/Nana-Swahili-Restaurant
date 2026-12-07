import React from "react";
import Link from "next/link";
import { assetsManifest, siteConfig } from "@/lib/site-config";
import { FlameMotif } from "./FlameMotif";

interface BrandLogoProps {
  tone?: "light" | "dark";
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
  compact?: boolean;
}

/**
 * Renders the supplied Nana Swahili Restaurant logo faithfully on pure black (#000000),
 * switching cleanly to the cropped circular red "N" emblem when compact/mobile is active.
 */
export function BrandLogo({
  tone = "light",
  size = "md",
  compact = false,
}: BrandLogoProps) {
  const fullSrc = assetsManifest.logos.nanaMain;
  const emblemSrc = assetsManifest.logos.nanaEmblem;

  const badgeClass =
    tone === "dark"
      ? "rounded-xl bg-black p-1.5 ring-1 ring-[#EAB32E]/40 shadow-sm"
      : "rounded-xl bg-black p-1 ring-1 ring-[#EAB32E]/25";

  const fullDimClass =
    size === "lg"
      ? "h-24 w-24 sm:h-28 sm:w-28"
      : size === "sm"
        ? "h-12 w-12 sm:h-14 sm:w-14"
        : "h-16 w-16 sm:h-20 sm:w-20";

  if (fullSrc && emblemSrc) {
    return (
      <Link
        href="/"
        className="group inline-flex items-center gap-2.5 focus-visible:rounded-xl"
      >
        {/* Mobile or scrolled compact mode: circular red "N" emblem */}
        <span
          className={`${badgeClass} inline-flex items-center justify-center ${
            compact ? "inline-flex" : "inline-flex sm:hidden"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={emblemSrc}
            alt=""
            width={40}
            height={40}
            className="h-9 w-9 object-contain"
          />
        </span>

        {/* Compact text pairing on mobile/scrolled so brand remains unmistakable without stretching */}
        <span
          className={`flex-col leading-none ${
            compact ? "flex" : "flex sm:hidden"
          }`}
        >
          <span
            className={`font-script text-xl tracking-tight ${
              tone === "light" ? "text-[#FAF5EB]" : "text-[#1A1415]"
            }`}
          >
            Nana
          </span>
          <span
            className={`mt-0.5 text-[9px] font-bold uppercase tracking-[0.18em] ${
              tone === "light" ? "text-[#EAB32E]" : "text-[#B11723]"
            }`}
          >
            Swahili Restaurant
          </span>
        </span>

        {/* Full supplied square lockup on desktop/non-compact surfaces */}
        {!compact && (
          <span className={`${badgeClass} hidden sm:inline-flex items-center justify-center`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={fullSrc}
              alt={`${siteConfig.brand.name} — ${siteConfig.brand.tagline}`}
              width={150}
              height={150}
              className={`${fullDimClass} object-contain`}
            />
          </span>
        )}
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 font-display text-lg font-bold text-[#FAF5EB]"
    >
      <span>{siteConfig.brand.name}</span>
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
    <div className="inline-flex items-center gap-2.5">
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
