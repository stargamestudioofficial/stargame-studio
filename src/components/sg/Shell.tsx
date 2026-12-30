import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  CheckCircle2,
  Gamepad2,
  Globe,
  LogIn,
  Medal,
  Megaphone,
  Menu,
  Monitor,
  Palette,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { LanguagePicker } from "./LanguagePicker";
import { SearchBar } from "./SearchBar";
import { NAV, STUDIO, STUDIO_ASSETS, artFor, type Page, type Section } from "@/content/site";
import { useI18n } from "@/lib/i18n";
import { useAuth } from "@/lib/auth";
import { trackEvent } from "@/lib/analytics";
import { useStudioIcon } from "@/lib/season";

const SECTION_ICONS: Record<NonNullable<Section["icon"]>, typeof Sparkles> = {
  palette: Palette,
  medal: Medal,
  gamepad: Gamepad2,
  monitor: Monitor,
  users: Users,
  shield: ShieldCheck,
  sparkles: Sparkles,
  check: CheckCircle2,
  globe: Globe,
  rocket: Rocket,
};

// Keep the top desktop bar minimal and easy on the eyes — everything else lives in the 3-line menu.
const PRIMARY_NAV_PATHS = new Set(["/artwork", "/animations", "/services", "/commission", "/pay"]);

