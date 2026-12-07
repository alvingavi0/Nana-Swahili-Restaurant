import { beforeEach, describe, expect, it } from "vitest";
import {
  EventEnquirySchema,
  ReservationSchema,
  sanitizeText,
} from "@/lib/booking-schema";
import { checkRateLimit, resetRateLimitForTests } from "@/lib/rate-limit";

function getFutureDate(daysAhead = 3): string {
  const dt = new Date(Date.now() + daysAhead * 86_400_000);
  return dt.toISOString().split("T")[0]!;
}

describe("Reservation & Enquiry Validation", () => {
  beforeEach(() => {
    resetRateLimitForTests();
  });

  it("accepts a valid Nairobi reservation and sanitizes inputs", () => {
    const result = ReservationSchema.safeParse({
      name: "  Amina   <script>Hassan  ",
      phone: "+254 712 105 127",
      email: "amina@example.com",
      date: getFutureDate(2),
      time: "19:30",
      guests: 4,
      occasion: "Friday Jazz Night",
      seating: "outdoor",
      privateDining: false,
      branchId: "westlands",
      specialRequests: "Corner table near jazz stage",
      website: "",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Amina scriptHassan");
      expect(result.data.phone).toBe("+254712105127");
    }
  });

  it("rejects past dates, invalid Kenyan phone numbers, and filled honeypots", () => {
    const bad = ReservationSchema.safeParse({
      name: "Brian",
      phone: "12345",
      date: "2020-01-01",
      time: "19:00",
      guests: 2,
      occasion: "Casual Dining",
      seating: "indoor",
      website: "https://spam.example",
    });

    expect(bad.success).toBe(false);
    if (!bad.success) {
      const fields = bad.error.flatten().fieldErrors;
      expect(fields.phone).toBeDefined();
      expect(fields.date).toBeDefined();
      expect(fields.website).toBeDefined();
    }
  });

  it("validates event enquiries with minimum 6 guests", () => {
    const tooSmall = EventEnquirySchema.safeParse({
      name: "Fatuma",
      phone: "0712105127",
      email: "fatuma@example.com",
      eventType: "Corporate Dinner / Lunch",
      preferredDate: getFutureDate(7),
      estimatedGuests: 2,
      notes: "Need platters",
      website: "",
    });
    expect(tooSmall.success).toBe(false);

    const valid = EventEnquirySchema.safeParse({
      name: "Fatuma",
      phone: "0712105127",
      email: "fatuma@example.com",
      eventType: "Family Sharing Platters",
      preferredDate: getFutureDate(7),
      estimatedGuests: 18,
      notes: "Pilau, biryani, and BBQ platters for 18 guests.",
      website: "",
    });
    expect(valid.success).toBe(true);
  });

  it("enforces sliding-window rate limits cleanly", () => {
    for (let i = 0; i < 3; i++) {
      expect(checkRateLimit("test-ip", 3, 60_000).allowed).toBe(true);
    }
    const blocked = checkRateLimit("test-ip", 3, 60_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThanOrEqual(1);
  });

  it("strips angle brackets in sanitizeText", () => {
    expect(sanitizeText("  Hello <b>Nana</b>  ")).toBe("Hello bNana/b");
  });
});
