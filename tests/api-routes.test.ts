import { describe, expect, it, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { POST as postReservation } from "@/app/api/reservations/route";
import { POST as postEnquiry } from "@/app/api/enquiries/route";
import { GET as getHealth } from "@/app/api/health/route";
import { resetRateLimitForTests } from "@/lib/rate-limit";

function getFutureDate(days = 5): string {
  return new Date(Date.now() + days * 86_400_000).toISOString().split("T")[0]!;
}

describe("API Route Handlers", () => {
  beforeEach(() => {
    resetRateLimitForTests();
  });

  it("GET /api/health returns menu summary", async () => {
    const res = await getHealth();
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.itemCount).toBeGreaterThan(100);
  });

  it("POST /api/reservations accepts valid booking and returns WhatsApp confirmation URL", async () => {
    const req = new NextRequest("http://localhost:3000/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-real-ip": "10.0.0.1" },
      body: JSON.stringify({
        name: "Wanjiku Mwangi",
        phone: "0712105127",
        email: "",
        date: getFutureDate(4),
        time: "19:00",
        guests: 6,
        occasion: "Friday Jazz Night",
        seating: "outdoor",
        privateDining: false,
        branchId: "westlands",
        specialRequests: "Outdoor terrace near band",
        website: "",
      }),
    });

    const res = await postReservation(req);
    expect(res.status).toBe(201);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.referenceId).toMatch(/^NANA-/);
    expect(json.whatsappUrl).toContain("https://wa.me/254712105127");
    expect(json.whatsappUrl).toContain("Wanjiku");
  });

  it("POST /api/reservations returns 400 on invalid input", async () => {
    const req = new NextRequest("http://localhost:3000/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-real-ip": "10.0.0.2" },
      body: JSON.stringify({ name: "A", phone: "bad", date: "1999-01-01" }),
    });

    const res = await postReservation(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.fieldErrors).toBeDefined();
  });

  it("POST /api/enquiries creates an enquiry reference", async () => {
    const req = new NextRequest("http://localhost:3000/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-real-ip": "10.0.0.3" },
      body: JSON.stringify({
        name: "Halima Omar",
        phone: "+254741305098",
        email: "halima@example.com",
        eventType: "Birthday / Celebration",
        preferredDate: getFutureDate(10),
        estimatedGuests: 20,
        notes: "Private dining area with Swahili platters and BBQ ribs.",
        website: "",
      }),
    });

    const res = await postEnquiry(req);
    expect(res.status).toBe(201);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.referenceId).toMatch(/^EVNT-/);
    expect(json.whatsappUrl).toContain("https://wa.me/254712105127");
  });
});
