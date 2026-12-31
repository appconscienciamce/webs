import type { Metadata } from "next";
import Link from "next/link";
import { clubThanks, formNotes, groupNotes, published, showsPreviewNote } from "@/content/mce";
import { Arrived } from "@/mce/arrived";
import { GroupButton } from "@/mce/group-button";

/** Only reached from the form: it stays out of search engines even when the rest is published. */
export const metadata: Metadata = { ...clubThanks.seo, robots: { index: false, follow: false } };

export default function ClubThanksPage() {
  return (
    <Arrived title={clubThanks.title} text={clubThanks.text} photo={clubThanks.photo} scene="sign">
      <GroupButton href={clubThanks.group} label={groupNotes.action} pending={null} />
      <Link href="/mce" className="link">
        {clubThanks.back}
      </Link>
      {showsPreviewNote(published.club) && <p className="form-note">{formNotes.previewSent}</p>}
    </Arrived>
  );
}
