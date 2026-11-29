import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, Film } from "lucide-react";
import { Shell } from "@/components/sg/Shell";
import { breadcrumbLd, pageHead } from "@/content/site";

export const Route = createFileRoute("/animations")({
  head: () =>
    pageHead({
      metaTitle: "Animations — Stargame Studio (SG Studio)",
      description:
        "Watch Stargame Studio's hand-drawn 2D project animations including the Willow Tree Multi-Project Trailer, and apply to join us as a 2D animator.",
      path: "/animations",
      jsonLd: [
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Animations", path: "/animations" },
        ]),
      ],
    }),
  component: AnimationsPage,
});

function AnimationsPage() {
  return (
    <Shell>
      <div className="max-w-3xl text-left">
        <h1 className="sg-display text-3xl text-primary sm:text-5xl">Animations</h1>
        <p className="mt-4 text-sm text-muted-foreground sm:text-base">
          Hand-drawn 2D animations and trailers for Stargame Studio&apos;s games and characters.
        </p>
      </div>

      <section className="mt-8 rounded-2xl border border-border bg-card p-6 text-left">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="sg-display text-xl text-primary sm:text-2xl">Willow Tree Animation — Multi-Project Trailer</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Featuring characters and worlds across StarCity, The Outbreak, Savior, and Starry Simulator (1:46).
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-lg border border-amber-400/50 bg-amber-500/10 px-3 py-2 text-xs font-bold text-amber-300">
            <AlertTriangle className="h-4 w-4 shrink-0" /> TW: Flashing lights
          </span>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-border bg-black">
          <video
            controls
            preload="metadata"
            playsInline
            poster="/site-assets/video/willow-tree-poster.webp"
            className="aspect-video w-full"
            aria-label="Willow Tree Animation — Stargame Studio Multi-Project Trailer (flashing lights warning)"
          >
            <source src="/site-assets/video/willow-tree-trailer.mp4" type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-primary/50 bg-card p-6 text-left">
        <div className="flex items-center gap-2 text-primary">
          <Film className="h-5 w-5" />
          <h2 className="sg-display text-xl">We&apos;re hiring a 2D Animator</h2>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          We&apos;re looking for a 2D animator to help create future trailers, character shorts, and game cutscenes for Stargame Studio. All studio animation is 100% hand-drawn—no AI-generated animation.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <a
            href="mailto:stargamestudioofficial@gmail.com?subject=2D%20Animator%20Application%20%E2%80%94%20Stargame%20Studio"
            className="rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:opacity-90"
          >
            Apply as a 2D Animator
          </a>
          <Link to="/commission" className="text-sm font-semibold text-foreground hover:text-primary hover:underline">
            Or contact us via form →
          </Link>
        </div>
      </section>
    </Shell>
  );
}
