import Image from "next/image";
import { home } from "@/content/mce";
import { Dock } from "@/mce/dock";
import { PhotoInfinity } from "@/mce/infinity";
import { Logo, Sealed, Title } from "@/mce/parts";
import { Passage } from "@/mce/passage";
import { PortalLink } from "@/mce/portal";

export default function HomePage() {
  const { club, nextTrip, closed, trip } = home;
  const button = <PortalLink href={nextTrip.href} photo={nextTrip.photo} label={trip.action} />;
  return (
    <main>
      <section className="entrance">
        <header className="entrance-title">
          <h1>
            <Logo sizes="(min-width: 800px) 480px, 70vw" priority />
          </h1>
          <p>{home.description}</p>
        </header>
        <PhotoInfinity club={club} trip={nextTrip} photos={home.cards} />
        <Sealed name={closed.name} status={closed.status} />
      </section>

      <section className="trip">
        <Passage
          title={
            <h2>
              <Title parts={trip.title} />
            </h2>
          }
        >
          <p>{trip.text}</p>
          {button}
        </Passage>
      </section>

      <div className="gallery">
        <ul className="wall">
          {trip.photos.map((photo) => (
            <li key={photo.src} className={"big" in photo ? "big" : undefined}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={"big" in photo ? "(min-width: 800px) 34vw, 67vw" : "(min-width: 800px) 17vw, 34vw"}
              />
            </li>
          ))}
        </ul>
        <Dock>{button}</Dock>
      </div>
      <footer className="footer">{home.footer}</footer>
    </main>
  );
}
