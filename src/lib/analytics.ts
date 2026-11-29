/**
 * Consent-gated Google Analytics 4 (GA4) + Conversion Tracking + Lightweight A/B Helper.
 * Only loads GA4 after the visitor accepts analytics cookies (GDPR / UK GDPR / CCPA compliant).
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const COOKIE_KEY = "sg_cookie_consent_v1";
const EXP_PREFIX = "sg_exp_";

let gaInitialized = false;

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(COOKIE_KEY) === "all";
  } catch {
    return false;
  }
}

export function initGA4(): void {
  if (typeof window === "undefined" || gaInitialized) return;
  const measurementId = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim();
  if (!measurementId || !hasAnalyticsConsent()) return;

  gaInitialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { anonymize_ip: true });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export function trackPageView(path: string): void {
  if (typeof window === "undefined" || !hasAnalyticsConsent() || !window.gtag) return;
  window.gtag("event", "page_view", { page_path: path });
}

export function trackEvent(name: string, params: Record<string, string | number | boolean> = {}): void {
  if (typeof window === "undefined" || !hasAnalyticsConsent() || !window.gtag) return;
  window.gtag("event", name, params);
}

/** Deterministic sticky 50/50 A/B experiment bucket per visitor for CRO testing */
export function getExperimentVariant(experimentName: string): "A" | "B" {
  if (typeof window === "undefined") return "A";
  const key = `${EXP_PREFIX}${experimentName}`;
  try {
    const existing = window.localStorage.getItem(key);
    if (existing === "A" || existing === "B") return existing;
    const assigned: "A" | "B" = Math.random() < 0.5 ? "A" : "B";
    window.localStorage.setItem(key, assigned);
    trackEvent("experiment_assigned", { experiment: experimentName, variant: assigned });
    return assigned;
  } catch {
    return "A";
  }
}
