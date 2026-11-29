import { useEffect, useState } from "react";
import { STUDIO_ASSETS } from "@/content/site";

const INTRO_SESSION_KEY = "sg_intro_logo_reveal_v2";

const MONTAGE_FRAMES = [
  { src: "/site-assets/img/617c8ba0ed5d0b7c.webp", label: "Banners & Branding" },
  { src: "/site-assets/img/9c913773c716601b.webp", label: "Icons & Avatars" },
  { src: "/site-assets/img/drive-sg-community-icon.webp", label: "Community Art" },
  { src: "/site-assets/img/drive-sg-labs-icon.webp", label: "Badges & Medals" },
  { src: "https://lh3.googleusercontent.com/d/1O60kxsKyKlGPER9TDYb_OgCvk1bxKH7d=w1200", label: "StarCity" },
  { src: "https://lh3.googleusercontent.com/d/1chkhxHuwmOEYFS2ujtqe85_sqTP6eu_f=w1200", label: "The Outbreak" },
  { src: "https://lh3.googleusercontent.com/d/1zrW4e22Cu5oZ1vQRghuUD5xZvKkzYC5v=w1200", label: "Savior" },
  { src: "https://lh3.googleusercontent.com/d/18JJv21aHT4gby9f7FdNTLbZihkGkN0bp=w1200", label: "Universal Cast" },
];

/**
 * 1. First-session Homepage Intro: kinetic rapid-fire montage of real SG designs
 *    -> spotlight sweep & zoom-lock reveal of the STARGAME STUDIO wordmark (~4.2s)
 * 2. Real SG Logo Page Loader (Ash's logo) on every other tab waiting for fonts & images.
 */
export function IntroAndLoader({ routeKey, isHome }: { routeKey: string; isHome: boolean }) {
  const [showIntro, setShowIntro] = useState(false);
  const [phase, setPhase] = useState<"montage" | "reveal" | "fade">("montage");
  const [frameIdx, setFrameIdx] = useState(0);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    if (!isHome || typeof window === "undefined") return;
    try {
      if (!window.sessionStorage.getItem(INTRO_SESSION_KEY)) {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
        setShowIntro(true);
        setPhase("montage");
        setFrameIdx(0);
      }
    } catch {}
  }, [isHome]);

  // Kinetic montage -> wordmark spotlight reveal timing
  useEffect(() => {
    if (!showIntro) return;
    if (phase === "montage") {
      const id = window.setInterval(() => {
        setFrameIdx((prev) => {
          if (prev + 1 >= MONTAGE_FRAMES.length) {
            window.clearInterval(id);
            setPhase("reveal");
            return prev;
          }
          return prev + 1;
        });
      }, 210);
      return () => window.clearInterval(id);
    }
    if (phase === "reveal") {
      const t1 = window.setTimeout(() => setPhase("fade"), 2100);
      return () => window.clearTimeout(t1);
    }
    if (phase === "fade") {
      const t2 = window.setTimeout(() => setShowIntro(false), 380);
      return () => window.clearTimeout(t2);
    }
  }, [showIntro, phase]);

  // Real asset-preloading SG Logo screen on every page navigation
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

  const activeFrame = MONTAGE_FRAMES[frameIdx] ?? MONTAGE_FRAMES[0]!;

  const skipIntro = () => {
    setPhase("fade");
    window.setTimeout(() => setShowIntro(false), 320);
  };

  return (
    <>
      {showIntro && (
        <div
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0b0717] transition-opacity duration-300 ${
            phase === "fade" ? "opacity-0" : "opacity-100"
          }`}
          role="dialog"
          aria-label="Stargame Studio Logo Reveal Intro"
        >
          {phase === "montage" ? (
            <div className="relative flex flex-col items-center justify-center px-6">
              <div className="relative h-56 w-80 overflow-hidden rounded-2xl border-2 border-primary/80 bg-[#16102b] shadow-[0_0_60px_rgba(250,204,21,0.35)] sm:h-72 sm:w-[460px]">
                <img
                  key={frameIdx}
                  src={activeFrame.src}
                  alt={activeFrame.label}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover scale-105 transition-transform duration-200"
                />
              </div>
              <p className="sg-display mt-5 text-lg text-primary sm:text-xl">
                {activeFrame.label}
              </p>
            </div>
          ) : (
            <div className="relative flex flex-col items-center justify-center px-6 text-center">
              <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-primary/25 blur-3xl animate-pulse" />
              <img
                src="/site-assets/img/stargame-wordmark.png"
                alt="Stargame Studio"
                className="relative z-10 w-[300px] max-w-[85vw] sm:w-[540px] drop-shadow-[0_0_40px_rgba(250,204,21,0.55)] animate-in zoom-in-75 fade-in duration-500"
              />
              <p className="relative z-10 mt-5 text-xs font-semibold text-purple-200/90 sm:text-sm">
                100% Human-Made Art · Roblox Games &amp; Design Agency
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={skipIntro}
            className="fixed bottom-6 right-6 rounded-lg border border-primary/70 bg-black/75 px-4 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground"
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
