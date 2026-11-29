import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { Shell } from "@/components/sg/Shell";
import { FULL_ARTWORK_ARCHIVE, type FullArtworkItem } from "@/content/artworkCatalog";
import { breadcrumbLd, pageHead } from "@/content/site";
import { DRIVE_CHARACTER_SHEETS, getLiveDriveArtwork } from "@/lib/driveArtwork.functions";

export const Route = createFileRoute("/artwork")({
  head: () =>
    pageHead({
      metaTitle: "Artwork — Stargame Studio (SG Studio)",
      description:
        "Browse every 100% human-made artwork and character sheet by Stargame Studio current and former artists across StarCity, The Outbreak, Savior, Universal, and Starry Simulator.",
      path: "/artwork",
      jsonLd: [
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Artwork", path: "/artwork" },
        ]),
      ],
    }),
  component: ArtworkPage,
});

function extractDriveId(url: string): string | null {
  const m = url.match(/\/d\/([a-zA-Z0-9_-]{10,})/) || url.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
  return m?.[1] || null;
}

function ArtistCarouselCard({
  artistName,
  items,
  former,
  onOpen,
}: {
  artistName: string;
  items: FullArtworkItem[];
  former: boolean;
  onOpen: (item: FullArtworkItem, group: FullArtworkItem[], idx: number) => void;
}) {
  const [index, setIndex] = useState(0);
  const safeIdx = index % items.length;
  const current = items[safeIdx];
  if (!current) return null;

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <article
      className="flex flex-col overflow-hidden rounded-xl border border-border bg-card text-left"
      aria-label={`${artistName} artwork carousel`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
        <h3 className="truncate text-sm font-bold text-foreground">{artistName}</h3>
        <span className="shrink-0 text-xs font-semibold text-primary">
          {safeIdx + 1} / {items.length}
        </span>
      </div>

      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        <button
          type="button"
          onClick={() => onOpen(current, items, safeIdx)}
          className="h-full w-full cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label={`View ${current.title} full size`}
        >
          <img
            src={current.src}
            alt={`${current.title} by ${artistName}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.dataset.fb) return;
              const id = extractDriveId(current.src);
              if (id) {
                img.dataset.fb = "1";
                img.src = `https://drive.google.com/thumbnail?id=${id}&sz=w1200`;
              }
            }}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </button>

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label={`Previous artwork by ${artistName}`}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/75 p-2 text-white shadow hover:bg-primary hover:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={`Next artwork by ${artistName}`}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/75 p-2 text-white shadow hover:bg-primary hover:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <p className="truncate text-xs font-semibold text-foreground">{current.title}</p>
        <span className="shrink-0 text-xs text-muted-foreground">{former ? "Former" : current.project}</span>
      </div>
    </article>
  );
}

