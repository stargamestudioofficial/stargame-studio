import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

type CurrencyOption = {
  code: string;
  label: string;
  symbol: string;
  rate: number;
  region: string;
  noDecimals?: boolean;
};

const CURRENCIES: CurrencyOption[] = [
  // Core & Global
  { code: "USD", label: "USD ($)", symbol: "$", rate: 1, region: "Popular" },
  { code: "EUR", label: "EUR (€)", symbol: "€", rate: 1, region: "Popular" },
  { code: "GBP", label: "GBP (£)", symbol: "£", rate: 0.79, region: "Popular" },
  { code: "ROBUX", label: "Robux (R$)", symbol: "", rate: 80, region: "Popular", noDecimals: true },

  // Caribbean & North/South America
  { code: "TTD", label: "TTD (Trinidad & Tobago)", symbol: "TT$", rate: 6.79, region: "Americas & Caribbean", noDecimals: true },
  { code: "CAD", label: "CAD (Canada)", symbol: "CA$", rate: 1.38, region: "Americas & Caribbean" },
  { code: "BRL", label: "BRL (Brazil)", symbol: "R$", rate: 5.85, region: "Americas & Caribbean" },
  { code: "MXN", label: "MXN (Mexico)", symbol: "MX$", rate: 20.1, region: "Americas & Caribbean", noDecimals: true },
  { code: "ARS", label: "ARS (Argentina)", symbol: "AR$", rate: 1020, region: "Americas & Caribbean", noDecimals: true },
  { code: "CLP", label: "CLP (Chile)", symbol: "CLP$", rate: 980, region: "Americas & Caribbean", noDecimals: true },
  { code: "COP", label: "COP (Colombia)", symbol: "CO$", rate: 4380, region: "Americas & Caribbean", noDecimals: true },
  { code: "PEN", label: "PEN (Peru)", symbol: "S/", rate: 3.76, region: "Americas & Caribbean" },
  { code: "JMD", label: "JMD (Jamaica)", symbol: "J$", rate: 157, region: "Americas & Caribbean", noDecimals: true },
  { code: "BBD", label: "BBD (Barbados)", symbol: "Bds$", rate: 2.0, region: "Americas & Caribbean" },

  // Asia-Pacific & Australia
  { code: "AUD", label: "AUD (Australia)", symbol: "A$", rate: 1.54, region: "Asia & Oceania" },
  { code: "NZD", label: "NZD (New Zealand)", symbol: "NZ$", rate: 1.69, region: "Asia & Oceania" },
  { code: "JPY", label: "JPY (Japan)", symbol: "¥", rate: 154, region: "Asia & Oceania", noDecimals: true },
  { code: "KRW", label: "KRW (South Korea)", symbol: "₩", rate: 1410, region: "Asia & Oceania", noDecimals: true },
  { code: "CNY", label: "CNY (China)", symbol: "¥", rate: 7.24, region: "Asia & Oceania" },
  { code: "PHP", label: "PHP (Philippines)", symbol: "₱", rate: 58, region: "Asia & Oceania", noDecimals: true },
  { code: "INR", label: "INR (India)", symbol: "₹", rate: 84.5, region: "Asia & Oceania", noDecimals: true },
  { code: "IDR", label: "IDR (Indonesia)", symbol: "Rp", rate: 15900, region: "Asia & Oceania", noDecimals: true },
  { code: "MYR", label: "MYR (Malaysia)", symbol: "RM", rate: 4.46, region: "Asia & Oceania" },
  { code: "SGD", label: "SGD (Singapore)", symbol: "S$", rate: 1.34, region: "Asia & Oceania" },
  { code: "THB", label: "THB (Thailand)", symbol: "฿", rate: 34.4, region: "Asia & Oceania", noDecimals: true },
  { code: "VND", label: "VND (Vietnam)", symbol: "₫", rate: 25400, region: "Asia & Oceania", noDecimals: true },
  { code: "PKR", label: "PKR (Pakistan)", symbol: "₨", rate: 278, region: "Asia & Oceania", noDecimals: true },
  { code: "TWD", label: "TWD (Taiwan)", symbol: "NT$", rate: 32.5, region: "Asia & Oceania", noDecimals: true },

  // Europe, Middle East & Africa
  { code: "CHF", label: "CHF (Switzerland)", symbol: "CHF ", rate: 0.88, region: "Europe, Middle East & Africa" },
  { code: "PLN", label: "PLN (Poland)", symbol: "zł ", rate: 4.05, region: "Europe, Middle East & Africa" },
  { code: "SEK", label: "SEK (Sweden)", symbol: "kr ", rate: 10.9, region: "Europe, Middle East & Africa", noDecimals: true },
  { code: "NOK", label: "NOK (Norway)", symbol: "kr ", rate: 11.1, region: "Europe, Middle East & Africa", noDecimals: true },
  { code: "TRY", label: "TRY (Turkey)", symbol: "₺", rate: 34.7, region: "Europe, Middle East & Africa", noDecimals: true },
  { code: "RUB", label: "RUB (Russia)", symbol: "₽", rate: 101, region: "Europe, Middle East & Africa", noDecimals: true },
  { code: "UAH", label: "UAH (Ukraine)", symbol: "₴", rate: 41.5, region: "Europe, Middle East & Africa", noDecimals: true },
  { code: "AED", label: "AED (UAE)", symbol: "AED ", rate: 3.67, region: "Europe, Middle East & Africa" },
  { code: "SAR", label: "SAR (Saudi Arabia)", symbol: "SAR ", rate: 3.75, region: "Europe, Middle East & Africa" },
  { code: "ZAR", label: "ZAR (South Africa)", symbol: "R", rate: 18.1, region: "Europe, Middle East & Africa" },
  { code: "NGN", label: "NGN (Nigeria)", symbol: "₦", rate: 1650, region: "Europe, Middle East & Africa", noDecimals: true },
  { code: "EGP", label: "EGP (Egypt)", symbol: "E£", rate: 49.5, region: "Europe, Middle East & Africa", noDecimals: true },
];

