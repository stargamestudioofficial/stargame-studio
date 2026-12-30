import { useEffect, useState } from "react";
import { Wifi, WifiOff, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";

/**
 * PC-style bottom-right notification toast when the user goes offline or reconnects.
 * Keeps the current page open until a refresh or reconnection happens.
 */
export function OfflineToast() {
  const { t } = useI18n();
  const [status, setStatus] = useState<"online" | "offline" | "reconnected">("online");
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleOffline = () => {
      setDismissed(false);
      setStatus("offline");
    };

    const handleOnline = () => {
      setDismissed(false);
      setStatus("reconnected");
      const timer = window.setTimeout(() => setStatus("online"), 4000);
      return () => window.clearTimeout(timer);
    };

    if (!navigator.onLine) {
      setStatus("offline");
    }

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  if (status === "online" || dismissed) return null;

  const isOffline = status === "offline";

  return (
    <div
      role="status"
      aria-live="assertive"
      className={`fixed bottom-5 right-5 z-[110] flex w-[calc(100vw-2.5rem)] max-w-sm items-start gap-3 rounded-xl border p-4 shadow-2xl backdrop-blur-md transition-all ${
        isOffline
          ? "border-amber-400/70 bg-[#16102b]/95 text-foreground"
          : "border-emerald-400/70 bg-[#10261e]/95 text-foreground"
      }`}
    >
      <div
        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
          isOffline ? "bg-amber-400/15 text-amber-300" : "bg-emerald-400/15 text-emerald-300"
        }`}
      >
        {isOffline ? <WifiOff className="h-5 w-5" /> : <Wifi className="h-5 w-5" />}
      </div>

      <div className="min-w-0 flex-1 text-left">
        <p className="text-sm font-bold text-foreground">
          {isOffline
            ? t("offline.title", "You're offline")
            : t("offline.reconnectedTitle", "Back online")}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          {isOffline
            ? t("offline.body", "Keeping this page on until a refresh or reconnection happens.")
            : t("offline.reconnectedBody", "Your connection is back. Everything is synced again.")}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label={t("nav.closeMenu", "Close")}
        className="shrink-0 rounded-md p-1 text-muted-foreground hover:bg-white/10 hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
