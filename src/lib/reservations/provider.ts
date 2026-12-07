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

export function buildBrandedEmailHtml(subject: string, summaryLines: string[]): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";
  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const listItems = summaryLines
    .map((line) => `<li style="margin:6px 0;color:#1A1415;">${esc(line)}</li>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px;background:#FAF5EB;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #DFD0BA;">
    <tr>
      <td style="background:#000000;padding:20px 24px;text-align:center;border-bottom:3px solid #EAB32E;">
        <img src="${siteUrl}/media/brand/nana-logo-full@2x.png" alt="Nana Swahili Restaurant" width="110" height="110" style="display:block;margin:0 auto;border:0;" />
      </td>
    </tr>
    <tr>
      <td style="padding:24px;">
        <h1 style="margin:0 0 12px;font-size:20px;color:#2B0810;">${esc(subject)}</h1>
        <ul style="margin:0;padding-left:18px;font-size:14px;line-height:1.6;">
          ${listItems}
        </ul>
      </td>
    </tr>
    <tr>
      <td style="background:#2B0810;color:#FAF5EB;padding:14px 24px;font-size:12px;text-align:center;">
        Nana Swahili Restaurant &bull; Four Greenway, Westlands Road, Nairobi &bull; +254 712 105 127
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendNotificationEmail(payload: {
  subject: string;
  summaryLines: string[];
}): Promise<{ delivered: boolean; mode: string }> {
  const mode = process.env.EMAIL_PROVIDER ?? "console";
  const to = process.env.NOTIFICATION_TO_EMAIL ?? "reservations@dinewithnana.example";
  const from = process.env.NOTIFICATION_FROM_EMAIL ?? "noreply@dinewithnana.example";
  const html = buildBrandedEmailHtml(payload.subject, payload.summaryLines);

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
        html,
      }),
    }).catch(() => null);

    return { delivered: Boolean(res?.ok), mode: "resend" };
  }

  if (mode === "webhook" && process.env.NOTIFICATION_WEBHOOK_URL) {
    const res = await fetch(process.env.NOTIFICATION_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to, from, ...payload, html }),
    }).catch(() => null);

    return { delivered: Boolean(res?.ok), mode: "webhook" };
  }

  // Dev / offline safe log + local outbox capture
  await safeAppendJsonRecord("email-outbox.json", {
    to,
    from,
    subject: payload.subject,
    body: payload.summaryLines.join("\n"),
    html,
    queuedAt: new Date().toISOString(),
  });

  return { delivered: true, mode: "console" };
}

export function getReservationProvider(): ReservationProvider {
  // Swap here for EatAppReservationProvider / SevenRoomsProvider when connecting a live table system.
  return new LocalJsonReservationProvider();
}
