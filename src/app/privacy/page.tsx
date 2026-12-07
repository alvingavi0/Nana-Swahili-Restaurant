import React from "react";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Nana Swahili Restaurant handles reservation enquiries, WhatsApp redirects, and cookieless analytics.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="bg-[#FAF5EB] min-h-screen py-14 px-4 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-3xl rounded-3xl border border-[#DFD0BA] bg-white p-8 sm:p-10 shadow-xs space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B11723]">
            Legal &amp; Data Protection
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1A1415]">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[#58494C]">
            Effective Date: December 2026 &bull; {siteConfig.brand.name} ({siteConfig.brand.onlineBrand})
          </p>
        </div>

        <section className="space-y-2 text-sm leading-relaxed text-[#58494C]">
          <h2 className="font-display text-xl font-bold text-[#1A1415]">
            1. Reservation &amp; Event Enquiry Information
          </h2>
          <p>
            When you submit a table reservation or private dining enquiry, we collect only the details you enter (name, phone number, optional email, dining date/time, party size, seating preference, and dietary notes) solely to coordinate your hospitality experience at {siteConfig.brand.name}.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-[#58494C]">
          <h2 className="font-display text-xl font-bold text-[#1A1415]">
            2. Cookies &amp; Analytics
          </h2>
          <p>
            This website does not set invasive third-party advertising or tracking cookies, which is why no intrusive cookie consent banner is shown. Optional privacy-first interaction counts (such as menu searches or reservation clicks) operate without personal tracking profiles.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-[#58494C]">
          <h2 className="font-display text-xl font-bold text-[#1A1415]">
            3. Third-Party Links
          </h2>
          <p>
            Clicking WhatsApp, Google Maps, Instagram, Uber Eats, Glovo, or Bolt Food navigates to external services governed by their respective privacy terms.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-[#58494C]">
          <h2 className="font-display text-xl font-bold text-[#1A1415]">
            4. Your Rights &amp; Contact
          </h2>
          <p>
            In alignment with the Kenya Data Protection Act, you may request access to or deletion of your reservation records at any time by calling{" "}
            <a href={`tel:${siteConfig.contact.phone}`} className="font-bold text-[#B11723] underline">
              {siteConfig.contact.phoneDisplay}
            </a>{" "}
            or emailing {siteConfig.contact.email}.
          </p>
        </section>

        <div className="pt-4 border-t border-[#F1E6D4]">
          <Link href="/" className="text-sm font-bold text-[#B11723] hover:underline">
            &larr; Return to Home
          </Link>
        </div>
      </article>
    </div>
  );
}
