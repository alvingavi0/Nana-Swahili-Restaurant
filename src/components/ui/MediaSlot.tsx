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

interface SlotRecord {
  src: string | null;
  fallbackSrc?: string;
  width?: number;
  height?: number;
  blurDataURL?: string;
  alt: string;
  theme?: string;
  label?: string;
  objectPosition?: string;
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
  "coconut-curry": {
    bg: "from-[#4A1C0A] via-[#6E2D0F] to-[#230C06]",
    accent: "#F5CD6B",
    secondary: "#FAF5EB",
    motif: "spices",
  },
  maharagwe: {
    bg: "from-[#3E2414] via-[#5B351D] to-[#221209]",
    accent: "#FAF5EB",
    secondary: "#EAB32E",
    motif: "spices",
  },
  "bbq-grill": {
    bg: "from-[#1C1917] via-[#451412] to-[#110C0B]",
    accent: "#F97316",
    secondary: "#EF4444",
    motif: "grill",
  },
  "bbq-salmon": {
    bg: "from-[#1F2421] via-[#3A2824] to-[#141413]",
    accent: "#F97316",
    secondary: "#FDE68A",
    motif: "grill",
  },
};

function EditorialCulinaryArtwork({ theme }: { theme: string }) {
  const palette = THEME_PALETTES[theme] ?? THEME_PALETTES["coastal-feast"];

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${palette.bg}`}
    >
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
        {palette.motif === "grill" && (
          <g>
            <path
              d="M120 170 H280 M135 186 H265"
              stroke="#FAF5EB"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M160 112 Q168 92 160 72 M200 104 Q210 82 200 58 M240 112 Q248 92 240 72"
              stroke={palette.accent}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        )}
        {palette.motif === "spices" && (
          <g>
            <circle cx="155" cy="128" r="36" stroke={palette.accent} strokeWidth="1.8" />
            <circle cx="245" cy="128" r="36" stroke="#FAF5EB" strokeOpacity="0.5" strokeWidth="1.8" />
          </g>
        )}
        {palette.motif === "plate" && (
          <circle cx="200" cy="128" r="68" stroke={palette.accent} strokeWidth="1.8" />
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
  showSlotTag = false,
  aspectClass = "aspect-[4/3]",
}: MediaSlotProps) {
  const slots = assetsManifest.slots as Record<string, SlotRecord>;
  const entry = slots[slotId] ?? {
    src: null,
    alt: "Nana Swahili Restaurant signature dish",
    theme: "coastal-feast",
    label: "Photography Slot",
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#1D0B10] ${aspectClass} ${className}`}
      data-asset-slot={slotId}
    >
      {entry.src ? (
        <Image
          src={entry.src}
          alt={entry.alt}
          fill
          priority={priority}
          sizes={sizes}
          placeholder={entry.blurDataURL ? "blur" : "empty"}
          blurDataURL={entry.blurDataURL}
          style={{ objectPosition: entry.objectPosition ?? "center" }}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <>
          <EditorialCulinaryArtwork theme={entry.theme ?? "coastal-feast"} />
          <span className="sr-only">{entry.alt}</span>
          {showSlotTag && entry.label && (
            <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-[#FAF5EB] border border-[#EAB32E]/30">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EAB32E]" />
                {entry.label}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
