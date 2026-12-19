"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { Wordmark } from "./ui";

export function Nav() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
      if (e.key === "Tab" && sheet.current) {
        const f = sheet.current.querySelectorAll<HTMLElement>("a,button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    sheet.current?.querySelector<HTMLElement>("a")?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only-focusable z-[60] rounded-full bg-ink px-4 py-2 text-white focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-4 md:px-6">
        <nav aria-label="Main" className="mx-auto flex max-w-content items-center justify-between rounded-full border border-ink/12 bg-white/80 py-2 pl-3 pr-2 shadow-float backdrop-blur-[20px]">
          <Link href="/" aria-label="Learnook home" className="rounded-full"><Wordmark size={20} /></Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {nav.links.map((l) => (
              <li key={l.href}><Link href={l.href} className="inline-flex min-h-11 items-center rounded-full px-4 text-[15px] font-medium text-ink hover:bg-chip">{l.label}</Link></li>
            ))}
          </ul>
          <div className="flex items-center gap-1">
            <a href={site.appStoreUrl} className="btn-press hidden min-[380px]:inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-[15px] font-semibold text-white hover:bg-ink-hover">{nav.cta}</a>
            <button ref={btn} type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Open menu" className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-chip lg:hidden">
              <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-[55] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-ink/30" onClick={() => setOpen(false)} />
          <div id="mobile-menu" ref={sheet} className="absolute inset-x-0 bottom-0 max-h-[95dvh] overflow-y-auto overscroll-contain rounded-t-card bg-white p-6 pb-10 shadow-float">
            <div className="mb-4 flex items-center justify-between">
              <Wordmark size={20} />
              <button type="button" onClick={() => { setOpen(false); btn.current?.focus(); }} aria-label="Close menu" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-chip">
                <X size={22} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
            <ul>
              {nav.links.map((l) => (
                <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className="flex min-h-14 items-center border-b border-line text-lg font-semibold">{l.label}</Link></li>
              ))}
            </ul>
            <a href={site.appStoreUrl} className="btn-press mt-6 flex min-h-14 w-full items-center justify-center rounded-full bg-ink font-semibold text-white">Download on the App Store</a>
          </div>
        </div>
      )}
    </>
  );
}
