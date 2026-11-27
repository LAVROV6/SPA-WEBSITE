// Hero illustration: a single sprig, drawn as a continuous line.
// The stem and each leaf animate with stroke-dashoffset (see globals.css).

const LEAF = 'M0 0 C 28 -8, 58 -34, 66 -78 C 26 -68, 4 -38, 0 0 Z';
const VEIN = 'M2 -3 C 20 -26, 40 -50, 62 -72';

// y runs up the stem; flip mirrors the leaf to the left side.
const leaves = [
  { x: 196, y: 422, rot: 6, s: 1.15, flip: true, delay: 0.7 },
  { x: 198, y: 384, rot: -6, s: 1.2, flip: false, delay: 0.9 },
  { x: 206, y: 330, rot: 8, s: 1.05, flip: true, delay: 1.2 },
  { x: 210, y: 292, rot: -4, s: 1.1, flip: false, delay: 1.4 },
  { x: 206, y: 238, rot: 6, s: 0.92, flip: true, delay: 1.7 },
  { x: 202, y: 198, rot: -2, s: 0.95, flip: false, delay: 1.9 },
  { x: 197, y: 146, rot: 4, s: 0.75, flip: true, delay: 2.2 },
  { x: 203, y: 104, rot: -2, s: 0.72, flip: false, delay: 2.4 },
  { x: 200, y: 44, rot: -14, s: 0.6, flip: false, delay: 2.7 },
];

export default function Sprig({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role="img"
      aria-label="A line drawing of a leafy sprig"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        className="draw"
        pathLength={1}
        d="M200 480 C 188 380, 226 290, 204 200 C 190 140, 212 90, 200 36"
      />
      {leaves.map((l, i) => (
        <g
          key={i}
          transform={`translate(${l.x} ${l.y}) scale(${l.flip ? -l.s : l.s} ${l.s}) rotate(${l.rot})`}
        >
          <path
            className="fill-in"
            style={{ animationDelay: `${l.delay + 1.2}s` }}
            d={LEAF}
            fill="#8E9A6B"
            fillOpacity="0.45"
            stroke="none"
          />
          <path
            className="draw"
            pathLength={1}
            style={{ animationDelay: `${l.delay}s` }}
            d={LEAF}
          />
          <path
            className="draw"
            pathLength={1}
            style={{ animationDelay: `${l.delay + 0.4}s` }}
            d={VEIN}
            strokeWidth="1.2"
          />
        </g>
      ))}
    </svg>
  );
}
