import { NextRequest, NextResponse } from "next/server";
import { EventEnquirySchema } from "@/lib/booking-schema";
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
  const rate = checkRateLimit(`enq:${clientIp}`, 6, 60_000);

  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries sent. Please wait a minute or WhatsApp us." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = EventEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check your enquiry details.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.website && data.website.length > 0) {
    return NextResponse.json({ ok: true, referenceId: "EVNT-OK" }, { status: 201 });
  }

  const provider = getReservationProvider();
  const saved = await provider.createEnquiry(data);

  await sendNotificationEmail({
    subject: `[Nana Events Enquiry] ${saved.eventType} — ${saved.estimatedGuests} guests (${saved.preferredDate})`,
    summaryLines: [
      `Reference: ${saved.referenceId}`,
      `Contact: ${saved.name} | ${saved.phone} | ${saved.email}`,
      `Event Type: ${saved.eventType}`,
      `Preferred Date: ${saved.preferredDate}`,
      `Estimated Guests: ${saved.estimatedGuests}`,
      `Details: ${saved.notes}`,
    ],
  });

  const whatsappText = [
    `Jambo Nana Events Team! Following up on enquiry ${saved.referenceId}:`,
    `Event: ${saved.eventType}`,
    `Date: ${saved.preferredDate} (~${saved.estimatedGuests} guests)`,
    `Name: ${saved.name}`,
    `Notes: ${saved.notes}`,
  ].join("\n");

  return NextResponse.json(
    {
      ok: true,
      referenceId: saved.referenceId,
      whatsappUrl: buildWhatsAppUrl(whatsappText),
    },
    { status: 201 }
  );
}
