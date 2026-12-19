import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { ContactForm } from "@/components/Interactive";
export const metadata: Metadata = { title: "Delete my account | Learnook" };

export default function Page() {
  return (
    <Legal title="Delete my account">
      <h2>In the app</h2>
      <ol>
        <li>Open Learnook and go to Settings.</li>
        <li>Choose Delete account.</li>
        <li>Confirm. Your server data is deleted with your account.</li>
      </ol>
      <p>Learning data kept only on your phone is removed when you delete the app. If you used Cloud backup, deleting your account also deletes the backup.</p>
      <h2>If you no longer have the app</h2>
      <p>Fill in the form and we'll delete your account and server data. We may ask you to confirm it's you by replying from the same email address.</p>
      <div className="mt-4"><ContactForm kind="delete" /></div>
    </Legal>
  );
}
