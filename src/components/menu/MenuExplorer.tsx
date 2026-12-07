"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, Flame, Wine, Sparkles } from "lucide-react";
import {
  type MenuItem,
  type MenuTag,
  TAG_LABELS,
  filterMenuItems,
  formatKES,
} from "@/lib/menu-schema";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { trackEvent } from "@/lib/analytics";

const CATEGORIES = [
  "All",
  "Breakfast",
  "Starters & Salads",
  "Swahili Mains",
  "Lunch & Dinner",
  "Snacks",
  "Shakes, Juices & Softs",
] as const;

const DIETARY_FILTERS: Array<{
  id: "all" | "V" | "VG" | "S" | "halal" | "seafood";
  label: string;
}> = [
  { id: "all", label: "All Dishes" },
  { id: "V", label: "Vegetarian (V)" },
  { id: "VG", label: "Vegan (VG)" },
  { id: "S", label: "Spicy (S)" },
  { id: "halal", label: "Halal-friendly" },
  { id: "seafood", label: "Seafood" },
];

function DietaryBadge({ tag }: { tag: MenuTag }) {
  const info = TAG_LABELS[tag];
  const colorMap: Record<MenuTag, string> = {
    V: "bg-emerald-50 text-emerald-900 border-emerald-200",
    VG: "bg-teal-50 text-teal-900 border-teal-200",
    S: "bg-red-50 text-red-900 border-red-200",
    halal: "bg-[#F1E6D4] text-[#58494C] border-[#DFD0BA]",
    seafood: "bg-sky-50 text-sky-900 border-sky-200",
    signature: "bg-[#2B0810] text-[#F5CD6B] border-[#4A0D19]",
    bestSeller: "bg-amber-100 text-amber-900 border-amber-300",
  };

  return (
    <span
      title={info.label}
      aria-label={info.label}
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${colorMap[tag]}`}
    >
      {info.short}
    </span>
  );
}

export function MenuExplorer({ items }: { items: MenuItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeTag, setActiveTag] = useState<
    "all" | "V" | "VG" | "S" | "halal" | "seafood"
  >("all");
  const [under500, setUnder500] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return filterMenuItems(items, {
      category: activeCategory,
      tag: activeTag,
      under500,
      query,
    });
  }, [items, activeCategory, activeTag, under500, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, Map<string, MenuItem[]>>();
    for (const item of filtered) {
      if (!map.has(item.category)) {
        map.set(item.category, new Map());
      }
      const subMap = map.get(item.category)!;
      if (!subMap.has(item.subcategory)) {
        subMap.set(item.subcategory, []);
      }
      subMap.get(item.subcategory)!.push(item);
    }
    return map;
  }, [filtered]);

  const hasFilters =
    activeCategory !== "All" || activeTag !== "all" || under500 || query.trim() !== "";

  const resetFilters = () => {
    setActiveCategory("All");
    setActiveTag("all");
    setUnder500(false);
    setQuery("");
  };

  return (
    <div>
      {/* Sticky Navigation + Search + Filters */}
      <div className="sticky top-16 sm:top-20 z-30 border-y border-[#DFD0BA] bg-[#FAF5EB]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 lg:px-8 space-y-3">
          {/* Category chips */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            <div
              role="tablist"
              aria-label="Menu categories"
              className="flex items-center gap-2 shrink-0"
            >
              {CATEGORIES.map((cat) => {
                const selected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={selected}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      trackEvent("menu_filter", { category: cat });
                    }}
                    className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                      selected
                        ? "bg-[#2B0810] text-[#EAB32E] shadow-sm"
                        : "border border-[#DFD0BA] bg-white text-[#1A1415] hover:border-[#C81E2B]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <Link
              href="/bbq"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#B91C1C]/35 bg-[#F6EFE2] px-4 py-2 text-sm font-semibold text-[#B91C1C] hover:bg-[#B91C1C] hover:text-white transition"
            >
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              BBQ by Nana
            </Link>
            <Link
              href="/drinks"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#4A0D19]/30 bg-[#0D090A] px-4 py-2 text-sm font-semibold text-[#EAB32E] hover:bg-[#2B0810] transition"
            >
              <Wine className="h-3.5 w-3.5" aria-hidden="true" />
              Bar &amp; Cocktails
            </Link>
          </div>

          {/* Search & Dietary Filters */}
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#58494C]"
                aria-hidden="true"
              />
              <label htmlFor="menu-search" className="sr-only">
                Search menu dishes
              </label>
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  if (val.trim().length >= 3) {
                    trackEvent("menu_search", { query: val.trim() });
                  }
                }}
                placeholder="Search pilau, tilapia, mahamri..."
                className="h-11 w-full rounded-xl border border-[#DFD0BA] bg-white pl-10 pr-9 text-sm text-[#1A1415] placeholder:text-[#58494C]/70 focus:border-[#C81E2B] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#58494C] hover:bg-[#F1E6D4]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
              {DIETARY_FILTERS.map((f) => {
                const active = activeTag === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setActiveTag(f.id);
                      trackEvent("menu_filter", { tag: f.id });
                    }}
                    className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-[#C81E2B] text-white"
                        : "bg-[#F1E6D4] text-[#1A1415] hover:bg-[#E4D3B8]"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}

              <button
                type="button"
                aria-pressed={under500}
                onClick={() => {
                  const next = !under500;
                  setUnder500(next);
                  trackEvent("menu_filter", { under500: next });
                }}
                className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  under500
                    ? "bg-[#8A5A00] text-white"
                    : "border border-[#DFD0BA] bg-white text-[#1A1415] hover:border-[#8A5A00]"
                }`}
              >
                Under KES 500
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results Summary & Legend */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFD0BA] pb-4 text-xs text-[#58494C]">
          <p>
            Showing <strong className="text-[#1A1415]">{filtered.length}</strong>{" "}
            {filtered.length === 1 ? "dish" : "dishes"} • All prices in{" "}
            <strong className="text-[#1A1415]">KES</strong> • 100% Halal Kitchen
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span>
              <strong>V</strong> Vegetarian
            </span>
            <span>
              <strong>VG</strong> Vegan
            </span>
            <span>
              <strong>S</strong> Spicy
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold text-[#B11723] underline underline-offset-2 hover:text-[#1A1415]"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-14">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#DFD0BA] bg-white p-10 text-center">
            <Sparkles className="mx-auto h-8 w-8 text-[#8A5A00]" aria-hidden="true" />
            <h2 className="mt-3 font-display text-2xl font-bold text-[#1A1415]">
              No matching dishes found
            </h2>
            <p className="mt-2 text-sm text-[#58494C]">
              Try clearing one of your dietary filters or searching another Swahili favourite like pilau, mahamri, or tilapia.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex rounded-full bg-[#C81E2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A71622]"
            >
              Show All Dishes
            </button>
          </div>
        ) : (
          Array.from(grouped.entries()).map(([category, subMap]) => (
            <section
              key={category}
              aria-labelledby={`cat-${category.replace(/\W+/g, "-")}`}
              className="space-y-8"
            >
              <div className="border-b-2 border-[#2B0810] pb-2.5">
                <h2
                  id={`cat-${category.replace(/\W+/g, "-")}`}
                  className="font-display text-3xl font-bold text-[#1A1415]"
                >
                  {category}
                </h2>
              </div>

              {Array.from(subMap.entries()).map(([subcategory, list]) => (
                <div key={subcategory} className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#8A5A00]">
                    {subcategory}
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {list.map((item) => (
                      <article
                        key={item.id}
                        className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DFD0BA] bg-white shadow-xs transition hover:border-[#C81E2B]/50 hover:shadow-md"
                      >
                        {item.imageId && (
                          <MediaSlot
                            slotId={item.imageId}
                            aspectClass="aspect-[16/10]"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        )}

                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <h4 className="font-display text-lg font-bold leading-snug text-[#1A1415]">
                                {item.name}
                              </h4>
                              {typeof item.price === "number" && (
                                <span className="tabular-nums shrink-0 text-base font-bold text-[#B11723]">
                                  {formatKES(item.price)}
                                </span>
                              )}
                            </div>

                            {item.description && (
                              <p className="mt-2 text-sm leading-relaxed text-[#58494C]">
                                {item.description}
                              </p>
                            )}

                            {item.variants && item.variants.length > 0 && (
                              <ul className="mt-3 space-y-1.5 rounded-xl bg-[#FAF5EB] p-3 border border-[#DFD0BA]/80">
                                {item.variants.map((variant) => (
                                  <li
                                    key={variant.label}
                                    className="flex items-center justify-between gap-2 text-xs sm:text-sm"
                                  >
                                    <span className="font-medium text-[#1A1415]">
                                      {variant.label}
                                    </span>
                                    <span className="tabular-nums font-bold text-[#B11723]">
                                      {formatKES(variant.price)}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>

                          {item.tags.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                              {item.tags.map((tag) => (
                                <DietaryBadge key={tag} tag={tag} />
                              ))}
                            </div>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          ))
        )}
      </div>
    </div>
  );
}
