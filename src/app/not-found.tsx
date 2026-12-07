import React from "react";
import Link from "next/link";
import { UtensilsCrossed, CalendarCheck, Home } from "lucide-react";
import { SwahiliPattern } from "@/components/brand/SwahiliPattern";
import { BrandLogo } from "@/components/brand/BrandLogo";

export default function NotFound() {
  return (
    <div className="hero-gradient relative flex min-h-[70vh] items-center justify-center overflow-hidden px-4 py-20 text-center text-[#FAF5EB]">
      <SwahiliPattern variant="backdrop" className="absolute inset-0 opacity-45" />
      <div className="relative max-w-xl space-y-6">
        <div className="flex justify-center">
          <BrandLogo tone="light" size="lg" />
        </div>
        <p className="font-script text-3xl text-[#EAB32E]">Pole sana!</p>
        <h1 className="font-display text-5xl font-bold text-white sm:text-6xl">
          404 &mdash; Table Not Found
        </h1>
        <p className="text-base text-[#FAF5EB]/80">
          That page seems to have wandered off from Westlands Road. Let us guide you back to our Swahili kitchen, BBQ grill, or reservation desk.
        </p>
        <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#EAB32E] px-6 py-3 text-sm font-bold text-[#0D090A] hover:bg-[#F5CD6B]"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back Home
          </Link>
          <Link
            href="/menu"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C81E2B] px-6 py-3 text-sm font-bold text-white hover:bg-[#A71622]"
          >
            <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
            Browse Menu
          </Link>
          <Link
            href="/reservations"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Reserve a Table
          </Link>
        </div>
      </div>
    </div>
  );
}
