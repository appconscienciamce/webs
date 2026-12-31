import type { Metadata } from "next";
import Image from "next/image";
import { CtaContent } from "@/components/cta-content";
import { club, published } from "@/content/mce";
import { ApplicationForm } from "@/mce/application-form";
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
          <a href="#aplicar" className="button apply-jump">
            <CtaContent label={club.formTitle} />
          </a>

          <div className="video">
            {club.video ? (
              <iframe
                src={club.video}
                title={club.videoTitle}
                loading="lazy"
                allow="fullscreen; picture-in-picture; encrypted-media"
                allowFullScreen
              />
            ) : (
              <>
                <Image src={club.poster.src} alt={club.poster.alt} fill sizes="(min-width: 900px) 55vw, 100vw" priority />
                {!published && <span>{club.videoPending}</span>}
              </>
            )}
          </div>

          <div className="fit">
            {[club.yes, club.no].map((block) => (
              <section key={block.title}>
                <h2>{block.title}</h2>
                <ul>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <section className="apply-form" id="aplicar">
          <h2>{club.formTitle}</h2>
          <ApplicationForm copy={club.form} />
        </section>
      </main>
    </>
  );
}