const REGIONS = ["Popular", "Americas & Caribbean", "Asia & Oceania", "Europe, Middle East & Africa"];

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
    addon: { labelKey: "pricing.addon.extraSheet", labelFallback: "Each additional sheet", usd: 6 },
    items: [
      { key: "pricing.item.customChar", fallback: "Custom character design" },
      { key: "pricing.item.outfitPalette", fallback: "Original outfit and color palette" },
      { key: "pricing.item.handDrawn", fallback: "Hand-drawn by our artists" },
    ],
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
      { key: "pricing.item.gameIcons", fallback: "Studio and game icons" },
      { key: "pricing.item.logosMarks", fallback: "Logos and brand marks" },
      { key: "pricing.item.thumbsBanners", fallback: "Thumbnails and banners" },
    ],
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
      { key: "pricing.item.borders", fallback: "Custom PFP borders and frames" },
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
      { key: "pricing.item.adsPosts", fallback: "Social media ads and posts" },
      { key: "pricing.item.headshots", fallback: "Character headshots and badges" },
      { key: "pricing.item.birthday", fallback: "Birthday designs and small graphics" },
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
      { key: "pricing.item.crestsType", fallback: "Custom borders, crests, and typography" },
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
      { key: "pricing.item.quickEdits", fallback: "Quick edits and small overlays" },
      { key: "pricing.item.flyerAddons", fallback: "Flyer and promo add-ons" },
      { key: "pricing.item.budgetWorld", fallback: "Flexible options for any budget" },
    ],
  },
];

function formatMoney(usd: number, code: string): string {
  const c = CURRENCIES.find((x) => x.code === code) ?? CURRENCIES[0];
  const val = usd * c.rate;
  if (c.code === "ROBUX") return `${Math.round(val).toLocaleString()} Robux`;
  if (c.noDecimals) return `${c.symbol}${Math.round(val).toLocaleString()}`;
  const formatted = Number.isInteger(val) ? val.toFixed(0) : val.toFixed(2);
  return `${c.symbol}${formatted}`;
}

