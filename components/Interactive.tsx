"use client";
import { useId, useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { faq, pricing } from "@/content/site";
import { btnPrimary } from "./ui";
import { site } from "@/content/site";

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const base = useId();
  return (
    <div className="mx-auto max-w-prose space-y-3">
      {faq.items.map((it, i) => {
        const open = openIdx === i;
        return (
          <div key={it.q} className={`rounded-card border bg-white shadow-card ${open ? "border-accent/40" : "border-line"}`}>
            <h3>
              <button type="button" aria-expanded={open} aria-controls={`${base}-${i}`} id={`${base}-b${i}`} onClick={() => setOpenIdx(open ? null : i)} className="flex min-h-14 w-full items-center justify-between gap-4 rounded-card px-5 py-3 text-left text-[1.0625rem] font-bold">
                {it.q}
                <ChevronDown size={22} strokeWidth={1.75} aria-hidden="true" className={`shrink-0 text-deep transition-transform ${open ? "rotate-180" : ""}`} />
              </button>
            </h3>
            <div id={`${base}-${i}`} role="region" aria-labelledby={`${base}-b${i}`} hidden={!open} className="px-5 pb-5 text-body">{it.a}</div>
          </div>
        );
      })}
    </div>
  );
}

/** Purely visual plan picker, echoing the app's. */
export function Plans() {
  const [sel, setSel] = useState<"free" | "cloud">("cloud");
  const f = pricing.free, c = pricing.cloud;
  const Radio = ({ on }: { on: boolean }) => (
    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${on ? "bg-accent text-white" : "border-2 border-line bg-white"}`}>{on && <Check size={16} strokeWidth={2.5} aria-hidden="true" />}</span>
  );
  const cls = (on: boolean) => `card-hover flex flex-col rounded-card p-6 text-left ${on ? "border-2 border-accent bg-lilac/60" : "border border-line bg-page"}`;
  return (
    <div>
      <div role="radiogroup" aria-label="Plans" className="grid gap-4 md:grid-cols-2">
        <button type="button" role="radio" aria-checked={sel === "free"} onClick={() => setSel("free")} className={cls(sel === "free")}>
          <span className="flex items-start justify-between gap-3"><span className="text-xl font-bold">{f.name}</span><Radio on={sel === "free"} /></span>
          <span className="mt-2 text-4xl font-extrabold tracking-tight">{f.price}</span>
          <span className="mt-3 text-body">{f.body}</span>
        </button>
        <button type="button" role="radio" aria-checked={sel === "cloud"} onClick={() => setSel("cloud")} className={cls(sel === "cloud")}>
          <span className="flex items-start justify-between gap-3">
            <span className="flex flex-wrap items-center gap-2"><span className="text-xl font-bold">{c.name}</span><span className="rounded-full bg-lilac px-2.5 py-1 text-[13px] font-semibold text-deep ring-1 ring-lilac-border">{c.badge}</span></span>
            <Radio on={sel === "cloud"} />
          </span>
          <span className="mt-2 text-4xl font-extrabold tracking-tight">{c.price}</span>
          <span className="text-body">{c.alt} · <strong className="text-ink">{c.trial}</strong></span>
          <span className="mt-3 text-body">{c.body}</span>
        </button>
      </div>
      <div className="mt-6 flex flex-col items-center gap-3 text-center">
        <a href={site.appStoreUrl} className={`${btnPrimary} w-full md:w-auto`}>{f.cta}</a>
        <p className="max-w-prose text-[13px] text-muted">{c.small}</p>
        <p className="text-[13px] text-muted">{pricing.placeholderNote}</p>
      </div>
    </div>
  );
}

export function ContactForm({ kind }: { kind: "support" | "delete" }) {
  const [sent, setSent] = useState(false);
  const subject = kind === "delete" ? "Delete my Learnook account" : "Learnook support";
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get("message") ?? ""}\n\nFrom: ${d.get("name")} <${d.get("email")}>`;
    // No server and no tracking: this opens the family's own email app.
    window.location.href = `mailto:${site.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  const field = "mt-1.5 w-full rounded-[14px] bg-field px-4 py-3 text-[1.0625rem] outline-none focus:ring-[3px] focus:ring-accent/40";
  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-card border border-lilac-border bg-white p-6">
      <label className="block font-semibold">Name<input name="name" required autoComplete="name" className={field} /></label>
      <label className="block font-semibold">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
      <label className="block font-semibold">{kind === "delete" ? "Anything we should know? (optional)" : "Message"}
        <textarea name="message" rows={5} required={kind === "support"} className={field} />
      </label>
      <button type="submit" className={`${btnPrimary} w-full`}>{kind === "delete" ? "Request deletion" : "Send message"}</button>
      {sent && <p role="status" className="text-[15px] text-body">Your email app should open with the message ready to send. If it doesn't, write to {site.supportEmail}.</p>}
      <p className="text-[13px] text-muted">We only use these details to reply to you. No phone number needed.</p>
    </form>
  );
}
