import { z } from "zod";

export function sanitizeText(value: string): string {
  return value
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export const kenyanPhoneRegex = /^(?:\+?254|0)[17]\d{8}$/;

export function normalizePhoneInput(raw: string): string {
  return raw.replace(/[\s()-]/g, "");
}

export const SeatingOptions = ["indoor", "outdoor", "no-preference"] as const;
export const OccasionOptions = [
  "Casual Dining",
  "Friday Jazz Night",
  "Birthday Celebration",
  "Date Night",
  "Family Gathering",
  "Business Lunch",
  "Group / Private Dining",
  "Other",
] as const;

export const ReservationSchema = z.object({
  name: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2, "Please enter your full name (at least 2 characters).").max(80)),
  phone: z
    .string()
    .transform((v) => normalizePhoneInput(v))
    .pipe(
      z
        .string()
        .regex(
          kenyanPhoneRegex,
          "Enter a valid Kenyan phone number (e.g. +254712105127 or 0712105127)."
        )
    ),
  email: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v === "" ? undefined : v))
    .refine(
      (v) => v === undefined || z.string().email().safeParse(v).success,
      "Please enter a valid email address or leave blank."
    ),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please pick a valid date.")
    .refine((dateStr) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const picked = new Date(`${dateStr}T00:00:00`);
      return !Number.isNaN(picked.getTime()) && picked >= today;
    }, "Reservation date cannot be in the past."),
  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Please select a valid dining time."),
  guests: z.coerce
    .number()
    .int()
    .min(1, "Minimum party size is 1 guest.")
    .max(60, "For parties above 60 guests, please use our Private Events enquiry form."),
  occasion: z.enum(OccasionOptions),
  seating: z.enum(SeatingOptions),
  privateDining: z.boolean().default(false),
  branchId: z.string().min(1).default("westlands"),
  specialRequests: z
    .string()
    .max(500, "Special requests must be under 500 characters.")
    .transform(sanitizeText)
    .optional()
    .default(""),
  website: z.string().max(0, "Spam detected").optional().default(""),
});

export type ReservationInput = z.infer<typeof ReservationSchema>;

export const EventEnquirySchema = z.object({
  name: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2, "Please enter your name.").max(80)),
  phone: z
    .string()
    .transform(normalizePhoneInput)
    .pipe(
      z
        .string()
        .regex(
          kenyanPhoneRegex,
          "Enter a valid Kenyan phone number (e.g. 0712105127)."
        )
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address so we can send a proposal."),
  eventType: z.enum([
    "Friday Jazz Group Table",
    "Birthday / Celebration",
    "Corporate Dinner / Lunch",
    "Family Sharing Platters",
    "Private Dining Buyout",
  ]),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a preferred date."),
  estimatedGuests: z.coerce
    .number()
    .int()
    .min(6, "Group & event enquiries start at 6 guests.")
    .max(250, "Maximum capacity inquiry is 250 guests."),
  notes: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(5, "Tell us a little about your event or platter needs.").max(1000)),
  website: z.string().max(0, "Spam detected").optional().default(""),
});

export type EventEnquiryInput = z.infer<typeof EventEnquirySchema>;
