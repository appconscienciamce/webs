import type { Metadata } from "next";
import { MapView } from "@/mce/map-view";
import { Brand } from "@/mce/parts";

export const metadata: Metadata = {
  title: "Tu mapa de partida · Consciencia MCE",
  // Reached after registering: it should not show up in a search on its own.
  robots: { index: false, follow: false },
};

export default function MapPage() {
  return (
    <>
      <Brand />
      <main>
        <MapView />
      </main>
    </>
  );
}
