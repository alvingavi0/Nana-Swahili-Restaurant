import rawSiteConfig from "@/data/site-config.json";
import rawMenuData from "@/data/menu.json";
import rawGalleryData from "@/data/gallery.json";
import rawAssetsData from "@/data/assets.json";
import { MenuCatalogSchema, type MenuCatalog, type MenuItem, type BrandSection } from "./menu-schema";

export const siteConfig = rawSiteConfig;

let cachedCatalog: MenuCatalog | null = null;

export function getMenuCatalog(): MenuCatalog {
  if (!cachedCatalog) {
    cachedCatalog = MenuCatalogSchema.parse(rawMenuData);
  }
  return cachedCatalog;
}

export function getMenuBySection(section: BrandSection): MenuItem[] {
  return getMenuCatalog().items.filter((item) => item.brandSection === section);
}

export function getConflictedMenuItems(): MenuItem[] {
  return getMenuCatalog().items.filter((item) => item.needsReview === true);
}

export function getEnabledLocations() {
  return siteConfig.locations.filter((loc) => loc.enabled);
}

export function getPrimaryLocation() {
  return siteConfig.locations.find((loc) => loc.isPrimary) ?? siteConfig.locations[0];
}

export function buildWhatsAppUrl(message: string, useBbqLine = false): string {
  const num = useBbqLine
    ? siteConfig.contact.bbqWhatsappNumber
    : siteConfig.contact.whatsappNumber;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export const galleryItems = rawGalleryData;
export const assetsManifest = rawAssetsData;