export function SiteAnnouncementBar() {
  const { siteBanner } = useAuth();
  const studioIcon = useStudioIcon();
  const [dismissedAt, setDismissedAt] = useState<string>("");

  if (!siteBanner.active || !siteBanner.message.trim() || dismissedAt === siteBanner.updatedAt) {
    return null;
  }

  const tone =
    siteBanner.level === "alert"
      ? "border-destructive/50 bg-destructive/20 text-foreground"
      : siteBanner.level === "info"
        ? "border-accent/50 bg-secondary/80 text-foreground"
        : "border-primary/50 bg-primary/15 text-foreground";

  return (
    <div className={`sg-theme border-b px-4 py-2 text-xs sm:text-sm ${tone}`} role="region" aria-label="Studio announcement">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <img
            src={studioIcon}
            alt="Official Stargame Studio"
            className="h-5 w-5 shrink-0 rounded-full border border-primary object-cover"
          />
          <Megaphone className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
          <p className="truncate font-medium sm:whitespace-normal">{siteBanner.message}</p>
        </div>
        <button
          type="button"
          onClick={() => setDismissedAt(siteBanner.updatedAt)}
          className="shrink-0 rounded p-1 text-muted-foreground hover:text-foreground"
          aria-label="Dismiss announcement"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function SiteFooterNav() {
  const { t } = useI18n();
  const studioIcon = useStudioIcon();

  return (
    <footer className="sg-theme border-t border-border bg-background px-5 py-10 text-foreground sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center gap-3">
          <img
            src={studioIcon}
            alt={STUDIO_ASSETS.logo.alt}
            className="h-10 w-10 rounded-full border border-primary/40 object-cover"
            loading="lazy"
          />
          <div>
            <p className="sg-display text-xl text-primary">{STUDIO.name}</p>
            <p className="text-xs text-muted-foreground">{t("studio.location", "International Creative & Game Studio · Worldwide Clients")}</p>
          </div>
        </div>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground">{t("studio.tagline", STUDIO.tagline)}</p>

        <nav className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Footer">
          <Link to="/" className="hover:text-primary">
            {t("nav.home")}
          </Link>
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="hover:text-primary">
              {t(n.labelKey, n.label)}
            </Link>
          ))}
        </nav>

        <div className="mt-5 flex flex-wrap gap-2" aria-label="Official Social Links">
          {STUDIO.socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("social_click", { platform: s.name })}
              className="rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {s.name} <span className="text-muted-foreground">· {s.handle}</span>
            </a>
          ))}
        </div>

        <p className="mt-5 text-xs text-muted-foreground">
          Commissions:{" "}
          <a href={`mailto:${STUDIO.email}`} className="text-primary hover:underline">
            {STUDIO.email}
          </a>{" "}· Support:{" "}
          <a href={`mailto:${STUDIO.emails.support}`} className="text-primary hover:underline">
            {STUDIO.emails.support}
          </a>{" "}
          · Founder: Lionel (TT) · Co-Founders: Damian (NL) & Charlie (PL)
        </p>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const studioIcon = useStudioIcon();
  const { t } = useI18n();
  const { user } = useAuth();
  const pathname = useRouterState({ select: (r) => r.location.pathname });

  const primaryNav = NAV.filter((n) => PRIMARY_NAV_PATHS.has(n.to));

  return (
    <div
      className="sg-theme min-h-screen overflow-x-hidden bg-background bg-cover bg-center text-foreground"
      style={{
        backgroundImage: `linear-gradient(color-mix(in oklab, var(--background) 84%, transparent), color-mix(in oklab, var(--background) 94%, transparent)), url(${artFor(pathname + "bg")})`,
      }}
    >
      <SiteAnnouncementBar />
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="flex shrink-0 items-center gap-2.5" onClick={() => setMenuOpen(false)}>
            <img
              src={studioIcon}
              alt={STUDIO_ASSETS.logo.alt}
              className="h-9 w-9 rounded-full border border-primary/50 object-cover"
            />
            <span className="sg-display whitespace-nowrap text-base text-primary sm:text-lg">{STUDIO.name}</span>
          </Link>

          {/* Compact desktop nav: only 5 core links so it never overflows or crowds the screen */}
          <nav className="hidden items-center gap-6 text-sm lg:flex" aria-label="Primary">
            {primaryNav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="whitespace-nowrap font-medium text-foreground/90 transition-colors hover:text-primary"
                activeProps={{ className: "font-semibold text-primary" }}
              >
                {t(n.labelKey, n.label)}
              </Link>
            ))}
          </nav>

          {/* Right controls: Language picker, Sign In, and 3-line Menu button (on ALL screen sizes) */}
          <div className="flex shrink-0 items-center gap-2">
            <SearchBar />
            <LanguagePicker />
            {user ? (
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-primary/50 bg-card px-2.5 py-1 text-xs font-semibold text-foreground hover:border-primary"
              >
                <img src={user.avatar} alt={user.name} className="h-6 w-6 rounded-full object-cover" />
                <span className="hidden max-w-[90px] truncate sm:inline">{user.name}</span>
                {user.isOfficial && (
                  <img
                    src={studioIcon}
                    alt="Official"
                    className="h-3.5 w-3.5 rounded-full border border-primary object-cover"
                  />
                )}
              </Link>
            ) : (
              <Link
                to="/auth"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-md border border-primary/60 bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t("nav.signIn", "Sign In")}</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              aria-label={menuOpen ? t("nav.closeMenu") : t("nav.menu")}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="hidden md:inline">{t("nav.menu", "Menu")}</span>
            </button>
          </div>
        </div>

        {/* Clean dropdown menu on BOTH PC and mobile containing all studio pages */}
        {menuOpen && (
          <nav
            className="border-t border-border bg-background/98 px-4 py-5 shadow-2xl backdrop-blur sm:px-6"
            aria-label="All pages"
          >
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg border border-transparent px-3 py-2.5 text-sm font-medium transition-colors hover:border-border hover:bg-card hover:text-primary"
              >
                {t("nav.home")}
              </Link>
              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg border border-transparent px-3 py-2.5 text-sm font-medium transition-colors hover:border-border hover:bg-card hover:text-primary"
                  activeProps={{ className: "border-primary/40 bg-card font-semibold text-primary" }}
                >
                  {t(n.labelKey, n.label)}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto w-full max-w-5xl px-3 py-8 sm:px-6 md:py-12">
        <div className="rounded-2xl bg-background/35 p-4 backdrop-blur-md sm:p-7 md:p-10">
          {children}
        </div>
      </main>
      <SiteFooterNav />
    </div>
  );
}

export function PageBody({ page }: { page: Page }) {
  const { t } = useI18n();

  return (
    <article>
      <div className="relative -mx-4 -mt-4 mb-7 overflow-hidden rounded-t-2xl border-b border-border sm:-mx-7 sm:-mt-7 md:-mx-10 md:-mt-10">
        <div className="relative aspect-[3/1] min-h-[160px] w-full bg-card">
          <img
            src={page.banner.src}
            alt={page.banner.alt}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8 md:p-10">
            <h1 className="sg-display text-2xl leading-tight text-foreground drop-shadow sm:text-4xl md:text-5xl">
              {page.title}
            </h1>
            {page.startingPrice && (
              <p className="mt-1.5 text-sm font-medium text-primary">{page.startingPrice}</p>
            )}
          </div>
        </div>
      </div>

      <p className="max-w-3xl text-base leading-relaxed text-foreground/90">{page.intro}</p>

      <div className="mt-8 space-y-6">
        {page.sections.map((section) => {
          const Icon = section.icon ? SECTION_ICONS[section.icon] : null;
          return (
            <section key={section.heading} className="rounded-xl border border-border bg-card/80 p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                {Icon && (
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                )}
                <h2 className="sg-display text-xl text-primary sm:text-2xl">{section.heading}</h2>
              </div>
              {section.body && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{section.body}</p>
              )}
              {section.items && (
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {section.items.map((item) => (
                    <li key={item.title} className="rounded-lg border border-border bg-background/70 p-4">
                      <p className="font-semibold text-foreground">{item.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
                    </li>
                  ))}
                </ul>
              )}
              {section.bullets && (
                <ul className="mt-3 space-y-2 text-sm text-foreground/90 sm:text-base">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      {page.gallery && page.gallery.length > 0 && (
        <section className="mt-8">
          <h2 className="sg-display text-2xl text-primary">{t("gallery.title")}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.gallery.map((art) => (
              <figure key={art.src} className="overflow-hidden rounded-xl border border-border bg-card">
                <img src={art.src} alt={art.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <figcaption className="p-3">
                  <p className="text-sm font-semibold text-foreground">{art.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {t("gallery.artistCredit")} {art.artist}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {page.cta && (
        <section className="mt-10 rounded-xl border border-primary/40 bg-primary/10 p-6 text-center sm:p-8">
          <h2 className="sg-display text-2xl text-primary">{t("cta.readyTitle")}</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-foreground/90 sm:text-base">{t("cta.readyBody")}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              to="/commission"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t("cta.requestCommission")}
            </Link>
            <Link
              to="/pay"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-primary/50 bg-background/80 px-6 py-2.5 text-sm font-semibold text-primary hover:bg-card"
            >
              {t("cta.makePayment")}
            </Link>
            <a
              href={STUDIO.discordInvite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-border bg-card px-6 py-2.5 text-sm font-semibold text-foreground hover:border-primary"
            >
              {t("cta.joinDiscord")}
            </a>
          </div>
        </section>
      )}
    </article>
  );
}
