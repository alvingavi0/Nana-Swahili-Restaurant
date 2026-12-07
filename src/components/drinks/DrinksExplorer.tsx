"use client";

import React, { useMemo, useState } from "react";
import { Wine, Sparkles, Search, X } from "lucide-react";
import { type MenuItem, formatKES } from "@/lib/menu-schema";

const DRINK_TABS = [
  "All",
  "Cocktails",
  "Mocktails",
  "Wine",
  "Sparkling & Champagne",
  "Spirits",
  "Beers",
  "Shakes, Juices & Smoothies",
  "Tea & Coffee",
] as const;

export function DrinksExplorer({
  barItems,
  softAndCafeItems,
}: {
  barItems: MenuItem[];
  softAndCafeItems: MenuItem[];
}) {
  const [tab, setTab] = useState<string>("All");
  const [query, setQuery] = useState("");

  const combined = useMemo(() => {
    const mappedSofts = softAndCafeItems.map((item) => ({
      ...item,
      displayCategory:
        item.category === "Breakfast" ? "Tea & Coffee" : "Shakes, Juices & Smoothies",
    }));

    const mappedBar = barItems.map((item) => ({
      ...item,
      displayCategory: item.category,
    }));

    return [...mappedBar, ...mappedSofts];
  }, [barItems, softAndCafeItems]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return combined.filter((item) => {
      if (tab !== "All" && item.displayCategory !== tab) return false;
      if (q) {
        const hay = `${item.name} ${item.description} ${item.displayCategory} ${item.subcategory}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [combined, tab, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, Map<string, typeof filtered>>();
    for (const item of filtered) {
      if (!map.has(item.displayCategory)) map.set(item.displayCategory, new Map());
      const sub = map.get(item.displayCategory)!;
      if (!sub.has(item.subcategory)) sub.set(item.subcategory, []);
      sub.get(item.subcategory)!.push(item);
    }
    return map;
  }, [filtered]);

  return (
    <div className="space-y-8">
      {/* Moody Sticky Bar Controls */}
      <div className="rounded-2xl border border-[#EAB32E]/25 bg-[#160C10]/90 p-4 backdrop-blur-md space-y-4">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          {DRINK_TABS.map((t) => {
            const active = tab === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                  active
                    ? "bg-[#EAB32E] text-[#0D090A]"
                    : "border border-white/15 bg-white/5 text-[#FAF5EB] hover:bg-white/15"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#EAB32E]"
              aria-hidden="true"
            />
            <label htmlFor="drinks-search" className="sr-only">
              Search cocktails, wines, spirits, juices, or coffee
            </label>
            <input
              id="drinks-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Dawa, Sangria, Moet, Gin, Shake..."
              className="h-11 w-full rounded-xl border border-white/15 bg-black/50 pl-10 pr-9 text-sm text-[#FAF5EB] placeholder:text-[#FAF5EB]/55 focus:border-[#EAB32E] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear drinks search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#FAF5EB]/70"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#EAB32E]/35 bg-[#2B0810] px-4 py-2 text-xs font-medium text-[#F5CD6B]">
            <Sparkles className="h-3.5 w-3.5 text-[#EAB32E]" aria-hidden="true" />
            <span>Happy Hour cocktails include &ldquo;For 2&rdquo; pricing</span>
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-14">
        {Array.from(grouped.entries()).map(([cat, subMap]) => (
          <section key={cat} className="space-y-6">
            <div className="flex items-center gap-3 border-b border-[#EAB32E]/35 pb-3">
              <Wine className="h-6 w-6 text-[#EAB32E]" aria-hidden="true" />
              <h2 className="font-display text-3xl font-bold text-[#FAF5EB]">
                {cat}
              </h2>
            </div>

            {Array.from(subMap.entries()).map(([subcat, list]) => (
              <div key={subcat} className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#EAB32E]">
                  {subcat}
                </h3>

                <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-4 transition hover:border-[#EAB32E]/45 hover:bg-white/[0.07]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="font-display text-lg font-semibold text-[#FAF5EB]">
                            {item.name}
                          </h4>
                          {typeof item.price === "number" && (
                            <span className="tabular-nums shrink-0 text-sm font-bold text-[#EAB32E]">
                              {formatKES(item.price)}
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#FAF5EB]/70">
                            {item.description}
                          </p>
                        )}
                      </div>

                      {item.variants && (
                        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                          {item.variants.map((v) => (
                            <div
                              key={v.label}
                              className="rounded-lg bg-black/40 px-2.5 py-1.5"
                            >
                              <p className="text-[10px] uppercase tracking-wider text-[#FAF5EB]/65">
                                {v.label}
                              </p>
                              <p className="tabular-nums text-sm font-bold text-[#EAB32E]">
                                {formatKES(v.price)}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
