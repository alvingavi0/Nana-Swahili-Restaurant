"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Sparkles } from "lucide-react";
import { EventEnquirySchema } from "@/lib/booking-schema";
import { trackEvent } from "@/lib/analytics";

const EVENT_TYPES = [
  "Friday Jazz Group Table",
  "Birthday / Celebration",
  "Corporate Dinner / Lunch",
  "Family Sharing Platters",
  "Private Dining Buyout",
] as const;

export function EnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: "Friday Jazz Group Table" as (typeof EVENT_TYPES)[number],
    preferredDate: new Date().toISOString().split("T")[0] ?? "2026-12-11",
    estimatedGuests: "12",
    notes: "",
    website: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<{ referenceId: string; whatsappUrl: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setServerError(null);

    const parsed = EventEnquirySchema.safeParse({
      ...form,
      estimatedGuests: Number(form.estimatedGuests),
    });

    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const [k, msgs] of Object.entries(parsed.error.flatten().fieldErrors)) {
        if (msgs && msgs[0]) next[k] = msgs[0];
      }
      setErrors(next);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setServerError(json.error ?? "Unable to send enquiry right now.");
        return;
      }

      trackEvent("enquiry_submit", {
        eventType: form.eventType,
        guests: Number(form.estimatedGuests),
      });
      setDone({ referenceId: json.referenceId, whatsappUrl: json.whatsappUrl });
    } catch {
      setServerError("Connection error. Please try again or reach us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-emerald-200 bg-white p-8 shadow-sm space-y-4"
      >
        <CheckCircle2 className="h-9 w-9 text-emerald-700" aria-hidden="true" />
        <h3 className="font-display text-2xl font-bold text-[#1A1415]">
          Enquiry Received ({done.referenceId})
        </h3>
        <p className="text-sm text-[#58494C]">
          Our Westlands events host will reply with sharing platter menus and seating availability.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={done.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#166534] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#14532D]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chat on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setDone(null)}
            className="rounded-xl border border-[#DFD0BA] px-4 py-2.5 text-sm font-semibold text-[#1A1415]"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#DFD0BA] bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enq-website">Website</label>
        <input
          id="enq-website"
          type="text"
          tabIndex={-1}
          value={form.website}
          onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
        />
      </div>

      {serverError && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-900">
          {serverError}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="block text-sm font-semibold text-[#1A1415]">
            Your Name *
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className="mt-1 h-11 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 px-3.5 text-sm focus:border-[#C81E2B] focus:bg-white focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-[#B11723]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-sm font-semibold text-[#1A1415]">
            Phone / WhatsApp *
          </label>
          <input
            id="enq-phone"
            type="tel"
            required
            placeholder="+254 712 105 127"
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            className="mt-1 h-11 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 px-3.5 text-sm focus:border-[#C81E2B] focus:bg-white focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-[#B11723]">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="enq-email" className="block text-sm font-semibold text-[#1A1415]">
            Email *
          </label>
          <input
            id="enq-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            className="mt-1 h-11 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 px-3.5 text-sm focus:border-[#C81E2B] focus:bg-white focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-[#B11723]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="enq-type" className="block text-sm font-semibold text-[#1A1415]">
            Event Type *
          </label>
          <select
            id="enq-type"
            value={form.eventType}
            onChange={(e) =>
              setForm((p) => ({
                ...p,
                eventType: e.target.value as (typeof EVENT_TYPES)[number],
              }))
            }
            className="mt-1 h-11 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 px-3.5 text-sm focus:border-[#C81E2B] focus:bg-white focus:outline-none"
          >
            {EVENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enq-date" className="block text-sm font-semibold text-[#1A1415]">
            Preferred Date *
          </label>
          <input
            id="enq-date"
            type="date"
            required
            value={form.preferredDate}
            onChange={(e) => setForm((p) => ({ ...p, preferredDate: e.target.value }))}
            className="mt-1 h-11 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 px-3.5 text-sm focus:border-[#C81E2B] focus:bg-white focus:outline-none"
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs text-[#B11723]">{errors.preferredDate}</p>
          )}
        </div>

        <div>
          <label htmlFor="enq-guests" className="block text-sm font-semibold text-[#1A1415]">
            Estimated Guests (6+) *
          </label>
          <input
            id="enq-guests"
            type="number"
            min={6}
            max={250}
            required
            value={form.estimatedGuests}
            onChange={(e) => setForm((p) => ({ ...p, estimatedGuests: e.target.value }))}
            className="mt-1 h-11 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 px-3.5 text-sm focus:border-[#C81E2B] focus:bg-white focus:outline-none"
          />
          {errors.estimatedGuests && (
            <p className="mt-1 text-xs text-[#B11723]">{errors.estimatedGuests}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="enq-notes" className="block text-sm font-semibold text-[#1A1415]">
          Platter Preferences &amp; Event Details *
        </label>
        <textarea
          id="enq-notes"
          rows={4}
          required
          placeholder="Tell us about your group, preferred Swahili or BBQ platters, drinks package, or indoor/outdoor preference..."
          value={form.notes}
          onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
          className="mt-1 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 p-3.5 text-sm focus:border-[#C81E2B] focus:bg-white focus:outline-none"
        />
        {errors.notes && <p className="mt-1 text-xs text-[#B11723]">{errors.notes}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#2B0810] px-7 py-3 text-sm font-bold text-[#EAB32E] transition hover:bg-[#4A0D19] disabled:opacity-70"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending Enquiry...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Send Group &amp; Event Enquiry
          </>
        )}
      </button>
    </form>
  );
}
