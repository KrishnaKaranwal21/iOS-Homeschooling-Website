import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { site } from "@/content/site";
export const metadata: Metadata = { title: "Terms of use | Learnook" };

export default function Page() {
  return (
    <Legal title="Terms of use" updated="Last updated: December 2026">
      <p>By using Learnook you agree to these terms. You must be 18 or older, or a parent or guardian, to use the app.</p>
      <h2>Using Learnook</h2>
      <ul>
        <li>Learnook is a planning tool. It does not promise exam results.</li>
        <li>Learnook is not run by or endorsed by NIOS. Always check official NIOS notices for syllabus and exam dates.</li>
        <li>Keep your account details accurate and your phone secure.</li>
      </ul>
      <h2>Community rules</h2>
      <ul>
        <li>Be respectful and kind.</li>
        <li>No selling, advertising or asking for money.</li>
        <li>No sharing other people's private details or photos without their consent.</li>
        <li>No harassment, hate, or anything unsafe for children.</li>
      </ul>
      <h2 id="child-safety">Child safety</h2>
      <p>Children's safety comes first. Meet other families in public or well-known places, and stay with your child at gatherings. Do not share your home address in chats. We remove content and accounts that put children at risk, and we may report serious cases to the authorities.</p>
      <h2>Reporting</h2>
      <p>Use Report on any profile, event or message. You can also block anyone. The Learnook team reviews every report. You can email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> too.</p>
      <h2>Cloud backup</h2>
      <p>Cloud backup is optional and paid through your Apple ID. Apple handles billing, renewals and refunds. You can cancel any time in Settings → Apple ID → Subscriptions.</p>
      <h2>Ending your account</h2>
      <p>You can delete your account at any time. We may suspend accounts that break these rules.</p>
    </Legal>
  );
}
