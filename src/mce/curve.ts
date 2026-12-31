/**
 * The infinity of the logo, as a path for the photo cards.
 * `along` runs through both loops from -1 (Club) to 1 (trip), `across` is the width of the loop,
 * and `depth` is 1 or -1 at the crossing, where one strand passes in front of the other.
 */
export type Spot = { along: number; across: number; depth: number; turn: number };

const SAMPLES = 480;
/** How far around the crossing a card takes to turn over, in radians. */
const TURN_WIDTH = 0.62;

const smooth = (x: number) => {
  const v = Math.min(1, Math.max(0, x));
  return v * v * (3 - 2 * v);
};

function spotAt(t: number): Spot {
  const half = t < Math.PI ? 0 : 1;
  const crossing = Math.PI / 2 + half * Math.PI;
  // Every card has a Club photo in front and a trip photo behind: it turns over at the crossing.
  const turned = smooth((t - crossing) / TURN_WIDTH / 2 + 0.5);
  return {
    along: Math.cos(t),
    across: Math.sin(2 * t),
    depth: Math.sin(t),
    turn: 180 + half * 180 + turned * 180,
  };
}

/** Evenly spaced spots: without this the cards bunch up at the ends of the loops. `ratio` is length over width. */
export function buildCurve(ratio: number): (progress: number) => Spot {
  const lengths = [0];
  let previous = spotAt(0);
  for (let i = 1; i <= SAMPLES; i++) {
    const spot = spotAt((i / SAMPLES) * Math.PI * 2);
    lengths.push(lengths[i - 1] + Math.hypot((spot.along - previous.along) * ratio, spot.across - previous.across));
    previous = spot;
  }
  const total = lengths[SAMPLES];

  return (progress) => {
    const target = (((progress % 1) + 1) % 1) * total;
    let low = 0;
    let high = SAMPLES;
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if (lengths[middle] <= target) low = middle;
      else high = middle;
    }
    const t = (low + (target - lengths[low]) / (lengths[high] - lengths[low])) / SAMPLES;
    return spotAt(t * Math.PI * 2);
  };
}
