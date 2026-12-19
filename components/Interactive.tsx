"use client";
import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { faq, site } from "@/content/site";
import { btnPrimary } from "./ui";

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
