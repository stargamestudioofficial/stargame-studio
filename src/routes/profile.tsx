import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  BarChart3,
  Camera,
  CheckCircle2,
  Globe,
  Lock,
  LogOut,
  Megaphone,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Shell } from "@/components/sg/Shell";
import { pageHead } from "@/content/site";
import { getMeasurementId, readStudioStats, resetStudioStats } from "@/lib/analytics";
import { ALL_MEMBER_ROLES, useAuth, type GenderOption, type MemberRole } from "@/lib/auth";

export const Route = createFileRoute("/profile")({
  head: () =>
    pageHead({
      metaTitle: "Your Profile & Studio Settings | Stargame Studio",
      description:
        "Edit your Stargame Studio profile picture, display name, role, country, age, email, password, and studio admin settings.",
      path: "/profile",
    }),
  component: ProfilePage,
});

const field =
  "mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none";

function ProfilePage() {
  const {
    user,
    users,
    following,
    announcements,
    updateProfile,
    toggleFollow,
    adminUpdateUser,
    signOut,
  } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [handle, setHandle] = useState(user?.handle ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [newPassword, setNewPassword] = useState("");
  const [avatar, setAvatar] = useState(user?.avatar ?? "");
  const [role, setRole] = useState<MemberRole>(user?.role ?? "Viewer");
  const [gender, setGender] = useState<GenderOption>(user?.gender ?? "");
  const [country, setCountry] = useState(user?.country ?? "");
  const [age, setAge] = useState(String(user?.age ?? 16));
  const [bio, setBio] = useState(user?.bio ?? "");
  const [isPublic, setIsPublic] = useState(user?.isPublic ?? true);
  const [status, setStatus] = useState<string>("");

  // Admin settings state
  const [memberSearch, setMemberSearch] = useState("");
  const [stats, setStats] = useState(() => readStudioStats());
  const gaId = getMeasurementId();

  const filteredUsers = useMemo(() => {
    const q = memberSearch.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.handle.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q),
    );
  }, [users, memberSearch]);

  const topRoutes = useMemo(() => {
    return Object.entries(stats.routeViews)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
  }, [stats.routeViews]);

  const totalAnnouncementReactions = useMemo(() => {
    return announcements.reduce(
      (sum, a) => sum + Object.values(a.reactions).reduce((acc, list) => acc + list.length, 0),
      0,
    );
  }, [announcements]);

  const officialTeamCount = useMemo(
    () =>
      users.filter(
        (u) =>
          u.isOfficial ||
          ["Founder", "Co-Founder", "Senior Staff", "SG Artist", "SG Designer", "SG Developer", "2D Animator"].includes(
            u.role,
          ),
      ).length,
    [users],
  );

  function onPhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setAvatar(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function onSave(e: React.FormEvent) {
    e.preventDefault();
    const res = updateProfile({
      name,
      handle,
      email,
      avatar: avatar || user?.avatar,
      role,
      gender,
      country,
      age: Number(age) || 13,
      bio,
      isPublic,
      newPassword: newPassword.trim() || undefined,
    });
    if (!res.ok) {
      setStatus(`Error: ${res.error}`);
      return;
    }
    setNewPassword("");
    setStatus("Profile saved!");
    setTimeout(() => setStatus(""), 3000);
  }

  if (!user) {
    return (
      <Shell>
        <div className="py-8 text-center">
          <h1 className="sg-display text-3xl text-primary">Create or Edit Your Profile</h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
            Sign in or register (13+) to customize your avatar, role, bio, and public creator profile.
          </p>
          <div className="mt-6">
            <Link to="/auth" className="rounded-md bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground">
              Sign In / Create Account
            </Link>
          </div>
        </div>
      </Shell>
    );
  }

  const publicMembers = users.filter((u) => u.isPublic && u.id !== user.id);

  return (
    <Shell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <img
            src={avatar || user.avatar}
            alt={user.name}
            className="h-16 w-16 rounded-full border-2 border-primary object-cover"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="sg-display text-2xl text-primary sm:text-3xl">{user.name}</h1>
              {user.isAdmin && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-bold text-primary">
                  <ShieldCheck className="h-3.5 w-3.5" /> SG Official Admin
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              @{user.handle} {user.role ? `· ${user.role}` : ""} · {user.country || "Worldwide"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="inline-flex items-center gap-1.5 rounded-md border border-border px-3.5 py-2 text-xs font-semibold text-muted-foreground hover:border-destructive hover:text-destructive"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>

      {/* SG Official Admin Settings: Statistics + Account Role & Announcement Permissions */}
      {user.isAdmin && (
        <section className="mt-8 space-y-6 rounded-2xl border border-primary/40 bg-card p-5 text-left sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="sg-display flex items-center gap-2 text-xl text-primary">
                <BarChart3 className="h-5 w-5" /> SG Studio Settings &amp; Statistics
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Live site analytics, Google Analytics 4 status, and account role/announcement permissions.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/announcements"
                className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground hover:opacity-90"
              >
                <Megaphone className="h-3.5 w-3.5" /> Open Announcements
              </Link>
              <button
                type="button"
                onClick={() => setStats(resetStudioStats())}
                className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-2 text-xs font-semibold text-muted-foreground hover:border-primary hover:text-primary"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Local Stats
              </button>
            </div>
          </div>

          {/* Analytics Summary Grid */}
          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-xs text-muted-foreground">Total Page Views</p>
              <p className="sg-display mt-1 text-2xl text-primary">{stats.totalPageViews}</p>
            </div>
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-xs text-muted-foreground">Registered Accounts</p>
              <p className="sg-display mt-1 text-2xl text-foreground">{users.length}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{officialTeamCount} staff / artists</p>
            </div>
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-xs text-muted-foreground">Announcements &amp; Reactions</p>
              <p className="sg-display mt-1 text-2xl text-foreground">{announcements.length}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{totalAnnouncementReactions} custom emoji reactions</p>
            </div>
            <div className="rounded-xl border border-border bg-background/70 p-4">
              <p className="text-xs text-muted-foreground">Google Analytics 4</p>
              <p className="mt-1 text-sm font-bold text-foreground">
                {gaId ? `Connected (${gaId})` : "Ready (Set VITE_GA_MEASUREMENT_ID)"}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">Consent-gated tracking active</p>
            </div>
          </div>

          {/* Top Routes & Events */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-background/60 p-4">
              <h3 className="text-xs font-bold text-foreground">Top Visited Pages</h3>
              {topRoutes.length === 0 ? (
                <p className="mt-2 text-xs text-muted-foreground">No page views recorded yet in this browser.</p>
              ) : (
                <ul className="mt-2 space-y-1.5 text-xs">
                  {topRoutes.map(([routePath, count]) => (
                    <li key={routePath} className="flex items-center justify-between">
                      <span className="font-mono text-foreground">{routePath}</span>
                      <span className="font-bold text-primary">{count}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="rounded-xl border border-border bg-background/60 p-4">
              <h3 className="text-xs font-bold text-foreground">Tracked Studio Events</h3>
              {Object.keys(stats.events).length === 0 ? (
                <p className="mt-2 text-xs text-muted-foreground">Events appear as visitors click links, react, or submit forms.</p>
              ) : (
                <ul className="mt-2 space-y-1.5 text-xs">
                  {Object.entries(stats.events)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 8)
                    .map(([evName, count]) => (
                      <li key={evName} className="flex items-center justify-between">
                        <span className="font-mono text-foreground">{evName}</span>
                        <span className="font-bold text-primary">{count}</span>
                      </li>
                    ))}
                </ul>
              )}
            </div>
          </div>

          {/* Member Search, Role Assignment & Announcement Permissions */}
          <div className="border-t border-border pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-foreground">Assign Official Roles &amp; Announcement Permissions</h3>
                <p className="text-xs text-muted-foreground">
                  Search any account to mark them as an Official SG Artist/Developer and allow or block announcement posting.
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <input
                  value={memberSearch}
                  onChange={(e) => setMemberSearch(e.target.value)}
                  placeholder="Search name, @handle, role..."
                  className="w-full rounded-md border border-border bg-background py-2 pl-9 pr-3 text-xs text-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {filteredUsers.map((m) => (
                <div
                  key={m.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-background/70 p-3.5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={m.avatar} alt={m.name} className="h-10 w-10 shrink-0 rounded-full border border-primary/40 object-cover" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-foreground">
                        {m.name}{" "}
                        {m.isOfficial && (
                          <span className="ml-1 rounded bg-primary/20 px-1.5 py-0.5 text-[10px] font-bold text-primary">
                            Official
                          </span>
                        )}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        @{m.handle} · {m.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <select
                      value={m.role}
                      onChange={(e) => adminUpdateUser(m.id, { role: e.target.value as MemberRole })}
                      aria-label={`Role for ${m.name}`}
                      className="rounded-md border border-border bg-card px-2.5 py-1.5 text-xs font-semibold text-foreground focus:border-primary focus:outline-none"
                    >
                      {ALL_MEMBER_ROLES.map((r) => (
                        <option key={r || "none"} value={r}>
                          {r || "No role"}
                        </option>
                      ))}
                    </select>

                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs font-semibold text-foreground">
                      <input
                        type="checkbox"
                        checked={Boolean(m.isOfficial)}
                        onChange={(e) => adminUpdateUser(m.id, { isOfficial: e.target.checked })}
                        className="h-3.5 w-3.5 accent-primary"
                      />
                      Official SG
                    </label>

                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs font-semibold text-foreground">
                      <input
                        type="checkbox"
                        checked={Boolean(m.canPostAnnouncements)}
                        onChange={(e) => adminUpdateUser(m.id, { canPostAnnouncements: e.target.checked })}
                        className="h-3.5 w-3.5 accent-primary"
                      />
                      Can Post Announcements
                    </label>

                    {!m.isAdmin && (
                      <button
                        type="button"
                        onClick={() => adminUpdateUser(m.id, { banned: !m.banned })}
                        className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold ${
                          m.banned
                            ? "border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10"
                            : "border-destructive/40 text-destructive hover:bg-destructive/10"
                        }`}
                      >
                        {m.banned ? "Unban" : "Suspend"}
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {filteredUsers.length === 0 && (
                <p className="text-xs text-muted-foreground">No accounts match &ldquo;{memberSearch}&rdquo;.</p>
              )}
            </div>
          </div>
        </section>
      )}

      <form onSubmit={onSave} className="mt-8 grid gap-4 rounded-xl border border-border bg-card/85 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-primary/60 px-3.5 py-2 text-xs font-semibold text-primary hover:bg-primary/10">
            <Camera className="h-4 w-4" />
            Upload Profile Picture
            <input type="file" accept="image/*" onChange={onPhotoUpload} className="hidden" />
          </label>
          <span className="text-xs text-muted-foreground">JPG, PNG, or WebP</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium">
            Display Name
            <input required value={name} onChange={(e) => setName(e.target.value)} className={field} />
          </label>
          <label className="text-sm font-medium">
            Username (@handle)
            <input required value={handle} onChange={(e) => setHandle(e.target.value)} className={field} />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium">
            Email / Gmail
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
          </label>
          <label className="text-sm font-medium">
            New Password (leave blank to keep current)
            <input type="password" minLength={6} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="••••••••" className={field} />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <label className="text-sm font-medium sm:col-span-2">
            Role (optional)
            <select value={role} onChange={(e) => setRole(e.target.value as MemberRole)} className={field}>
              <option value="">None</option>
              <option value="Viewer">Viewer</option>
              <option value="Community Member">Community Member</option>
              <option value="SG Artist">SG Artist</option>
              <option value="SG Designer">SG Designer</option>
              <option value="SG Developer">SG Developer</option>
            </select>
          </label>
          <label className="text-sm font-medium">
            Gender
            <select value={gender} onChange={(e) => setGender(e.target.value as GenderOption)} className={field}>
              <option value="">Not set</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </label>
          <label className="text-sm font-medium">
            Age (13+)
            <input required type="number" min={13} max={120} value={age} onChange={(e) => setAge(e.target.value)} className={field} />
          </label>
        </div>

        <label className="text-sm font-medium">
          Country
          <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Trinidad and Tobago" className={field} />
        </label>

        <label className="text-sm font-medium">
          Bio
          <textarea rows={3} maxLength={240} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Tell the community what you draw, build, or play..." className={field} />
        </label>

        <label className="flex items-center gap-2.5 rounded-lg border border-border bg-background/60 p-3 text-sm">
          <input type="checkbox" checked={isPublic} onChange={(e) => setIsPublic(e.target.checked)} className="h-4 w-4 accent-primary" />
          <span className="inline-flex items-center gap-1.5">
            {isPublic ? <Globe className="h-4 w-4 text-primary" /> : <Lock className="h-4 w-4 text-muted-foreground" />}
            <strong>{isPublic ? "Public Profile" : "Private Profile"}</strong> , {" "}
            <span className="text-xs text-muted-foreground">
              {isPublic ? "Anyone on Stargame Studio can view your profile and follow you." : "Hidden from the public directory."}
            </span>
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:opacity-90">
            <Save className="h-4 w-4" /> Save Changes
          </button>
          {status && (
            <span className={`inline-flex items-center gap-1 text-sm font-medium ${status.startsWith("Error") ? "text-destructive" : "text-primary"}`}>
              <CheckCircle2 className="h-4 w-4" /> {status}
            </span>
          )}
        </div>
      </form>

      <section className="mt-10">
        <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
          <Users className="h-5 w-5 text-primary" /> Public Community Profiles
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {publicMembers.map((m) => {
            const isFollowing = following.includes(m.id);
            return (
              <div key={m.id} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={m.avatar} alt={m.name} className="h-11 w-11 shrink-0 rounded-full border border-primary/40 object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-foreground">{m.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      @{m.handle} {m.role ? `· ${m.role}` : ""}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFollow(m.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                    isFollowing
                      ? "border border-border bg-background text-foreground hover:border-primary"
                      : "bg-primary text-primary-foreground hover:opacity-90"
                  }`}
                >
                  {isFollowing ? "Following" : "Follow"}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </Shell>
  );
}
