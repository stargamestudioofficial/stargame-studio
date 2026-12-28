import { createFileRoute, Link } from "@tanstack/react-router";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import {
  AtSign,
  Bell,
  BellOff,
  Bold,
  CalendarClock,
  ImagePlus,
  Italic,
  Link2,
  Megaphone,
  Pin,
  Send,
  SmilePlus,
  Trash2,
  Video,
  X,
} from "lucide-react";
import { Shell } from "@/components/sg/Shell";
import { SG_EMOJIS, STUDIO_ASSETS, breadcrumbLd, pageHead } from "@/content/site";
import { useAuth, type Announcement } from "@/lib/auth";

export const Route = createFileRoute("/announcements")({
  head: () =>
    pageHead({
      metaTitle: "Official Announcements & Updates | Stargame Studio",
      description:
        "Official Stargame Studio (SG) announcements, game drops, commission openings, and community news. Turn on browser notifications to hear when we post real updates.",
      path: "/announcements",
      image: STUDIO_ASSETS.mainBanner.src,
      jsonLd: [
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Announcements", path: "/announcements" },
        ]),
      ],
    }),
  component: AnnouncementsPage,
});

const NOTIFY_KEY = "sg_ann_notify_v1";
const GUEST_REACTOR_KEY = "sg_guest_reactor_v1";

