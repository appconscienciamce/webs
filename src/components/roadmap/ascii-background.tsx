"use client";

import { useEffect, useRef } from "react";

/*
 * The ASCII background of the app login (app.conscienciamce.com), in grey instead of blue.
 * Cheap by design: ~3k cells, 30fps, one textContent string, the colour is a gradient on the
 * container (not per cell), no pointer tracking, frozen under prefers-reduced-motion.
 */
const CHARSET = " .1234567809";
const TARGET_FPS = 30;

function asciiValueAt(u: number, v: number, t: number): number {
  const cx = 0.5;
  const cy = 0.5;
  const u2 = u + 0.05 * Math.sin(v * 12 - t * 0.9);
  const v2 = v + 0.05 * Math.cos(u * 12 + t * 0.7) - t * 0.05;
  const du = u2 - cx;
  const dv = v2 - cy;
  const r = Math.hypot(du, dv);
  const theta = Math.atan2(dv, du);
  const a = theta + t * 0.4 + r * 1.2;
  const u3 = cx + Math.cos(a) * r;
  const v3 = cy + Math.sin(a) * r;
  const w1 = Math.sin(u3 * 6.283 + t * 0.9) * 0.45;
  const w2 = Math.cos(v3 * 6.283 + t * 0.7) * 0.45;
  const radial = Math.sin(r * 12 - t * 2.2) * 0.6;
  const angular = Math.sin(theta * 6 - t * 1.4) * 0.3;
  const val = w1 + w2 + radial + angular;
  const compressed = val / (1 + Math.abs(val));
  return Math.max(0, Math.min(1, compressed * 0.5 + 0.5));
}

export function AsciiBackground() {
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cols = 0;
    let rows = 0;
    let time = reducedMotion ? 1.5 : 0;
    let lastFrame = 0;
    let rafId: number | null = null;
    let running = true;

    function measure() {
      if (!el) return;
      const cs = getComputedStyle(el);
      const probe = document.createElement("span");
      probe.textContent = "0";
      probe.style.cssText = `position:absolute;left:-9999px;font-family:${cs.fontFamily};font-size:${cs.fontSize};line-height:${cs.lineHeight};letter-spacing:${cs.letterSpacing};white-space:pre`;
      document.body.appendChild(probe);
      const cw = Math.max(4, probe.offsetWidth);
      const ch = Math.max(4, probe.offsetHeight);
      document.body.removeChild(probe);
      cols = Math.max(20, Math.ceil(window.innerWidth / cw) + 1);
      rows = Math.max(15, Math.ceil(window.innerHeight / ch) + 1);
    }

    function render() {
      if (!el) return;
      let out = "";
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const u = i / (cols - 1);
          const v = j / (rows - 1);
          const n = asciiValueAt(u, v, time);
          const idx = Math.min(CHARSET.length - 1, Math.floor(Math.pow(n, 1.25) * (CHARSET.length - 1)));
          out += CHARSET[idx];
        }
        if (j < rows - 1) out += "\n";
      }
      el.textContent = out;
    }

    function frame(now: number) {
      if (!running) return;
      const elapsed = (now - lastFrame) / 1000;
      if (elapsed < 1 / TARGET_FPS) {
        rafId = requestAnimationFrame(frame);
        return;
      }
      lastFrame = now;
      time += elapsed * 0.25;
      render();
      rafId = requestAnimationFrame(frame);
    }

    measure();
    render();
    if (!reducedMotion) {
      lastFrame = performance.now();
      rafId = requestAnimationFrame(frame);
    }

    const onResize = () => {
      measure();
      render();
    };
    window.addEventListener("resize", onResize);

    return () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <pre ref={ref} aria-hidden="true" className="portal-ascii" />;
}
