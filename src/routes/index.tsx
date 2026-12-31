import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, Film } from "lucide-react";
import { Shell } from "@/components/sg/Shell";
import { PricingSection } from "@/components/sg/PricingSection";
import { FULL_ARTWORK_ARCHIVE } from "@/content/artworkCatalog";
import { FAQ_LD, ORG_LD, SERVICE_LD, STUDIO, STUDIO_ASSETS, WEBSITE_LD, pageHead } from "@/content/site";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      metaTitle: "Stargame Studio (SG Studio), Art Studio & Graphic Design",
      description:
        "Stargame Studio (SG Studio) is an independent art studio creating 100% human-made art and graphic designs for anything you need, with 2D games, music, and animations coming soon. Roblox 2D clothing, accessories, and 3D games are occasionally available on a slower schedule. Hire our designer for custom work.",
      path: "/",
      jsonLd: [ORG_LD, WEBSITE_LD, SERVICE_LD, FAQ_LD],
    }),
  component: HomePage,
});

function HomePage() {
  const { t } = useI18n();
  const featured = FULL_ARTWORK_ARCHIVE.filter((a) => !a.former && a.artist.toLowerCase() !== "waste").slice(0, 8);

  return (
    <Shell>
      {/* Left-aligned hero, no pill above headline, one main button, 4-point spacing */}
      <section className="max-w-2xl text-left">
        <h1 className="sg-display text-3xl leading-snug text-primary sm:text-5xl">
          {t("home.heroHeadline", "We're an independent art studio for custom graphic design and hand-drawn art.")}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-base">
          {t(
            "home.heroSubtitle",
            "We run internationally as an independent art studio creating 100% human-made art and graphic designs for anything you need, with 2D games, music, and animations coming soon. Hire our designer for custom work. Roblox clothing, accessories, and 3D games run on a slower schedule.",
          )}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <Link
            to="/commission"
            className="rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {t("cta.requestCommission", "Request a commission")}
          </Link>
          <Link to="/artwork" className="text-sm font-semibold text-foreground hover:text-primary hover:underline">
            {t("home.browseArt", "Browse all artwork →")}
          </Link>

        </div>
      </section>

      {/* One bright visual centerpiece */}
      <div className="mt-8 overflow-hidden rounded-2xl border-2 border-primary/80 bg-[#181130] shadow-[0_0_52px_-8px_rgba(250,204,21,0.45)]">
        <img
          src={STUDIO_ASSETS.mainBanner.src}
          alt={STUDIO_ASSETS.mainBanner.alt}
          width={1500}
          height={500}
          className="block aspect-[3/1] w-full object-contain object-center"
        />
      </div>

      {/* Merged studio overview (one clean, borderless block) */}
      <section className="mt-10 max-w-3xl text-left">
        <h2 className="sg-display text-2xl text-primary">
          {t("home.overviewTitle", "What We Do at Stargame Studio")}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground/95 sm:text-base">
          {t(
            "home.overviewBody",
            "Our main focus is hand-drawn art and graphic design for anything you need, with 2D games, music, and animations coming soon. Roblox clothing, accessories, and 3D games are occasionally available on a slower schedule. Small designs and PFPs are $5, character sheets start at $15 (+$6 extra), icons and banners start at $20 (+$4 for extra details), and custom certificates are $100. 70% goes straight to the artist. Every drawing, banner, medal, and song is made by real people, never AI. Only the website code used AI help.",
          )}
        </p>
      </section>

      <PricingSection />

      {/* Simple 3-step ordering guide */}
      <section className="mt-8 border-t border-white/10 pt-8 text-left">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="sg-display text-xl text-primary">{t("home.howOrderTitle", "How Ordering Works (3 Easy Steps)")}</h2>
          <span className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> {t("home.commissionsOpen", "Commissions Open Worldwide")}
          </span>
        </div>
        <div className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
          <div>
            <strong className="text-foreground">{t("home.step1Title", "1. Pick what you need")}</strong>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("home.step1Body", "Custom art, flyers, logos, banners, PFPs, character sheets, certificates, or upcoming 2D game & music work.")}
            </p>
          </div>
          <div>
            <strong className="text-foreground">{t("home.step2Title", "2. Tell us your idea & budget")}</strong>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("home.step2Body", "Send your email and Discord or WhatsApp on the Commission page. We fit your budget in any country.")}
            </p>
          </div>
          <div>
            <strong className="text-foreground">{t("home.step3Title", "3. Approve the sketch & get files")}</strong>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("home.step3Body", "Review our progress, pay safely (USD, EUR, TTD, PHP, or Robux), and receive clean high-res files.")}
            </p>
          </div>
        </div>
      </section>

      {/* Recent Artwork preview */}
      <section className="mt-10 text-left">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="sg-display text-2xl text-primary">{t("home.showcaseTitle", "Studio Artwork")}</h2>
          <Link to="/artwork" className="text-sm font-semibold text-primary hover:underline">
            {t("home.seeAllArt", "See all artist carousels →")}
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {featured.map((a, idx) => (
            <Link
              key={`${a.src}-${idx}`}
              to="/artwork"
              className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
                <img src={a.src} alt={a.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="p-3">
                <p className="truncate text-sm font-bold text-foreground group-hover:text-primary">{a.title}</p>
                <p className="mt-1 truncate text-xs text-muted-foreground">{a.artist}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Animations highlight */}
      <section className="mt-10 border-t border-white/10 pt-8 text-left">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-primary">
              <Film className="h-5 w-5" />
              <h2 className="sg-display text-xl sm:text-2xl">Willow Tree Animation, Multi-Project Trailer</h2>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">StarCity · The Outbreak · Savior · Starry Simulator (1:46)</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5" /> TW: Flashing lights
          </span>
        </div>
        <div className="mt-4 overflow-hidden rounded-xl border border-border bg-black">
          <video
            controls
            preload="metadata"
            playsInline
            poster="/site-assets/video/willow-tree-poster.webp"
            className="aspect-video w-full"
            aria-label="Willow Tree Animation, Stargame Studio Multi-Project Trailer"
          >
            <source src="/site-assets/video/willow-tree-trailer.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            We&apos;re hiring a <strong className="text-foreground">2D Animator</strong> for upcoming studio animations (100% hand-drawn, no AI animation).
          </p>
          <Link to="/animations" className="text-sm font-semibold text-primary hover:underline">
            Open Animations &amp; Apply →
          </Link>
        </div>
      </section>

      {/* Meet the Team (borderless, ZZZ-style) */}
      <section className="mt-14 border-t border-white/10 pt-10 text-left">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="sg-display text-2xl text-primary">
              {t("team.title", "Meet the Team")}
            </h2>
            <p className="mt-1 text-sm text-foreground/75">
              {t("team.homeNote", "An independent international team. More artists will be featured over time.")}
            </p>
          </div>
          <Link to="/team" className="text-sm font-semibold text-primary hover:underline">
            {t("team.viewAll", "Open Meet the Team →")}
          </Link>
        </div>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {[
            { name: "Lionel", role: "Founder", handle: "@ironlion390", avatar: "/site-assets/team/lionel.webp" },
            { name: "Damian", role: "Co-Founder", handle: "@niamaru87", avatar: "/site-assets/team/damian.webp" },
            { name: "Charlie", role: "Co-Founder", handle: "@peachu.dev", avatar: "/site-assets/team/admin-default.webp" },
          ].map((m) => (
            <div key={m.handle} className="flex items-center gap-4">
              <img
                src={m.avatar}
                alt={`${m.name}, ${m.role}`}
                className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-primary/50 shadow-[0_6px_22px_rgba(0,0,0,0.6)]"
                loading="lazy"
              />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  {m.role}
                </p>
                <p className="sg-display text-lg text-foreground">
                  {m.name}
                </p>
                <p className="text-xs text-muted-foreground">{m.handle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Official Social Media & Content Hub */}
      <section className="mt-10 border-t border-white/10 pt-8 text-left">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="sg-display text-2xl text-primary">{t("home.socialsTitle", "Follow Our Content Everywhere")}</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {t(
                "home.socialsSubtitle",
                "Every official Stargame Studio page, speedpaints, game devlogs, animations, UGCs, and live community updates.",
              )}
            </p>
          </div>
          <Link to="/announcements" className="text-sm font-semibold text-primary hover:underline">
            {t("home.readAnnouncements", "Read Official Announcements →")}
          </Link>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STUDIO.socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group py-2 transition-colors hover:text-primary"
            >
              <p className="text-sm font-bold text-foreground group-hover:text-primary">{s.name}</p>
              <p className="mt-1 truncate text-xs text-muted-foreground">{s.handle}</p>
            </a>
          ))}
        </div>
      </section>
    </Shell>
  );
}
