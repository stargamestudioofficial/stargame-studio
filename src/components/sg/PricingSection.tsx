import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

type CurrencyCode = "USD" | "EUR" | "TTD" | "PHP" | "GBP" | "ROBUX";

const CURRENCIES: Array<{ code: CurrencyCode; label: string; symbol: string; rate: number; suffix?: string }> = [
  { code: "USD", label: "USD ($)", symbol: "$", rate: 1 },
  { code: "EUR", label: "EUR (€)", symbol: "€", rate: 1 },
  { code: "TTD", label: "TTD (TT$)", symbol: "TT$", rate: 6.79 },
  { code: "PHP", label: "PHP (₱)", symbol: "₱", rate: 58 },
  { code: "GBP", label: "GBP (£)", symbol: "£", rate: 0.79 },
  { code: "ROBUX", label: "Robux (R$)", symbol: "R$ ", rate: 80, suffix: " Robux" },
];

type PriceTier = {
  id: string;
  nameKey: string;
  nameFallback: string;
  baseUsd: number;
  from?: boolean;
  unitKey: string;
  unitFallback: string;
  addon?: { labelKey: string; labelFallback: string; usd: number };
  items: Array<{ key: string; fallback: string }>;
  highlight?: boolean;
};

const PRICE_TIERS: PriceTier[] = [
  {
    id: "character-sheets",
    nameKey: "pricing.tier.sheets",
    nameFallback: "Character Sheets",
    baseUsd: 15,
    from: true,
    unitKey: "pricing.unit.sheet",
    unitFallback: "per sheet",
    addon: { labelKey: "pricing.addon.extraSheet", labelFallback: "Each additional character sheet", usd: 6 },
    items: [
      { key: "pricing.item.customChar", fallback: "Custom character design" },
      { key: "pricing.item.outfitPalette", fallback: "Original outfit & color palette" },
      { key: "pricing.item.handDrawn", fallback: "100% hand-drawn by SG artists" },
    ],
    highlight: true,
  },
  {
    id: "branding",
    nameKey: "pricing.tier.branding",
    nameFallback: "Icons, Logos, Thumbnails & Banners",
    baseUsd: 20,
    from: true,
    unitKey: "pricing.unit.design",
    unitFallback: "per design",
    addon: { labelKey: "pricing.addon.details", labelFallback: "Extra or complex details", usd: 4 },
    items: [
      { key: "pricing.item.gameIcons", fallback: "Game & studio icons" },
      { key: "pricing.item.logosMarks", fallback: "Logos & branding marks" },
      { key: "pricing.item.thumbsBanners", fallback: "YouTube / Roblox thumbnails & banners" },
    ],
    highlight: true,
  },
  {
    id: "pfps",
    nameKey: "pricing.tier.pfps",
    nameFallback: "PFPs, Borders & Couple PFPs",
    baseUsd: 5,
    unitKey: "pricing.unit.design",
    unitFallback: "per design",
    items: [
      { key: "pricing.item.indPfp", fallback: "Individual profile pictures" },
      { key: "pricing.item.couplePfp", fallback: "Matching couple PFPs" },
      { key: "pricing.item.borders", fallback: "Custom PFP borders & frames" },
    ],
  },
  {
    id: "small-designs",
    nameKey: "pricing.tier.small",
    nameFallback: "Ads, Posts, Headshots & Badges",
    baseUsd: 5,
    unitKey: "pricing.unit.design",
    unitFallback: "per design",
    items: [
      { key: "pricing.item.adsPosts", fallback: "Social media ads & posts" },
      { key: "pricing.item.headshots", fallback: "Character headshots & badges" },
      { key: "pricing.item.birthday", fallback: "Birthday designs & small graphics" },
    ],
  },
  {
    id: "certificates",
    nameKey: "pricing.tier.certs",
    nameFallback: "Custom Certificates",
    baseUsd: 100,
    unitKey: "pricing.unit.design",
    unitFallback: "per design",
    items: [
      { key: "pricing.item.printAward", fallback: "Print-ready award or event layout" },
      { key: "pricing.item.crestsType", fallback: "Custom borders, crests & typography" },
      { key: "pricing.item.hiRes", fallback: "High-resolution delivery files" },
    ],
  },
  {
    id: "other",
    nameKey: "pricing.tier.other",
    nameFallback: "Everything Else",
    baseUsd: 5,
    unitKey: "pricing.unit.design",
    unitFallback: "per design",
    items: [
      { key: "pricing.item.quickEdits", fallback: "Quick edits & small overlays" },
      { key: "pricing.item.flyerAddons", fallback: "Flyer / promo add-ons" },
      { key: "pricing.item.budgetWorld", fallback: "Budget-friendly worldwide options" },
    ],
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
    <section id="pricing" className="mt-10 border-t border-white/10 pt-8 text-left">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="sg-display text-2xl text-primary">{t("pricing.title", "Commission Pricing")}</h2>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            {t(
              "pricing.subtitle",
              "Pick your currency to preview rates. Every design is 100% human-made — 70% goes directly to the artist and 30% supports SG Studio staff and upcoming projects.",
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("pricing.selectCurrency", "Select currency")}>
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

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRICE_TIERS.map((tier) => (
          <div
            key={tier.id}
            className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
              tier.highlight
                ? "border-primary/35 bg-white/[0.05] backdrop-blur-md"
                : "border-white/10 bg-white/[0.03] backdrop-blur-md hover:border-primary/40"
            }`}
          >
            <div>
              <h3 className="sg-display text-base text-foreground">{t(tier.nameKey, tier.nameFallback)}</h3>
              <p className="mt-2 flex flex-wrap items-baseline gap-1.5">
                {tier.from && (
                  <span className="text-xs font-semibold text-muted-foreground">{t("pricing.from", "from")}</span>
                )}
                <span className="text-2xl font-bold text-primary">{formatMoney(tier.baseUsd, currency)}</span>
                <span className="text-xs text-muted-foreground">{t(tier.unitKey, tier.unitFallback)}</span>
              </p>
              {tier.addon && (
                <p className="mt-1.5 text-xs font-semibold text-emerald-400">
                  + {formatMoney(tier.addon.usd, currency)} — {t(tier.addon.labelKey, tier.addon.labelFallback)}
                </p>
              )}
              <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                {tier.items.map((item) => (
                  <li key={item.key} className="flex items-start gap-2">
                    <span className="mt-0.5 text-primary" aria-hidden="true">•</span>
                    <span>{t(item.key, item.fallback)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-3">
              <span className="text-[11px] text-muted-foreground">
                {t("pricing.artistGets", "Artist gets")} <strong className="text-foreground">70%</strong> ({formatMoney(tier.baseUsd * 0.7, currency)})
              </span>
              <Link to="/commission" className="text-xs font-bold text-primary hover:underline">
                {t("pricing.orderBtn", "Order →")}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-white/[0.04] p-4 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-foreground">{t("pricing.splitTitle", "How every commission payment is split")}</span>
          <span className="text-muted-foreground">{t("pricing.parityNote", "USD & EUR priced equally · approximate local estimates")}</span>
        </div>
        <div className="mt-2.5 flex h-3 w-full overflow-hidden rounded-full bg-muted" role="img" aria-label="70 percent to the artist and 30 percent to SG Studio">
          <div className="h-full bg-primary" style={{ width: "70%" }} />
          <div className="h-full bg-purple-400/80" style={{ width: "30%" }} />
        </div>
        <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
          <span><strong className="text-primary">70%</strong> {t("pricing.splitArtist", "goes straight to the artist")}</span>
          <span><strong className="text-purple-300">30%</strong> {t("pricing.splitStudio", "supports SG Studio staff & projects")}</span>
        </div>
      </div>
    </section>
  );
}
