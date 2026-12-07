export default function nanaImageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  // For pre-generated /media/images/* WebP assets, serve the crisp 640w variant on mobile slots
  if (
    src.startsWith("/media/images/") &&
    src.endsWith(".webp") &&
    !src.endsWith("-640w.webp") &&
    width <= 640
  ) {
    return src.replace(/\.webp$/, "-640w.webp");
  }
  return src;
}
