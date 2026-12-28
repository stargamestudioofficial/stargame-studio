import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { CheckCircle2, Mail, Send, Upload, X } from "lucide-react";
import { Shell } from "@/components/sg/Shell";
import { STUDIO, breadcrumbLd, pageHead } from "@/content/site";

export const Route = createFileRoute("/apply")({
  head: () =>
    pageHead({
      metaTitle: "Apply to Join Stargame Studio, Artists, Devs, Staff & Partners",
      description:
        "Apply online to join Stargame Studio as an artist, designer, animator, browser extension or PC/Godot developer, QA tester, staff member, teacher, or partner.",
      path: "/apply",
      jsonLd: [
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Apply", path: "/apply" },
        ]),
      ],
    }),
  component: ApplyPage,
});

// Complete world country list (excluding North Korea per studio compliance policy)
export const COUNTRIES = [
  "Afghanistan","Albania","Algeria","Andorra","Angola","Antigua and Barbuda","Argentina","Armenia","Australia","Austria",
  "Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bhutan",
  "Bolivia","Bosnia and Herzegovina","Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cabo Verde","Cambodia",
  "Cameroon","Canada","Central African Republic","Chad","Chile","China","Colombia","Comoros","Congo (Republic)","Congo (DRC)",
  "Costa Rica","Croatia","Cuba","Cyprus","Czechia","Denmark","Djibouti","Dominica","Dominican Republic","Ecuador",
  "Egypt","El Salvador","Equatorial Guinea","Eritrea","Estonia","Eswatini","Ethiopia","Fiji","Finland","France",
  "Gabon","Gambia","Georgia","Germany","Ghana","Greece","Grenada","Guatemala","Guinea","Guinea-Bissau",
  "Guyana","Haiti","Honduras","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland",
  "Israel","Italy","Ivory Coast","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kiribati","Kuwait",
  "Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg",
  "Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Marshall Islands","Mauritania","Mauritius","Mexico",
  "Micronesia","Moldova","Monaco","Mongolia","Montenegro","Morocco","Mozambique","Myanmar","Namibia","Nauru",
  "Nepal","Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Macedonia","Norway","Oman","Pakistan",
  "Palau","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland","Portugal","Qatar",
  "Romania","Russia","Rwanda","Saint Kitts and Nevis","Saint Lucia","Saint Vincent and the Grenadines","Samoa","San Marino","Sao Tome and Principe","Saudi Arabia",
  "Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia","Solomon Islands","Somalia","South Africa",
  "South Korea","South Sudan","Spain","Sri Lanka","Sudan","Suriname","Sweden","Switzerland","Syria","Taiwan",
  "Tajikistan","Tanzania","Thailand","Timor-Leste","Togo","Tonga","Trinidad and Tobago","Tunisia","Turkey","Turkmenistan",
  "Tuvalu","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan","Vanuatu","Vatican City",
  "Venezuela","Vietnam","Yemen","Zambia","Zimbabwe",
];

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

const ROLES = [
  "Designer / 2D Artist",
  "2D Animator",
  "3D Modeler / UGC Creator",
  "3D Animator / Rigger",
  "Coder / Developer (Extensions, PC Apps, Godot, Web, Roblox)",
  "Builder / Map Designer",
  "UI / UX Designer",
  "VFX / SFX / Music Composer",
  "Quality Assurance (QA) Tester",
  "Staff (Community, Mod, PR, Scam Investigator, Middleman, Finance)",
  "Teacher / Mentor",
  "Social Media Content Creator / Marketer",
  "Investor / Collaborator / Sponsor",
] as const;

