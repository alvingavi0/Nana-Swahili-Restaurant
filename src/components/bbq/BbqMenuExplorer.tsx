"use client";

import React, { useMemo, useState } from "react";
import { Flame, Search, X } from "lucide-react";
import { type MenuItem, formatKES } from "@/lib/menu-schema";
import { MediaSlot } from "@/components/ui/MediaSlot";

const BBQ_CATEGORIES = [
  "All",
  "Wings",
  "Tasty Bittings",
  "Sandwiches & Burgers",
  "Chapati Wraps",
  "Choma Zone",
  "Sides & Refreshments",
] as const;

export function BbqMenuExplorer({ items }: { items: MenuItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) return false;
      if (q) {
        const hay = `${item.name} ${item.description} ${item.category} ${item.subcategory}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, activeCategory, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    for (const item of filtered) {
      if (!map.has(item.category)) map.set(item.category, []);
      map.get(item.category)!.push(item);
    }
    return map;
  }, [filtered]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-[#1C1917]/15 bg-white/80 p-4 shadow-xs backdrop-blur-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          {BBQ_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-bold transition ${
                  active
                    ? "bg-[#1C1917] text-[#FAF5EB]"
                    : "bg-[#ECE0CC] text-[#1C1917] hover:bg-[#DFD0BA]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#58494C]"
            aria-hidden="true"
          />
          <label htmlFor="bbq-search" className="sr-only">
            Search BBQ by Nana menu
          </label>
          <input
            id="bbq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search T-Bone, skewers, wings..."
            className="h-10 w-full rounded-lg border border-[#1C1917]/20 bg-white pl-9 pr-8 text-sm text-[#1C1917] placeholder:text-[#58494C]/70 focus:border-[#B91C1C] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear BBQ search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#58494C]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-12">
        {Array.from(grouped.entries()).map(([category, list]) => (
          <section key={category} className="space-y-5">
            <div className="flex items-center gap-3 border-b-2 border-[#1C1917] pb-2">
              <Flame className="h-5 w-5 text-[#B91C1C]" aria-hidden="true" />
              <h2 className="font-slab text-2xl sm:text-3xl font-bold text-[#1C1917]">
                {category}
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((item) => {
                const isBest = item.tags.includes("bestSeller");
                return (
                  <article
                    key={item.id}
                    className={`flex flex-col justify-between overflow-hidden rounded-xl border bg-white shadow-xs ${
                      isBest ? "border-[#B91C1C] ring-1 ring-[#B91C1C]/20" : "border-[#1C1917]/15"
                    }`}
                  >
                    {item.imageId && (
                      <MediaSlot
                        slotId={item.imageId}
                        aspectClass="aspect-[16/10]"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    )}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        {isBest && (
                          <span className="mb-2 inline-flex items-center gap-1 rounded bg-[#B91C1C] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                            Best Seller
                          </span>
                        )}
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-slab text-lg font-bold text-[#1C1917]">
                            {item.name}
                          </h3>
                          {typeof item.price === "number" && (
                            <span className="tabular-nums shrink-0 text-base font-bold text-[#B91C1C]">
                              {formatKES(item.price)}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-sm text-[#58494C]">{item.description}</p>
                        {item.variants && (
                          <div className="mt-3 space-y-1 rounded-lg bg-[#F6EFE2] p-2.5">
                            {item.variants.map((v) => (
                              <div
                                key={v.label}
                                className="flex items-center justify-between text-xs font-semibold text-[#1C1917]"
                              >
                                <span>{v.label}</span>
                                <span className="tabular-nums text-[#B91C1C]">
                                  {formatKES(v.price)}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
