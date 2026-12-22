import { LOGO } from "@/components/logo";
import { SECTIONS } from "@/lib/data";

type Point = [number, number];

// The middle line of the logo when it lies on its side, in the units of the logo.
const LINE: Point[] = [
  [-6, 6], [-7, 6], [-9.8, 3.2], [-9.8, -3.2], [-7, -6], [-6, -6],
  [6, 6], [7, 6], [9.8, 3.2], [9.8, -3.2], [7, -6], [6, -6],
];
const EDGES = LINE.map((from, i) => {
  const to = LINE[(i + 1) % LINE.length];
  return { from, to, length: Math.hypot(to[0] - from[0], to[1] - from[1]) };
});
const LENGTH = EDGES.reduce((sum, e) => sum + e.length, 0);

// The menu items are evenly spaced stops on that line. After the last one it starts over.
function stop(index: number): Point {
  let left = (((index + SECTIONS.length) % SECTIONS.length) / SECTIONS.length) * LENGTH;
  for (const { from, to, length } of EDGES) {
    if (left <= length) {
      const t = left / length;
      return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t];
    }
    left -= length;
  }
  return LINE[0];
}

const at = ([x, y]: Point) => `${x.toFixed(2)}px ${y.toFixed(2)}px`;

// The menu as an infinity loop, behind the page title. The solid box is this page, the open box is the next one.
export function Track({ index }: { index: number }) {
  const style = { "--from": at(stop(index - 1)), "--here": at(stop(index)), "--next": at(stop(index + 1)) } as React.CSSProperties;
  return (
    <svg className="track" viewBox="-12 -8 24 16" style={style} aria-hidden="true">
      <g transform="rotate(90)">
        <path d={LOGO.s} />
        <path d={LOGO.upper} />
        <path d={LOGO.lower} />
      </g>
      <rect className="track-next" x="-0.8" y="-0.8" width="1.6" height="1.6" />
      <rect className="track-here" x="-0.95" y="-0.95" width="1.9" height="1.9" />
    </svg>
  );
}