function getOrCreateGuestReactorId(): string {
  if (typeof window === "undefined") return "guest";
  try {
    const existing = window.localStorage.getItem(GUEST_REACTOR_KEY);
    if (existing) return existing;
    const created = `guest-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(GUEST_REACTOR_KEY, created);
    return created;
  } catch {
    return "guest";
  }
}

function stripMarkdown(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .trim();
}

function renderInlineFormatting(line: string, keyPrefix: string) {
  // Tokenize links, bold, italic, and @mentions safely without dangerouslySetInnerHTML
  const tokenRegex = /(\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]+\)|\*\*[^*]+\*\*|\*[^*]+\*|@[a-zA-Z0-9_.-]+)/g;
  const parts = line.split(tokenRegex);
  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (part.startsWith("[") && part.includes("](") && part.endsWith(")")) {
      const splitIdx = part.indexOf("](");
      const label = part.slice(1, splitIdx);
      const url = part.slice(splitIdx + 2, -1);
      const isExternal = url.startsWith("http");
      return (
        <a
          key={key}
          href={url}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="font-semibold text-primary underline underline-offset-2 hover:opacity-85"
        >
          {label}
        </a>
      );
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={key} className="font-bold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={key} className="italic text-foreground/95">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith("@") && part.length > 1) {
      return (
        <span
          key={key}
          className="inline-block rounded bg-[#5865F2]/25 px-1.5 py-0.5 text-xs font-semibold text-[#b9c1ff]"
        >
          {part}
        </span>
      );
    }
    return <Fragment key={key}>{part}</Fragment>;
  });
}

function RichAnnouncementBody({ body }: { body: string }) {
  const lines = body.split("\n");
  return (
    <div className="space-y-2 text-sm leading-relaxed text-muted-foreground">
      {lines.map((line, i) =>
        line.trim() === "" ? (
          <div key={i} className="h-1" />
        ) : (
          <p key={i}>{renderInlineFormatting(line, `line-${i}`)}</p>
        ),
      )}
    </div>
  );
}

function AnnouncementsPage() {
  const {
    user,
    users,
    announcements,
    createAnnouncement,
    deleteAnnouncement,
    togglePinAnnouncement,
    toggleAnnouncementReaction,
    markAnnouncementNotified,
  } = useAuth();

  const [now, setNow] = useState(() => Date.now());
  const [notifyEnabled, setNotifyEnabled] = useState(false);
  const [notifyStatus, setNotifyStatus] = useState("");
  const [actorId, setActorId] = useState("guest");

  // Composer state
  const canPost = Boolean(user?.isAdmin || user?.canPostAnnouncements);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [scheduledFor, setScheduledFor] = useState("");
  const [pinned, setPinned] = useState(false);
  const [mediaType, setMediaType] = useState<"image" | "video" | undefined>(undefined);
  const [mediaUrl, setMediaUrl] = useState<string | undefined>(undefined);
  const [mentionOpen, setMentionOpen] = useState(false);
  const [openPickerId, setOpenPickerId] = useState<string | null>(null);
  const [postMsg, setPostMsg] = useState("");
  const bodyRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    setActorId(user?.id || getOrCreateGuestReactorId());
  }, [user]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      setNotifyEnabled(window.localStorage.getItem(NOTIFY_KEY) === "on");
    } catch {
      setNotifyEnabled(false);
    }
  }, []);

  // Refresh clock every 15s so scheduled posts auto-publish and trigger notifications
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 15000);
    return () => window.clearInterval(id);
  }, []);

  // Trigger browser notifications when enabled and an announcement becomes live
  useEffect(() => {
    if (!notifyEnabled || typeof window === "undefined" || !("Notification" in window)) return;
    if (Notification.permission !== "granted") return;

    for (const a of announcements) {
      const isDue = !a.scheduledFor || new Date(a.scheduledFor).getTime() <= now;
      if (isDue && !a.notified) {
        try {
          new Notification(`Stargame Studio: ${a.title}`, {
            body: stripMarkdown(a.body).slice(0, 140),
            icon: STUDIO_ASSETS.logo.src,
          });
        } catch {
          // Ignore browser notification errors in restricted contexts
        }
        markAnnouncementNotified(a.id);
      }
    }
  }, [announcements, notifyEnabled, now, markAnnouncementNotified]);

  async function toggleBrowserNotifications() {
    setNotifyStatus("");
    if (typeof window === "undefined" || !("Notification" in window)) {
      setNotifyStatus("Browser notifications are not supported in this browser.");
      return;
    }
    if (notifyEnabled) {
      setNotifyEnabled(false);
      window.localStorage.setItem(NOTIFY_KEY, "off");
      setNotifyStatus("Browser notifications turned off.");
      return;
    }
    if (Notification.permission === "denied") {
      setNotifyStatus("Notifications are blocked in your browser site settings. Allow notifications for this site to enable alerts.");
      return;
    }
    const perm = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
    if (perm === "granted") {
      setNotifyEnabled(true);
      window.localStorage.setItem(NOTIFY_KEY, "on");
      setNotifyStatus("Browser notifications enabled! You will be notified when new announcements go live.");
    } else {
      setNotifyStatus("Permission was not granted for browser notifications.");
    }
  }

  function wrapSelection(prefix: string, suffix: string, fallbackText: string) {
    const el = bodyRef.current;
    if (!el) {
      setBody((prev) => `${prev}${prefix}${fallbackText}${suffix}`);
      return;
    }
    const start = el.selectionStart ?? body.length;
    const end = el.selectionEnd ?? body.length;
    const selected = body.slice(start, end) || fallbackText;
    const next = body.slice(0, start) + prefix + selected + suffix + body.slice(end);
    setBody(next);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + prefix.length, start + prefix.length + selected.length);
    }, 0);
  }

  function insertLink() {
    const url = window.prompt("Enter link URL (https://... or /path):", "https://");
    if (!url || !(/^(https?:\/\/|\/)/.test(url.trim()))) return;
    wrapSelection("[", `](${url.trim()})`, "link text");
  }

  function insertMention(handle: string) {
    setBody((prev) => (prev && !prev.endsWith(" ") && !prev.endsWith("\n") ? `${prev} @${handle} ` : `${prev}@${handle} `));
    setMentionOpen(false);
  }

  function onMediaUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type.startsWith("video/")) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setMediaType("video");
          setMediaUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setMediaType("image");
          setMediaUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  }

  function onPublish(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    const scheduledIso = scheduledFor ? new Date(scheduledFor).toISOString() : undefined;
    const created = createAnnouncement({
      title,
      body,
      mediaType,
      mediaUrl,
      scheduledFor: scheduledIso,
      pinned,
    });
    if (!created) return;

    const isFuture = scheduledIso && new Date(scheduledIso).getTime() > Date.now();
    setPostMsg(isFuture ? `Scheduled for ${new Date(scheduledIso).toLocaleString()}!` : "Announcement published!");
    setTitle("");
    setBody("");
    setScheduledFor("");
    setPinned(false);
    setMediaType(undefined);
    setMediaUrl(undefined);
    setTimeout(() => setPostMsg(""), 4000);
  }

  const { liveAnnouncements, scheduledAnnouncements } = useMemo(() => {
    const live: Announcement[] = [];
    const scheduled: Announcement[] = [];
    for (const a of announcements) {
      const dueAt = a.scheduledFor ? new Date(a.scheduledFor).getTime() : 0;
      if (dueAt > now) scheduled.push(a);
      else live.push(a);
    }
    live.sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
    scheduled.sort((a, b) => new Date(a.scheduledFor!).getTime() - new Date(b.scheduledFor!).getTime());
    return { liveAnnouncements: live, scheduledAnnouncements: scheduled };
  }, [announcements, now]);

  return (
    <Shell>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl text-left">
          <div className="flex items-center gap-2 text-primary">
            <Megaphone className="h-5 w-5" />
            <h1 className="sg-display text-3xl sm:text-4xl">Official Announcements</h1>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Studio news, game updates, commission openings, and team calls from Stargame Studio.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleBrowserNotifications}
          className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-bold transition-colors ${
            notifyEnabled
              ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
              : "border-primary/60 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground"
          }`}
        >
          {notifyEnabled ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
          {notifyEnabled ? "Browser Notifications: ON" : "Turn On Browser Notifications"}
        </button>
      </div>

      {notifyStatus && (
        <p className="mt-3 rounded-lg border border-primary/30 bg-primary/10 px-4 py-2 text-xs text-primary">
          {notifyStatus}
        </p>
      )}

      {!user && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card/70 px-4 py-3 text-xs text-muted-foreground">
          <span>
            You&apos;re browsing as a guest. Turn on browser notifications above to stay updated.
          </span>
          <Link to="/auth" className="font-bold text-primary hover:underline">
            Sign in for staff tools →
          </Link>
        </div>
      )}

      {/* Discord-style Composer for Admin & Authorized Staff */}
      {canPost && (
        <form onSubmit={onPublish} className="mt-6 rounded-2xl border border-primary/40 bg-card p-5 text-left shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="sg-display text-lg text-primary">Post Official Announcement</h2>
            <span className="text-xs text-muted-foreground">
              Posting as <strong className="text-foreground">{user?.name}</strong> (@{user?.handle})
            </span>
          </div>

          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Announcement title..."
            className="mt-3 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm font-bold text-foreground placeholder:font-normal placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />

          {/* Formatting Toolbar */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded-t-lg border border-b-0 border-border bg-background/70 px-2.5 py-1.5">
            <button
              type="button"
              onClick={() => wrapSelection("**", "**", "bold text")}
              className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold text-foreground hover:bg-card"
              title="Bold (**text**)"
            >
              <Bold className="h-3.5 w-3.5" /> Bold
            </button>
            <button
              type="button"
              onClick={() => wrapSelection("*", "*", "italic text")}
              className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold text-foreground hover:bg-card"
              title="Italic (*text*)"
            >
              <Italic className="h-3.5 w-3.5" /> Italic
            </button>
            <button
              type="button"
              onClick={insertLink}
              className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold text-foreground hover:bg-card"
              title="Insert Link"
            >
              <Link2 className="h-3.5 w-3.5" /> Link
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setMentionOpen((o) => !o)}
                className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold text-foreground hover:bg-card"
                title="Mention a member (@handle)"
              >
                <AtSign className="h-3.5 w-3.5" /> @Mention
              </button>
              {mentionOpen && (
                <div className="absolute left-0 top-full z-20 mt-1 max-h-48 w-56 overflow-y-auto rounded-lg border border-border bg-card p-1 shadow-xl">
                  {users.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => insertMention(m.handle)}
                      className="flex w-full items-center gap-2 rounded px-2.5 py-1.5 text-left text-xs hover:bg-primary/15"
                    >
                      <img src={m.avatar} alt={m.name} className="h-5 w-5 rounded-full object-cover" />
                      <span className="truncate font-semibold text-foreground">{m.name}</span>
                      <span className="ml-auto text-[11px] text-muted-foreground">@{m.handle}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <textarea
            ref={bodyRef}
            required
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your announcement... Use **bold**, *italic*, [links](https://...), and @mentions."
            className="w-full rounded-b-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />

          {mediaUrl && (
            <div className="relative mt-3 overflow-hidden rounded-xl border border-border bg-black/50">
              <button
                type="button"
                onClick={() => {
                  setMediaType(undefined);
                  setMediaUrl(undefined);
                }}
                className="absolute right-2 top-2 z-10 rounded-full bg-black/75 p-1 text-white hover:bg-destructive"
                aria-label="Remove attachment"
              >
                <X className="h-4 w-4" />
              </button>
              {mediaType === "video" ? (
                <video src={mediaUrl} controls className="max-h-72 w-full" />
              ) : (
                <img src={mediaUrl} alt="Announcement attachment preview" className="max-h-72 w-full object-contain" />
              )}
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary">
                <ImagePlus className="h-3.5 w-3.5 text-primary" /> Image / Video
                <input type="file" accept="image/*,video/*" onChange={onMediaUpload} className="hidden" />
              </label>

              <label className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground">
                <CalendarClock className="h-3.5 w-3.5 text-primary" />
                <span>Schedule:</span>
                <input
                  type="datetime-local"
                  value={scheduledFor}
                  onChange={(e) => setScheduledFor(e.target.value)}
                  className="bg-transparent text-xs text-foreground focus:outline-none"
                />
              </label>

              {user?.isAdmin && (
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground">
                  <input
                    type="checkbox"
                    checked={pinned}
                    onChange={(e) => setPinned(e.target.checked)}
                    className="h-3.5 w-3.5 accent-primary"
                  />
                  <Pin className="h-3.5 w-3.5 text-primary" /> Pin
                </label>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-xs font-bold text-primary-foreground hover:opacity-90"
            >
              <Send className="h-3.5 w-3.5" />
              {scheduledFor ? "Schedule Announcement" : "Publish Announcement"}
            </button>
          </div>

          {postMsg && <p className="mt-2 text-xs font-semibold text-emerald-400">{postMsg}</p>}
        </form>
      )}

      {/* Scheduled Queue (Admin / Authorized Staff Only) */}
      {canPost && scheduledAnnouncements.length > 0 && (
        <section className="mt-8 text-left">
          <h2 className="flex items-center gap-2 text-sm font-bold text-amber-300">
            <CalendarClock className="h-4 w-4" /> Scheduled Queue ({scheduledAnnouncements.length})
          </h2>
          <div className="mt-3 space-y-3">
            {scheduledAnnouncements.map((a) => (
              <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-400/40 bg-amber-500/10 p-4">
                <div>
                  <p className="text-sm font-bold text-foreground">{a.title}</p>
                  <p className="text-xs text-amber-200">
                    Scheduled for {new Date(a.scheduledFor!).toLocaleString()} · by @{a.authorHandle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteAnnouncement(a.id)}
                  className="inline-flex items-center gap-1 rounded-md border border-destructive/40 px-2.5 py-1 text-xs font-semibold text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Cancel
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Live Announcements Feed */}
      <section className="mt-8 space-y-5 text-left">
        {liveAnnouncements.map((a) => {
          const canManage = Boolean(user?.isAdmin || (user && user.id === a.authorId));
          return (
            <article
              key={a.id}
              className={`rounded-2xl border bg-card p-5 sm:p-6 ${
                a.pinned ? "border-primary/60 shadow-[0_0_24px_-12px_rgba(250,204,21,0.45)]" : "border-border"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={a.authorAvatar}
                    alt={a.authorName}
                    className="h-11 w-11 rounded-full border border-primary/50 object-cover"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-foreground">{a.authorName}</span>
                      {a.authorOfficial && (
                        <span className="inline-flex items-center gap-1 rounded bg-primary/20 px-1.5 py-0.5 text-[11px] font-bold text-primary">
                          Official SG
                        </span>
                      )}
                      {a.authorRole && (
                        <span className="rounded border border-border px-1.5 py-0.5 text-[11px] text-muted-foreground">
                          {a.authorRole}
                        </span>
                      )}
                      {a.pinned && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-primary">
                          <Pin className="h-3 w-3" /> Pinned
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      @{a.authorHandle} · {new Date(a.scheduledFor || a.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                {canManage && (
                  <div className="flex items-center gap-1.5">
                    {user?.isAdmin && (
                      <button
                        type="button"
                        onClick={() => togglePinAnnouncement(a.id)}
                        className="rounded-md border border-border px-2.5 py-1 text-xs font-semibold text-muted-foreground hover:border-primary hover:text-primary"
                      >
                        {a.pinned ? "Unpin" : "Pin"}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteAnnouncement(a.id)}
                      className="rounded-md border border-border p-1.5 text-muted-foreground hover:border-destructive hover:text-destructive"
                      aria-label="Delete announcement"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <h2 className="sg-display mt-4 text-xl text-foreground sm:text-2xl">{a.title}</h2>
              <div className="mt-2">
                <RichAnnouncementBody body={a.body} />
              </div>

              {a.mediaUrl && (
                <div className="mt-4 overflow-hidden rounded-xl border border-border bg-black/40">
                  {a.mediaType === "video" ? (
                    <video src={a.mediaUrl} controls playsInline className="max-h-96 w-full" />
                  ) : (
                    <img src={a.mediaUrl} alt={a.title} className="max-h-96 w-full object-contain" loading="lazy" />
                  )}
                </div>
              )}

              </article>
          );
        })}
      </section>
    </Shell>
  );
}
