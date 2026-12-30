import { useEffect, useRef, useState } from "react";
import { useStudioIcon } from "@/lib/season";

/**
 * Instagram-style shimmer skeleton loader on route switches.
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
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#120d22]/85 px-4 backdrop-blur-md"
      role="status"
      aria-live="polite"
      aria-label="Loading Stargame Studio"
    >
      <div className="w-full max-w-3xl space-y-5">
        <div className="flex items-center gap-3">
          <img
            src={iconSrc}
            alt="Stargame Studio Logo"
            className="h-10 w-10 rounded-full border border-primary/60 object-cover"
          />
          <div className="space-y-2 flex-1">
            <div className="sg-skeleton h-4 w-44 rounded-lg" />
            <div className="sg-skeleton h-3 w-28 rounded-lg" />
          </div>
        </div>
        <div className="sg-skeleton aspect-[3/1] w-full rounded-2xl" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="sg-skeleton h-28 rounded-2xl" />
          <div className="sg-skeleton h-28 rounded-2xl" />
          <div className="sg-skeleton h-28 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
