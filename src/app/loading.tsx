import React from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { SwahiliPattern } from "@/components/brand/SwahiliPattern";

export default function Loading() {
  return (
    <div className="hero-gradient flex min-h-[60vh] flex-col items-center justify-center gap-5 px-4 text-[#FAF5EB]">
      <BrandLogo tone="light" size="lg" />
      <SwahiliPattern variant="loader" />
    </div>
  );
}
