import { useEffect, useState } from "react";
import { Accessibility, RotateCcw, X } from "lucide-react";

interface A11yPrefs {
  textScale: 100 | 115 | 130;
  highContrast: boolean;
  reducedMotion: boolean;
  dyslexiaSpacing: boolean;
}

const A11Y_KEY = "sg_a11y_prefs_v1";
const COOKIE_KEY = "sg_cookie_consent_v1";

const DEFAULT_PREFS: A11yPrefs = {
  textScale: 100,
  highContrast: false,
  reducedMotion: false,
  dyslexiaSpacing: false,
};

export function AccessibilityAndConsent() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(DEFAULT_PREFS);
  const [cookieChoice, setCookieChoice] = useState<string | null>("pending");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(A11Y_KEY);
      if (saved) setPrefs({ ...DEFAULT_PREFS, ...JSON.parse(saved) });
      setCookieChoice(window.localStorage.getItem(COOKIE_KEY));
    } catch {
      setCookieChoice(null);
    }
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.style.fontSize = `${prefs.textScale}%`;
    html.classList.toggle("sg-high-contrast", prefs.highContrast);
    html.classList.toggle("sg-reduced-motion", prefs.reducedMotion);
    html.classList.toggle("sg-dyslexia-spacing", prefs.dyslexiaSpacing);
    try {
      window.localStorage.setItem(A11Y_KEY, JSON.stringify(prefs));
    } catch {}
  }, [prefs]);

  const acceptCookies = (mode: "all" | "essential") => {
    setCookieChoice(mode);
    try {
      window.localStorage.setItem(COOKIE_KEY, mode);
    } catch {}
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      {/* Floating Accessibility Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Accessibility options"
        aria-expanded={open}
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-primary/60 bg-card px-4 py-2.5 text-xs font-bold text-primary shadow-xl hover:bg-primary hover:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-primary"
      >
        <Accessibility className="h-4 w-4" />
        <span className="hidden sm:inline">Accessibility</span>
      </button>

      {open && (
        <aside
          role="dialog"
          aria-label="Accessibility settings"
          className="fixed bottom-16 right-4 z-50 w-72 rounded-xl border border-border bg-card p-4 text-left shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h2 className="text-sm font-bold text-primary">Accessibility (WCAG)</h2>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close accessibility menu" className="rounded p-1 text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 space-y-3 text-xs">
            <div>
              <p className="mb-2 font-semibold text-foreground">Text Size</p>
              <div className="grid grid-cols-3 gap-2">
                {([100, 115, 130] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setPrefs((p) => ({ ...p, textScale: sz }))}
                    className={`rounded-lg py-1.5 font-bold ${prefs.textScale === sz ? "bg-primary text-primary-foreground" : "border border-border bg-background text-foreground"}`}
                  >
                    {sz}%
                  </button>
                ))}
              </div>
            </div>

            <label className="flex cursor-pointer items-center justify-between py-1">
              <span>High Contrast</span>
              <input type="checkbox" checked={prefs.highContrast} onChange={(e) => setPrefs((p) => ({ ...p, highContrast: e.target.checked }))} />
            </label>
            <label className="flex cursor-pointer items-center justify-between py-1">
              <span>Reduced Motion</span>
              <input type="checkbox" checked={prefs.reducedMotion} onChange={(e) => setPrefs((p) => ({ ...p, reducedMotion: e.target.checked }))} />
            </label>
            <label className="flex cursor-pointer items-center justify-between py-1">
              <span>Readable Spacing</span>
              <input type="checkbox" checked={prefs.dyslexiaSpacing} onChange={(e) => setPrefs((p) => ({ ...p, dyslexiaSpacing: e.target.checked }))} />
            </label>

            <button
              type="button"
              onClick={() => setPrefs(DEFAULT_PREFS)}
              className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-border py-2 font-semibold text-muted-foreground hover:border-primary hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset defaults
            </button>
          </div>
        </aside>
      )}

      {/* GDPR / CCPA Cookie Consent Banner */}
      {cookieChoice === null && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-2xl rounded-xl border border-border bg-card/95 p-4 text-left shadow-2xl backdrop-blur"
        >
          <p className="text-xs leading-relaxed text-muted-foreground">
            We use essential storage for language and accessibility preferences, and optional Google Analytics to improve the site (13+ only; we never sell personal data).
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => acceptCookies("all")} className="rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground">
              Accept all
            </button>
            <button type="button" onClick={() => acceptCookies("essential")} className="rounded-lg border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground">
              Essential only
            </button>
          </div>
        </div>
      )}
    </>
  );
}
