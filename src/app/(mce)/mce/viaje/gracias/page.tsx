import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaContent } from "@/components/cta-content";
import { formNotes, published, trip, tripThanks } from "@/content/mce";
import { Brand, Title } from "@/mce/parts";

/** Only reached from the form: it stays out of search engines even when the rest is published. */
export const metadata: Metadata = { ...tripThanks.seo, robots: { index: false, follow: false } };

export default function TripThanksPage() {
  return (
    <main className="arrived">
      <div className="arrived-photo">
        <Image src={trip.photo.src} alt="" fill sizes="max(100vw, 67vh)" priority />
      </div>
      <Brand />
      <div className="arrived-body">
        <h1>
          <Title parts={tripThanks.title} />
        </h1>
        {tripThanks.community && (
          <a href={tripThanks.community} className="button" target="_blank" rel="noopener">
            <CtaContent label={tripThanks.communityAction} />
          </a>
        )}
        <Link href="/mce" className="link">
          {tripThanks.back}
        </Link>
        {!published.club && <p className="form-note">{formNotes.previewSent}</p>}
      </div>
    </main>
  );
}