const ROLE_QUESTIONS: Record<string, Array<{ id: string; label: string; placeholder: string }>> = {
  "Designer / 2D Artist": [
    { id: "q1", label: "Which art software do you draw with?", placeholder: "e.g. Clip Studio Paint, Procreate, Photoshop, IbisPaint..." },
    { id: "q2", label: "What styles or items are you strongest at?", placeholder: "e.g. Flyers, 5K medals, banners, characters, logos, icons..." },
    { id: "q3", label: "How long does 1 finished piece usually take you?", placeholder: "e.g. 1–3 days" },
  ],
  "2D Animator": [
    { id: "q1", label: "What animation software do you use?", placeholder: "e.g. Toon Boom, Clip Studio EX, RoughAnimator, Flipaclip, After Effects..." },
    { id: "q2", label: "What frame rate & animation length are you comfortable with?", placeholder: "e.g. 12–24 FPS, 15s–2m trailers" },
  ],
  "3D Modeler / UGC Creator": [
    { id: "q1", label: "Which 3D tools do you use & do you know topology/UV mapping?", placeholder: "e.g. Blender, Substance Painter, low-poly/UGC limits..." },
    { id: "q2", label: "Do you model characters, props, or Roblox UGCs?", placeholder: "List your main focus" },
  ],
  "3D Animator / Rigger": [
    { id: "q1", label: "What rigging/animation tools do you use?", placeholder: "e.g. Blender, Moon Animator, Godot AnimationPlayer..." },
    { id: "q2", label: "What animations are your strongest (combat, emotes, cutscenes)?", placeholder: "Describe your strengths" },
  ],
  "Coder / Developer (Extensions, PC Apps, Godot, Web, Roblox)": [
    { id: "q1", label: "Which programming languages & engines do you use?", placeholder: "e.g. TypeScript/JS, Chrome Extensions, Godot GDScript/C#, Python, Luau..." },
    { id: "q2", label: "Share your GitHub or link to an app/extension/game you coded:", placeholder: "https://github.com/..." },
  ],
  "Builder / Map Designer": [
    { id: "q1", label: "Which engine(s) do you build in?", placeholder: "e.g. Godot, Roblox Studio, Blender environments..." },
    { id: "q2", label: "What style of maps do you build best (realistic, stylized, city, horror)?", placeholder: "Describe your style" },
  ],
  "UI / UX Designer": [
    { id: "q1", label: "What UI tools do you design in?", placeholder: "e.g. Figma, Photoshop, Illustrator, Godot UI..." },
    { id: "q2", label: "Do you design web apps, browser extensions, or game HUDs?", placeholder: "List what you enjoy designing" },
  ],
  "VFX / SFX / Music Composer": [
    { id: "q1", label: "Which DAW or VFX tools do you use?", placeholder: "e.g. FL Studio, Ableton, Logic, Blender VFX..." },
    { id: "q2", label: "What genres of music or VFX do you specialize in?", placeholder: "e.g. Synth, orchestral, ambient loops, combat VFX..." },
  ],
  "Quality Assurance (QA) Tester": [
    { id: "q1", label: "Which devices & operating systems can you test on?", placeholder: "e.g. Windows PC, Android phone, Samsung tablet, console..." },
    { id: "q2", label: "How do you report a bug clearly to developers?", placeholder: "e.g. Steps to reproduce, screenshots/video, expected vs actual" },
  ],
  "Staff (Community, Mod, PR, Scam Investigator, Middleman, Finance)": [
    { id: "q1", label: "Which exact staff role are you applying for?", placeholder: "e.g. Community Manager, Scam Investigator, Middleman, PR, Finance, Senior Staff" },
    { id: "q2", label: "Tell us about any past moderation, community, or finance experience:", placeholder: "Servers, studios, or teams you've helped manage" },
    { id: "q3", label: "How many hours per week can you stay active?", placeholder: "e.g. 5–10 hours/week" },
  ],
  "Teacher / Mentor": [
    { id: "q1", label: "What skill(s) can you teach our community or junior members?", placeholder: "e.g. Digital drawing, Blender, coding, music production..." },
    { id: "q2", label: "Are you comfortable hosting text/voice lessons or reviewing homework?", placeholder: "Yes/No + preferred format" },
  ],
  "Social Media Content Creator / Marketer": [
    { id: "q1", label: "Which platforms do you create or market on?", placeholder: "e.g. TikTok, Instagram Reels, YouTube Shorts, X..." },
    { id: "q2", label: "What editing tools do you use and what's your content style?", placeholder: "e.g. CapCut, Premiere, speed-draws, devlogs, ad campaigns" },
  ],
  "Investor / Collaborator / Sponsor": [
    { id: "q1", label: "Your brand, studio, school, or organization name:", placeholder: "Name of company/channel/brand" },
    { id: "q2", label: "How would you like to invest, collaborate, or sponsor Stargame Studio?", placeholder: "Share your goal and approximate budget/scope" },
  ],
};

