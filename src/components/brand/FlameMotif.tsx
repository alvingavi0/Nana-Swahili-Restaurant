import React from "react";

export function FlameMotif({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M24 4C24 4 36 14.5 36 26.5C36 34.5 30.6 41 24 41C17.4 41 12 34.5 12 26.5C12 20.8 15.2 15.4 18.6 12C18.2 16.5 20.6 19.2 23 19.8C21.8 14.2 24 4 24 4Z"
        fill="#B91C1C"
      />
      <path
        d="M24 19C24 19 29.5 23.8 29.5 29.5C29.5 33.4 27.1 36.5 24 36.5C20.9 36.5 18.5 33.4 18.5 29.5C18.5 26 21 22.4 24 19Z"
        fill="#F59E0B"
      />
      <path
        d="M11 43H37"
        stroke="#1C1917"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
