import React from "react";
import Link from "next/link";
import { Flame, Phone, MessageCircle, Award } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { buildWhatsAppUrl, getMenuBySection, siteConfig, assetsManifest } from "@/lib/site-config";
import { formatKES } from "@/lib/menu-schema";
import { BbqLogo } from "@/components/brand/BrandLogo";
import { FlameMotif } from "@/components/brand/FlameMotif";
import { BbqMenuExplorer } from "@/components/bbq/BbqMenuExplorer";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { SmartVideo } from "@/components/ui/SmartVideo";

export const metadata = buildPageMetadata({
  title: "BBQ by Nana — Choma, Steaks, Skewers & Grills in Westlands",
  description:
    "Order flame-grilled T-Bone steaks, beef skewers, grilled salmon, goat ribs, lamb chops, wings, burgers, and chapati wraps from BBQ by Nana. Order line: 0741 305 098.",
  path: "/bbq",
});

export default function BbqPage() {
  const bbqItems = getMenuBySection("bbq");
  const bestSellers = bbqItems.filter((item) => item.tags.includes("bestSeller"));

  return (
    <div className="bbq-paper-surface min-h-screen text-[#1C1917]">
      {/* Sub-Brand Hero */}
      <section className="border-b-4 border-[#1C1917] bg-[#F6EFE2]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <BbqLogo size="lg" />
              <h1 className="font-slab text-4xl font-bold leading-tight text-[#1C1917] sm:text-5xl">
                Charcoal choma, prime halal steaks &amp; coastal grills.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#58494C]">
                Prepared hot over glowing embers inside Nana Swahili Restaurant. Famous across Westlands for our thick-cut <strong>T-Bone</strong>, spiced <strong>Beef Skewers</strong>, and crisp-skin <strong>Grilled Salmon</strong>.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <a
                  href={`tel:${siteConfig.contact.bbqPhone}`}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#B91C1C] px-7 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#991B1B]"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Order Now: {siteConfig.contact.bbqPhoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Jambo BBQ by Nana! I would like to place a grill/choma order:",
                    true
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-[#1C1917] bg-white px-6 py-3.5 text-sm font-bold text-[#1C1917] transition hover:bg-[#1C1917] hover:text-white"
                >
                  <MessageCircle className="h-5 w-5 text-[#166534]" aria-hidden="true" />
                  WhatsApp BBQ Order
                </a>
                <Link
                  href="/menu"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl px-4 py-3 text-sm font-bold text-[#B91C1C] underline underline-offset-4 hover:text-[#1C1917]"
                >
                  &larr; Main Swahili Menu
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border-2 border-[#1C1917] bg-white p-3 shadow-lg">
                <SmartVideo
                  mp4Src={assetsManifest.videos["vid-bbq-ribs"].mp4Src}
                  webmSrc={assetsManifest.videos["vid-bbq-ribs"].webmSrc}
                  posterSrc={assetsManifest.videos["vid-bbq-ribs"].posterSrc}
                  posterBlurDataURL={assetsManifest.videos["vid-bbq-ribs"].posterBlurDataURL}
                  alt={assetsManifest.videos["vid-bbq-ribs"].alt}
                  title={assetsManifest.videos["vid-bbq-ribs"].title}
                  priorityPoster
                  ambientLoop
                  aspectClass="aspect-[4/3]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="rounded-2xl"
                />
                <div className="mt-3 flex items-center justify-between px-2 text-xs font-bold text-[#1C1917]">
                  <span className="inline-flex items-center gap-1.5">
                    <Flame className="h-4 w-4 text-[#B91C1C]" aria-hidden="true" />
                    Direct Order Line: {siteConfig.contact.bbqPhoneDisplay}
                  </span>
                  <span className="text-[#B91C1C]">M-Pesa Till {siteConfig.payments.mpesaTill}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Best Sellers */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center gap-2.5">
          <Award className="h-6 w-6 text-[#B91C1C]" aria-hidden="true" />
          <h2 className="font-slab text-2xl sm:text-3xl font-bold text-[#1C1917]">
            BBQ by Nana Best Sellers
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {bestSellers.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border-2 border-[#1C1917] bg-white shadow-sm"
            >
              {item.imageId && (
                <MediaSlot
                  slotId={item.imageId}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              )}
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded bg-[#B91C1C] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    <FlameMotif className="h-3 w-3" />
                    Best Seller
                  </span>
                  {typeof item.price === "number" && (
                    <span className="tabular-nums font-slab text-lg font-bold text-[#B91C1C]">
                      {formatKES(item.price)}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-slab text-xl font-bold text-[#1C1917]">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#58494C]">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Full BBQ Menu */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <BbqMenuExplorer items={bbqItems} />
      </section>
    </div>
  );
}
