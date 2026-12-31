"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const KEY = "mce:music";
const VOLUME = 0.5;
/** The same track as the bootcamp, from the second 30: before that it can hardly be heard. */
const TRACK = "/media/audio/interstellar.m4a#t=30";
/** Pages to be read, without music. */
const SILENT = ["/privacidad", "/terminos-y-condiciones", "/app"];
const GESTURES = ["pointerup", "touchend", "keydown", "click"] as const;

/** Asks the music to stop, for a video that is about to start. */
export const hush = () => dispatchEvent(new Event("mce:hush"));

/**
 * The music of the pages, with its switch. Browsers only allow sound after the person touches the page, so it starts then,
 * and never again once it was switched off. It goes on from one page to the next.
 */
export function Music() {
  const silent = SILENT.includes(usePathname());
  const audioRef = useRef<HTMLAudioElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const fade = useRef(0);
  const [playing, setPlaying] = useState(false);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    try {
      if (audio.paused) audio.volume = 0;
      await audio.play();
    } catch {
      return false;
    }
    cancelAnimationFrame(fade.current);
    const rise = () => {
      audio.volume = Math.min(VOLUME, audio.volume + 0.007);
      if (audio.volume < VOLUME) fade.current = requestAnimationFrame(rise);
    };
    rise();
    return true;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (silent || !audio) return;
    let wanted = true;
    try {
      wanted = localStorage.getItem(KEY) !== "off";
    } catch {}

    const waitForTouch = () => GESTURES.forEach((name) => addEventListener(name, touched, { capture: true, passive: true }));
    const stopWaiting = () => GESTURES.forEach((name) => removeEventListener(name, touched, { capture: true }));
    async function touched(e: Event) {
      // The switch decides by itself.
      if (buttonRef.current?.contains(e.target as Node)) return stopWaiting();
      if (await play()) stopWaiting();
    }
    if (wanted) waitForTouch();

    let resume = false;
    const onVisibility = () => {
      if (document.hidden) {
        resume = !audio.paused;
        audio.pause();
      } else if (resume) play();
    };
    const onHush = () => {
      stopWaiting();
      audio.pause();
    };
    document.addEventListener("visibilitychange", onVisibility);
    addEventListener("mce:hush", onHush);
    return () => {
      stopWaiting();
      cancelAnimationFrame(fade.current);
      document.removeEventListener("visibilitychange", onVisibility);
      removeEventListener("mce:hush", onHush);
    };
  }, [silent, play]);

  if (silent) return null;

  const toggle = () => {
    const on = !playing;
    if (on) play();
    else audioRef.current?.pause();
    try {
      localStorage.setItem(KEY, on ? "on" : "off");
    } catch {}
  };

  return (
    <>
      <audio ref={audioRef} src={TRACK} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button ref={buttonRef} type="button" className="music" data-playing={playing || undefined} onClick={toggle} aria-label={playing ? "Silenciar la música" : "Activar la música"}>
        <span aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
    </>
  );
}
