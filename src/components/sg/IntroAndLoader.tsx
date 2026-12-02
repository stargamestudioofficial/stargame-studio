import { useEffect, useState } from "react";
import { STUDIO_ASSETS } from "@/content/site";

const INTRO_SESSION_KEY = "sg_intro_crt_v3";

const CHANNELS = [
  { ch: "CH-01", src: "/site-assets/img/sg-designers-collage.webp", label: "SG DESIGNERS" },
  { ch: "CH-02", src: "/site-assets/img/617c8ba0ed5d0b7c.webp", label: "BANNERS & BRANDING" },
  { ch: "CH-03", src: "/site-assets/img/9c913773c716601b.webp", label: "ICONS & AVATARS" },
  { ch: "CH-04", src: "/site-assets/img/drive-sg-community-icon.webp", label: "ROBLOX UGCS" },
  { ch: "CH-05", src: "/site-assets/img/drive-sg-labs-icon.webp", label: "5K MEDALS & BADGES" },
  { ch: "CH-06", src: "https://lh3.googleusercontent.com/d/1O60kxsKyKlGPER9TDYb_OgCvk1bxKH7d=w1200", label: "STARCITY" },
  { ch: "CH-07", src: "https://lh3.googleusercontent.com/d/1chkhxHuwmOEYFS2ujtqe85_sqTP6eu_f=w1200", label: "THE OUTBREAK" },
  { ch: "CH-08", src: "https://lh3.googleusercontent.com/d/1zrW4e22Cu5oZ1vQRghuUD5xZvKkzYC5v=w1200", label: "SAVIOR" },
];

/**
 * 1. First-session Homepage Intro: Retro-TV channel-tuning & CRT scanline reveal
 *    (original Stargame Studio aesthetic: TV boot -> rapid CH-01..CH-08 art channel flips
 *    -> SIGNAL LOCKED STARGAME STUDIO wordmark flash -> smooth fade).
 * 2. Real SG Logo Page Loader (Ash's logo) on every other tab waiting for assets.
 */
