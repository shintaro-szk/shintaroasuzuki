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
