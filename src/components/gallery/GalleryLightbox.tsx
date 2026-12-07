"use client";

import React, { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Expand, Play } from "lucide-react";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { assetsManifest } from "@/lib/site-config";

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  aspect: string;
  imageId: string;
  videoKey?: string;
}

const CATEGORIES = ["All", "Food", "Interior", "Outdoor", "Jazz Nights"] as const;

export function GalleryLightbox({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState<string>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visible =
    category === "All"
      ? items
      : items.filter((item) => item.category === category);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visible.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visible.length) % visible.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, visible.length]);

  const activeItem = selectedIndex !== null ? visible[selectedIndex] : null;
  const videosMap = (assetsManifest.videos ?? {}) as Record<
    string,
    { mp4Src: string; webmSrc?: string | null; posterSrc: string; title: string }
  >;
  const activeVideo = activeItem?.videoKey ? videosMap[activeItem.videoKey] : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setSelectedIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active
                  ? "bg-[#2B0810] text-[#EAB32E]"
                  : "border border-[#DFD0BA] bg-white text-[#1A1415] hover:border-[#C81E2B]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Responsive CSS Columns Masonry */}
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 space-y-5">
        {visible.map((item, idx) => {
          const aspectClass =
            item.aspect === "tall"
              ? "aspect-[3/4]"
              : item.aspect === "wide"
                ? "aspect-[16/10]"
                : "aspect-square";

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-[#DFD0BA] bg-white text-left shadow-xs transition hover:shadow-md focus-visible:ring-2 focus-visible:ring-[#EAB32E]"
            >
              <div className="relative">
                <MediaSlot
                  slotId={item.imageId}
                  aspectClass={aspectClass}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {item.videoKey && (
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-bold text-[#EAB32E] border border-[#EAB32E]/40">
                    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    Video
                  </span>
                )}
              </div>
              <div className="p-4 flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A5A00]">
                    {item.category}
                  </span>
                  <h2 className="mt-0.5 font-display text-lg font-bold text-[#1A1415]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#58494C]">{item.caption}</p>
                </div>
                <Expand
                  className="mt-1 h-4 w-4 shrink-0 text-[#58494C] group-hover:text-[#B11723]"
                  aria-hidden="true"
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Accessible Lightbox Dialog */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#EAB32E]/30 bg-[#14090C] text-[#FAF5EB] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#EAB32E]">
                  {activeItem.category} &bull; {selectedIndex + 1} / {visible.length}
                </p>
                <h3 className="font-display text-lg font-bold">{activeItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {activeVideo ? (
              <div className="bg-black flex items-center justify-center max-h-[68vh]">
                <video
                  key={activeVideo.mp4Src}
                  controls
                  autoPlay
                  playsInline
                  poster={activeVideo.posterSrc}
                  aria-label={activeItem.title}
                  className="max-h-[68vh] w-auto object-contain"
                >
                  {activeVideo.webmSrc && (
                    <source src={activeVideo.webmSrc} type="video/webm" />
                  )}
                  <source src={activeVideo.mp4Src} type="video/mp4" />
                </video>
              </div>
            ) : (
              <MediaSlot
                slotId={activeItem.imageId}
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            )}

            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <p className="text-sm text-[#FAF5EB]/85">{activeItem.caption}</p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + visible.length) % visible.length
                    )
                  }
                  aria-label="Previous item"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:bg-white/10"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % visible.length)
                  }
                  aria-label="Next item"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:bg-white/10"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
