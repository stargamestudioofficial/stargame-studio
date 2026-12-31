import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/sg/Shell";
import { STUDIO, pageHead } from "@/content/site";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/team")({
  head: () =>
    pageHead({
      metaTitle: "Meet the Team | Stargame Studio (SG Studio)",
      description:
        "Meet the independent international team behind Stargame Studio (SG Studio): Lionel (Founder), Damian (Co-Founder), and Charlie (Co-Founder).",
      path: "/team",
    }),
  component: TeamPage,
});

const TEAM_MEMBERS = [
  {
    name: "Lionel",
    handle: "@ironlion390",
    roleKey: "team.role.founder",
    roleFallback: "Founder",
    avatar: "/site-assets/team/lionel.webp",
    note: "Creates and delegates tasks, handles non-art projects, and leads education, training, growth, ideas, HR, and analysis. Also checks that legal details are handled properly and sets or approves studio rules.",
  },
  {
    name: "Damian",
    handle: "@niamaru87",
    roleKey: "team.role.cofounder",
    roleFallback: "Co-Founder",
    avatar: "/site-assets/team/damian.webp",
    note: "Oversees operations, collaborations, partnerships, cybersecurity, planning, finance, public relations, legal affairs, and nearly everything behind the scenes. Mainly handles 2D clothing.",
  },
  {
    name: "Charlie",
    handle: "@peachu.dev",
    roleKey: "team.role.cofounder",
    roleFallback: "Co-Founder",
    avatar: "/site-assets/team/admin-default.webp",
    note: "Leads the art department, handles community management, and helps out across other areas of the studio. Using the default SG Admin icon until a personal avatar is added.",
  },
];

function TeamPage() {
  const { t } = useI18n();

  return (
    <Shell>
      <section className="max-w-2xl text-left">
        <h1 className="sg-display text-3xl leading-snug text-primary sm:text-5xl">
          {t("team.title", "Meet the Team")}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-base">
          {t(
            "team.subtitle",
            "Stargame Studio runs independently with an international team. More artists and contributors will be added here over time.",
          )}
        </p>
      </section>

      <section className="mt-12 grid gap-10 sm:grid-cols-3 text-left">
        {TEAM_MEMBERS.map((m) => (
          <article key={m.handle} className="group flex flex-col items-start">
            <div className="relative h-40 w-40 overflow-hidden rounded-full ring-2 ring-primary/50 transition-transform duration-300 group-hover:scale-105 group-hover:ring-primary shadow-[0_12px_36px_rgba(0,0,0,0.55)]">
              <img
                src={m.avatar}
                alt={`${m.name}, ${m.roleFallback} at Stargame Studio`}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-wider text-primary">
              {t(m.roleKey, m.roleFallback)}
            </p>
            <h2 className="sg-display mt-1 text-2xl text-foreground">
              {m.name}
            </h2>
            <p className="text-sm font-medium text-muted-foreground">
              {m.handle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-foreground/80">
              {m.note}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-14 border-t border-white/10 pt-8 text-left">
        <h2 className="sg-display text-xl text-primary">
          {t("team.artistsComingTitle", "Artists & Contributors")}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/80">
          {t(
            "team.artistsComingBody",
            "We're gradually spotlighting our artists here over time. In the meantime, browse their hand-drawn work in our artwork gallery or reach out to hire a designer.",
          )}
        </p>
        <div className="mt-5 flex flex-wrap gap-6">
          <Link to="/artwork" className="text-sm font-bold text-primary hover:underline">
            {t("home.browseArt", "Browse all artwork →")}
          </Link>
          <Link to="/roles" className="text-sm font-semibold text-foreground/90 hover:text-primary hover:underline">
            {t("nav.roles", "Roles & Pay")}
          </Link>
          <a href={STUDIO.discordInvite} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-foreground/90 hover:text-primary hover:underline">
            {t("cta.joinDiscord", "Join Discord")}
          </a>
        </div>
      </section>
    </Shell>
  );
}
