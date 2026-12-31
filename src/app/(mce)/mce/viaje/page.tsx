import type { Metadata } from "next";
import Image from "next/image";
import { trip } from "@/content/mce";
import { ApplicationForm } from "@/mce/application-form";
import { Brand, Title } from "@/mce/parts";

export const metadata: Metadata = trip.seo;

export default function TripPage() {
  return (
    <>
      <Brand back="/mce" />
      <main className="threshold">
        <figure className="threshold-photo">
          <Image src={trip.photo.src} alt={trip.photo.alt} fill sizes="(min-width: 900px) 50vw, 100vw" priority />
          <figcaption>{trip.caption}</figcaption>
        </figure>
        <div className="threshold-body">
          <h1>
            <Title parts={trip.title} />
          </h1>
          <p className="lead">{trip.text}</p>
          <ApplicationForm copy={trip.form} />
        </div>
      </main>
    </>
  );
}
