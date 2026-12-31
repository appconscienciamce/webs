import type { Metadata } from "next";
import { club, published } from "@/content/mce";
import { ApplicationForm } from "@/mce/application-form";
import { ClubVideo } from "@/mce/club-video";
import { Brand, Title } from "@/mce/parts";

export const metadata: Metadata = club.seo;

export default function ClubPage() {
  return (
    <>
      <Brand back="/mce" />
      <main className="apply">
        <div className="apply-body">
          <h1>
            <Title parts={club.title} />
          </h1>
          <p className="lead">{club.text}</p>
          <ClubVideo src={club.video} title={club.videoTitle} poster={club.poster} pending={published.club ? null : club.videoPending} />
        </div>

        <section className="apply-form">
          <h2>{club.formTitle}</h2>
          <ApplicationForm copy={club.form} />
        </section>
      </main>
    </>
  );
}
