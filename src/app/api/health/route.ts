import { NextResponse } from "next/server";
import { getMenuCatalog, siteConfig } from "@/lib/site-config";

export async function GET() {
  const catalog = getMenuCatalog();
  return NextResponse.json({
    ok: true,
    brand: siteConfig.brand.name,
    menuVersion: catalog.version,
    itemCount: catalog.items.length,
    timestamp: new Date().toISOString(),
  });
}
