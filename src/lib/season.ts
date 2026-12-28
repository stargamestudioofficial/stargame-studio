import { useEffect, useState } from "react";

// Backend threshold for automatic New Year 2027 icon swap (Trinidad & Tobago AST, UTC-4).
// Replace these two files in public/site-assets/img/ with your final art:
//   - icon-winter.webp          (active before Jan 1, 2027 00:00 AST)
//   - icon-sparkles-2027.webp   (active automatically on/after Jan 1, 2027 00:00 AST)
export const WINTER_ICON_SRC = "/site-assets/img/icon-winter.webp";
export const SPARKLES_ICON_SRC = "/site-assets/img/icon-sparkles-2027.webp";

export function useStudioIcon() {
  const [iconSrc, setIconSrc] = useState<string>(WINTER_ICON_SRC);

  useEffect(() => {
    let active = true;
    // Ask the backend which icon is currently active (no frontend countdown exposed).
    import("./season.functions")
      .then((mod) => mod.getActiveStudioIcon())
      .then((res) => {
        if (!active || !res?.iconSrc) return;
        setIconSrc(res.iconSrc);
        if (typeof document !== "undefined") {
          const selectors = [
            'link[rel="icon"]',
            'link[rel="shortcut icon"]',
            'link[rel="apple-touch-icon"]',
          ];
          for (const sel of selectors) {
            const el = document.querySelector<HTMLLinkElement>(sel);
            if (el) el.href = res.iconSrc;
          }
        }
      })
      .catch(() => {
        // Silent fallback if running in static/offline preview
      });
    return () => {
      active = false;
    };
  }, []);

  return iconSrc;
}
