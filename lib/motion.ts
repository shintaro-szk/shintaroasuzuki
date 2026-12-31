import type { Point } from "@/lib/tiles";

// The curves of globals.css (--soft, --spring) for motion that starts in a script.
export const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";

export const isStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Look = { opacity?: number; transform?: string; clipPath?: string };

// Moves an element from wherever it is right now, so a new motion can take over from a running one without a jump.
export function glide(el: HTMLElement, to: Look, duration: number, from?: Look) {
  const { opacity, transform } = getComputedStyle(el);
  const running = el.getAnimations();
  const motion = el.animate([from && running.length === 0 ? from : { opacity, transform }, to], { duration: isStill() ? 0 : duration, easing: SOFT, fill: "both" });
  running.forEach((a) => a.cancel());
  return motion;
}

// Sends an element along a line once. Only its place, angle and opacity change, so the browser does all of it without a script.
// `speed` is in units per second. `tail` is the length of what it draws behind it: after a corner, it takes this far to swing round.
export function travel(el: HTMLElement, points: Point[], { speed, tail, unit, delay }: { speed: number; tail: number; unit: string; delay: number }) {
  const legs = points.slice(1).map(([x, y], i) => ({ x: points[i][0], y: points[i][1], dx: x - points[i][0], dy: y - points[i][1] }));
  const lengths = legs.map((l) => Math.hypot(l.dx, l.dy));
  const total = lengths.reduce((sum, l) => sum + l, 0);
  const frames: Keyframe[] = [];
  let before = 0;
  let angle = Math.atan2(legs[0].dy, legs[0].dx);

  const add = (leg: number, far: number, opacity = 1) => {
    const { x, y, dx, dy } = legs[leg];
    const share = far / lengths[leg];
    frames.push({
      transform: `translate(${(x + dx * share).toFixed(3)}${unit}, ${(y + dy * share).toFixed(3)}${unit}) rotate(${angle.toFixed(4)}rad)`,
      opacity,
      offset: Math.min(1, (before + far) / total),
    });
  };

  add(0, 0, 0);
  legs.forEach((leg, i) => {
    const turn = Math.atan2(leg.dy, leg.dx) - angle;
    // The short way round.
    angle += Math.atan2(Math.sin(turn), Math.cos(turn));
    const isLast = i === legs.length - 1;
    add(i, Math.min(tail, lengths[i] / 2));
    if (isLast) add(i, Math.max(lengths[i] - tail, lengths[i] / 2));
    add(i, lengths[i], isLast ? 0 : 1);
    before += lengths[i];
  });
  return el.animate(frames, { duration: (total / speed) * 1000, delay });
}
