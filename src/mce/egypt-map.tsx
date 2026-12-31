import { MAP_HEIGHT, MAP_WIDTH, PLACES, ROUTE } from "./egypt-route";

/** Small engravings of each place, drawn around its own centre. */
const MARKS = [
  // The pyramids.
  "M-30 14 L-13 -13 L4 14Z M-13 -13 L-7 14 M-2 5 L13 -20 L34 14 L4 14 M13 -20 L20 14",
  // The gate of a temple.
  "M-26 14 L-22 -18 L-7 -18 L-6 14Z M26 14 L22 -18 L7 -18 L6 14Z M-7 -8 H7 M-25 -18 H-5 M5 -18 H25 M-14 -18 V14 M14 -18 V14",
  // The kiosk by the river.
  "M-22 14 V-10 M-11 14 V-10 M0 14 V-10 M11 14 V-10 M22 14 V-10 M-27 -10 H27 V-16 H-27Z M-27 14 H27 M-22 4 H22",
  // The seated giants.
  "M-32 14 V-16 H32 V14Z M-24 14 V0 H-18 V-10 H-12 V0 H-6 V14 M6 14 V0 H12 V-10 H18 V0 H24 V14 M-3 14 V4 H3 V14",
];

/** On which side of the river each engraving has room, in map units. */
const MARK_SIDE = [-58, -56, 58, -58];

const share = (value: number, whole: number) => `${((value / whole) * 100).toFixed(3)}%`;

/** How far along the route `legs` is: 1 is the first place, 4 the last, and the halves fall in between. */
export function alongRoute(legs: number) {
  const stops = [0, ...PLACES.map((place) => place.at)];
  const leg = Math.min(PLACES.length - 1, Math.floor(legs));
  return stops[leg] + (stops[leg + 1] - stops[leg]) * (legs - leg);
}

/** The point of the map to look at, for a window that shows only a part of it. */
function lookAt(legs: number) {
  const stops = [{ x: 610, y: 60 }, ...PLACES];
  const leg = Math.min(PLACES.length - 1, Math.floor(legs));
  const from = stops[leg];
  const to = stops[leg + 1];
  return {
    "--look-x": share(from.x + (to.x - from.x) * (legs - leg), -MAP_WIDTH),
    "--look-y": share(from.y + (to.y - from.y) * (legs - leg), -MAP_HEIGHT),
  } as React.CSSProperties;
}

/** Egypt as a stone engraving, with the route down the Nile. `legs` lights it as far as that stop. */
export function EgyptMap({ legs }: { legs: number }) {
  return (
    <div className="egypt-map" style={{ aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}`, ...lookAt(legs) }} aria-hidden="true">
      {/* A plain image: it is a drawing, and the browser keeps it as one flat layer. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/mce/egipto.svg" alt="" width={MAP_WIDTH} height={MAP_HEIGHT} />
      <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} fill="none">
        {PLACES.map((place, i) => (
          <path key={place.name} className="map-mark" d={MARKS[i]} transform={`translate(${place.x + MARK_SIDE[i]} ${place.y})`} />
        ))}
        <path className="map-ahead" d={ROUTE} />
        <path className="map-glow" d={ROUTE} pathLength={1} style={{ strokeDashoffset: 1 - alongRoute(legs) }} />
        <path className="map-walked" d={ROUTE} pathLength={1} style={{ strokeDashoffset: 1 - alongRoute(legs) }} />
      </svg>
      {PLACES.map((place, i) => (
        <span
          key={place.name}
          className="map-place"
          data-reached={legs >= i + 1 || undefined}
          style={{ left: share(place.x, MAP_WIDTH), top: share(place.y, MAP_HEIGHT) }}
        >
          <b>{place.name}</b>
        </span>
      ))}
      <i className="map-head" />
    </div>
  );
}
