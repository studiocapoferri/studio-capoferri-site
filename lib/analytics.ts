import { readCookiePreferences } from "@/lib/cookie-consent";

/** Fire a GA4 event only after analytics consent. No-ops otherwise. */
export function trackEvent(name: string, params?: Record<string, string | number | boolean | undefined>) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  if (!readCookiePreferences()?.analytics) return;
  window.gtag("event", name, params);
}
