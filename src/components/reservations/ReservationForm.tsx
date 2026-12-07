"use client";

import React, { useMemo, useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  Users,
  AlertCircle,
  Loader2,
} from "lucide-react";
import {
  OccasionOptions,
  ReservationSchema,
  SeatingOptions,
} from "@/lib/booking-schema";
import { buildWhatsAppUrl, getEnabledLocations } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

interface BookingResponse {
  ok: boolean;
  referenceId?: string;
  whatsappUrl?: string;
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

export function ReservationForm() {
  const locations = getEnabledLocations();

  const todayIso = useMemo(() => {
    const now = new Date();
    return now.toISOString().split("T")[0] ?? "2026-12-08";
  }, []);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: todayIso,
    time: "19:00",
    guests: "4",
    occasion: "Casual Dining" as (typeof OccasionOptions)[number],
    seating: "outdoor" as (typeof SeatingOptions)[number],
    privateDining: false,
    branchId: locations[0]?.id ?? "westlands",
    specialRequests: "",
    website: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    whatsappUrl: string;
  } | null>(null);

  const directWhatsAppPreview = useMemo(() => {
    const lines = [
      "Jambo Nana Swahili Restaurant! I would like to reserve a table:",
      `Name: ${form.name || "(Your name)"}`,
      `Date: ${form.date} at ${form.time}`,
      `Guests: ${form.guests}`,
      `Seating: ${form.seating}${form.privateDining ? " (Private Dining)" : ""}`,
      `Occasion: ${form.occasion}`,
      form.specialRequests ? `Notes: ${form.specialRequests}` : null,
    ].filter(Boolean);
    return buildWhatsAppUrl(lines.join("\n"));
  }, [form]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setServerError(null);

    const parsed = ReservationSchema.safeParse({
      ...form,
      guests: Number(form.guests),
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      const flat = parsed.error.flatten().fieldErrors;
      for (const [k, msgs] of Object.entries(flat)) {
        if (msgs && msgs[0]) nextErrors[k] = msgs[0];
      }
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json()) as BookingResponse;

      if (!res.ok || !json.ok || !json.referenceId) {
        if (json.fieldErrors) {
          const nextErrors: Record<string, string> = {};
          for (const [k, msgs] of Object.entries(json.fieldErrors)) {
            if (msgs && msgs[0]) nextErrors[k] = msgs[0];
          }
          setErrors(nextErrors);
        }
        setServerError(
          json.error ?? "We could not submit your reservation right now. Please try WhatsApp."
        );
        return;
      }

      trackEvent("reserve_submit", {
        guests: Number(form.guests),
        seating: form.seating,
        privateDining: form.privateDining,
      });

      setConfirmation({
        referenceId: json.referenceId,
        whatsappUrl: json.whatsappUrl ?? directWhatsAppPreview,
      });
    } catch {
      setServerError(
        "Network interruption. You can confirm immediately via WhatsApp below."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-emerald-200 bg-white p-6 sm:p-10 shadow-sm space-y-6"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="h-10 w-10 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-800">
              Reservation Request Received
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#1A1415]">
              Asante, {form.name}! Reference: {confirmation.referenceId}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#58494C]">
              We have logged your table request for <strong>{form.guests} guests</strong> on{" "}
              <strong>{form.date}</strong> at <strong>{form.time}</strong> and notified our Westlands host team.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#DFD0BA] bg-[#FAF5EB] p-5 space-y-3">
          <p className="text-sm font-semibold text-[#1A1415]">
            Want instant confirmation from our host desk?
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={confirmation.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { source: "reservation_confirm" })}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#166534] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#14532D]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Confirm via WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#DFD0BA] bg-white px-5 py-3 text-sm font-semibold text-[#1A1415] hover:bg-[#F1E6D4]"
            >
              Make another booking
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#DFD0BA] bg-white p-6 sm:p-8 shadow-sm space-y-6"
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="res-website">Website</label>
        <input
          id="res-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
          <div>
            <p className="font-semibold">{serverError}</p>
            <a
              href={directWhatsAppPreview}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block font-bold underline"
            >
              Send booking directly via WhatsApp instead &rarr;
            </a>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="res-name" className="block text-sm font-semibold text-[#1A1415]">
            Full Name <span className="text-[#B11723]">*</span>
          </label>
          <input
            id="res-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "res-name-err" : undefined}
            placeholder="e.g. Amina Hassan"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 px-3.5 text-sm text-[#1A1415] focus:border-[#C81E2B] focus:bg-white focus:outline-none"
          />
          {errors.name && (
            <p id="res-name-err" className="mt-1 text-xs font-medium text-[#B11723]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="res-phone" className="block text-sm font-semibold text-[#1A1415]">
            Phone / WhatsApp Number <span className="text-[#B11723]">*</span>
          </label>
          <input
            id="res-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "res-phone-err" : undefined}
            placeholder="+254 712 345 678"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 px-3.5 text-sm text-[#1A1415] focus:border-[#C81E2B] focus:bg-white focus:outline-none"
          />
          {errors.phone && (
            <p id="res-phone-err" className="mt-1 text-xs font-medium text-[#B11723]">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="res-email" className="block text-sm font-semibold text-[#1A1415]">
            Email <span className="text-xs font-normal text-[#58494C]">(Optional)</span>
          </label>
          <input
            id="res-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "res-email-err" : undefined}
            placeholder="you@example.com"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 px-3.5 text-sm text-[#1A1415] focus:border-[#C81E2B] focus:bg-white focus:outline-none"
          />
          {errors.email && (
            <p id="res-email-err" className="mt-1 text-xs font-medium text-[#B11723]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="res-branch" className="block text-sm font-semibold text-[#1A1415]">
            Location
          </label>
          <select
            id="res-branch"
            name="branchId"
            value={form.branchId}
            onChange={(e) => setForm((p) => ({ ...p, branchId: e.target.value }))}
            className="mt-1.5 h-11 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 px-3.5 text-sm text-[#1A1415] focus:border-[#C81E2B] focus:bg-white focus:outline-none"
          >
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name} — {loc.addressLine}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="res-date" className="block text-sm font-semibold text-[#1A1415]">
            Date <span className="text-[#B11723]">*</span>
          </label>
          <input
            id="res-date"
            name="date"
            type="date"
            required
            min={todayIso}
            value={form.date}
            onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "res-date-err" : undefined}
            className="mt-1.5 h-11 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 px-3.5 text-sm text-[#1A1415] focus:border-[#C81E2B] focus:bg-white focus:outline-none"
          />
          {errors.date && (
            <p id="res-date-err" className="mt-1 text-xs font-medium text-[#B11723]">
              {errors.date}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="res-time" className="block text-sm font-semibold text-[#1A1415]">
              Time <span className="text-[#B11723]">*</span>
            </label>
            <input
              id="res-time"
              name="time"
              type="time"
              required
              value={form.time}
              onChange={(e) => setForm((p) => ({ ...p, time: e.target.value }))}
              aria-invalid={Boolean(errors.time)}
              aria-describedby={errors.time ? "res-time-err" : undefined}
              className="mt-1.5 h-11 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 px-3 text-sm text-[#1A1415] focus:border-[#C81E2B] focus:bg-white focus:outline-none"
            />
            {errors.time && (
              <p id="res-time-err" className="mt-1 text-xs font-medium text-[#B11723]">
                {errors.time}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="res-guests" className="block text-sm font-semibold text-[#1A1415]">
              Guests <span className="text-[#B11723]">*</span>
            </label>
            <div className="relative mt-1.5">
              <Users
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#58494C]"
                aria-hidden="true"
              />
              <input
                id="res-guests"
                name="guests"
                type="number"
                min={1}
                max={60}
                required
                value={form.guests}
                onChange={(e) => setForm((p) => ({ ...p, guests: e.target.value }))}
                aria-invalid={Boolean(errors.guests)}
                className="h-11 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 pl-9 pr-3 text-sm text-[#1A1415] focus:border-[#C81E2B] focus:bg-white focus:outline-none"
              />
            </div>
            {errors.guests && (
              <p className="mt-1 text-xs font-medium text-[#B11723]">{errors.guests}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="res-occasion" className="block text-sm font-semibold text-[#1A1415]">
            Occasion
          </label>
          <select
            id="res-occasion"
            name="occasion"
            value={form.occasion}
            onChange={(e) =>
              setForm((p) => ({
                ...p,
                occasion: e.target.value as (typeof OccasionOptions)[number],
              }))
            }
            className="mt-1.5 h-11 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 px-3.5 text-sm text-[#1A1415] focus:border-[#C81E2B] focus:bg-white focus:outline-none"
          >
            {OccasionOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className="block text-sm font-semibold text-[#1A1415]">
            Seating Preference
          </span>
          <div className="mt-1.5 grid grid-cols-3 gap-2">
            {[
              { id: "outdoor", label: "Outdoor" },
              { id: "indoor", label: "Indoor" },
              { id: "no-preference", label: "Any" },
            ].map((opt) => {
              const checked = form.seating === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={checked}
                  onClick={() =>
                    setForm((p) => ({
                      ...p,
                      seating: opt.id as (typeof SeatingOptions)[number],
                    }))
                  }
                  className={`h-11 rounded-xl border text-xs sm:text-sm font-semibold transition ${
                    checked
                      ? "border-[#2B0810] bg-[#2B0810] text-[#EAB32E]"
                      : "border-[#DFD0BA] bg-[#FAF5EB]/50 text-[#1A1415] hover:bg-[#F1E6D4]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#DFD0BA] bg-[#FAF5EB] p-4">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={form.privateDining}
            onChange={(e) =>
              setForm((p) => ({ ...p, privateDining: e.target.checked }))
            }
            className="mt-1 h-4 w-4 rounded border-[#DFD0BA] accent-[#C81E2B]"
          />
          <span>
            <span className="block text-sm font-semibold text-[#1A1415]">
              Request a private dining area
            </span>
            <span className="block text-xs text-[#58494C]">
              Great for birthdays, family platters, and business gatherings.
            </span>
          </span>
        </label>
      </div>

      <div>
        <label htmlFor="res-requests" className="block text-sm font-semibold text-[#1A1415]">
          Special Requests or Dietary Notes
        </label>
        <textarea
          id="res-requests"
          rows={3}
          value={form.specialRequests}
          onChange={(e) => setForm((p) => ({ ...p, specialRequests: e.target.value }))}
          placeholder="High chair, birthday dessert sparkler, gluten-free request, Friday Jazz stage view..."
          className="mt-1.5 w-full rounded-xl border border-[#DFD0BA] bg-[#FAF5EB]/50 p-3.5 text-sm text-[#1A1415] focus:border-[#C81E2B] focus:bg-white focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#C81E2B] px-6 py-3 text-base font-bold text-white shadow-sm transition hover:bg-[#A71622] disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Sending Request...
            </>
          ) : (
            <>
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              Request Table Reservation
            </>
          )}
        </button>

        <a
          href={directWhatsAppPreview}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { source: "reservation_direct" })}
          className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-[#166534] bg-white px-5 py-3 text-sm font-bold text-[#166534] transition hover:bg-emerald-50"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Book via WhatsApp
        </a>
      </div>
    </form>
  );
}
