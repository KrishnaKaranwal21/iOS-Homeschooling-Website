import type { Metadata } from "next";
import Link from "next/link";
import { Legal } from "@/components/Legal";
import { site } from "@/content/site";
export const metadata: Metadata = { title: "Privacy policy | Learnook" };

export default function Page() {
  return (
    <Legal title="Privacy policy" updated="Last updated: December 2026">
      <p>Learnook is for parents and guardians. We built it to keep as little data as possible, especially about children. This page explains what we keep, where, and why.</p>
      <h2>Children's data and your consent</h2>
      <p>Children do not create accounts. A parent or guardian sets up Learnook and gives consent for any information about their child, as the Digital Personal Data Protection Act, 2023 requires. You can withdraw consent at any time by deleting the child's profile or your account.</p>
      <h2>What stays on your phone</h2>
      <ul>
        <li>Your child's plan, tasks, progress, notes and learning history.</li>
        <li>Your child's name. It is never sent to any model or to our servers.</li>
      </ul>
      <p>Nothing about your child's learning goes to the cloud unless you turn on Cloud backup.</p>
      <h2>What goes to our server, and why</h2>
      <ul>
        <li><strong>Your parent profile</strong> (name or nickname, area, bio, interests): only if you choose to show your profile, so other parents can find you.</li>
        <li><strong>Gather and Chats</strong>: events you join or host, messages, photos and voice messages you send, and reports you make.</li>
        <li><strong>Cloud backup</strong> (optional): an encrypted copy of your children's learning data, so you can restore it on a new phone.</li>
      </ul>
      <p>Other parents see your area only, never your location. Our servers are hosted with Supabase in Mumbai, India.</p>
      <h2>What we do not do</h2>
      <ul>
        <li>No advertising, and no selling or sharing of data for ads.</li>
        <li>No tracking across apps or websites.</li>
        <li>No cookies or analytics on this website. If we add analytics, they will be cookieless and privacy-friendly, and we will say so here.</li>
      </ul>
      <h2>How long we keep data</h2>
      <p>We keep server data while your account is active. When you delete your account, your server data is deleted. Reports about safety may be kept for a short period afterwards so we can act on them, then deleted. [Set exact periods before publishing.]</p>
      <h2>Your rights</h2>
      <p>You can see, correct and delete your data, withdraw consent, and make a complaint. Delete your account in Settings, or <Link href="/delete-account/">use the request form</Link>.</p>
      <h2>Safety</h2>
      <p>Report and block are one tap away in Gather, Community and Chats. The Learnook team reviews every report.</p>
      <h2>Contact</h2>
      <p>Write to <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>. [Add grievance officer name and postal address before publishing.]</p>
    </Legal>
  );
}
