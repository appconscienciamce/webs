"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { CtaContent } from "@/components/cta-content";
import { STILL } from "./stage";

/** The page goes dark before the door shows. */
const DARK_MS = 260;
/** Without the door and what is behind it by then, the page only fades: half a door is worse than none. */
const PHOTOS_MS = 1500;
/** When the new page is asked for, while the door is still being crossed. */
const CHANGE_MS = 690;
/** When the door has been crossed. Timed apart from the animation, which stops if the person switches tabs. */
const CROSSED_MS = 1350;
const FADE_MS = 650;
/** Without the new page by then, the browser takes over. */
const GIVE_UP_MS = 9000;

type Portal = { show: (photo: string) => void; cross: (href: string, photo: string, options?: { replace?: boolean }) => void };

const PortalContext = createContext<Portal | null>(null);

export const usePortal = () => useContext(PortalContext)!;

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

/** Everything fades, a stone door opens in the dark, and crossing it leads to the next place. */
export function PortalProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const arrive = useRef<(() => void) | null>(null);
  // Loaded once the page is quiet, so they are ready before the first click.
  const [photos, setPhotos] = useState<string[]>([]);

  const show = useCallback((photo: string) => setPhotos((all) => (all.includes(photo) ? all : [...all, photo])), []);

  useEffect(() => arrive.current?.(), [pathname]);

  const close = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    for (const animation of root.getAnimations({ subtree: true })) animation.cancel();
    delete root.dataset.open;
  }, []);

  // Coming back with the browser can restore the page as it was left, with the door still open.
  useEffect(() => {
    const restored = (e: PageTransitionEvent) => e.persisted && close();
    addEventListener("pageshow", restored);
    return () => removeEventListener("pageshow", restored);
  }, [close]);

  const cross = useCallback(
    async (href: string, photo: string, { replace = false } = {}) => {
      const root = rootRef.current!;
      if (root.dataset.open !== undefined) return;
      const go = () => (replace ? router.replace(href) : router.push(href));
      if (matchMedia(STILL).matches) return go();
      show(photo);
      root.dataset.open = "";
      const part = (name: string) => root.querySelector<HTMLElement>(`.portal-${name}`)!;
      const play = (name: string, frames: Keyframe[], duration: number, delay: number, easing: string) =>
        part(name).animate(frames, { duration, delay, easing, fill: "both" });

      play("dark", [{ opacity: 0 }, { opacity: 1 }], 420, 0, "ease-out");
      part("scene").style.visibility = "hidden";
      await wait(DARK_MS);
      for (const image of root.querySelectorAll<HTMLElement>("[data-photo]")) image.hidden = image.dataset.photo !== photo;
      const images = [...root.querySelectorAll<HTMLImageElement>(".portal-door img, [data-photo]:not([hidden]) img")];
      const ready = await Promise.race([Promise.all(images.map((image) => image.decode())).then(() => images.length > 1, () => false), wait(PHOTOS_MS)]);

      let crossed = Promise.resolve();
      if (ready) {
        part("scene").style.visibility = "";
        play("scene", [{ opacity: 0 }, { opacity: 1 }], 420, 0, "ease-out");
        play("light", [{ opacity: 1 }, { opacity: 0.92, offset: 0.35 }, { opacity: 0 }], 900, 360, "ease-in-out");
        play("beyond", [{ transform: "scale(1.28)" }, { transform: "scale(1)" }], 1500, 0, "cubic-bezier(0.3, 0, 0.2, 1)");
        play(
          "door",
          [
            { transform: "scale(0.62)", easing: "cubic-bezier(0.3, 0, 0.4, 1)" },
            { transform: "scale(0.86)", offset: 0.42, easing: "cubic-bezier(0.6, 0, 0.9, 0.5)" },
            { transform: "scale(9)" },
          ],
          CROSSED_MS,
          0,
          "linear",
        );
        crossed = wait(CROSSED_MS);
        await wait(CHANGE_MS);
      }
      if (href.startsWith("#")) {
        await crossed;
        const place = document.getElementById(href.slice(1))!;
        location.hash = href;
        place.scrollIntoView({ behavior: "instant" });
        place.focus({ preventScroll: true });
      } else {
        const late = setTimeout(() => location.assign(href), GIVE_UP_MS);
        const arrived = new Promise<void>((done) => {
          arrive.current = () => {
            clearTimeout(late);
            arrive.current = null;
            done();
          };
        });
        go();
        await Promise.all([crossed, arrived]);
      }
      root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_MS, easing: "ease-out", fill: "forwards" });
      await wait(FADE_MS);
      close();
    },
    [router, close, show],
  );

  const [portal] = useState<Portal>(() => ({ show, cross }));

  return (
    <PortalContext value={portal}>
      {children}
      <div className="portal" ref={rootRef} aria-hidden="true">
        <i className="portal-dark" />
        <div className="portal-scene">
          <div className="portal-beyond">
            {photos.map((photo) => (
              <div key={photo} data-photo={photo}>
                <Image src={photo} alt="" fill sizes="max(100vw, 67vh)" loading="eager" />
              </div>
            ))}
          </div>
          <i className="portal-light" />
          <div className="portal-door">{photos.length > 0 && <Image src="/mce/santuario-marco.webp" alt="" fill sizes="80vh" loading="eager" />}</div>
        </div>
      </div>
    </PortalContext>
  );
}

/** A button that crosses the portal. `photo` is what is seen on the other side. */
export function PortalLink({ href, photo, label, ...rest }: { href: string; photo: string; label: string; "aria-describedby"?: string }) {
  const { show, cross } = usePortal();

  useEffect(() => {
    if (matchMedia(STILL).matches) return;
    // Not every browser has requestIdleCallback.
    const later = setTimeout(() => show(photo), 1800);
    return () => clearTimeout(later);
  }, [show, photo]);

  return (
    <Link
      {...rest}
      href={href}
      className="button"
      onPointerEnter={() => show(photo)}
      onClick={(e) => {
        // New tab, and motion off, go straight there.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || matchMedia(STILL).matches) return;
        e.preventDefault();
        cross(href, photo);
      }}
    >
      <CtaContent label={label} />
    </Link>
  );
}
