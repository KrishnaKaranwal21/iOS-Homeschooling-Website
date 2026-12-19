import Image from "next/image";
import logo from "@/public/learnook.png";
import Link from "next/link";
import {
  Sparkles, BookOpen, CalendarCheck, Check, Smartphone, EyeOff, MapPin, Flag, Trash2,
  FlaskConical, Palette, Trees, Download, type LucideProps,
} from "lucide-react";
import { site } from "@/content/site";

const icons = {
  sparkles: Sparkles, book: BookOpen, calendar: CalendarCheck, check: Check, smartphone: Smartphone,
  eyeoff: EyeOff, pin: MapPin, flag: Flag, trash: Trash2, flask: FlaskConical, palette: Palette, trees: Trees,
} as const;
export type IconName = keyof typeof icons;

export function Icon({ name, ...p }: { name: IconName } & LucideProps) {
  const C = icons[name];
  return <C strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p} />;
}

/** Lilac square tile with a deep-purple icon, like the app's ProfileCard header icons. */
export function IconTile({ name, size = 44 }: { name: IconName; size?: number }) {
  return (
    <span className="inline-flex shrink-0 items-center justify-center bg-lilac text-deep" style={{ width: size, height: size, borderRadius: size > 40 ? 14 : 11 }}>
      <Icon name={name} size={size * 0.5} />
    </span>
  );
}

export function Chip({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`inline-flex items-center rounded-full bg-chip px-3 py-1.5 text-sm text-deep ${className}`}>{children}</span>;
}

export function AppLogo({ size }: { size: number }) {
  return <Image src={logo} alt="" width={size} height={size} className="shrink-0 rounded-[22%]" />;
}

export function Wordmark({ size = 22 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2 font-extrabold tracking-tight text-ink" style={{ fontSize: size }}>
      <AppLogo size={size * 2} />
      Learnook
    </span>
  );
}

export const btnPrimary =
  "btn-press inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-ink px-8 text-[1.0625rem] font-semibold text-white hover:bg-ink-hover";
export const btnText =
  "inline-flex min-h-11 items-center justify-center gap-1 rounded-full px-4 font-semibold text-deep hover:underline underline-offset-4";

/**
 * Stand-in for Apple's official "Download on the App Store" badge.
 * Apple's artwork must come from Apple's marketing resources, so swap this for the official SVG before launch.
 */
export function AppStoreBadge({ className = "" }: { className?: string }) {
  return (
    <a href={site.appStoreUrl} className={`btn-press inline-flex min-h-14 items-center gap-3 rounded-full bg-ink px-6 text-white hover:bg-ink-hover ${className}`} aria-label="Download Learnook on the App Store">
      <Download size={22} strokeWidth={1.75} aria-hidden="true" />
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[13px] font-normal opacity-85">Download on the</span>
        <span className="text-[1.0625rem] font-semibold">App Store</span>
      </span>
    </a>
  );
}

export function Section({ id, tone = "page", children, className = "" }: { id?: string; tone?: "page" | "linen" | "pink"; children: React.ReactNode; className?: string }) {
  const bg = tone === "linen" ? "bg-linen" : tone === "pink" ? "bg-pink-soft" : "";
  return (
    <section className={`${bg} py-16 md:py-24 ${className}`}>
      <div id={id} className="mx-auto w-full max-w-content px-5 md:px-8">{children}</div>
    </section>
  );
}

export function SectionHead({ title, lead, center = false }: { title: string; lead?: string; center?: boolean }) {
  return (
    <div className={`mb-6 max-w-prose md:mb-5 ${center ? "mx-auto text-center" : ""}`}>
      <h2 className="text-[1.75rem] font-extrabold leading-tight md:text-[2.5rem]">{title}</h2>
      {lead && <p className="mt-3 text-body">{lead}</p>}
    </div>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-white"><Check size={15} strokeWidth={2.5} aria-hidden="true" /></span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Card({ children, className = "", tone = "lilac", hover = true }: { children: React.ReactNode; className?: string; tone?: "lilac" | "neutral"; hover?: boolean }) {
  return (
    <div className={`rounded-card border bg-surface p-5 shadow-card ${tone === "lilac" ? "border-lilac-border" : "border-line"} ${hover ? "card-hover" : ""} ${className}`}>
      {children}
    </div>
  );
}

export { Link };
