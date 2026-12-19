import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { Faq, ContactForm } from "@/components/Interactive";
import { site } from "@/content/site";
export const metadata: Metadata = { title: "Support | Learnook" };

export default function Page() {
  return (
    <Legal title="Support" >
      <h2>Common questions</h2>
      <div className="mt-4 not-prose"><Faq /></div>
      <h2>Contact us</h2>
      <p>Send us a message and we'll reply by email. Or write to <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</p>
      <div className="mt-4"><ContactForm kind="support" /></div>
      <h2 id="press">Press</h2>
      <p>For press enquiries, write to <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</p>
    </Legal>
  );
}
