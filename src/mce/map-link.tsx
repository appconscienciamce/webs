"use client";

import { useEffect, useState } from "react";
import { PortalLink } from "./portal";
import { recallSignup } from "./signup";

/** To the map, carrying the registration in the address: it also works if the link is opened on another device. */
export function MapLink({ label }: { label: string }) {
  const [id, setId] = useState("");
  useEffect(() => setId(recallSignup()?.id ?? ""), []);
  return <PortalLink href={id ? `/2027/mapa?r=${id}` : "/2027/mapa"} photo="/mce/noche.webp" label={label} />;
}
