/*
 * ÓTICA TOPVER — Tracking & Analytics
 * Mock conversion events for Facebook Pixel and Google Ads
 * Replace with real pixel/tag IDs when going live
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackWhatsAppClick(source: string) {
  // Facebook Pixel — Lead event
  if (typeof window.fbq === "function") {
    window.fbq("track", "Lead", { content_name: `whatsapp_${source}` });
  }
  // Google Ads — Conversion event
  if (typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: "YOUR_GOOGLE_ADS_TAG/YOUR_CONVERSION_LABEL",
      event_category: "whatsapp",
      event_label: source,
    });
  }
  // Console log for development
  console.log(`[TopVer Tracking] WhatsApp click — source: ${source}`);
}

export function trackCategoryView(category: string) {
  if (typeof window.fbq === "function") {
    window.fbq("track", "ViewContent", { content_category: category });
  }
  if (typeof window.gtag === "function") {
    window.gtag("event", "view_item_list", { item_list_name: category });
  }
  console.log(`[TopVer Tracking] Category view — ${category}`);
}

export function trackProductClick(product: string, category: string) {
  if (typeof window.fbq === "function") {
    window.fbq("track", "ViewContent", { content_name: product, content_category: category });
  }
  if (typeof window.gtag === "function") {
    window.gtag("event", "select_item", { item_name: product, item_category: category });
  }
  console.log(`[TopVer Tracking] Product click — ${product} (${category})`);
}
