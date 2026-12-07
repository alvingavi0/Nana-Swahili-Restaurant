export type AnalyticsEventName =
  | "reserve_click"
  | "reserve_submit"
  | "call_click"
  | "whatsapp_click"
  | "delivery_click"
  | "menu_search"
  | "menu_filter"
  | "bbq_order_click"
  | "enquiry_submit";

declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Record<string, string | number | boolean> }) => void;
    nanaAnalyticsQueue?: Array<{ event: AnalyticsEventName; props?: Record<string, unknown>; ts: number }>;
  }
}

export function trackEvent(
  event: AnalyticsEventName,
  props?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.plausible === "function") {
      window.plausible(event, props ? { props } : undefined);
    }

    window.nanaAnalyticsQueue = window.nanaAnalyticsQueue ?? [];
    window.nanaAnalyticsQueue.push({ event, props, ts: Date.now() });

    const endpoint = process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT;
    if (endpoint && typeof navigator.sendBeacon === "function") {
      navigator.sendBeacon(
        endpoint,
        JSON.stringify({ event, props, path: window.location.pathname, ts: Date.now() })
      );
    }
  } catch {
    // Analytics must never interrupt guest journeys.
  }
}
