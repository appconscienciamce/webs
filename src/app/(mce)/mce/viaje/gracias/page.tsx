import type { Metadata } from "next";
import Link from "next/link";
import { formNotes, groupNotes, published, trip, tripThanks, showsPreviewNote } from "@/content/mce";
import { Arrived } from "@/mce/arrived";
import { GroupButton } from "@/mce/group-button";

/** Only reached from the form: it stays out of search engines even when the rest is published. */
export const metadata: Metadata = { ...tripThanks.seo, robots: { index: false, follow: false } };

export default function TripThanksPage() {
  return (
    <Arrived title={tripThanks.title} photo={trip.photo}>
      <GroupButton href={tripThanks.group} label={groupNotes.action} pending={null} />
      <Link href="/mce" className="link">
        {tripThanks.back}
      </Link>
      {showsPreviewNote(published.club) && <p className="form-note">{formNotes.previewSent}</p>}
    </Arrived>
  );
}
