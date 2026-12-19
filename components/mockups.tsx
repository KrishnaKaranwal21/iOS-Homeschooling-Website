import { Check, Play, Heart, Share2, Users, Sun, Image as ImageIcon, CalendarOff, BookOpen, Sparkles } from "lucide-react";

/*
 * App mockups drawn in HTML/CSS so they stay sharp and light.
 * They are decorative stand-ins: swap for real screenshots from Screenshots/ui-changes/ when available.
 * Text inside is aria-hidden; each mockup carries a role="img" label.
 */

export function Mascot({ size = 88 }: { size?: number }) {
  // Stand-in for the app's "HomeMascot" artwork.
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="Learnook mascot, a friendly lilac leaf-shaped character">
      <ellipse cx="50" cy="90" rx="26" ry="5" fill="#D0C8FA" opacity=".5" />
      <path d="M50 8c26 6 40 26 36 50-3 18-18 30-36 30S17 76 14 58C10 34 24 14 50 8z" fill="#D0C8FA" />
      <path d="M50 14c-2 20-2 46 0 70" stroke="#7457C8" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity=".35" />
      <circle cx="38" cy="52" r="5" fill="#1B1D1C" /><circle cx="62" cy="52" r="5" fill="#1B1D1C" />
      <circle cx="39.5" cy="50.5" r="1.5" fill="#fff" /><circle cx="63.5" cy="50.5" r="1.5" fill="#fff" />
      <path d="M42 64c5 5 11 5 16 0" stroke="#1B1D1C" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="30" cy="62" r="5" fill="#F7C9C9" opacity=".8" /><circle cx="70" cy="62" r="5" fill="#F7C9C9" opacity=".8" />
    </svg>
  );
}

export function Phone({ label, children, className = "", width = 270 }: { label: string; children: React.ReactNode; className?: string; width?: number }) {
  return (
    <div role="img" aria-label={label} className={`relative shrink-0 overflow-hidden rounded-[42px] border-[7px] border-ink bg-page shadow-float ${className}`} style={{ width, aspectRatio: "9 / 19.2" }}>
      <div aria-hidden="true" className="flex h-full flex-col px-3.5 pb-3 pt-9 text-[13px] leading-snug">
        <span className="absolute left-1/2 top-2 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-ink" />
        {children}
      </div>
    </div>
  );
}

const subj: Record<string, string> = { Science: "#D9F2E6", English: "#FFF0F0", Maths: "#EFEBFC", Hindi: "#FFF7B0" };

