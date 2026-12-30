import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { NAV } from "@/content/site";
import { useI18n } from "@/lib/i18n";

type SearchEntry = {
  id: string;
  title: string;
  sub: string;
  to: string;
  keywords: string;
};

export function SearchBar() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery("");
    }
  }, [open]);

  const entries = useMemo<SearchEntry[]>(() => {
    const navEntries: SearchEntry[] = [
      {
        id: "home",
        title: t("nav.home", "Home"),
        sub: t("home.heroHeadline", "Roblox games, music, UGCs, and hand-drawn art"),
        to: "/",
        keywords: "home start main inicio accueil startseite",
      },
      ...NAV.map((n) => ({
        id: n.to,
        title: t(n.labelKey, n.label),
        sub: n.label,
        to: n.to,
        keywords: `${n.label} ${n.to} ${t(n.labelKey, n.label)}`,
      })),
      {
        id: "pricing-sheets",
        title: t("pricing.tier.sheets", "Character Sheets"),
        sub: "$15+ USD/EUR (+$6 extra sheet)",
        to: "/#pricing",
        keywords: `character sheets ocs custom ${t("pricing.tier.sheets", "")}`,
      },
      {
        id: "pricing-branding",
        title: t("pricing.tier.branding", "Icons, Logos, Thumbnails & Banners"),
        sub: "$20+ USD/EUR (+$4 complex details)",
        to: "/#pricing",
        keywords: `icon logo thumbnail banner ${t("pricing.tier.branding", "")}`,
      },
      {
        id: "pricing-pfp",
        title: t("pricing.tier.pfps", "PFPs, Borders & Couple PFPs"),
        sub: "$5 per design",
        to: "/#pricing",
        keywords: `pfp profile picture border couple matching ${t("pricing.tier.pfps", "")}`,
      },
      {
        id: "pricing-small",
        title: t("pricing.tier.small", "Ads, Posts, Headshots & Badges"),
        sub: "$5 per design",
        to: "/#pricing",
        keywords: `ad post headshot badge birthday flyer 5k medal ${t("pricing.tier.small", "")}`,
      },
      {
        id: "pricing-certs",
        title: t("pricing.tier.certs", "Custom Certificates"),
        sub: "$100 per design",
        to: "/#pricing",
        keywords: `certificate award print ${t("pricing.tier.certs", "")}`,
      },
    ];
    return navEntries;
  }, [t]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 8);
    return entries.filter((e) => {
      const hay = `${e.title} ${e.sub} ${e.keywords}`.toLowerCase();
      return hay.includes(q);
    });
  }, [entries, query]);

  const go = (to: string) => {
    setOpen(false);
    if (to === "/#pricing") {
      navigate({ to: "/" }).then(() => {
        window.setTimeout(() => {
          document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
        }, 80);
      });
      return;
    }
    navigate({ to });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("search.open", "Search")}
        className="sg-btn inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-foreground backdrop-blur-md transition hover:border-primary/60 hover:text-primary"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="hidden md:inline">{t("search.open", "Search")}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[120] flex items-start justify-center bg-black/55 px-4 pt-20 backdrop-blur-md"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t("search.open", "Search")}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#16102b]/90 shadow-2xl backdrop-blur-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-primary" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("search.placeholder", "Search pages, art, pricing, or translated text...")}
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("nav.closeMenu", "Close")}
                className="rounded-md p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {results.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-muted-foreground">
                  {t("search.empty", "No matching results found.")}
                </p>
              ) : (
                results.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => go(r.to)}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-white/10"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">{r.title}</p>
                      <p className="truncate text-xs text-muted-foreground">{r.sub}</p>
                    </div>
                    <span className="shrink-0 text-xs text-primary">→</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
