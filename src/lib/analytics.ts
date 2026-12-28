/**
 * Consent-gated Google Analytics 4 (GA4) + Conversion Tracking + Studio Admin Statistics.
 * Loads GA4 when VITE_GA_MEASUREMENT_ID is set and analytics consent is granted (or essential studio stats locally).
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const COOKIE_KEY = "sg_cookie_consent_v1";
const EXP_PREFIX = "sg_exp_";
const STATS_KEY = "sg_site_stats_v1";

export type StudioStats = {
  totalPageViews: number;
  routeViews: Record<string, number>;
  events: Record<string, number>;
  lastUpdated: string;
};

const DEFAULT_STATS: StudioStats = {
  totalPageViews: 0,
  routeViews: {},
  events: {},
  lastUpdated: new Date().toISOString(),
};

let gaInitialized = false;

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const val = window.localStorage.getItem(COOKIE_KEY);
    return val === "all" || val === "accepted";
  } catch {
    return false;
  }
}

export function getMeasurementId(): string {
  return ((import.meta as any).env?.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || "";
}

export function readStudioStats(): StudioStats {
  if (typeof window === "undefined") return DEFAULT_STATS;
  try {
    const raw = window.localStorage.getItem(STATS_KEY);
    if (!raw) return DEFAULT_STATS;
    const parsed = JSON.parse(raw) as Partial<StudioStats>;
    return {
      totalPageViews: parsed.totalPageViews ?? 0,
      routeViews: parsed.routeViews ?? {},
      events: parsed.events ?? {},
      lastUpdated: parsed.lastUpdated ?? new Date().toISOString(),
    };
  } catch {
    return DEFAULT_STATS;
  }
}

function writeStudioStats(stats: StudioStats): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetStudioStats(): StudioStats {
  const fresh: StudioStats = {
    totalPageViews: 0,
    routeViews: {},
    events: {},
    lastUpdated: new Date().toISOString(),
  };
  writeStudioStats(fresh);
  return fresh;
}

export function initGA4(): void {
  if (typeof window === "undefined" || gaInitialized) return;
  const measurementId = getMeasurementId();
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
  if (typeof window === "undefined") return;
  const stats = readStudioStats();
  const cleanPath = path || "/";
  stats.totalPageViews += 1;
  stats.routeViews[cleanPath] = (stats.routeViews[cleanPath] ?? 0) + 1;
  stats.lastUpdated = new Date().toISOString();
  writeStudioStats(stats);

  if (hasAnalyticsConsent() && window.gtag) {
    window.gtag("event", "page_view", { page_path: cleanPath });
  }
}

export function trackEvent(name: string, params: Record<string, string | number | boolean> = {}): void {
  if (typeof window === "undefined") return;
  const stats = readStudioStats();
  stats.events[name] = (stats.events[name] ?? 0) + 1;
  stats.lastUpdated = new Date().toISOString();
  writeStudioStats(stats);

  if (hasAnalyticsConsent() && window.gtag) {
    window.gtag("event", name, params);
  }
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
