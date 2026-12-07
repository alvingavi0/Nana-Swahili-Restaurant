import React from "react";

interface SwahiliPatternProps {
  variant?: "divider" | "backdrop" | "loader";
  className?: string;
  animate?: boolean;
}

/**
 * Reusable Swahili-inspired golden yellow and cream abstract squiggle motif
 * inspired by the Nana Swahili Restaurant menu cover pattern strip.
 */
export function SwahiliPattern({
  variant = "divider",
  className = "",
  animate = false,
}: SwahiliPatternProps) {
  if (variant === "loader") {
    return (
      <div
        role="status"
        aria-label="Loading Nana menu"
        className={`inline-flex items-center gap-3 ${className}`}
      >
        <svg
          width="72"
          height="24"
          viewBox="0 0 72 24"
          fill="none"
          aria-hidden="true"
          className="overflow-visible"
        >
          <path
            d="M2 12C8 4 14 4 20 12C26 20 32 20 38 12C44 4 50 4 56 12C62 20 66 20 70 12"
            stroke="#EAB32E"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M2 18C8 10 14 10 20 18C26 26 32 26 38 18C44 10 50 10 56 18"
            stroke="#FAF5EB"
            strokeOpacity="0.85"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <span className="sr-only">Loading...</span>
      </div>
    );
  }

  if (variant === "backdrop") {
    return (
      <svg
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="nana-swahili-tile"
            width="96"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 14 C12 2, 24 2, 36 14 S60 26, 72 14 S84 2, 96 14"
              fill="none"
              stroke="#EAB32E"
              strokeOpacity="0.22"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M0 34 C12 22, 24 22, 36 34 S60 46, 72 34 S84 22, 96 34"
              fill="none"
              stroke="#FAF5EB"
              strokeOpacity="0.16"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="24" cy="24" r="2.2" fill="#EAB32E" fillOpacity="0.25" />
            <circle cx="72" cy="24" r="2.2" fill="#FAF5EB" fillOpacity="0.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#nana-swahili-tile)" />
      </svg>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-x-clip bg-[#2B0810] border-y border-[#EAB32E]/30 ${className}`}
    >
      <div className={animate ? "animate-squiggle flex w-[200%]" : "flex w-full"}>
        <svg
          className="h-7 w-full shrink-0"
          viewBox="0 0 800 32"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 16 Q20 4 40 16 T80 16 T120 16 T160 16 T200 16 T240 16 T280 16 T320 16 T360 16 T400 16 T440 16 T480 16 T520 16 T560 16 T600 16 T640 16 T680 16 T720 16 T760 16 T800 16"
            stroke="#EAB32E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M0 22 Q20 10 40 22 T80 22 T120 22 T160 22 T200 22 T240 22 T280 22 T320 22 T360 22 T400 22 T440 22 T480 22 T520 22 T560 22 T600 22 T640 22 T680 22 T720 22 T760 22 T800 22"
            stroke="#FAF5EB"
            strokeOpacity="0.82"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M0 8 L20 14 L40 8 L60 14 L80 8 L100 14 L120 8 L140 14 L160 8 L180 14 L200 8 L220 14 L240 8 L260 14 L280 8 L300 14 L320 8 L340 14 L360 8 L380 14 L400 8 L420 14 L440 8 L460 14 L480 8 L500 14 L520 8 L540 14 L560 8 L580 14 L600 8 L620 14 L640 8 L660 14 L680 8 L700 14 L720 8 L740 14 L760 8 L780 14 L800 8"
            stroke="#C81E2B"
            strokeWidth="1.5"
            strokeOpacity="0.85"
          />
        </svg>
      </div>
    </div>
  );
}
