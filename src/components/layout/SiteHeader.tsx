"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, CalendarCheck, Flame } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { trackEvent } from "@/lib/analytics";

const NAV_LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/bbq", label: "BBQ by Nana", isBbq: true },
  { href: "/drinks", label: "Drinks" },
  { href: "/events", label: "Events" },
  { href: "/order", label: "Order" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAB32E]/20 bg-[#0D090A]/95 text-[#FAF5EB] backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#EAB32E] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0D090A]"
      >
        Skip to main content
      </a>

      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all sm:px-6 lg:px-8 ${
          scrolled ? "h-16" : "h-16 sm:h-20"
        }`}
      >
        <BrandLogo tone="light" size="sm" compact={scrolled} />

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#4A0D19] text-[#EAB32E] ring-1 ring-[#EAB32E]/40"
                    : "text-[#FAF5EB]/90 hover:bg-white/10 hover:text-[#FAF5EB]"
                }`}
              >
                {link.isBbq && (
                  <Flame className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/reservations"
            onClick={() => trackEvent("reserve_click", { source: "header" })}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#C81E2B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A71622] active:scale-[0.99]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Reserve a Table
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FAF5EB] transition hover:bg-white/15 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/10 bg-[#14090C] px-4 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                    active
                      ? "bg-[#4A0D19] text-[#EAB32E]"
                      : "text-[#FAF5EB] hover:bg-white/5"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {link.isBbq && (
                      <Flame className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                    )}
                    {link.label}
                  </span>
                  {active && (
                    <span className="text-xs uppercase tracking-wider text-[#EAB32E]">
                      Viewing
                    </span>
                  )}
                </Link>
              );
            })}
            <Link
              href="/reservations"
              onClick={() => trackEvent("reserve_click", { source: "mobile_drawer" })}
              className="mt-3 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C81E2B] px-5 py-3 text-base font-semibold text-white hover:bg-[#A71622]"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              Reserve a Table
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
