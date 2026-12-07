import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { ReservationInput, EventEnquiryInput } from "@/lib/booking-schema";

export interface StoredReservation extends ReservationInput {
  referenceId: string;
  createdAt: string;
  provider: string;
  status: "pending_confirmation" | "confirmed";
}

export interface StoredEnquiry extends EventEnquiryInput {
  referenceId: string;
  createdAt: string;
  status: "received";
}

export interface ReservationProvider {
  name: string;
  createReservation(input: ReservationInput): Promise<StoredReservation>;
  createEnquiry(input: EventEnquiryInput): Promise<StoredEnquiry>;
}

const SUBMISSIONS_DIR = path.join(process.cwd(), "data", "submissions");

async function safeAppendJsonRecord(filename: string, record: unknown): Promise<boolean> {
  try {
    await fs.mkdir(SUBMISSIONS_DIR, { recursive: true });
    const filePath = path.join(SUBMISSIONS_DIR, filename);
    let existing: unknown[] = [];
    try {
      const content = await fs.readFile(filePath, "utf-8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    existing.push(record);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
    return true;
  } catch {
    // Serverless environments with read-only filesystems fall back cleanly to webhook/logging.
    return false;
  }
}

export class LocalJsonReservationProvider implements ReservationProvider {
  name = "local-json";

  async createReservation(input: ReservationInput): Promise<StoredReservation> {
    const referenceId = `NANA-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const record: StoredReservation = {
      ...input,
      referenceId,
      createdAt: new Date().toISOString(),
      provider: this.name,
      status: "pending_confirmation",
    };

    await safeAppendJsonRecord("reservations.json", record);

    const externalWebhook = process.env.RESERVATION_WEBHOOK_URL;
    if (externalWebhook) {
      await fetch(externalWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "reservation", data: record }),
      }).catch(() => undefined);
    }

    return record;
  }

  async createEnquiry(input: EventEnquiryInput): Promise<StoredEnquiry> {
    const referenceId = `EVNT-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const record: StoredEnquiry = {
      ...input,
      referenceId,
      createdAt: new Date().toISOString(),
      status: "received",
    };

    await safeAppendJsonRecord("enquiries.json", record);
    return record;
  }
}

export async function sendNotificationEmail(payload: {
  subject: string;
  summaryLines: string[];
}): Promise<{ delivered: boolean; mode: string }> {
  const mode = process.env.EMAIL_PROVIDER ?? "console";
  const to = process.env.NOTIFICATION_TO_EMAIL ?? "reservations@dinewithnana.example";
  const from = process.env.NOTIFICATION_FROM_EMAIL ?? "noreply@dinewithnana.example";

  if (mode === "resend" && process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: payload.subject,
        text: payload.summaryLines.join("\n"),
      }),
    }).catch(() => null);

    return { delivered: Boolean(res?.ok), mode: "resend" };
  }

  if (mode === "webhook" && process.env.NOTIFICATION_WEBHOOK_URL) {
    const res = await fetch(process.env.NOTIFICATION_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to, from, ...payload }),
    }).catch(() => null);

    return { delivered: Boolean(res?.ok), mode: "webhook" };
  }

  // Dev / offline safe log + local outbox capture
  await safeAppendJsonRecord("email-outbox.json", {
    to,
    from,
    subject: payload.subject,
    body: payload.summaryLines.join("\n"),
    queuedAt: new Date().toISOString(),
  });

  return { delivered: true, mode: "console" };
}

export function getReservationProvider(): ReservationProvider {
  // Swap here for EatAppReservationProvider / SevenRoomsProvider when connecting a live table system.
  return new LocalJsonReservationProvider();
}
