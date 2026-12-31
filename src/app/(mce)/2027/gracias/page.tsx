import type { Metadata } from "next";
import { eventThanks, formNotes, groupNotes, published, showsPreviewNote } from "@/content/mce";
import { Arrived } from "@/mce/arrived";
import { GroupButton } from "@/mce/group-button";
import { MapLink } from "@/mce/map-link";

/** Only reached from the form: it stays out of search engines even when the rest is published. */
export const metadata: Metadata = { ...eventThanks.seo, robots: { index: false, follow: false } };

export default function ClassThanksPage() {
  return (
    <Arrived title={eventThanks.title} text={eventThanks.text} photo={eventThanks.photo} scene="moon">
      <div className="arrived-actions">
        <MapLink label={eventThanks.map} />
        <GroupButton href={eventThanks.group} label={groupNotes.action} pending={published.masterclass ? null : groupNotes.pending} />
      </div>
      <p className="form-note">{eventThanks.saved}</p>
      {showsPreviewNote(published.masterclass) && <p className="form-note">{formNotes.previewSent}</p>}
    </Arrived>
  );
}
