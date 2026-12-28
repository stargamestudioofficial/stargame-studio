import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, Heart, ShieldCheck, Sparkles, Terminal } from "lucide-react";
import { Shell } from "@/components/sg/Shell";
import { STUDIO, breadcrumbLd, pageHead } from "@/content/site";

export const Route = createFileRoute("/bots")({
  head: () =>
    pageHead({
      metaTitle: "Discord Bots & Dashboard | Stargame Studio (SG Studio)",
      description:
        "Stargame Studio's 10-bot Discord & Roblox ecosystem: Auto-Moderation, Tickets, Roblox Verification, Staff Quotas & DMs, Applications, Rules Gatekeeper, and Social Alerts.",
      path: "/bots",
      jsonLd: [
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Discord Bots", path: "/bots" },
        ]),
      ],
    }),
  component: BotsPage,
});

const FREE_BOTS = [
  {
    name: "SG Guard",
    tag: "Free Tier",
    desc: "Automatic moderation built to stop raiders, alt accounts, heavy spam, NSFW/illegal content, and verified malicious links.",
    commands: ["/automod", "/antiraid", "/ban", "/lockdown"],
  },
  {
    name: "SG Tickets",
    tag: "Free Tier",
    desc: "Clean ticket channels for client commissions, support, and staff reports with automatic transcripts.",
    commands: ["/ticket-panel", "/close", "/claim"],
  },
  {
    name: "SG BloxVerify",
    tag: "Free Tier",
    desc: "Links Roblox accounts to Discord profiles (Bloxlink-style) and syncs group roles automatically.",
    commands: ["/verify", "/update-roles", "/whois"],
  },
  {
    name: "SG Quota & DM",
    tag: "Free Tier",
    desc: "Tracks staff quotas (start/end dates, task counts, pass/fail) and sends custom DMs, embeds, or automated Board of Directors quota reminders.",
    commands: ["/quota", "/message", "/quota-warn"],
  },
  {
    name: "SG Apply",
    tag: "Free Tier",
    desc: "Interactive in-Discord application system for designers, developers, animators, and moderators.",
    commands: ["/apply", "/review-app", "/accept"],
  },
  {
    name: "SG Gatekeeper",
    tag: "Free Tier",
    desc: "Secure server verification & rules onboarding, new members read and acknowledge rules before unlocking channels.",
    commands: ["/setup-rules", "/verify-panel"],
  },
];

const PREMIUM_BOTS = [
  {
    name: "SG Social Ping",
    tag: "Premium Tier",
    desc: "Pingcord-style instant alerts whenever your studio or creators post on YouTube, TikTok, Instagram, X, or Roblox.",
    commands: ["/ping-add", "/ping-test", "/ping-list"],
  },
  {
    name: "4 More Premium Bots (In Development)",
    tag: "Coming Soon",
    desc: "Advanced analytics, custom economy/UGC drop trackers, automated commission invoicing, and multi-server sync.",
    commands: ["Roadmap 2026–2027"],
  },
];

function BotsPage() {
  return (
    <Shell>
      <div className="max-w-3xl text-left">
        <h1 className="sg-display text-3xl text-primary sm:text-5xl">Discord Bots</h1>
        <p className="mt-4 text-sm text-muted-foreground sm:text-base">
          Stargame Studio&apos;s own Discord &amp; Roblox bot suite, built to manage moderation, tickets, Roblox verification, staff quotas, and social alerts from one dashboard.
        </p>
      </div>

      <section className="mt-8 text-left">
        <h2 className="sg-display text-2xl text-primary">Core Free-Tier Bots (6 Bots)</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FREE_BOTS.map((b) => (
            <div key={b.name} className="flex flex-col rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-base font-bold text-foreground">
                  <Bot className="h-4 w-4 text-primary" /> {b.name}
                </h3>
                <span className="rounded-lg bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                  {b.tag}
                </span>
              </div>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{b.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {b.commands.map((c) => (
                  <code key={c} className="rounded bg-background px-2 py-0.5 text-xs text-primary">
                    {c}
                  </code>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 text-left">
        <h2 className="sg-display text-2xl text-primary">Premium Tier Bots</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {PREMIUM_BOTS.map((b) => (
            <div key={b.name} className="rounded-xl border border-primary/40 bg-card p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-base font-bold text-foreground">
                  <Sparkles className="h-4 w-4 text-primary" /> {b.name}
                </h3>
                <span className="rounded-lg bg-primary/15 px-2.5 py-0.5 text-xs font-bold text-primary">
                  {b.tag}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {b.commands.map((c) => (
                  <code key={c} className="rounded bg-background px-2 py-0.5 text-xs text-primary">
                    {c}
                  </code>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Support / Donate in Robux or Cash */}
      <section className="mt-10 rounded-2xl border border-border bg-card p-6 text-left">
        <div className="flex items-center gap-2 text-primary">
          <Heart className="h-5 w-5" />
          <h2 className="sg-display text-xl">Support Bot Hosting (Robux or Cash)</h2>
        </div>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          Want early access to our Discord bots for your own server, or want to support 24/7 bot hosting with Robux or cash? Join our Discord server or request a custom bot setup.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <a
            href={STUDIO.discordInvite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:opacity-90"
          >
            <Terminal className="h-4 w-4" /> Join Discord for Bot Access
          </a>
          <Link to="/commission" className="text-sm font-semibold text-foreground hover:text-primary hover:underline">
            Request a custom bot →
          </Link>
          <a
            href={STUDIO.robloxUgcUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary hover:underline"
          >
            <ShieldCheck className="h-4 w-4" /> Support via Roblox UGCs
          </a>
        </div>
      </section>
    </Shell>
  );
}