export function HomeScreen() {
  const days = ["M", "T", "W", "T", "F", "S"];
  return (
    <>
      <p className="text-[12px] text-muted">Good evening</p>
      <p className="text-[19px] font-extrabold tracking-tight">Your week</p>
      <div className="mt-2 rounded-[20px] border border-lilac-border bg-lilac p-3" style={{ background: "linear-gradient(90deg,#EFEBFC,rgba(208,200,250,.5))" }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold">Maya · Level B</p>
            <p className="text-[12px] text-body">15 of 20 tasks done</p>
          </div>
          <Mascot size={54} />
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/70"><div className="h-full w-3/4 rounded-full bg-accent" /></div>
      </div>
      <div className="mt-3 flex justify-between">
        {days.map((d, i) => (
          <span key={i} className={`flex h-9 w-9 items-center justify-center rounded-full text-[12px] font-semibold ${i === 3 ? "bg-ink text-white" : "bg-chip text-deep"}`}>{d}</span>
        ))}
      </div>
      <div className="mt-3 rounded-[18px] border border-line bg-white p-3">
        <p className="flex items-center gap-1.5 text-[12px] font-semibold text-deep"><Sparkles size={13} strokeWidth={1.75} /> Why this plan</p>
        <p className="mt-0.5 text-[13px] text-body">Friday is lighter because Thursday has two long science tasks.</p>
      </div>
      <div className="mt-3 rounded-[18px] border border-line bg-white p-3">
        <p className="font-bold">Next up</p>
        <p className="text-[12px] text-muted">Science · Ch. 4 Living things · 30 min</p>
      </div>
    </>
  );
}

export function TodayScreen() {
  const rows = [
    ["Science", "Ch. 4 Living things", true],
    ["English", "Reading: The Banyan Tree", true],
    ["Maths", "Fractions, practice set", false],
    ["Hindi", "Vyakaran: Sangya", false],
  ] as const;
  return (
    <>
      <p className="text-[12px] text-muted">Thursday</p>
      <p className="text-[19px] font-extrabold tracking-tight">Today's to-dos</p>
      <div className="mt-3 space-y-2">
        {rows.map(([s, t, done]) => (
          <div key={s} className="flex items-center gap-2.5 rounded-[18px] border border-line bg-white p-2.5">
            <span className="h-9 w-2 rounded-full" style={{ background: s === "Science" ? "#2F7D5B" : s === "English" ? "#F0937E" : s === "Maths" ? "#7457C8" : "#E0C400", opacity: 0.8 }} />
            <span className="min-w-0 flex-1">
              <span className={`block truncate font-semibold ${done ? "text-muted line-through" : ""}`}>{t}</span>
              <span className="block text-[12px] text-muted">{s}</span>
            </span>
            <span className={`flex h-7 w-7 items-center justify-center rounded-full ${done ? "bg-accent text-white" : "border-2 border-lilac-border"}`}>{done && <Check size={15} strokeWidth={2.5} />}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-[18px] bg-lilac p-3">
        <p className="text-[12px] font-semibold text-deep">How did it go?</p>
        <div className="mt-1.5 flex gap-1.5">{["Quicker", "About right", "Longer"].map((c, i) => <span key={c} className={`rounded-full px-2.5 py-1 text-[12px] ${i === 1 ? "bg-accent text-white" : "bg-white text-deep"}`}>{c}</span>)}</div>
      </div>
    </>
  );
}

export function DayOffScreen() {
  const wk = [["Mon", "Maths", false], ["Tue", "Science", false], ["Wed", "Off", true], ["Thu", "Maths", false], ["Fri", "Science", false]] as const;
  return (
    <>
      <p className="text-[19px] font-extrabold tracking-tight">Take today off</p>
      <p className="mt-0.5 text-[13px] text-body">Sick day, festival or a trip? One tap.</p>
      <div className="mt-3 flex items-center gap-3 rounded-[20px] border border-lilac-border bg-lilac p-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-white text-deep"><CalendarOff size={20} strokeWidth={1.75} /></span>
        <div><p className="font-bold">Day off</p><p className="text-[12px] text-body">The week shifts</p></div>
      </div>
      <div className="mt-3 space-y-1.5">
        {wk.map(([d, t, off]) => (
          <div key={d} className={`flex items-center justify-between rounded-[14px] border px-3 py-2 ${off ? "border-accent/40 bg-lilac" : "border-line bg-white"}`}>
            <span className="font-semibold">{d}</span><span className={off ? "font-semibold text-deep" : "text-body"}>{t}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-[18px] bg-yellow p-3 text-[13px]">Science moved to Thursday. Nothing lost.</div>
    </>
  );
}

export function SummaryCard() {
  return (
    <div className="rounded-card border border-lilac-border bg-white p-5 shadow-card">
      <p className="text-sm font-semibold text-deep">Weekly summary · Maya</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded-[18px] bg-mint p-4"><p className="font-bold text-mint-deep">Went well</p><p className="mt-1 text-[15px] text-ink/80">Science and Maths on time, 15 of 20 tasks done.</p></div>
        <div className="rounded-[18px] bg-pink-soft p-4"><p className="font-bold text-ink">Needs attention</p><p className="mt-1 text-[15px] text-ink/80">Maya keeps skipping English. Try a shorter reading slot.</p></div>
      </div>
    </div>
  );
}

const tones: Record<string, string> = { lilac: "bg-lilac text-deep", pink: "bg-pink text-ink", mint: "bg-mint text-mint-deep" };

export function EventCard({ e, icon }: { e: { title: string; tone: string; date: string; place: string; host: string; going: string }; icon: React.ReactNode }) {
  return (
    <article className="card-hover overflow-hidden rounded-card border border-line bg-white shadow-card">
      <div className={`relative flex h-40 items-center justify-center ${tones[e.tone]}`}>
        <span className="flex h-20 w-20 items-center justify-center rounded-[26px] bg-white/70">{icon}</span>
        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-ink/70 px-2 py-1.5 text-white backdrop-blur" aria-hidden="true">
          <Heart size={16} strokeWidth={1.75} className="mx-1" /><Share2 size={16} strokeWidth={1.75} className="mx-1" />
        </span>
      </div>
      <div className="p-5">
        <p className="text-[13px] font-semibold tracking-wide text-gather-accent">{e.date}</p>
        <h3 className="mt-1 text-xl font-bold">{e.title}</h3>
        <p className="mt-1 text-[15px] text-body">{e.place}</p>
        <p className="text-[15px] text-body">{e.host}</p>
        <p className="mt-3 flex items-center gap-1.5 text-[15px] font-semibold text-deep"><Users size={17} strokeWidth={1.75} aria-hidden="true" />{e.going}</p>
      </div>
    </article>
  );
}

export function ParentCard({ p }: { p: { initial: string; name: string; area: string; bio: string; chips: string[]; view: string; connect: string } }) {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-white shadow-card">
      <div className="flex items-center gap-3 bg-pink px-5 py-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl font-extrabold text-ink" aria-hidden="true">{p.initial}</span>
        <div><p className="text-lg font-bold">{p.name}</p><p className="text-[15px] text-ink/70">{p.area}</p></div>
      </div>
      <div className="p-5">
        <p className="text-[15px] text-body">{p.bio}</p>
        <div className="mt-3 flex flex-wrap gap-2">{p.chips.map((c) => <span key={c} className="rounded-full bg-chip px-3 py-1.5 text-sm text-deep">{c}</span>)}</div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="font-semibold text-deep">{p.view}</span>
          <span className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-semibold text-white">{p.connect}</span>
        </div>
      </div>
    </div>
  );
}

export function ChatMock({ c }: { c: { in: string; out: string; voice: string; photoCaption: string } }) {
  const bars = [6, 12, 8, 16, 10, 14, 6, 12, 9, 15, 7, 11];
  return (
    <div role="img" aria-label="A chat with a grey incoming message, a pink reply, a voice message of 9 seconds and a photo, with read ticks" className="rounded-card border border-line bg-white p-5 shadow-card">
      <div aria-hidden="true" className="space-y-3 text-[15px]">
        <div className="flex items-center gap-2 border-b border-line pb-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-pink font-extrabold">M</span><span className="font-bold">Meera Iyer</span></div>
        <p className="max-w-[80%] rounded-[20px] rounded-bl-md bg-field px-4 py-2.5">{c.in}</p>
        <p className="ml-auto max-w-[80%] rounded-[20px] rounded-br-md bg-pink px-4 py-2.5">{c.out}<span className="ml-2 inline-flex text-deep"><Check size={14} strokeWidth={2.5} /><Check size={14} strokeWidth={2.5} className="-ml-2" /></span></p>
        <div className="flex max-w-[80%] items-center gap-3 rounded-[20px] rounded-bl-md bg-field px-3 py-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white"><Play size={15} fill="currentColor" /></span>
          <span className="flex flex-1 items-center gap-[3px]">{bars.map((h, i) => <span key={i} className="w-[3px] rounded-full bg-tab" style={{ height: h + 4 }} />)}</span>
          <span className="text-[13px] text-muted">{c.voice}</span>
        </div>
        <div className="ml-auto w-[60%] overflow-hidden rounded-[20px] rounded-br-md bg-pink p-1.5">
          <div className="flex h-24 items-center justify-center rounded-[16px] bg-white/60 text-deep"><ImageIcon size={28} strokeWidth={1.75} /></div>
          <p className="px-2 py-1 text-[13px]">{c.photoCaption}</p>
        </div>
      </div>
    </div>
  );
}

export function WidgetsMock() {
  const rows = [["Science", "#D9F2E6", true], ["English", "#FFF0F0", false], ["Maths", "#EFEBFC", false]] as const;
  return (
    <div role="img" aria-label="An iPhone Home Screen with three widgets: Today's tasks with tick buttons, upcoming gatherings and recent chats" className="mx-auto w-full max-w-[340px] rounded-[40px] border-[7px] border-ink bg-gradient-to-b from-lilac to-lavender/60 p-4 shadow-float">
      <div aria-hidden="true" className="space-y-3 text-[13px]">
        <div className="rounded-[24px] bg-white/90 p-4">
          <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-muted">Today</p>
          {rows.map(([s, bg, done]) => (
            <div key={s} className="mb-1.5 flex items-center gap-2 rounded-[12px] px-2 py-1.5" style={{ background: bg }}>
              <span className="flex-1 font-semibold">{s}</span>
              <span className={`flex h-6 w-6 items-center justify-center rounded-full ${done ? "bg-accent text-white" : "bg-white"}`}>{done && <Check size={13} strokeWidth={2.5} />}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-[24px] bg-white/90 p-3.5"><p className="text-[12px] font-semibold uppercase tracking-wide text-muted">Gatherings</p><p className="mt-1.5 font-bold leading-tight">Mini Science Fair</p><p className="text-[12px] text-muted">Sun · 10:00 AM</p></div>
          <div className="rounded-[24px] bg-white/90 p-3.5"><p className="text-[12px] font-semibold uppercase tracking-wide text-muted">Chats</p><p className="mt-1.5 font-bold leading-tight">Meera</p><p className="truncate text-[12px] text-muted">Voice message 0:09</p></div>
        </div>
      </div>
    </div>
  );
}

export function NotificationMock({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex items-start gap-3 rounded-card border border-line bg-white p-4 shadow-float">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-lilac text-deep"><BookOpen size={20} strokeWidth={1.75} aria-hidden="true" /></span>
      <div><p className="text-[13px] font-semibold uppercase tracking-wide text-muted">Learnook · now</p><p className="font-bold">{title}</p><p className="text-[15px] text-body">{body}</p></div>
    </div>
  );
}

export { Sun };
