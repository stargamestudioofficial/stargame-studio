import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, MessageSquare } from "lucide-react";
import { Shell } from "@/components/sg/Shell";
import { STUDIO, breadcrumbLd, pageHead } from "@/content/site";

export const Route = createFileRoute("/roles")({
  head: () =>
    pageHead({
      metaTitle: "Agency Roles, Team & How Pay Works | Stargame Studio (SG Studio)",
      description:
        "Join Stargame Studio as a designer, Roblox/Godot developer, animator, moderator, marketer, partner, or sponsor. Learn what every role does, how agency pay works, and how to apply online.",
      path: "/roles",
      jsonLd: [
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Roles & Careers", path: "/roles" },
        ]),
      ],
    }),
  component: RolesPage,
});

interface RoleItem {
  title: string;
  status: "Active" | "Recruiting" | "Priority" | "Open";
  what: string;
  why: string;
}

const ROLE_GROUPS: Array<{ heading: string; roles: RoleItem[] }> = [
  {
    heading: "Leadership & Management",
    roles: [
      { title: "Founder / CEO", status: "Active", what: "Leads overall studio vision, agency partnerships, client direction, and final approvals (Lionel — Trinidad & Tobago).", why: "Keeps every department aligned toward long-term studio growth." },
      { title: "Co-Founders / Board of Directors", status: "Active", what: "Co-manages studio operations, technical direction, quota oversight, and strategic decisions (Damian / niamaru87 — Netherlands, Charlie / peachu.dev — Poland).", why: "Provides international leadership across time zones so the studio runs smoothly 24/7." },
      { title: "Senior Staff (Every Department)", status: "Recruiting", what: "Experienced leads in design, development, moderation, and media who mentor new members and review work before delivery.", why: "Protects studio quality as we take on more clients and larger games." },
      { title: "Project Manager / Producer", status: "Recruiting", what: "Tracks task deadlines, coordinates client briefs, and keeps designers and developers on schedule.", why: "Ensures every commission and game update ships on time without bottlenecks." },
    ],
  },
  {
    heading: "Trust, Safety, Community & Finance",
    roles: [
      { title: "Scam Investigator Staff", status: "Recruiting", what: "Checks client and partner legitimacy, investigates impersonation or fraud reports, and protects members.", why: "Keeps our agency, artists, and customers safe from chargebacks and scams." },
      { title: "Middleman", status: "Recruiting", what: "Acts as a neutral, verified bridge for commissions, collaborations, and high-value trades.", why: "Builds trust so both clients and creators know their work and payment are protected." },
      { title: "Public Relations (PR) Officer", status: "Recruiting", what: "Handles studio announcements, brand outreach, press relations, and public communications.", why: "Represents Stargame Studio professionally to schools, businesses, and partner brands." },
      { title: "Community Manager", status: "Recruiting", what: "Runs events, welcomes newcomers, and keeps our Discord, WhatsApp, and website feed active and friendly.", why: "Turns casual visitors into loyal players, fans, and repeat clients." },
      { title: "Finance Staff", status: "Recruiting", what: "Tracks invoices, deposits, artist task payouts, Robux/USD/EUR/TTD balances, and studio budgets.", why: "Ensures every team member is paid accurately and transparently." },
    ],
  },
  {
    heading: "Design & Animation Department",
    roles: [
      { title: "Designers (Graphic, 2D Art, Branding & Print)", status: "Recruiting", what: "Hand-draws flyers, 5K/K-run medals, banners, logos, thumbnails, circular badges/pins, character sheets, comics, emojis, app icons, and food/contest graphics (100% man-made, zero AI art).", why: "Powers our affordable agency services for businesses, schools, and creators worldwide." },
      { title: "2D Animator", status: "Priority", what: "Creates hand-drawn 2D project trailers, character shorts, and cutscenes.", why: "Brings StarCity, The Outbreak, Savior, and Starry Simulator to life visually." },
    ],
  },
  {
    heading: "Game & Software Development (Roblox & PC / Godot)",
    roles: [
      { title: "Scripters / Programmers (Roblox Luau & Godot GDScript/C#)", status: "Recruiting", what: "Codes gameplay mechanics, UI systems, data saving, Discord bots, and web tools.", why: "Turns our art and game concepts into smooth, playable experiences." },
      { title: "3D Modelers & Character Modelers", status: "Recruiting", what: "Creates 3D assets, props, Roblox UGC accessories, and custom rigged characters in Blender.", why: "Expands our Roblox UGC catalog and builds original characters for our games." },
      { title: "3D Animators & Riggers", status: "Recruiting", what: "Rigs characters and animates movement, combat, emotes, and in-game cutscenes.", why: "Makes gameplay feel responsive, expressive, and polished." },
      { title: "Builders & Map / Environment Designers", status: "Recruiting", what: "Constructs worlds, lobbies, lighting, and playable levels across Roblox and PC engines.", why: "Gives every game world its own recognizable atmosphere." },
      { title: "UI / UX Designers", status: "Recruiting", what: "Designs clean HUDs, shops, inventory menus, and responsive web interfaces.", why: "Makes our games and website easy to navigate on phone, tablet, and PC." },
      { title: "VFX Artists", status: "Recruiting", what: "Builds particle effects, abilities, lighting bursts, and combat feedback.", why: "Adds visual punch to gameplay moments and trailers." },
      { title: "SFX Designers & Music Composers", status: "Recruiting", what: "Produces original sound effects, ambient audio, and game soundtracks.", why: "Gives our games and trailers original audio without copyright risk." },
      { title: "Quality Assurance (QA) Testers", status: "Recruiting", what: "Playtests games and web updates across devices to find bugs, glitches, and balance issues.", why: "Catches problems before players or clients ever see them." },
      { title: "Writers & Game Designers", status: "Recruiting", what: "Develops character lore, quest dialogue, and core game balance systems.", why: "Keeps our multi-game universe cohesive and memorable." },
    ],
  },
  {
    heading: "Growth, Content & Partnerships",
    roles: [
      { title: "Social Media Content Creator", status: "Recruiting", what: "Creates TikToks, Reels, YouTube Shorts, speed-draws, and devlogs.", why: "Grows Stargame Studio's audience across every major platform." },
      { title: "Social Media Marketer", status: "Recruiting", what: "Plans campaigns, posting schedules, SEO/hashtags, and local & international business outreach.", why: "Connects our affordable human-made design services with businesses tired of cheap AI banners." },
      { title: "Investor", status: "Open", what: "Provides funding to accelerate game releases, UGC drops, dropship merch, and agency scale.", why: "Helps us expand faster while keeping client prices accessible." },
      { title: "Collaborator / Partner", status: "Open", what: "Studios, creators, schools, event organizers, and brands teaming up on joint projects.", why: "Creates shared audiences and bigger opportunities for everyone involved." },
      { title: "Sponsor", status: "Open", what: "Brands sponsoring studio events, 5K/community runs, contests, or game trailers.", why: "Supports community events while putting partner brands in front of our global audience." },
    ],
  },
];

