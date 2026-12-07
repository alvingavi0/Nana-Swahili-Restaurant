"use client";

import React, { useState } from "react";
import { MapPin, ExternalLink, Map as MapIcon } from "lucide-react";

interface LocationMapEmbedProps {
  title: string;
  address: string;
  osmEmbedBounds: string;
  lat: number;
  lng: number;
  googleMapsUrl: string;
  heightClass?: string;
}

export function LocationMapEmbed({
  title,
  address,
  osmEmbedBounds,
  lat,
  lng,
  googleMapsUrl,
  heightClass = "h-[340px] sm:h-[400px]",
}: LocationMapEmbedProps) {
  const [showLiveMap, setShowLiveMap] = useState(false);

  return (
    <div className="overflow-hidden rounded-3xl border border-[#DFD0BA] bg-[#F1E6D4] shadow-sm">
      {showLiveMap ? (
        <iframe
          title={title}
          src={`https://www.openstreetmap.org/export/embed.html?bbox=${osmEmbedBounds}&layer=mapnik&marker=${lat},${lng}`}
          className={`${heightClass} w-full border-0`}
          loading="lazy"
        />
      ) : (
        <div
          className={`relative flex ${heightClass} w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4ECE0] via-[#EFE4D2] to-[#E6D4B8] p-6 text-center`}
        >
          {/* Minimal Westlands street-grid background pattern (0 network bytes) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 360"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
            fill="none"
          >
            <path d="M0 120 H600 M0 240 H600 M160 0 V360 M360 0 V360 M480 0 V360" stroke="#8A5A00" strokeOpacity="0.35" strokeWidth="2" />
            <path d="M40 320 Q220 180 560 70" stroke="#C81E2B" strokeOpacity="0.45" strokeWidth="5" strokeLinecap="round" />
            <circle cx="300" cy="170" r="56" stroke="#2B0810" strokeOpacity="0.2" strokeWidth="2" strokeDasharray="6 6" />
          </svg>

          <div className="relative z-10 max-w-md space-y-4 rounded-2xl border border-[#DFD0BA] bg-white/95 p-6 shadow-md backdrop-blur-xs">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#C81E2B] text-white shadow-sm">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8A5A00]">
                Nairobi Pin
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#1A1415]">
                {address}
              </h3>
              <p className="mt-1 text-xs text-[#58494C]">
                Lat {lat.toFixed(4)}, Lng {lng.toFixed(4)} &bull; Free on-site parking
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => setShowLiveMap(true)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#2B0810] px-4 py-2 text-xs sm:text-sm font-bold text-[#EAB32E] transition hover:bg-[#4A0D19]"
              >
                <MapIcon className="h-4 w-4" aria-hidden="true" />
                Load Interactive Map
              </button>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#DFD0BA] bg-[#FAF5EB] px-4 py-2 text-xs sm:text-sm font-bold text-[#1A1415] transition hover:border-[#C81E2B]"
              >
                Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0D090A] px-5 py-3 text-xs text-[#FAF5EB]">
        <span>{address}</span>
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[#EAB32E] hover:underline"
        >
          Open in Google Maps &rarr;
        </a>
      </div>
    </div>
  );
}
