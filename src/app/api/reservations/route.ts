import { NextRequest, NextResponse } from "next/server";
import { ReservationSchema } from "@/lib/booking-schema";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  getReservationProvider,
  sendNotificationEmail,
} from "@/lib/reservations/provider";
import { buildWhatsAppUrl } from "@/lib/site-config";

function getClientKey(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") ?? "local";
}

export async function POST(req: NextRequest) {
  const clientIp = getClientKey(req);
  const rate = checkRateLimit(`res:${clientIp}`, 8, 60_000);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many booking attempts. Please wait a moment or confirm directly on WhatsApp.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = ReservationSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot triggered: pretend success gently without persisting or emailing
  if (data.website && data.website.length > 0) {
    return NextResponse.json({ ok: true, referenceId: "NANA-OK" }, { status: 201 });
  }

  const provider = getReservationProvider();
  const saved = await provider.createReservation(data);

  const summaryLines = [
    `New Table Reservation (${saved.referenceId})`,
    `Guest: ${saved.name} (${saved.phone})`,
    saved.email ? `Email: ${saved.email}` : "Email: Not provided",
    `Branch: ${saved.branchId}`,
    `Date & Time: ${saved.date} at ${saved.time}`,
    `Party Size: ${saved.guests} guest(s)`,
    `Occasion: ${saved.occasion}`,
    `Seating: ${saved.seating}${saved.privateDining ? " (Private Dining requested)" : ""}`,
    saved.specialRequests ? `Notes: ${saved.specialRequests}` : "Notes: None",
  ];

  await sendNotificationEmail({
    subject: `[Nana Reservation] ${saved.name} — ${saved.date} ${saved.time} (${saved.guests} pax)`,
    summaryLines,
  });

  const whatsappText = [
    `Jambo Nana Swahili Restaurant! I would like to confirm my table reservation:`,
    `Ref: ${saved.referenceId}`,
    `Name: ${saved.name}`,
    `Date: ${saved.date} at ${saved.time}`,
    `Guests: ${saved.guests}`,
    `Seating: ${saved.seating}${saved.privateDining ? " (Private Dining)" : ""}`,
    `Occasion: ${saved.occasion}`,
    saved.specialRequests ? `Notes: ${saved.specialRequests}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return NextResponse.json(
    {
      ok: true,
      referenceId: saved.referenceId,
      reservation: {
        referenceId: saved.referenceId,
        name: saved.name,
        date: saved.date,
        time: saved.time,
        guests: saved.guests,
        seating: saved.seating,
        occasion: saved.occasion,
        privateDining: saved.privateDining,
      },
      whatsappUrl: buildWhatsAppUrl(whatsappText),
    },
    { status: 201 }
  );
}
