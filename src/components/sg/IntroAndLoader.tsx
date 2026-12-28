import { useEffect, useRef, useState } from "react";
import { useStudioIcon } from "@/lib/season";

/**
 * Lightweight SG Logo route-change loader (intro animation completely removed
 * while the custom Figma intro is being created).
 * Starts FALSE on initial render so it never blocks first paint.
 */
export function IntroAndLoader({ routeKey }: { routeKey: string; isHome?: boolean }) {
  const iconSrc = useStudioIcon();
  const [pageLoading, setPageLoading] = useState(false);
  const prevRouteRef = useRef<string | null>(null);

  useEffect(() => {
    if (prevRouteRef.current === null) {
      prevRouteRef.current = routeKey;
      setPageLoading(false);
      return;
    }
    if (prevRouteRef.current === routeKey) return;
    prevRouteRef.current = routeKey;

    setPageLoading(true);
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        setPageLoading(false);
      }
    };

    const maxTimer = window.setTimeout(finish, 750);
    const fontsReady =
      typeof document !== "undefined" && "fonts" in document
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve();

    Promise.all([new Promise((r) => setTimeout(r, 260)), fontsReady]).then(finish);

    return () => {
      done = true;
      window.clearTimeout(maxTimer);
      setPageLoading(false);
    };
  }, [routeKey]);

  if (!pageLoading) return null;

  return (
    <div
      onClick={() => setPageLoading(false)}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-4 bg-[#120d22]/90 backdrop-blur-sm"
      role="status"
      aria-live="polite"
      aria-label="Loading Stargame Studio"
    >
      <img
        src={iconSrc}
        alt="Stargame Studio Logo"
        className="h-16 w-16 animate-pulse rounded-full border-2 border-primary shadow-[0_0_28px_rgba(250,204,21,0.45)] object-cover sm:h-20 sm:w-20"
      />
      <p className="sg-display text-sm text-primary">Loading Stargame Studio...</p>
    </div>
  );
}
