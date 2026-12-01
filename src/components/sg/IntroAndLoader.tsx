import { useEffect, useRef, useState } from "react";
import { STUDIO_ASSETS } from "@/content/site";

const INTRO_SESSION_KEY = "sg_dreamworks_opening_v3";

/**
 * Full-screen cinematic DreamWorks/Disney-style opening:
 * - Vibrant aurora cosmic sky + twinkling starfield + blazing golden-cyan shooting star arc
 * - Radiant stardust burst into the transparent floating STARGAME STUDIO wordmark (ZERO background box!)
 * - Ash's SG logo remains the asset-preloading screen on all other tabs.
 */
export function IntroAndLoader({ routeKey, isHome }: { routeKey: string; isHome: boolean }) {
  const [showIntro, setShowIntro] = useState(false);
  const [phase, setPhase] = useState<"arc" | "reveal" | "fade">("arc");
  const [pageLoading, setPageLoading] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isHome || typeof window === "undefined") return;
    try {
      if (!window.sessionStorage.getItem(INTRO_SESSION_KEY)) {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
        setShowIntro(true);
        setPhase("arc");
      }
    } catch {}
  }, [isHome]);

  // 60fps full-screen cosmic aurora + shooting star arc + burst particles
  useEffect(() => {
    if (!showIntro) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const start = performance.now();
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 140 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 2 + 0.5,
      tw: Math.random() * Math.PI * 2,
      hue: [48, 290, 195, 325][Math.floor(Math.random() * 4)],
    }));

    const burst: Array<{ x: number; y: number; vx: number; vy: number; r: number; color: string; life: number }> = [];
    let bursted = false;

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const w = canvas.width;
      const h = canvas.height;

      // Vibrant animated cosmic aurora sky
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 30, w * 0.5, h * 0.5, Math.max(w, h) * 0.85);
      grad.addColorStop(0, "#2d145c");
      grad.addColorStop(0.45, "#190c3b");
      grad.addColorStop(0.8, "#0f0826");
      grad.addColorStop(1, "#070412");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Colorful drifting nebula ribbons
      const neb1 = ctx.createRadialGradient(w * (0.25 + Math.sin(t * 0.7) * 0.08), h * 0.3, 10, w * 0.25, h * 0.3, w * 0.45);
      neb1.addColorStop(0, "rgba(236, 72, 153, 0.28)");
      neb1.addColorStop(1, "rgba(236, 72, 153, 0)");
      ctx.fillStyle = neb1;
      ctx.fillRect(0, 0, w, h);

      const neb2 = ctx.createRadialGradient(w * (0.76 - Math.cos(t * 0.6) * 0.08), h * 0.65, 10, w * 0.76, h * 0.65, w * 0.45);
      neb2.addColorStop(0, "rgba(34, 211, 238, 0.24)");
      neb2.addColorStop(1, "rgba(34, 211, 238, 0)");
      ctx.fillStyle = neb2;
      ctx.fillRect(0, 0, w, h);

      // Twinkling starfield
      for (const s of stars) {
        const alpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 2.4 + s.tw));
        ctx.fillStyle = `hsla(${s.hue}, 95%, 80%, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Disney/DreamWorks-style sweeping shooting star arc (0s -> 1.55s)
      if (t < 1.65) {
        const p = Math.min(1, t / 1.55);
        const cx = w * (0.08 + p * 0.84);
        const cy = h * (0.68 - Math.sin(p * Math.PI) * 0.42);

        // Glowing arc trail
        for (let k = 0; k < 24; k++) {
          const tp = Math.max(0, p - k * 0.014);
          const tx = w * (0.08 + tp * 0.84);
          const ty = h * (0.68 - Math.sin(tp * Math.PI) * 0.42);
          ctx.fillStyle = k < 8 ? `rgba(250, 204, 21, ${(1 - k / 24) * 0.9})` : `rgba(56, 189, 248, ${(1 - k / 24) * 0.65})`;
          ctx.beginPath();
          ctx.arc(tx, ty, Math.max(1.5, 9 - k * 0.32), 0, Math.PI * 2);
          ctx.fill();
        }
        // Star head flare
        const flare = ctx.createRadialGradient(cx, cy, 2, cx, cy, 44);
        flare.addColorStop(0, "rgba(255,255,255,1)");
        flare.addColorStop(0.35, "rgba(250,204,21,0.85)");
        flare.addColorStop(1, "rgba(250,204,21,0)");
        ctx.fillStyle = flare;
        ctx.beginPath();
        ctx.arc(cx, cy, 44, 0, Math.PI * 2);
        ctx.fill();
      }

      // Radiant center starburst when logo reveals (~1.55s)
      if (t >= 1.5 && !bursted) {
        bursted = true;
        setPhase("reveal");
        const colors = ["#facc15", "#f472b6", "#38bdf8", "#c084fc", "#ffffff"];
        for (let i = 0; i < 95; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 2 + Math.random() * 8;
          burst.push({
            x: w * 0.5,
            y: h * 0.48,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            r: 1.5 + Math.random() * 3.5,
            color: colors[i % colors.length],
            life: 1,
          });
        }
      }

      for (const b of burst) {
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.975;
        b.vy *= 0.975;
        b.life -= 0.012;
        if (b.life > 0) {
          ctx.globalAlpha = Math.max(0, b.life);
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (t < 5.1) {
        raf = requestAnimationFrame(draw);
      }
    };

    raf = requestAnimationFrame(draw);
    const tFade = window.setTimeout(() => setPhase("fade"), 4700);
    const tEnd = window.setTimeout(() => setShowIntro(false), 5150);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.clearTimeout(tFade);
      window.clearTimeout(tEnd);
    };
  }, [showIntro]);

  // Real asset-preloading SG Logo screen on every other tab
  useEffect(() => {
    let cancelled = false;
    setPageLoading(true);
    const waitForAssets = async () => {
      const minDisplay = new Promise((r) => setTimeout(r, 320));
      const fontsReady =
        typeof document !== "undefined" && "fonts" in document ? document.fonts.ready.catch(() => {}) : Promise.resolve();
      const imgs = Array.from(document.querySelectorAll("img")).slice(0, 24);
      const imgsReady = Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise<void>((resolve) => {
                img.addEventListener("load", () => resolve(), { once: true });
                img.addEventListener("error", () => resolve(), { once: true });
              }),
        ),
      );
      await Promise.race([Promise.all([minDisplay, fontsReady, imgsReady]), new Promise((r) => setTimeout(r, 1700))]);
      if (!cancelled) setPageLoading(false);
    };
    void waitForAssets();
    return () => {
      cancelled = true;
    };
  }, [routeKey]);

  return (
    <>
      {showIntro && (
        <div
          className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#070412] transition-opacity duration-500 ${
            phase === "fade" ? "opacity-0" : "opacity-100"
          }`}
          role="dialog"
          aria-label="Stargame Studio Cinematic Opening"
        >
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

          {phase !== "arc" && (
            <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
              {/* Transparent floating STARGAME STUDIO wordmark — ZERO background box */}
              <img
                src="/site-assets/img/stargame-wordmark.png"
                alt="Stargame Studio"
                className="w-[310px] max-w-[88vw] bg-transparent sm:w-[620px] drop-shadow-[0_0_45px_rgba(250,204,21,0.75)] animate-in zoom-in-75 fade-in duration-700"
              />
              <p className="sg-display mt-5 text-sm text-yellow-300 drop-shadow sm:text-lg">
                Art Studio · Browser Extensions · PC Apps &amp; Games
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setPhase("fade");
              window.setTimeout(() => setShowIntro(false), 320);
            }}
            className="fixed bottom-6 right-6 z-20 rounded-lg border border-yellow-400/70 bg-black/60 px-4 py-2 text-xs font-bold text-yellow-300 backdrop-blur hover:bg-yellow-400 hover:text-[#1b1430]"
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
