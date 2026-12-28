import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

type CurrencyCode = "USD" | "EUR" | "TTD" | "PHP" | "GBP" | "ROBUX";

const CURRENCIES: Array<{ code: CurrencyCode; label: string; symbol: string; rate: number; suffix?: string }> = [
  { code: "USD", label: "USD ($)", symbol: "$", rate: 1 },
  { code: "EUR", label: "EUR (€)", symbol: "€", rate: 1 }, // Base pricing stated as USD/EUR parity
  { code: "TTD", label: "TTD (TT$)", symbol: "TT$", rate: 6.79 },
  { code: "PHP", label: "PHP (₱)", symbol: "₱", rate: 58 },
  { code: "GBP", label: "GBP (£)", symbol: "£", rate: 0.79 },
  { code: "ROBUX", label: "Robux (R$)", symbol: "R$ ", rate: 80, suffix: " Robux" },
];

type PriceTier = {
  id: string;
  name: string;
  baseUsd: number;
  from?: boolean;
  unit: string;
  addon?: { label: string; usd: number };
  items: string[];
  highlight?: boolean;
};

const PRICE_TIERS: PriceTier[] = [
  {
    id: "character-sheets",
    name: "Character Sheets",
    baseUsd: 15,
    from: true,
    unit: "per sheet",
    addon: { label: "Each additional character sheet", usd: 6 },
    items: ["Custom character design", "Original outfit & color palette", "100% hand-drawn by SG artists"],
    highlight: true,
  },
  {
    id: "branding",
    name: "Icons, Logos, Thumbnails & Banners",
    baseUsd: 20,
    from: true,
    unit: "per design",
    addon: { label: "Extra or complex details", usd: 4 },
    items: ["Game & studio icons", "Logos & branding marks", "YouTube / Roblox thumbnails & banners"],
    highlight: true,
  },
  {
    id: "pfps",
    name: "PFPs, Borders & Couple PFPs",
    baseUsd: 5,
    unit: "per design",
    items: ["Individual profile pictures", "Matching couple PFPs", "Custom PFP borders & frames"],
  },
  {
    id: "small-designs",
    name: "Ads, Posts, Headshots & Badges",
    baseUsd: 5,
    unit: "per design",
    items: ["Social media ads & posts", "Character headshots & badges", "Birthday designs & small graphics"],
  },
  {
    id: "certificates",
    name: "Custom Certificates",
    baseUsd: 100,
    unit: "per design",
    items: ["Print-ready award or event layout", "Custom borders, crests & typography", "High-resolution delivery files"],
  },
  {
    id: "other",
    name: "Everything Else",
    baseUsd: 5,
    unit: "per design",
    items: ["Quick edits & small overlays", "Flyer / promo add-ons", "Budget-friendly worldwide options"],
  },
];

function formatMoney(usd: number, code: CurrencyCode): string {
  const c = CURRENCIES.find((x) => x.code === code) ?? CURRENCIES[0];
  const val = usd * c.rate;
  if (code === "ROBUX") return `${Math.round(val).toLocaleString()} Robux`;
  if (code === "PHP" || code === "TTD") return `${c.symbol}${Math.round(val).toLocaleString()}`;
  const formatted = Number.isInteger(val) ? val.toFixed(0) : val.toFixed(2);
  return `${c.symbol}${formatted}`;
}

export function PricingSection() {
  const { t } = useI18n();
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  return (
    <section id="pricing" className="mt-10 rounded-2xl border border-border bg-card p-6 text-left">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="sg-display text-2xl text-primary">{t("pricing.title", "Commission Pricing")}</h2>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            Pick your currency to preview rates. Every design is 100% human-made — <strong className="text-foreground">70% goes directly to the artist</strong> and 30% supports SG Studio staff and upcoming projects.
          </p>
        </div>

        {/* Currency switcher (VGen-style) */}
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select currency">
          {CURRENCIES.map((c) => {
            const active = currency === c.code;
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => setCurrency(c.code)}
                aria-pressed={active}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background/70 text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {c.code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pricing cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRICE_TIERS.map((tier) => (
          <div
            key={tier.id}
            className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
              tier.highlight
                ? "border-primary/60 bg-background/80"
                : "border-border bg-background/60 hover:border-primary/50"
            }`}
          >
            <div>
              <h3 className="sg-display text-base text-foreground">{tier.name}</h3>
              <p className="mt-2 flex items-baseline gap-1.5">
                {tier.from && <span className="text-xs font-semibold text-muted-foreground">from</span>}
                <span className="text-2xl font-bold text-primary">{formatMoney(tier.baseUsd, currency)}</span>
                <span className="text-xs text-muted-foreground">{tier.unit}</span>
              </p>
              {tier.addon && (
                <p className="mt-1.5 text-xs font-semibold text-emerald-400">
                  + {formatMoney(tier.addon.usd, currency)} — {tier.addon.label}
                </p>
              )}
              <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                {tier.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 text-primary" aria-hidden="true">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-3">
              <span className="text-[11px] text-muted-foreground">
                Artist gets <strong className="text-foreground">70%</strong> ({formatMoney(tier.baseUsd * 0.7, currency)})
              </span>
              <Link
                to="/commission"
                className="text-xs font-bold text-primary hover:underline"
              >
                Order →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* 70/30 transparency bar */}
      <div className="mt-6 rounded-xl border border-border bg-background/70 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-foreground">{t("pricing.splitTitle", "How every commission payment is split")}</span>
          <span className="text-muted-foreground">USD &amp; EUR priced equally · approximate local estimates</span>
        </div>
        <div className="mt-2.5 flex h-3 w-full overflow-hidden rounded-full bg-muted" role="img" aria-label="70 percent to the artist and 30 percent to SG Studio">
          <div className="h-full bg-primary" style={{ width: "70%" }} />
          <div className="h-full bg-purple-400/80" style={{ width: "30%" }} />
        </div>
        <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
          <span><strong className="text-primary">70%</strong> goes straight to the artist</span>
          <span><strong className="text-purple-300">30%</strong> supports SG Studio staff &amp; projects</span>
        </div>
      </div>
    </section>
  );
}