function ApplyPage() {
  const [role, setRole] = useState<string>(ROLES[0]);
  const [files, setFiles] = useState<File[]>([]);
  const [fileErr, setFileErr] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errMsg, setErrMsg] = useState("");

  const defaultTz = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    } catch {
      return "UTC";
    }
  }, []);

  const roleQs = ROLE_QUESTIONS[role] || [];

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files || []);
    const next = [...files, ...picked].slice(0, 5);
    if (files.length + picked.length > 5) {
      setFileErr("Maximum 5 work examples allowed. Kept the first 5.");
    } else {
      setFileErr("");
    }
    setFiles(next);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const age = Number(fd.get("age"));
    if (!Number.isFinite(age) || age < 13) {
      setErrMsg("Applicants must be at least 13 years old.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrMsg("");

    const bodyObj: Record<string, string> = {
      _subject: `New ${role} Application, ${String(fd.get("name") || "")}`,
      _template: "table",
      _captcha: "false",
      _replyto: String(fd.get("email") || ""),
    };
    for (const [k, v] of fd.entries()) {
      if (k !== "examples" && typeof v === "string") bodyObj[k] = v;
    }
    bodyObj.uploaded_examples_count = String(files.length);
    bodyObj.uploaded_examples_names = files.map((f) => f.name).join(", ") || "None";

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${STUDIO.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(bodyObj),
      });
      if (!res.ok) throw new Error("Could not submit right now.");
      setStatus("sent");
    } catch {
      setErrMsg(`Could not send automatically, please email your application directly to ${STUDIO.email}.`);
      setStatus("error");
    }
  };

  const field = "mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none";

  if (status === "sent") {
    return (
      <Shell>
        <div className="max-w-2xl rounded-2xl border border-primary/50 bg-card p-8 text-left">
          <CheckCircle2 className="h-10 w-10 text-primary" />
          <h1 className="sg-display mt-4 text-3xl text-primary">Application Sent</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Your application has been sent to <strong>{STUDIO.email}</strong>. Keep an eye on your email, Discord, or WhatsApp, a Founder or Senior Staff member will reach out once we review it.
          </p>
          <button
            type="button"
            onClick={() => { setStatus("idle"); setFiles([]); setFileErr(""); }}
            className="mt-5 rounded-lg border border-primary/60 bg-primary/10 px-4 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground"
          >
            Submit another application
          </button>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="max-w-3xl text-left">
        <h1 className="sg-display text-3xl text-primary sm:text-5xl">Join Stargame Studio</h1>
        <p className="mt-4 text-sm text-muted-foreground sm:text-base">
          Apply to join our online art studio, software/extension team, or game dev crew. Applications go straight to <strong>{STUDIO.email}</strong>.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6 rounded-2xl border border-border bg-card p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block text-xs font-semibold text-foreground">
              Name or Nickname *
              <input name="name" required placeholder="e.g. Alex / ArtByAlex" className={field} />
            </label>
            <label className="block text-xs font-semibold text-foreground">
              Email Address *
              <input name="email" type="email" required placeholder="you@example.com" className={field} />
            </label>
            <label className="block text-xs font-semibold text-foreground">
              Role Applying For *
              <select name="role" value={role} onChange={(e) => setRole(e.target.value)} className={field}>
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block text-xs font-semibold text-foreground">
              Primary Social Media *
              <select name="social_platform" required className={field}>
                <option value="Discord">Discord</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="Instagram">Instagram</option>
                <option value="Twitter / X">Twitter / X</option>
                <option value="Messenger / Facebook">Messenger / Facebook</option>
              </select>
            </label>
            <label className="block text-xs font-semibold text-foreground">
              Social Handle / Number *
              <input name="social_handle" required placeholder="e.g. @username or +1..." className={field} />
            </label>
            <label className="block text-xs font-semibold text-foreground">
              Roblox Username (if any)
              <input name="roblox_username" placeholder="Optional" className={field} />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <label className="block text-xs font-semibold text-foreground">
              Age (13+) *
              <input name="age" type="number" min={13} max={99} required placeholder="13+" className={field} />
            </label>
            <label className="block text-xs font-semibold text-foreground">
              Birthday Month *
              <select name="birthday_month" required className={field}>
                {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </label>
            <label className="block text-xs font-semibold text-foreground">
              Birthday Day *
              <select name="birthday_day" required className={field}>
                {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </label>
            <label className="block text-xs font-semibold text-foreground">
              Main Device *
              <select name="device" required className={field}>
                <option value="PC / Laptop">PC / Laptop</option>
                <option value="Mobile Phone">Mobile Phone</option>
                <option value="Tablet">Tablet</option>
                <option value="Console">Console</option>
                <option value="PC + Mobile">PC + Mobile</option>
              </select>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block text-xs font-semibold text-foreground">
              Country *
              <select name="country" required defaultValue="Trinidad and Tobago" className={field}>
                {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <label className="block text-xs font-semibold text-foreground">
              Languages You Speak *
              <input name="languages" required placeholder="e.g. English, Spanish" className={field} />
            </label>
            <label className="block text-xs font-semibold text-foreground">
              Timezone *
              <input name="timezone" required defaultValue={defaultTz} placeholder="e.g. America/Port_of_Spain" className={field} />
            </label>
          </div>

          {/* Dynamic role-specific questions */}
          <div className="space-y-4 rounded-xl border border-primary/35 bg-background/60 p-4">
            <p className="text-xs font-bold text-primary">Questions for: {role}</p>
            {roleQs.map((q) => (
              <label key={q.id} className="block text-xs font-semibold text-foreground">
                {q.label} *
                <input name={`role_${q.id}`} required placeholder={q.placeholder} className={field} />
              </label>
            ))}
          </div>

          <label className="block text-xs font-semibold text-foreground">
            Why do you want to join Stargame Studio? *
            <textarea name="why_join" required rows={3} placeholder="Tell us what excites you about our studio and what you hope to build or draw with us..." className={field} />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-foreground">
                Upload Artwork / Work Examples (up to 5 files)
                <div className="mt-1 flex items-center gap-2 rounded-lg border border-dashed border-border bg-background px-3 py-2">
                  <Upload className="h-4 w-4 text-primary" />
                  <input type="file" name="examples" multiple accept="image/*,video/*,audio/*,.pdf,.zip" onChange={onFileChange} className="text-xs text-muted-foreground" />
                </div>
              </label>
              {fileErr && <p className="mt-1 text-xs text-amber-400">{fileErr}</p>}
              {files.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {files.map((f, i) => (
                    <span key={f.name + i} className="inline-flex items-center gap-1 rounded bg-primary/15 px-2 py-1 text-xs text-primary">
                      {f.name}
                      <button type="button" onClick={() => setFiles(files.filter((_, idx) => idx !== i))} aria-label={`Remove ${f.name}`}>
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <label className="block text-xs font-semibold text-foreground">
              Portfolio / Website Link (optional)
              <input name="portfolio_url" type="url" placeholder="https://..." className={field} />
            </label>
          </div>

          {/* Mandatory Studio Team Agreements */}
          <fieldset className="space-y-3 rounded-xl border border-destructive/40 bg-background/70 p-4">
            <legend className="px-2 text-xs font-bold text-primary">Mandatory Team Agreements (All Required)</legend>
            {[
              "No Ghosting: I will stay reachable on Discord or WhatsApp, communicate delays honestly, and never ghost the team or clients.",
              "Notice Before Leaving: I will inform a Founder or Board member before leaving or stepping down, never abandoning tasks without notice.",
              "Payment Rules: I understand Stargame Studio's per-task payment system ($5 base per completed task, $0.50 cancelled-task deduction, and Owed Payment tracking) and will not demand unagreed or premature payouts.",
              "No Threats or Unlawful Takedowns: I will not threaten frivolous lawsuits or abrupt takedowns of credited/paid studio work. Any credit update, removal request, or dispute will be handled respectfully via stargamestudioofficial@gmail.com.",
              "100% Human-Made Work & 13+ Confirmation: I confirm I am at least 13 years old and every creative piece I submit is 100% my own human-made work (never AI-generated or stolen).",
            ].map((txt, idx) => (
              <label key={idx} className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer">
                <input type="checkbox" name={`agreement_${idx + 1}`} required className="mt-0.5 shrink-0" />
                <span>{txt}</span>
              </label>
            ))}
          </fieldset>

          {status === "error" && (
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-xs text-destructive">
              <p>{errMsg}</p>
              <a href={`mailto:${STUDIO.email}?subject=Application%20, %20${encodeURIComponent(role)}`} className="mt-1 inline-flex items-center gap-1 font-bold text-primary underline">
                <Mail className="h-3.5 w-3.5" /> Email {STUDIO.email} directly
              </a>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:opacity-90 disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            {status === "sending" ? "Sending application..." : `Submit Application → ${STUDIO.email}`}
          </button>
        </form>
      </div>
    </Shell>
  );
}
