"use client";

import { useEffect, useRef } from "react";

/*
 * KnotBackground: an ASCII trefoil knot turning slowly, behind the portal's glass windows.
 *
 * Same figure and brightness ramp as the "KnotAnimation" component the owner shared, rewritten to
 * be cheap enough to run behind a whole app on a phone:
 *   - one string written to `textContent` per frame (the original re-rendered ~3,200 React spans
 *     30 times a second and recreated its interval on every frame);
 *   - one requestAnimationFrame loop capped at 24 fps (15 on narrow screens);
 *   - paused while the tab is hidden; a single still frame under prefers-reduced-motion;
 *   - grey only: the colour comes from CSS, so it never competes with the content.
 */

const W = 80;
const H = 40;
const RAMP = ".,-~:;=!*#$@";
const TAU = Math.PI * 2;

type Vec3 = [number, number, number];

const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (v: Vec3): Vec3 => {
  const r = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / r, v[1] / r, v[2] / r];
};
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

const LIGHT = norm([-1, 1, -1]);
const TUBE_RADIUS = 0.3;

/**
 * The tube's surface points and normals don't depend on the rotation, so they are computed once.
 * Each frame only rotates, projects and shades them.
 */
const SURFACE: { p: Vec3; n: Vec3 }[] = (() => {
  const points: { p: Vec3; n: Vec3 }[] = [];
  for (let u = 0; u < TAU; u += 0.06) {
    const c: Vec3 = [Math.sin(u) + 2 * Math.sin(2 * u), Math.cos(u) - 2 * Math.cos(2 * u), -Math.sin(3 * u)];
    const t = norm([Math.cos(u) + 4 * Math.cos(2 * u), -Math.sin(u) + 4 * Math.sin(2 * u), -3 * Math.cos(3 * u)]);
    const up: Vec3 = Math.abs(t[1]) < 0.99 ? [0, 1, 0] : [1, 0, 0];
    const n = norm(cross(t, up));
    const b = cross(t, n);
    for (let v = 0; v < TAU; v += 0.2) {
      const offs: Vec3 = [
        n[0] * Math.cos(v) * TUBE_RADIUS + b[0] * Math.sin(v) * TUBE_RADIUS,
        n[1] * Math.cos(v) * TUBE_RADIUS + b[1] * Math.sin(v) * TUBE_RADIUS,
        n[2] * Math.cos(v) * TUBE_RADIUS + b[2] * Math.sin(v) * TUBE_RADIUS,
      ];
      points.push({ p: [c[0] + offs[0], c[1] + offs[1], c[2] + offs[2]], n: norm(offs) });
    }
  }
  return points;
})();

/** One frame of the knot rotated by `a` (around X) and `b` (around Y), as W×H characters. */
export function knotFrame(a: number, b: number): string {
  const screen = new Array<string>(W * H).fill(" ");
  const zbuf = new Float32Array(W * H);
  const cA = Math.cos(a);
  const sA = Math.sin(a);
  const cB = Math.cos(b);
  const sB = Math.sin(b);

  for (const { p, n } of SURFACE) {
    const y1 = p[1] * cA - p[2] * sA;
    const z1 = p[1] * sA + p[2] * cA;
    const x2 = p[0] * cB + z1 * sB;
    const z2 = -p[0] * sB + z1 * cB + 5;
    const invz = 1 / z2;
    const px = Math.floor(W / 2 + 40 * x2 * invz);
    const py = Math.floor(H / 2 - 20 * y1 * invz);
    if (px < 0 || px >= W || py < 0 || py >= H) continue;
    const idx = px + py * W;
    if (invz <= zbuf[idx]!) continue;
    zbuf[idx] = invz;

    const ny1 = n[1] * cA - n[2] * sA;
    const nz1 = n[1] * sA + n[2] * cA;
    const lum = Math.max(0, dot([n[0] * cB + nz1 * sB, ny1, -n[0] * sB + nz1 * cB], LIGHT));
    screen[idx] = RAMP[Math.floor(lum * (RAMP.length - 1))]!;
  }

  let out = "";
  for (let y = 0; y < H; y++) out += screen.slice(y * W, (y + 1) * W).join("") + (y < H - 1 ? "\n" : "");
  return out;
}

export function KnotBackground({ speedA = 0.012, speedB = 0.006 }: { speedA?: number; speedB?: number }) {
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let a = 0.6;
    let b = 0.3;
    el.textContent = knotFrame(a, b);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const fps = window.matchMedia("(max-width: 899px)").matches ? 15 : 24;
    const step = 1000 / fps;
    let last = 0;
    let raf = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < step) return;
      // Speeds are per 30 ms, like the original; scale them to the real elapsed time.
      const k = last ? (now - last) / 30 : 1;
      last = now;
      a += speedA * k;
      b += speedB * k;
      el.textContent = knotFrame(a, b);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      last = 0;
      raf = requestAnimationFrame(tick);
    };
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [speedA, speedB]);

  return <pre ref={ref} className="knot-bg" aria-hidden="true" />;
}
