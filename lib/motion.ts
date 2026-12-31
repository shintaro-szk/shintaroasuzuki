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

// What moves on its own waits this long, so the page has the computer to itself while it loads.
export const SETTLE_MS = 1500;

type Trip = {
  speed: number; // Units per second
  tail: number; // Length of what it draws behind it. After a corner, it takes this far to swing round.
  unit?: string;
  pause?: number; // Seconds out of sight before the next round. Without a pause, the line has to be a closed one.
  delay?: number;
};

// Sends an element along a line, again and again. Only its place, angle and opacity change, so the browser does all of it without a script.
export function travel(el: HTMLElement, points: Point[], { speed, tail, unit = "px", pause = 0, delay = 0 }: Trip) {
  const legs = points.slice(1).map(([x, y], i) => ({ x: points[i][0], y: points[i][1], dx: x - points[i][0], dy: y - points[i][1] }));
  const lengths = legs.map((l) => Math.hypot(l.dx, l.dy));
  const total = lengths.reduce((sum, l) => sum + l, 0);
  const duration = (total / speed + pause) * 1000;
  const frames: Keyframe[] = [];
  let before = 0;
  let angle = Math.atan2(legs[0].dy, legs[0].dx);

  const add = (leg: number, far: number, opacity = 1) => {
    const { x, y, dx, dy } = legs[leg];
    const share = far / lengths[leg];
    frames.push({
      transform: `translate(${(x + dx * share).toFixed(3)}${unit}, ${(y + dy * share).toFixed(3)}${unit}) rotate(${angle.toFixed(4)}rad)`,
      opacity,
      offset: Math.min(1, ((before + far) / speed) * (1000 / duration)),
    });
  };

  add(0, 0, pause ? 0 : 1);
  legs.forEach((leg, i) => {
    const turn = Math.atan2(leg.dy, leg.dx) - angle;
    // The short way round.
    angle += Math.atan2(Math.sin(turn), Math.cos(turn));
    add(i, Math.min(tail, lengths[i] / 2));
    const isLast = i === legs.length - 1;
    if (isLast && pause) add(i, Math.max(lengths[i] - tail, lengths[i] / 2));
    add(i, lengths[i], isLast && pause ? 0 : 1);
    before += lengths[i];
  });
  if (pause) frames.push({ ...frames[frames.length - 1], offset: 1 });
  return el.animate(frames, { duration, delay, iterations: Infinity, fill: "backwards" });
}

const IDLE_MS = 30_000;
const FADE_MS = 1500; // Matches .is-resting in globals.css
const INPUTS = ["pointermove", "pointerdown", "keydown", "scroll", "resize"];

// What moves on its own keeps the browser drawing. So it fades out and stops when nobody has touched the page for a while,
// and goes on with the next touch. Returns a function that ends the watch.
export function restWhenIdle(el: HTMLElement, trips: () => Animation[], onChange?: (awake: boolean) => void) {
  let awake = true;
  let touchedAt = performance.now();
  let timer: ReturnType<typeof setTimeout>;

  const look = () => {
    const left = touchedAt + IDLE_MS - performance.now();
    if (left > 0) return void (timer = setTimeout(look, left));
    awake = false;
    el.classList.add("is-resting");
    onChange?.(false);
    timer = setTimeout(() => trips().forEach((t) => t.pause()), FADE_MS);
  };
  const touch = () => {
    touchedAt = performance.now();
    if (awake) return;
    awake = true;
    clearTimeout(timer);
    trips().forEach((t) => t.play());
    el.classList.remove("is-resting");
    onChange?.(true);
    look();
  };

  look();
  const listeners = new AbortController();
  INPUTS.forEach((name) => window.addEventListener(name, touch, { passive: true, capture: true, signal: listeners.signal }));
  return () => {
    listeners.abort();
    clearTimeout(timer);
  };
}
