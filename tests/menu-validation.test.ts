import { describe, expect, it } from "vitest";
import {
  filterMenuItems,
  formatKES,
  getItemMinPrice,
  MenuCatalogSchema,
} from "@/lib/menu-schema";
import {
  getConflictedMenuItems,
  getMenuBySection,
  getMenuCatalog,
  siteConfig,
} from "@/lib/site-config";

describe("Single-source menu.json validation", () => {
  it("validates the complete menu catalog against MenuCatalogSchema", () => {
    const catalog = getMenuCatalog();
    expect(MenuCatalogSchema.safeParse(catalog).success).toBe(true);
    expect(catalog.currency).toBe("KES");
    expect(catalog.items.length).toBeGreaterThan(100);
  });

  it("contains main, bbq, and drinks sections with unique IDs", () => {
    const catalog = getMenuCatalog();
    const ids = catalog.items.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);

    expect(getMenuBySection("main").length).toBeGreaterThan(60);
    expect(getMenuBySection("bbq").length).toBeGreaterThan(30);
    expect(getMenuBySection("drinks").length).toBeGreaterThan(45);
  });

  it("flags all data-conflict items with needsReview=true and preserves section pricing", () => {
    const conflicts = getConflictedMenuItems();
    const names = conflicts.map((c) => c.id);

    expect(names).toContain("soft-juice-orange");
    expect(names).toContain("bbq-orange-juice");
    expect(names).toContain("soft-smoothie-strawberry");
    expect(names).toContain("bbq-strawberry-smoothie");
    expect(names).toContain("ld-fish-fingers-fries");
    expect(names).toContain("bbq-fish-fingers-chips");
    expect(names).toContain("brk-fruit-salad");
    expect(names).toContain("sal-fruit");
    expect(names).toContain("ld-dessert-fruit-salad");

    const mainOrange = conflicts.find((c) => c.id === "soft-juice-orange");
    const bbqOrange = conflicts.find((c) => c.id === "bbq-orange-juice");
    expect(mainOrange?.price).toBe(500);
    expect(bbqOrange?.price).toBe(400);
  });

  it("filters accurately by search, dietary tags, category, and under-KES-500", () => {
    const main = getMenuBySection("main");

    const pilauSearch = filterMenuItems(main, { query: "pilau" });
    expect(pilauSearch.some((i) => i.id === "swa-beef-pilau")).toBe(true);
    expect(pilauSearch.some((i) => i.id === "swa-chicken-pilau")).toBe(true);

    const vegan = filterMenuItems(main, { tag: "VG" });
    expect(vegan.every((i) => i.tags.includes("VG"))).toBe(true);
    expect(vegan.some((i) => i.id === "swa-maharagwe-ya-nazi")).toBe(true);

    const budget = filterMenuItems(main, { under500: true });
    expect(budget.every((i) => getItemMinPrice(i) <= 500)).toBe(true);
    expect(formatKES(1700)).toBe("KES 1,700");
  });

  it("keeps opening hours in a single config with owner TODO flag", () => {
    expect(siteConfig.hours.TODO_CONFIRM_WITH_OWNER).toBe(true);
    expect(siteConfig.locations.length).toBeGreaterThanOrEqual(2);
    expect(siteConfig.payments.mpesaTill).toBe("8445536");
  });
});