export function IntroAndLoader({ routeKey, isHome }: { routeKey: string; isHome: boolean }) {
  const [showIntro, setShowIntro] = useState(false);
  const [phase, setPhase] = useState<"boot" | "channels" | "lock" | "fade">("boot");
  const [chIdx, setChIdx] = useState(0);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    if (!isHome || typeof window === "undefined") return;
    try {
      if (!window.sessionStorage.getItem(INTRO_SESSION_KEY)) {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
        setShowIntro(true);
        setPhase("boot");
        setChIdx(0);
      }
    } catch {}
  }, [isHome]);

  useEffect(() => {
    if (!showIntro) return;
    if (phase === "boot") {
      const t = window.setTimeout(() => setPhase("channels"), 380);
      return () => window.clearTimeout(t);
    }
    if (phase === "channels") {
      const id = window.setInterval(() => {
        setChIdx((prev) => {
          if (prev + 1 >= CHANNELS.length) {
            window.clearInterval(id);
            setPhase("lock");
            return prev;
          }
          return prev + 1;
        });
      }, 210);
      return () => window.clearInterval(id);
    }
    if (phase === "lock") {
      const t = window.setTimeout(() => setPhase("fade"), 1900);
      return () => window.clearTimeout(t);
    }
    if (phase === "fade") {
      const t = window.setTimeout(() => setShowIntro(false), 340);
      return () => window.clearTimeout(t);
    }
  }, [showIntro, phase]);

  useEffect(() => {
    let cancelled = false;
    setPageLoading(true);
    const waitForAssets = async () => {
      const minDisplay = new Promise((r) => setTimeout(r, 320));
      const fontsReady =
        typeof document !== "undefined" && "fonts" in document
          ? document.fonts.ready.catch(() => {})
          : Promise.resolve();
      const imgs = Array.from(document.querySelectorAll("img")).slice(0, 24);
      const imgsReady = Promise.all(
        imgs.map((img) => {
          if (img.complete) return Promise.resolve();
          return new Promise<void>((resolve) => {
            const done = () => resolve();
            img.addEventListener("load", done, { once: true });
            img.addEventListener("error", done, { once: true });
          });
        }),
      );
      await Promise.race([Promise.all([minDisplay, fontsReady, imgsReady]), new Promise((r) => setTimeout(r, 1700))]);
      if (!cancelled) setPageLoading(false);
    };
    void waitForAssets();
    return () => {
      cancelled = true;
    };
  }, [routeKey]);

  const skipIntro = () => {
    setPhase("fade");
    window.setTimeout(() => setShowIntro(false), 280);
  };

  return (
    <>
      {showIntro && (
        <div
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#080510] transition-opacity duration-300 ${
            phase === "fade" ? "opacity-0" : "opacity-100"
          }`}
          role="dialog"
          aria-label="Stargame Studio Intro"
        >
          {/* Subtle CRT scanline overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 4px)" }}
          />

          {/* Retro CRT Monitor Frame */}
          <div className="relative z-10 w-[92vw] max-w-2xl overflow-hidden rounded-3xl border-4 border-[#2f244f] bg-[#110b22] p-3 shadow-[0_0_80px_rgba(250,204,21,0.28)]">
            <div className="mb-2 flex items-center justify-between px-2 text-[11px] font-bold tracking-widest text-yellow-400">
              <span>{phase === "lock" ? "● SIGNAL LOCKED" : phase === "boot" ? "○ TUNING..." : `● ${CHANNELS[chIdx].ch}`}</span>
              <span className="text-purple-300">SG-TV // 2026</span>
            </div>

            <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-yellow-400/40 bg-[#090614]">
              {phase === "boot" && (
                <div className="h-1 w-full bg-yellow-400 shadow-[0_0_24px_#facc15] animate-pulse" />
              )}

              {phase === "channels" && (
                <>
                  <img
                    key={chIdx}
                    src={CHANNELS[chIdx].src}
                    alt={CHANNELS[chIdx].label}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 rounded bg-black/80 px-3 py-1 text-xs font-bold text-yellow-300 border border-yellow-400/50">
                    {CHANNELS[chIdx].ch} · {CHANNELS[chIdx].label}
                  </div>
                </>
              )}

              {(phase === "lock" || phase === "fade") && (
                <div className="relative flex flex-col items-center justify-center px-6 text-center">
                  <div className="pointer-events-none absolute h-56 w-56 rounded-full bg-yellow-400/25 blur-3xl" />
                  <img
                    src="/site-assets/img/stargame-wordmark.png"
                    alt="Stargame Studio"
                    className="relative z-10 w-[260px] max-w-[82%] sm:w-[440px] drop-shadow-[0_0_32px_rgba(250,204,21,0.6)]"
                  />
                  <p className="relative z-10 mt-3 text-xs font-bold tracking-wider text-purple-100">
                    100% HUMAN-MADE ART · GAMES · MUSIC · UGCS
                  </p>
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={skipIntro}
            className="fixed bottom-6 right-6 z-20 rounded-lg border border-primary/70 bg-black/80 px-4 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground"
          >
            Skip intro
          </button>
        </div>
      )}

      {!showIntro && pageLoading && (
        <div
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-4 bg-[#120d22]/95 backdrop-blur-sm"
          role="status"
          aria-live="polite"
          aria-label="Loading Stargame Studio"
        >
          <img
            src={STUDIO_ASSETS.logo.src}
            alt="Stargame Studio Logo"
            className="h-20 w-20 animate-pulse rounded-full border-2 border-primary shadow-[0_0_32px_rgba(250,204,21,0.45)] object-cover"
          />
          <p className="sg-display text-sm text-primary">Loading Stargame Studio...</p>
        </div>
      )}
    </>
  );
}
