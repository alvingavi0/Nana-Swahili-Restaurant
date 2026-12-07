import React from "react";
import Image from "next/image";
import { assetsManifest } from "@/lib/site-config";

type SlotKey = keyof typeof assetsManifest.slots;

interface MediaSlotProps {
  slotId: SlotKey | string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  showSlotTag?: boolean;
  aspectClass?: string;
}

const THEME_PALETTES: Record<
  string,
  { bg: string; accent: string; secondary: string; motif: "plate" | "grill" | "cocktail" | "jazz" | "spices" }
> = {
  "coastal-feast": {
    bg: "from-[#2B0810] via-[#4A0D19] to-[#1A080C]",
    accent: "#EAB32E",
    secondary: "#C81E2B",
    motif: "plate",
  },
  pilau: {
    bg: "from-[#3D1B0A] via-[#5A2910] to-[#1D0C06]",
    accent: "#EAB32E",
    secondary: "#D97706",
    motif: "plate",
  },
  "coconut-curry": {
    bg: "from-[#4A1C0A] via-[#6E2D0F] to-[#230C06]",
    accent: "#F5CD6B",
    secondary: "#FAF5EB",
    motif: "spices",
  },
  biryani: {
    bg: "from-[#3F1016] via-[#66191D] to-[#1E080B]",
    accent: "#F2B729",
    secondary: "#DC2626",
    motif: "plate",
  },
  maharagwe: {
    bg: "from-[#3E2414] via-[#5B351D] to-[#221209]",
    accent: "#FAF5EB",
    secondary: "#EAB32E",
    motif: "spices",
  },
  "whole-tilapia": {
    bg: "from-[#0F2A2E] via-[#1B4247] to-[#0B171A]",
    accent: "#F5CD6B",
    secondary: "#FAF5EB",
    motif: "plate",
  },
  "bbq-grill": {
    bg: "from-[#1C1917] via-[#451412] to-[#110C0B]",
    accent: "#F97316",
    secondary: "#EF4444",
    motif: "grill",
  },
  "bbq-skewers": {
    bg: "from-[#291712] via-[#521F15] to-[#150D0B]",
    accent: "#FB923C",
    secondary: "#F59E0B",
    motif: "grill",
  },
  "bbq-salmon": {
    bg: "from-[#1F2421] via-[#3A2824] to-[#141413]",
    accent: "#F97316",
    secondary: "#FDE68A",
    motif: "grill",
  },
  "sharing-platter": {
    bg: "from-[#350D15] via-[#591522] to-[#1B070B]",
    accent: "#EAB32E",
    secondary: "#FAF5EB",
    motif: "plate",
  },
  "bar-cocktails": {
    bg: "from-[#0D090A] via-[#28121B] to-[#0A0809]",
    accent: "#EAB32E",
    secondary: "#FB7185",
    motif: "cocktail",
  },
  "jazz-evening": {
    bg: "from-[#120A10] via-[#38101C] to-[#0D080A]",
    accent: "#F5CD6B",
    secondary: "#EAB32E",
    motif: "jazz",
  },
  "spices-heritage": {
    bg: "from-[#3E1318] via-[#5C1D1B] to-[#210A0C]",
    accent: "#EAB32E",
    secondary: "#FAF5EB",
    motif: "spices",
  },
  "private-table": {
    bg: "from-[#250A11] via-[#47121E] to-[#150609]",
    accent: "#F5CD6B",
    secondary: "#FAF5EB",
    motif: "plate",
  },
};