export function PricingSection() {
  const { t } = useI18n();
  const [currency, setCurrency] = useState<string>("USD");

  return (
    <section id="pricing" className="mt-12 border-t border-white/15 pt-8 text-left">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="sg-display text-2xl text-primary">{t("pricing.title", "Commission Pricing")}</h2>
          <p className="mt-1 max-w-xl text-sm text-foreground/90">
            {t(
              "pricing.subtitle",
              "Pick a currency from the dropdown to see approximate local rates. Every piece is made by real artists. 70% goes straight to the artist, and 30% keeps SG Studio staff and upcoming projects running.",
            )}
          </p>
        </div>

        <label className="flex items-center gap-2 text-xs font-bold text-foreground">
          <span>{t("pricing.selectCurrency", "Currency")}:</span>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            aria-label={t("pricing.selectCurrency", "Select currency")}
            className="rounded-lg border border-white/25 bg-[#120e21]/90 px-3 py-2 text-xs font-bold text-foreground focus:border-primary focus:outline-none"
          >
            {REGIONS.map((region) => (
              <optgroup key={region} label={region}>
                {CURRENCIES.filter((c) => c.region === region).map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {PRICE_TIERS.map((tier) => (
          <div
            key={tier.id}
            className="flex flex-col justify-between border-t border-white/20 pt-5 transition-colors hover:border-primary"
          >
            <div>
              <h3 className="sg-display text-base text-foreground">{t(tier.nameKey, tier.nameFallback)}</h3>
              <p className="mt-2 flex flex-wrap items-baseline gap-1.5">
                {tier.from && (
                  <span className="text-xs font-semibold text-foreground/80">{t("pricing.from", "from")}</span>
                )}
                <span className="text-2xl font-bold text-primary">{formatMoney(tier.baseUsd, currency)}</span>
                <span className="text-xs text-foreground/75">{t(tier.unitKey, tier.unitFallback)}</span>
              </p>
              {tier.addon && (
                <p className="mt-1.5 text-xs font-semibold text-emerald-400">
                  + {formatMoney(tier.addon.usd, currency)} ({t(tier.addon.labelKey, tier.addon.labelFallback)})
                </p>
              )}
              <ul className="mt-4 space-y-1.5 text-xs text-foreground/85">
                {tier.items.map((item) => (
                  <li key={item.key} className="flex items-start gap-2">
                    <span className="mt-0.5 text-primary" aria-hidden="true">•</span>
                    <span>{t(item.key, item.fallback)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex items-center justify-between pt-2">
              <span className="text-[11px] text-foreground/80">
                {t("pricing.artistGets", "Artist gets")} <strong className="text-foreground">70%</strong> ({formatMoney(tier.baseUsd * 0.7, currency)})
              </span>
              <Link to="/commission" className="text-xs font-bold text-primary hover:underline">
                {t("pricing.orderBtn", "Order →")}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t border-white/15 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-foreground">{t("pricing.splitTitle", "How every commission payment is split")}</span>
          <span className="text-foreground/75">{t("pricing.parityNote", "USD and EUR are priced the same. Local rates are estimates.")}</span>
        </div>
        <div className="mt-2.5 flex h-3 w-full overflow-hidden rounded-full bg-white/15" role="img" aria-label="70 percent to the artist and 30 percent to SG Studio">
          <div className="h-full bg-primary" style={{ width: "70%" }} />
          <div className="h-full bg-purple-400/85" style={{ width: "30%" }} />
        </div>
        <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-foreground/85">
          <span><strong className="text-primary">70%</strong> {t("pricing.splitArtist", "goes straight to the artist")}</span>
          <span><strong className="text-purple-300">30%</strong> {t("pricing.splitStudio", "supports SG Studio staff and projects")}</span>
        </div>
      </div>
    </section>
  );
}
