import Link from "next/link";
import { footer } from "@/content/site";
import { Wordmark } from "./ui";

export function Footer() {
  return (
    <footer className="bg-linen py-14">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div className="max-w-xs"><Wordmark /><p className="mt-3 text-body">{footer.blurb}</p></div>
          <nav aria-label="Footer"><ul className="grid grid-cols-2 gap-x-10">
            {footer.links.map((l) => <li key={l.label}><Link href={l.href} className="inline-flex min-h-11 items-center font-medium text-deep hover:underline underline-offset-4">{l.label}</Link></li>)}
          </ul></nav>
        </div>
        <div className="mt-10 border-t border-line pt-6 text-[13px] text-muted">
          <p>{footer.made} {footer.copyright}</p>
          <p className="mt-2 max-w-prose">{footer.trademark}</p>
        </div>
      </div>
    </footer>
  );
}