function EditorialCulinaryArtwork({
  theme,
}: {
  theme: string;
}) {
  const palette = THEME_PALETTES[theme] ?? THEME_PALETTES["coastal-feast"];

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${palette.bg}`}
    >
      {/* Ambient candlelight glow */}
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-25 blur-2xl"
        style={{ backgroundColor: palette.accent }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full opacity-20 blur-2xl"
        style={{ backgroundColor: palette.secondary }}
      />

      {/* Crisp minimal Swahili geometric vector illustration */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 280"
        className="h-full w-full opacity-45"
        fill="none"
      >
        <path
          d="M0 220 Q60 190 120 220 T240 220 T360 220 T420 220"
          stroke={palette.accent}
          strokeOpacity="0.45"
          strokeWidth="2"
        />
        <path
          d="M0 236 Q60 206 120 236 T240 236 T360 236 T420 236"
          stroke="#FAF5EB"
          strokeOpacity="0.25"
          strokeWidth="1.5"
        />

        {palette.motif === "plate" && (
          <g>
            <circle cx="200" cy="128" r="76" stroke={palette.accent} strokeWidth="1.8" strokeDasharray="4 6" />
            <circle cx="200" cy="128" r="56" stroke="#FAF5EB" strokeOpacity="0.5" strokeWidth="1.5" />
            <circle cx="200" cy="128" r="24" fill={palette.accent} fillOpacity="0.16" stroke={palette.accent} strokeWidth="1.4" />
            <path d="M104 72 V184 M96 72 V112 M112 72 V112" stroke="#FAF5EB" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
            <path d="M296 72 V184" stroke="#FAF5EB" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {palette.motif === "grill" && (
          <g>
            <path d="M120 170 H280 M135 186 H265" stroke="#FAF5EB" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
            <path d="M160 112 Q168 92 160 72 M200 104 Q210 82 200 58 M240 112 Q248 92 240 72" stroke={palette.accent} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M200 124 C200 124 226 144 226 164 C226 178 214 188 200 188 C186 188 174 178 174 164 C174 144 200 124 200 124Z" fill={palette.secondary} fillOpacity="0.24" stroke={palette.accent} strokeWidth="1.8" />
          </g>
        )}

        {palette.motif === "cocktail" && (
          <g>
            <path d="M150 70 H250 L200 132 Z" stroke={palette.accent} strokeWidth="2" fill={palette.accent} fillOpacity="0.12" />
            <path d="M200 132 V190 M172 190 H228" stroke="#FAF5EB" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
            <circle cx="235" cy="70" r="14" stroke={palette.secondary} strokeWidth="1.8" />
          </g>
        )}

        {palette.motif === "jazz" && (
          <g>
            <circle cx="200" cy="130" r="68" stroke={palette.accent} strokeOpacity="0.4" strokeWidth="1.5" />
            <circle cx="200" cy="130" r="42" stroke="#FAF5EB" strokeOpacity="0.35" strokeWidth="1.5" />
            <path d="M188 158 V94 L228 84 V142" stroke={palette.accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="178" cy="160" r="10" fill={palette.accent} fillOpacity="0.35" stroke={palette.accent} strokeWidth="1.8" />
            <circle cx="218" cy="144" r="10" fill={palette.accent} fillOpacity="0.35" stroke={palette.accent} strokeWidth="1.8" />
          </g>
        )}

        {palette.motif === "spices" && (
          <g>
            <circle cx="155" cy="128" r="36" stroke={palette.accent} strokeWidth="1.8" fill={palette.accent} fillOpacity="0.1" />
            <circle cx="245" cy="128" r="36" stroke="#FAF5EB" strokeOpacity="0.5" strokeWidth="1.8" />
            <circle cx="200" cy="100" r="24" stroke={palette.secondary} strokeWidth="1.5" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function MediaSlot({
  slotId,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  showSlotTag = true,
  aspectClass = "aspect-[4/3]",
}: MediaSlotProps) {
  const slots = assetsManifest.slots as Record<
    string,
    { src: string | null; alt: string; theme: string; label: string }
  >;
  const entry = slots[slotId] ?? {
    src: null,
    alt: "Nana Swahili Restaurant signature dish",
    theme: "coastal-feast",
    label: "Photography Slot",
  };

  return (
    <div
      className={`relative overflow-hidden ${aspectClass} ${className}`}
      data-asset-slot={slotId}
    >
      {entry.src ? (
        <Image
          src={entry.src}
          alt={entry.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <>
          <EditorialCulinaryArtwork theme={entry.theme} />
          <span className="sr-only">{entry.alt}</span>
          {showSlotTag && (
            <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#FAF5EB] backdrop-blur-sm border border-[#EAB32E]/30">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EAB32E]" />
                {entry.label}
              </span>
              <span className="hidden sm:inline-block rounded-full bg-black/45 px-2 py-0.5 text-[10px] text-[#FAF5EB]/75 border border-white/10">
                Photo slot
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
