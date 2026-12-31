"use client";

import { useEffect } from "react";
import { leerAtribucion } from "@/components/sierra-tracking";

/** Reading the UTMs also stores them, so a form on the next page still knows where the visit came from. */
export function KeepAttribution() {
  useEffect(() => void leerAtribucion(), []);
  return null;
}