function RolesPage() {
  return (
    <Shell>
      <div className="max-w-3xl text-left">
        <h1 className="sg-display text-3xl text-primary sm:text-5xl">Agency Roles &amp; How Pay Works</h1>
        <p className="mt-4 text-sm text-muted-foreground sm:text-base">
          Stargame Studio runs like an online creative and game agency—connecting human artists, developers, and staff worldwide with clients and original game projects.
        </p>
      </div>

      {/* How Agency Pay Works (Now & Future) */}
      <section className="mt-8 grid gap-4 sm:grid-cols-2 text-left">
        <div className="rounded-xl border border-primary/50 bg-card p-6 space-y-2">
          <h2 className="sg-display text-xl text-primary">How Team Pay Works Now</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li><strong>Per-Task Payouts:</strong> Completed design tasks start at a <strong>US$5 base rate per task</strong> (or equivalent in <strong>Robux</strong>, <strong>PayPal/Cash</strong>, or agreed alternative payment).</li>
            <li><strong>Transparent Tracking:</strong> Every artist&apos;s completed tasks, ongoing tasks (with estimated pay), paid-off amounts, and remaining balance are tracked live.</li>
            <li><strong>Fair Accountability:</strong> Cancelled tasks deduct <strong>US$0.50</strong> per cancelled task. If a member resigns, any unpaid completed work stays logged as <strong>Owed Payment</strong>.</li>
          </ul>
        </div>
        <div className="rounded-xl border border-border bg-card p-6 space-y-2">
          <h2 className="sg-display text-xl text-primary">Client Pricing &amp; Future Roadmap</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li><strong>Budget-Flexible Worldwide:</strong> Standard single designs are <strong>US$10 (800 Robux)</strong> or <strong>US$5 (400 Robux)</strong> for 6+ bulk orders—and we adjust bundles to fit local vendors, schools, churches, or global companies regardless of country.</li>
            <li><strong>Payment Methods:</strong> USD, EUR (€), TTD (TT$), PHP (₱), and Robux (50% deposit upfront on custom commercial projects).</li>
            <li><strong>Coming Next:</strong> Direct on-site card checkout, automated team payout dashboards, revenue-share splits on games/UGCs/Discord bots, and our dropship clothing store.</li>
          </ul>
        </div>
      </section>

      {/* All Roles */}
      <div className="mt-8 space-y-8 text-left">
        {ROLE_GROUPS.map((group) => (
          <section key={group.heading}>
            <h2 className="sg-display text-2xl text-primary">{group.heading}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {group.roles.map((r) => (
                <div key={r.title} className="rounded-xl border border-border bg-card p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-bold text-foreground">{r.title}</h3>
                    <span className="shrink-0 rounded-lg bg-primary/15 px-2.5 py-1 text-xs font-bold text-primary">
                      {r.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-foreground/90">{r.what}</p>
                  <p className="mt-2 text-xs text-muted-foreground"><strong>Why we need this role:</strong> {r.why}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* How to Apply */}
      <section className="mt-10 rounded-2xl border border-primary/60 bg-card p-6 text-left">
        <h2 className="sg-display text-2xl text-primary">How to Apply (100% Online)</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Join our Discord server and message anyone with the <strong>Founder</strong> role, or email your portfolio/experience to <strong>{STUDIO.email}</strong>. Because we operate fully online across countries, please make sure you have <strong>Discord or WhatsApp</strong> ready for ongoing team contact.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <a
            href={STUDIO.discordInvite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:opacity-90"
          >
            <MessageSquare className="h-4 w-4" /> Join Discord &amp; Contact a Founder
          </a>
          <a
            href={`mailto:${STUDIO.email}?subject=Role%20Application%20%E2%80%94%20Stargame%20Studio`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary hover:underline"
          >
            <Mail className="h-4 w-4" /> Email {STUDIO.email}
          </a>
          <Link to="/commission" className="text-sm font-semibold text-muted-foreground hover:text-primary hover:underline">
            Request a client quote →
          </Link>
        </div>
      </section>
    </Shell>
  );
}
