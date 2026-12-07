import React from "react";
import Link from "next/link";
import {
  CalendarCheck,
  UtensilsCrossed,
  ShoppingBag,
  Star,
  Music,
  Users,
  Flame,
  MapPin,
  Clock,
  Wifi,
  Car,
  CreditCard,
  Phone,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildWhatsAppUrl,
  getEnabledLocations,
  getPrimaryLocation,
  siteConfig,
} from "@/lib/site-config";
import { SwahiliPattern } from "@/components/brand/SwahiliPattern";
import { FlameMotif } from "@/components/brand/FlameMotif";
import { MediaSlot } from "@/components/ui/MediaSlot";
import {
  SignatureCarousel,
  type SignatureCardData,
} from "@/components/home/SignatureCarousel";

export const metadata = buildPageMetadata({
  title: `${siteConfig.brand.name} — ${siteConfig.brand.onlineBrand} | Westlands, Nairobi`,
  description:
    "Bringing joy to food. Women-owned, halal-certified modern Swahili restaurant in Westlands, Nairobi serving pilau, coconut curries, whole tilapia, BBQ by Nana, and Friday Jazz Nights.",
  path: "/",
});

const SIGNATURE_CARDS: SignatureCardData[] = [
  {
    id: "sig-pilau",
    title: "Beef & Chicken Pilau",
    subtitle:
      "Fragrant coastal spiced rice cooked on the bone, served with sweet banana, kachumbari, and homemade chilli sauce.",
    priceLabel: "KES 900",
    badge: "Swahili Classic",
    imageId: "dish-pilau",
    href: "/menu",
  },
  {
    id: "sig-curries",
    title: "Coconut Chicken & Beef Curries",
    subtitle:
      "Slow-simmered coastal curries rich with fresh coconut cream, paired with Coconut Rice or 2 flaky Chapatis.",
    priceLabel: "From KES 850",
    badge: "Coastal Favorite",
    imageId: "dish-curry",
    href: "/menu",
  },
  {
    id: "sig-biryani",
    title: "Chicken, Mutton & Veggie Biryani",
    subtitle:
      "Aromatic layered basmati rice steeped in saffron notes and Swahili spices, plated generously for lunch or dinner.",
    priceLabel: "From KES 700",
    badge: "Chef's Choice",
    imageId: "dish-biryani",
    href: "/menu",
  },
  {
    id: "sig-maharagwe",
    title: "Maharagwe ya Nazi",
    subtitle:
      "Beloved coastal yellow beans simmered gently in cardamom-infused coconut milk. Comforting, vegan, unforgettable.",
    priceLabel: "From KES 500",
    badge: "Vegan Classic",
    imageId: "dish-maharagwe",
    href: "/menu",
  },
  {
    id: "sig-tilapia",
    title: "Whole Tilapia in Coconut Sauce",
    subtitle:
      "Whole lake tilapia bathed in rich coastal coconut or tomato sauce with ugali or coconut rice and creamed spinach.",
    priceLabel: "KES 850",
    badge: "Guest Favorite",
    imageId: "dish-tilapia",
    href: "/menu",
  },
  {
    id: "sig-ribs",
    title: "Spiced Goat Ribs & BBQ Choma",
    subtitle:
      "Marinated goat ribs and prime T-bone cuts flame-seared over charcoal in our dedicated BBQ by Nana kitchen.",
    priceLabel: "From KES 1,300",
    badge: "BBQ by Nana",
    imageId: "dish-ribs",
    href: "/bbq",
  },
  {
    id: "sig-platter",
    title: "Group & Sharing Platters",
    subtitle:
      "Curated feasts of mahamri, mbaazi, skewers, pilau, and choma built for celebrations, families, and Friday nights.",
    priceLabel: "Custom / Group",
    badge: "Celebrations",
    imageId: "dish-platter",
    href: "/events",
  },
];

