import { useId } from "react";

const R = 50;

/** The lit part of the disc: its right edge, and the edge of the shadow, which is an ellipse. */
function litPart(lit: number) {
  const across = Math.abs(1 - 2 * lit) * R;
  return `M0 ${-R} A${R} ${R} 0 0 1 0 ${R} A${across.toFixed(2)} ${R} 0 0 ${lit < 0.5 ? 0 : 1} 0 ${-R}Z`;
}

/** A moon lit from 0, new, to 1, full. The face is NASA's map of the Moon (LRO, public domain), in public/mce/luna.webp. */
export function Moon({ lit }: { lit: number }) {
  const id = useId();
  const face = { href: "/mce/luna.webp", x: -R, y: -R, width: 2 * R, height: 2 * R };
  return (
    <svg className="moon" viewBox="-52 -52 104 104" aria-hidden="true">
      <defs>
        <filter id={`${id}soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <mask id={`${id}lit`} maskUnits="userSpaceOnUse" x="-52" y="-52" width="104" height="104">
          <path d={litPart(lit)} fill="#fff" filter={`url(#${id}soft)`} />
        </mask>
      </defs>
      <circle r={R} className="moon-edge" />
      <image {...face} className="moon-dark" />
      {lit > 0 && <image {...face} mask={lit < 1 ? `url(#${id}lit)` : undefined} />}
    </svg>
  );
}
