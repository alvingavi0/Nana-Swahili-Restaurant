import { z } from "zod";

export const MenuTagSchema = z.enum([
  "V",
  "VG",
  "S",
  "halal",
  "seafood",
  "signature",
  "bestSeller",
]);

export type MenuTag = z.infer<typeof MenuTagSchema>;

export const PriceVariantSchema = z.object({
  label: z.string().min(1),
  price: z.number().int().positive(),
});

export type PriceVariant = z.infer<typeof PriceVariantSchema>;

export const BrandSectionSchema = z.enum(["main", "bbq", "drinks"]);
export type BrandSection = z.infer<typeof BrandSectionSchema>;

export const MenuItemSchema = z
  .object({
    id: z.string().min(1),
    name: z.string().min(1),
    description: z.string(),
    brandSection: BrandSectionSchema,
    category: z.string().min(1),
    subcategory: z.string().min(1),
    price: z.number().int().positive().optional(),
    variants: z.array(PriceVariantSchema).min(1).optional(),
    tags: z.array(MenuTagSchema),
    imageId: z.string().min(1).optional(),
    needsReview: z.boolean().optional(),
    reviewNote: z.string().optional(),
  })
  .refine(
    (item) =>
      typeof item.price === "number" ||
      (Array.isArray(item.variants) && item.variants.length > 0),
    {
      message: "Each menu item must specify either `price` or `variants`.",
    }
  );

export type MenuItem = z.infer<typeof MenuItemSchema>;

export const ConflictNoteSchema = z.object({
  item: z.string(),
  mainMenuPrice: z.number().optional(),
  bbqMenuPrice: z.number().optional(),
  dessertPrice: z.number().optional(),
  status: z.string(),
});

export const MenuCatalogSchema = z.object({
  version: z.string().min(1),
  currency: z.literal("KES"),
  conflictNotes: z.array(ConflictNoteSchema),
  items: z.array(MenuItemSchema).min(1),
});

export type MenuCatalog = z.infer<typeof MenuCatalogSchema>;

export function formatKES(amount: number): string {
  return `KES ${amount.toLocaleString("en-KE")}`;
}

export function getItemMinPrice(item: MenuItem): number {
  if (typeof item.price === "number") return item.price;
  if (item.variants && item.variants.length > 0) {
    return Math.min(...item.variants.map((v) => v.price));
  }
  return 0;
}

export function formatItemPrice(item: MenuItem): string {
  if (typeof item.price === "number") {
    return formatKES(item.price);
  }
  if (item.variants && item.variants.length > 0) {
    return item.variants
      .map((v) => `${v.label}: ${formatKES(v.price)}`)
      .join(" · ");
  }
  return "";
}

export interface MenuFilterState {
  query?: string;
  category?: string;
  tag?: "all" | "V" | "VG" | "S" | "halal" | "seafood";
  under500?: boolean;
}

export function filterMenuItems(
  items: MenuItem[],
  filters: MenuFilterState
): MenuItem[] {
  const q = (filters.query ?? "").trim().toLowerCase();

  return items.filter((item) => {
    if (filters.category && filters.category !== "All" && item.category !== filters.category) {
      return false;
    }

    if (filters.tag && filters.tag !== "all") {
      if (!item.tags.includes(filters.tag)) {
        return false;
      }
    }

    if (filters.under500) {
      if (getItemMinPrice(item) > 500) {
        return false;
      }
    }

    if (q.length > 0) {
      const hay = `${item.name} ${item.description} ${item.category} ${item.subcategory}`.toLowerCase();
      if (!hay.includes(q)) {
        return false;
      }
    }

    return true;
  });
}

export const TAG_LABELS: Record<MenuTag, { short: string; label: string }> = {
  V: { short: "V", label: "Vegetarian" },
  VG: { short: "VG", label: "Vegan" },
  S: { short: "S", label: "Spicy" },
  halal: { short: "Halal", label: "Halal-friendly" },
  seafood: { short: "Seafood", label: "Seafood" },
  signature: { short: "Signature", label: "House Signature" },
  bestSeller: { short: "Best Seller", label: "BBQ Best Seller" },
};