export default function HomePage() {
  const primary = getPrimaryLocation();
  const locations = getEnabledLocations();

  return (
    <>
      {/* 1. CINEMATIC HERO */}
      <section className="hero-gradient relative overflow-hidden text-[#FAF5EB]">
        <SwahiliPattern variant="backdrop" className="absolute inset-0 opacity-60" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAB32E]/45 bg-[#2B0810]/85 px-3.5 py-1 text-xs font-semibold text-[#EAB32E]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Women-Owned &bull; 100% Halal
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3.5 py-1 text-xs font-medium text-[#FAF5EB]">
                  <Star className="h-3.5 w-3.5 fill-[#EAB32E] text-[#EAB32E]" aria-hidden="true" />
                  {siteConfig.rating.score}★ ({siteConfig.rating.reviewCount}+ Google Reviews)
                </span>
              </div>

              <div>
                <p className="font-script text-2xl sm:text-3xl text-[#EAB32E]">
                  {siteConfig.brand.tagline}
                </p>
                <h1 className="mt-2 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Modern Swahili warmth in the heart of Westlands.
                </h1>
              </div>

              <p className="max-w-xl text-base leading-relaxed text-[#FAF5EB]/85 sm:text-lg">
                Welcome to <strong>{siteConfig.brand.onlineBrand}</strong> — where slow-simmered Mombasa coconut curries, fragrant pilau, and whole tilapia meet smoky <strong>BBQ by Nana</strong> grills, handcrafted Dawa cocktails, and live Friday Jazz.
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/reservations"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#C81E2B] px-7 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-[#A71622]"
                >
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  Reserve a Table
                </Link>
                <Link
                  href="/menu"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#EAB32E] bg-[#2B0810]/70 px-7 py-3.5 text-base font-bold text-[#EAB32E] transition hover:bg-[#EAB32E] hover:text-[#0D090A]"
                >
                  <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
                  View Menu
                </Link>
                <Link
                  href="/order"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  Order Delivery
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-5 text-xs sm:grid-cols-3 sm:text-sm">
                <div>
                  <p className="font-semibold text-[#EAB32E]">Westlands Flagship</p>
                  <p className="text-[#FAF5EB]/80">{primary.addressLine}</p>
                </div>
                <div>
                  <p className="font-semibold text-[#EAB32E]">Typical Spend</p>
                  <p className="text-[#FAF5EB]/80">{siteConfig.rating.typicalSpend}</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-semibold text-[#EAB32E]">100% Cashless</p>
                  <p className="text-[#FAF5EB]/80">M-Pesa Till {siteConfig.payments.mpesaTill} &amp; Cards</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-[#EAB32E]/35 bg-[#1B090E] p-2.5 shadow-2xl">
                <MediaSlot
                  slotId="hero-main"
                  priority
                  aspectClass="aspect-[4/4.3]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="rounded-2xl"
                />
                <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-black/50 px-4 py-3 text-xs">
                  <div>
                    <p className="font-bold text-[#EAB32E]">
                      {siteConfig.hours.shortDisplay}
                    </p>
                    <p className="text-[#FAF5EB]/75">
                      Free parking &bull; Wi-Fi &bull; Indoor &amp; garden terrace
                    </p>
                  </div>
                  <Link
                    href="/drinks"
                    className="shrink-0 rounded-full bg-white/10 px-3 py-1.5 font-semibold text-white hover:bg-white/20"
                  >
                    Bar &amp; Happy Hour
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SwahiliPattern variant="divider" animate />

      {/* 2. SIGNATURE DISHES CAROUSEL */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SignatureCarousel items={SIGNATURE_CARDS} />
      </section>

      {/* 3. OUR STORY */}
      <section className="bg-[#F1E6D4]/65 border-y border-[#DFD0BA]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <MediaSlot
              slotId="story-coastal"
              aspectClass="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="rounded-3xl border border-[#DFD0BA] shadow-md"
            />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B11723]">
              Our Story
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#1A1415] sm:text-4xl">
              Women-owned, halal-certified coastal heritage in Nairobi.
            </h2>
            <p className="text-base leading-relaxed text-[#58494C]">
              Born from coastal Kenyan hospitality, Nana Swahili Restaurant brings the unmistakable warmth of Mombasa kitchens to Westlands Road. From hand-rolled chapatis and cardamom mahamri at breakfast to slow-braised coconut curries, whole tilapia, continental steaks, BBQ grills, and select Chinese-inspired plates, every table is welcomed like family.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-4">
              {siteConfig.brand.attributes.slice(0, 4).map((attr) => (
                <div
                  key={attr}
                  className="rounded-2xl border border-[#DFD0BA] bg-white px-3.5 py-3 text-center text-xs font-bold text-[#1A1415]"
                >
                  {attr}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FRIDAY JAZZ NIGHTS & PRIVATE DINING */}
      <section className="bg-[#2B0810] text-[#FAF5EB] relative overflow-hidden">
        <SwahiliPattern variant="backdrop" className="absolute inset-0 opacity-35" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#EAB32E]/40 bg-black/35 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#EAB32E]">
                <Music className="h-3.5 w-3.5" aria-hidden="true" />
                {siteConfig.events.fridayJazz.cadence}
              </span>
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                {siteConfig.events.fridayJazz.title}
              </h2>
              <p className="text-base leading-relaxed text-[#FAF5EB]/85">
                {siteConfig.events.fridayJazz.summary}
              </p>
              <ul className="space-y-2 text-sm text-[#FAF5EB]/80">
                {siteConfig.events.fridayJazz.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#EAB32E]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/reservations"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#EAB32E] px-6 py-2.5 text-sm font-bold text-[#0D090A] hover:bg-[#F5CD6B]"
                >
                  Book a Friday Jazz Table
                </Link>
                <Link
                  href="/drinks"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  See Happy Hour Cocktails
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaSlot
                slotId="jazz-nights"
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="rounded-3xl border border-[#EAB32E]/35 shadow-xl"
              />
            </div>
          </div>

          {/* Private Dining Teaser */}
          <div className="grid items-center gap-6 rounded-3xl border border-[#EAB32E]/25 bg-black/35 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#EAB32E]">
                <Users className="h-4 w-4" aria-hidden="true" />
                Group &amp; Private Dining
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                {siteConfig.events.privateDining.title}
              </h3>
              <p className="text-sm sm:text-base text-[#FAF5EB]/80">
                {siteConfig.events.privateDining.summary} ({siteConfig.events.privateDining.capacities})
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/events"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C81E2B] px-6 py-3 text-sm font-bold text-white hover:bg-[#A71622]"
              >
                Plan an Event or Platter
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BBQ BY NANA TEASER */}
      <section className="bbq-paper-surface border-b border-[#DFD0BA]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-3xl border-2 border-[#1C1917] bg-white/85 p-6 sm:p-10 shadow-md lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <FlameMotif className="h-9 w-9" />
                <span className="rounded bg-[#1C1917] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#FAF5EB]">
                  Sub-Brand Grill Kitchen
                </span>
              </div>
              <h2 className="font-slab text-3xl sm:text-4xl font-bold text-[#1C1917]">
                BBQ <span className="text-[#B91C1C]">by Nana</span>
              </h2>
              <p className="text-base text-[#58494C] leading-relaxed">
                Dedicated charcoal choma, prime halal steaks, burgers, chapati wraps, grilled Atlantic salmon, and smoky wings. Featuring our house best sellers: <strong>T-Bone Steak</strong>, <strong>Beef Skewers</strong>, and <strong>Grilled Salmon</strong>.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/bbq"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#B91C1C] px-6 py-3 text-sm font-bold text-white hover:bg-[#991B1B]"
                >
                  <Flame className="h-4 w-4" aria-hidden="true" />
                  Explore BBQ Menu
                </Link>
                <a
                  href={`tel:${siteConfig.contact.bbqPhone}`}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-[#1C1917] px-5 py-3 text-sm font-bold text-[#1C1917] hover:bg-[#1C1917] hover:text-white transition"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Order BBQ: {siteConfig.contact.bbqPhoneDisplay}
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <MediaSlot
                slotId="bbq-tbone"
                aspectClass="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="rounded-2xl border border-[#1C1917]/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. DELIVERY PARTNER STRIP & CASHLESS BAR */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#DFD0BA] bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B11723]">
                Delivery Across Westlands &amp; Nairobi
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1415]">
                Craving Nana at home or the office?
              </h2>
              <p className="text-sm text-[#58494C]">
                Order via Uber Eats, Glovo, or Bolt Food — or skip delivery fees by calling/WhatsApping directly and paying via <strong>M-Pesa Till {siteConfig.payments.mpesaTill}</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {siteConfig.deliveryPartners.map((partner) => (
                <a
                  key={partner.id}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#DFD0BA] bg-[#FAF5EB] px-4 py-2.5 text-sm font-bold text-[#1A1415] transition hover:border-[#C81E2B]"
                >
                  <span>{partner.name}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#58494C]" aria-hidden="true" />
                </a>
              ))}
              <Link
                href="/order"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#2B0810] px-5 py-2.5 text-sm font-bold text-[#EAB32E] hover:bg-[#4A0D19]"
              >
                All Order Options
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GOOGLE RATING & TESTIMONIALS */}
      <section className="bg-[#F1E6D4]/55 border-y border-[#DFD0BA]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8A5A00]">
                Loved in Nairobi
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#1A1415] sm:text-4xl">
                {siteConfig.rating.score} ★ from {siteConfig.rating.reviewCount}+ Google Reviews
              </h2>
            </div>
            <p className="text-sm font-medium text-[#58494C]">
              Typical spend: <strong className="text-[#1A1415]">{siteConfig.rating.typicalSpend}</strong>
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {siteConfig.testimonials.map((t) => (
              <blockquote
                key={t.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DFD0BA] bg-white p-6 shadow-xs"
              >
                <div className="space-y-3">
                  <div
                    role="img"
                    className="flex items-center gap-1 text-[#EAB32E]"
                    aria-label={`${t.rating} out of 5 stars`}
                  >
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-[#1A1415]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-4 border-t border-[#F1E6D4] pt-3 text-xs">
                  <p className="font-bold text-[#1A1415]">{t.author}</p>
                  <p className="text-[#58494C]">{t.context}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INSTAGRAM FEED SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B11723]">
              Fresh From Our Kitchen &amp; Terrace
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#1A1415]">
              Follow {siteConfig.contact.instagramHandle}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#DFD0BA] bg-white px-5 py-2 text-sm font-bold text-[#1A1415] hover:border-[#C81E2B]"
            >
              <InstagramIcon className="h-4 w-4 text-[#B11723]" />
              Follow on Instagram
            </a>
            <Link
              href="/gallery"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#B11723] hover:underline"
            >
              Full Gallery &rarr;
            </Link>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4">
          {["dish-pilau", "dish-tilapia", "drinks-bar", "jazz-nights"].map((slot) => (
            <Link
              key={slot}
              href="/gallery"
              className="group overflow-hidden rounded-2xl border border-[#DFD0BA] shadow-xs"
            >
              <MediaSlot
                slotId={slot}
                aspectClass="aspect-square"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* 9. LOCATION, HOURS & MAP */}
      <section className="border-t border-[#DFD0BA] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B11723]">
                  Visit Us
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-[#1A1415]">
                  Find your table in Westlands
                </h2>
              </div>

              <div className="space-y-4">
                {locations.map((loc) => (
                  <div
                    key={loc.id}
                    className="rounded-2xl border border-[#DFD0BA] bg-[#FAF5EB]/70 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B11723]" aria-hidden="true" />
                        <div>
                          <h3 className="font-display text-lg font-bold text-[#1A1415]">
                            {loc.name}
                          </h3>
                          <p className="text-sm text-[#58494C]">
                            {loc.addressLine}, {loc.city}
                          </p>
                          {!loc.confirmed && loc.statusNote && (
                            <p className="mt-1 text-xs font-medium text-[#8A5A00]">
                              {loc.statusNote}
                            </p>
                          )}
                        </div>
                      </div>
                      <a
                        href={loc.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 rounded-full border border-[#DFD0BA] bg-white px-3 py-1 text-xs font-bold text-[#1A1415] hover:border-[#C81E2B]"
                      >
                        Directions
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2 rounded-xl border border-[#DFD0BA] p-3">
                  <Clock className="h-4 w-4 text-[#8A5A00]" aria-hidden="true" />
                  <span>{siteConfig.hours.displaySummary}</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-[#DFD0BA] p-3">
                  <Car className="h-4 w-4 text-[#8A5A00]" aria-hidden="true" />
                  <span>Free On-Site Parking</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-[#DFD0BA] p-3">
                  <Wifi className="h-4 w-4 text-[#8A5A00]" aria-hidden="true" />
                  <span>Free High-Speed Wi-Fi</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-[#DFD0BA] p-3">
                  <CreditCard className="h-4 w-4 text-[#8A5A00]" aria-hidden="true" />
                  <span>Cashless • Till {siteConfig.payments.mpesaTill}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-[#DFD0BA] bg-[#F1E6D4] shadow-sm">
                <iframe
                  title="Map showing Nana Swahili Restaurant at Four Greenway, Westlands Road, Nairobi"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${primary.osmEmbedBounds}&layer=mapnik&marker=${primary.coordinates.lat},${primary.coordinates.lng}`}
                  className="h-[340px] w-full border-0 sm:h-[400px]"
                  loading="lazy"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0D090A] px-5 py-3 text-xs text-[#FAF5EB]">
                  <span>{primary.addressLine}, Westlands, Nairobi</span>
                  <a
                    href={primary.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#EAB32E] hover:underline"
                  >
                    Open in Google Maps &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="hero-gradient text-white">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8 space-y-5">
          <p className="font-script text-2xl text-[#EAB32E]">
            {siteConfig.brand.tagline}
          </p>
          <h2 className="font-display text-3xl font-bold sm:text-5xl">
            Ready to dine with Nana tonight?
          </h2>
          <p className="mx-auto max-w-2xl text-base text-[#FAF5EB]/85">
            Lunch and dinner reservations are recommended — especially for outdoor garden seating and Friday Jazz Nights.
          </p>
          <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
            <Link
              href="/reservations"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#C81E2B] px-8 py-3.5 text-base font-bold text-white hover:bg-[#A71622]"
            >
              Reserve Your Table
            </Link>
            <a
              href={buildWhatsAppUrl("Jambo Nana! I'd like to book a table or place an order.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#EAB32E] px-8 py-3.5 text-base font-bold text-[#EAB32E] hover:bg-[#EAB32E] hover:text-[#0D090A] transition"
            >
              WhatsApp {siteConfig.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
