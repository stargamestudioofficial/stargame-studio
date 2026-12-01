import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ShoppingBag, Truck } from "lucide-react";
import { Shell } from "@/components/sg/Shell";
import { STUDIO, STUDIO_ASSETS, breadcrumbLd, pageHead } from "@/content/site";

export const Route = createFileRoute("/store")({
  head: () =>
    pageHead({
      metaTitle: "Merch & Clothing Store | Stargame Studio (SG Studio)",
      description:
        "Official Stargame Studio dropship clothing, custom graphic tees, hoodies, and phone cases featuring 100% human-made studio artwork. Worldwide shipping.",
      path: "/store",
      jsonLd: [
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Merch Store", path: "/store" },
        ]),
      ],
    }),
  component: StorePage,
});

interface MerchItem {
  id: string;
  name: string;
  category: string;
  priceUsd: number;
  priceTtd: number;
  priceEur: number;
  img: string;
  sizes: string[];
  note: string;
}

const MERCH_ITEMS: MerchItem[] = [
  {
    id: "sg-tee",
    name: "Stargame Studio Classic Tee",
    category: "Apparel",
    priceUsd: 22,
    priceTtd: 150,
    priceEur: 20,
    img: STUDIO_ASSETS.mainBanner.src,
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    note: "100% cotton tee with original hand-drawn SG Studio artwork. Printed to order.",
  },
  {
    id: "sg-hoodie",
    name: "Starry Night Studio Hoodie",
    category: "Apparel",
    priceUsd: 42,
    priceTtd: 285,
    priceEur: 39,
    img: STUDIO_ASSETS.logo.src,
    sizes: ["S", "M", "L", "XL", "2XL"],
    note: "Midweight fleece hoodie featuring Ash's official Stargame Studio emblem.",
  },
  {
    id: "sg-case",
    name: "StarCity Character Phone Case",
    category: "Tech Accessory",
    priceUsd: 16,
    priceTtd: 110,
    priceEur: 15,
    img: "https://lh3.googleusercontent.com/d/1O60kxsKyKlGPER9TDYb_OgCvk1bxKH7d=w1200",
    sizes: ["iPhone 15/16", "Samsung S24/S25", "Other (Specify in notes)"],
    note: "Impact-resistant matte case with 100% human-drawn StarCity character art.",
  },
  {
    id: "sg-stickers",
    name: "SG Character Sticker Pack (6 pcs)",
    category: "Stickers",
    priceUsd: 9,
    priceTtd: 60,
    priceEur: 8.5,
    img: "/site-assets/img/drive-sg-community-icon.webp",
    sizes: ["Standard Pack"],
    note: "Waterproof vinyl die-cut stickers featuring Stargame Studio mascots.",
  },
];

function StorePage() {
  const [selected, setSelected] = useState<MerchItem | null>(null);
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  const [sent, setSent] = useState(false);

  const handleOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selected) return;
    const fd = new FormData(e.currentTarget);
    const payload = {
      _subject: `SG Merch Order: ${selected.name} (${size}) x${qty}`,
      item: selected.name,
      size,
      quantity: String(qty),
      estimatedTotalUsd: `US$${(selected.priceUsd * qty).toFixed(2)}`,
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      contact: String(fd.get("contact") || ""),
      country: String(fd.get("country") || ""),
      notes: String(fd.get("notes") || ""),
    };
    try {
      await fetch(`https://formsubmit.co/ajax/${STUDIO.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {}
    setSent(true);
  };

  return (
    <Shell>
      <div className="max-w-3xl text-left">
        <h1 className="sg-display text-3xl text-primary sm:text-5xl">Merch &amp; Clothing Store</h1>
        <p className="mt-4 text-sm text-muted-foreground sm:text-base">
          Print-on-demand dropship clothing and phone cases featuring 100% human-made Stargame Studio artwork. Shipped worldwide.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 rounded-xl border border-border bg-card p-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2 text-foreground font-semibold">
          <Truck className="h-4 w-4 text-primary" /> Made to order &amp; shipped worldwide
        </span>
        <span>· Printed only when you order (zero waste)</span>
        <span>· Free replacement on misprints or damaged items</span>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {MERCH_ITEMS.map((item) => (
          <article key={item.id} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card text-left">
            <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
              <img src={item.img} alt={item.name} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <p className="text-xs font-semibold text-primary">{item.category}</p>
              <h2 className="mt-1 text-base font-bold text-foreground">{item.name}</h2>
              <p className="mt-2 flex-1 text-xs text-muted-foreground">{item.note}</p>
              <p className="mt-3 text-sm font-bold text-foreground">
                US${item.priceUsd} <span className="text-xs font-normal text-muted-foreground">· TT${item.priceTtd} · €{item.priceEur}</span>
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelected(item);
                  setSize(item.sizes[0]);
                  setQty(1);
                  setSent(false);
                }}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground hover:opacity-90"
              >
                <ShoppingBag className="h-3.5 w-3.5" /> Order / Pre-Order
              </button>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <section className="mt-8 max-w-2xl rounded-2xl border border-primary/50 bg-card p-6 text-left">
          <h2 className="sg-display text-xl text-primary">Order: {selected.name}</h2>
          {sent ? (
            <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200 flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0" />
              Order request sent to {STUDIO.email}! We&apos;ll confirm shipping and your payment link via email, Discord, or WhatsApp.
            </div>
          ) : (
            <form onSubmit={handleOrder} className="mt-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-semibold">
                  Size / Model
                  <select value={size} onChange={(e) => setSize(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm">
                    {selected.sizes.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label className="block text-xs font-semibold">
                  Quantity (Est. US${(selected.priceUsd * qty).toFixed(2)})
                  <input type="number" min={1} max={50} value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-semibold">
                  Your Name *
                  <input name="name" required className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
                </label>
                <label className="block text-xs font-semibold">
                  Email *
                  <input name="email" type="email" required className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-semibold">
                  Discord or WhatsApp *
                  <input name="contact" required placeholder="@handle or phone" className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
                </label>
                <label className="block text-xs font-semibold">
                  Country (for shipping quote) *
                  <input name="country" required placeholder="e.g. Trinidad & Tobago, Netherlands, USA" className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
                </label>
              </div>
              <label className="block text-xs font-semibold">
                Color preference or notes
                <textarea name="notes" rows={2} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
              </label>
              <label className="flex items-start gap-2 text-xs text-muted-foreground cursor-pointer">
                <input type="checkbox" required className="mt-0.5" />
                <span>I confirm I am 13+ and agree to the Shipping, Returns &amp; Privacy Policy.</span>
              </label>
              <button type="submit" className="rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:opacity-90">
                Submit Order Request → {STUDIO.email}
              </button>
            </form>
          )}
        </section>
      )}
    </Shell>
  );
}