function ArtworkPage() {
  const [scope, setScope] = useState<"all" | "current" | "former">("all");
  const [query, setQuery] = useState("");
  const [lightbox, setLightbox] = useState<{ items: FullArtworkItem[]; idx: number } | null>(null);
  const [liveItems, setLiveItems] = useState<FullArtworkItem[]>([]);

  useEffect(() => {
    let active = true;
    getLiveDriveArtwork()
      .then((res) => {
        if (active && res?.items?.length) setLiveItems(res.items);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") {
        setLightbox((lb) => (lb ? { ...lb, idx: (lb.idx - 1 + lb.items.length) % lb.items.length } : null));
      }
      if (e.key === "ArrowRight") {
        setLightbox((lb) => (lb ? { ...lb, idx: (lb.idx + 1) % lb.items.length } : null));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const allArtworks = useMemo(() => {
    const seen = new Set<string>();
    const combined: FullArtworkItem[] = [];
    for (const item of [...liveItems, ...DRIVE_CHARACTER_SHEETS, ...FULL_ARTWORK_ARCHIVE]) {
      if (item.artist.toLowerCase() === "waste") continue;
      const key = item.src.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      combined.push(item);
    }
    return combined;
  }, [liveItems]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allArtworks.filter((a) => {
      if (scope === "current" && a.former) return false;
      if (scope === "former" && !a.former) return false;
      if (q && !`${a.title} ${a.artist} ${a.project}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [allArtworks, scope, query]);

  // Group into individual artist carousels (and separate Character Sheets by game)
  const grouped = useMemo(() => {
    const map = new Map<string, { artistName: string; former: boolean; items: FullArtworkItem[] }>();
    for (const item of filtered) {
      const isCharSheet = ["StarCity", "The Outbreak", "Savior", "Universal"].includes(item.project) && item.artist === "Stargame Studio";
      const key = isCharSheet ? `${item.project} Characters` : item.artist;
      const existing = map.get(key);
      if (existing) {
        existing.items.push(item);
      } else {
        map.set(key, { artistName: key, former: Boolean(item.former), items: [item] });
      }
    }
    const groups = Array.from(map.values());
    groups.sort((a, b) => Number(a.former) - Number(b.former) || b.items.length - a.items.length);
    return groups;
  }, [filtered]);

  const currentGroups = grouped.filter((g) => !g.former);
  const formerGroups = grouped.filter((g) => g.former);
  const activeLbItem = lightbox ? lightbox.items[lightbox.idx] : null;

  return (
    <Shell>
      <div className="max-w-2xl text-left">
        <h1 className="sg-display text-3xl text-primary sm:text-5xl">Artwork</h1>
        <p className="mt-4 text-sm text-muted-foreground sm:text-base">
          Every piece here is 100% human-made by our artists—never AI-generated. Use the left and right arrows on each artist&apos;s card to flip through all {allArtworks.length} works.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["all", `All (${allArtworks.length})`],
              ["current", `Current Artists (${allArtworks.filter((a) => !a.former).length})`],
              ["former", `Former Artists (${allArtworks.filter((a) => a.former).length})`],
            ] as const
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setScope(k)}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                scope === k
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:border-primary hover:text-foreground"
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search artist, character, or game..."
            aria-label="Search artwork"
            className="w-full rounded-lg border border-border bg-card py-2 pl-10 pr-4 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {currentGroups.length > 0 && (
        <section className="mt-8">
          <h2 className="sg-display text-2xl text-primary text-left">Current Artists &amp; Characters</h2>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {currentGroups.map((g) => (
              <ArtistCarouselCard
                key={g.artistName}
                artistName={g.artistName}
                items={g.items}
                former={false}
                onOpen={(_, items, idx) => setLightbox({ items, idx })}
              />
            ))}
          </div>
        </section>
      )}

      {formerGroups.length > 0 && (
        <section className="mt-12">
          <h2 className="sg-display text-2xl text-primary text-left">Former Artists</h2>
          <p className="mt-2 max-w-2xl text-xs text-muted-foreground text-left">Former artists are credited for their past studio work. If you worked with us before and want a credit updated, a piece removed, or to check an owed payout, email <a href="mailto:stargamestudioofficial@gmail.com" className="text-primary underline">stargamestudioofficial@gmail.com</a>.</p>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {formerGroups.map((g) => (
              <ArtistCarouselCard
                key={g.artistName}
                artistName={g.artistName}
                items={g.items}
                former={true}
                onOpen={(_, items, idx) => setLightbox({ items, idx })}
              />
            ))}
          </div>
        </section>
      )}

      {lightbox && activeLbItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeLbItem.title}
          onClick={() => setLightbox(null)}
        >
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="text-left">
                <h3 className="font-bold text-foreground">{activeLbItem.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {activeLbItem.artist} · {activeLbItem.project} ({lightbox.idx + 1} / {lightbox.items.length})
                </p>
              </div>
              <button type="button" onClick={() => setLightbox(null)} className="rounded-lg p-2 text-muted-foreground hover:bg-background hover:text-foreground" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex max-h-[70vh] items-center justify-center bg-background p-4">
              {lightbox.items.length > 1 && (
                <button
                  type="button"
                  onClick={() => setLightbox({ ...lightbox, idx: (lightbox.idx - 1 + lightbox.items.length) % lightbox.items.length })}
                  aria-label="Previous"
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/75 p-3 text-white hover:bg-primary hover:text-primary-foreground"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}
              <img src={activeLbItem.src} alt={activeLbItem.alt} referrerPolicy="no-referrer" className="mx-auto max-h-[62vh] w-auto rounded-lg object-contain" />
              {lightbox.items.length > 1 && (
                <button
                  type="button"
                  onClick={() => setLightbox({ ...lightbox, idx: (lightbox.idx + 1) % lightbox.items.length })}
                  aria-label="Next"
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/75 p-3 text-white hover:bg-primary hover:text-primary-foreground"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-border px-6 py-4">
              <p className="text-xs text-muted-foreground">100% human-made art · No AI art</p>
              <Link to="/commission" className="rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground">
                Request a commission
              </Link>
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}
