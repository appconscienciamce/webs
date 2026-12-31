import type { Metadata } from "next";
import Image from "next/image";
import { event, home, published, robotsFor } from "@/content/mce";
import { ApplicationForm } from "@/mce/application-form";
import { Dawn } from "@/mce/dawn";
import { Desert } from "@/mce/desert";
import { Mist } from "@/mce/mist";
import { Title } from "@/mce/parts";
import { PortalLink } from "@/mce/portal";
import { Route } from "@/mce/route";

export const metadata: Metadata = { ...event.seo, robots: robotsFor(published.masterclass) };

export default function EventPage() {
  const { areas, egypt, map, registration } = event;
  const button = <PortalLink href="#registro" photo={registration.photo.src} label={event.action} />;
  return (
    <>
      <main>
        <Dawn title={event.title} photo={event.photo}>
          <p>{event.text}</p>
          {button}
          {event.date && <p className="dawn-date">{event.date}</p>}
        </Dawn>

        <Mist title={areas.title} items={areas.items} />

        <Desert alt={egypt.alt}>
          <h2>
            <Title parts={egypt.title} />
          </h2>
          <p>{egypt.text}</p>
        </Desert>

        <Route title={map.title} text={map.text} steps={map.steps}>
          {button}
        </Route>

        <section className="registration" id="registro" tabIndex={-1}>
          <figure className="registration-photo">
            <Image src={registration.photo.src} alt={registration.photo.alt} fill sizes="(min-width: 900px) 50vw, 100vw" />
          </figure>
          <div className="registration-body">
            <h2>
              <Title parts={registration.title} />
            </h2>
            <p className="lead">{registration.text}</p>
            <ApplicationForm copy={event.form} />
          </div>
        </section>
      </main>
      <footer className="footer">{home.footer}</footer>
    </>
  );
}
