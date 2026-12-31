"use client";

import { useEffect, useRef } from "react";
import { isStill } from "@/lib/motion";

type Point = [x: number, y: number];

// Scroll timelines are not in TypeScript's browser types yet.
type ScrollTimelineClass = new (options: { source: Element }) => AnimationTimeline;
const scrollTimeline = () => (window as unknown as { ScrollTimeline?: ScrollTimelineClass }).ScrollTimeline;

const EDGE = 34; // Largest distance between the text column and the line
const PAD = 12; // Room around the line inside its picture
const FADE = 60; // The box appears over this many pixels when the line starts below the middle of the window

const toPath = (points: Point[]) => `M${points.map(([x, y]) => `${x} ${y}`).join("L")}`;

// The way of the line through the page, in pixels from the top left of .main. It always goes down, straight or at 45 degrees like the logo,
// so for every height there is exactly one place on it. That is what lets the box ride it by moving sideways only.
function route(main: HTMLElement, half: number, height: number): Point[] | null {
  const page = main.querySelector(".page");
  if (!page) return null;
  const origin = main.getBoundingClientRect();
  const column = page.getBoundingClientRect().right - origin.left;
  const rail = Math.round(column + Math.min((origin.width - column) / 2, EDGE));
  const points: Point[] = [];

  // It begins on the right end of the large logo and leaves it for the margin.
  const mark = main.querySelector(".mark")?.getBoundingClientRect();
  if (mark?.width) {
    const unit = mark.width / 24;
    const x = mark.left - origin.left + mark.width / 2;
    const y = mark.top - origin.top + mark.height / 2;
    const end = x + 9.8 * unit;
    points.push([x + 7 * unit, y - 6 * unit], [end, y - 3.2 * unit], [end, y + 3.2 * unit], [rail, y + 3.2 * unit + rail - end]);
  } else {
    points.push([rail, half]);
  }

  for (const chip of main.querySelectorAll(".chip-stop")) {
    const box = chip.getBoundingClientRect();
    if (!box.width) continue;
    const x = box.left - origin.left + box.width / 2;
    const top = box.top - origin.top;
    const bottom = top + box.height;
    const aside = rail - x;
    if (top - aside < points[points.length - 1][1]) continue;
    points.push([rail, top - aside], [x, top], [x, bottom], [rail, bottom + aside]);
  }

  const last = points[points.length - 1][1];
  points.push([rail, Math.max(last + 1, height - half)]);
  return points.map(([x, y]) => [Math.round(x), Math.round(y)]);
}

// Where the box is sideways for each step of the scroll. The box stays at the middle of the window.
function ride(points: Point[], half: number, range: number): Keyframe[] {
  const frames: Keyframe[] = [];
  const add = (x: number, y: number, opacity: number) => frames.push({ offset: Math.min(1, Math.max(0, (y - half) / range)), transform: `translateX(${x}px)`, opacity });
  const first = points[0];
  if (first[1] > half) {
    add(first[0], half, 0);
    add(first[0], Math.max(half, first[1] - FADE), 0);
  }
  points.forEach(([x, y], i) => {
    if (y >= half) return add(x, y, 1);
    const [nextX, nextY] = points[i + 1] ?? [x, y];
    if (nextY > half) add(x + ((nextX - x) * (half - y)) / (nextY - y), half, 1);
  });
  return frames;
}

function startCircuit(root: HTMLElement) {
  const main = root.parentElement!;
  const [line, past] = root.querySelectorAll("svg");
  const view = root.querySelector<HTMLElement>(".circuit-view")!;
  const box = root.querySelector<HTMLElement>(".circuit-box")!;
  let motions: Animation[] = [];
  let frame = 0;

  const draw = () => {
    frame = 0;
    const windowHeight = document.documentElement.clientHeight;
    const half = windowHeight / 2;
    const height = main.offsetHeight;
    const range = height - windowHeight;
    const points = route(main, half, height);
    motions.forEach((m) => m.cancel());
    motions = [];
    // On phones the line lies under the top bar instead (see components/topbar.tsx).
    if (!points || range <= 0 || !root.getClientRects().length) return;

    const left = Math.min(...points.map(([x]) => x)) - PAD;
    const width = Math.max(...points.map(([x]) => x)) + PAD - left;
    for (const svg of [line, past]) {
      svg.setAttribute("viewBox", `${left} 0 ${width} ${height}`);
      svg.style.cssText = `left:${left}px;width:${width}px;height:${height}px`;
      svg.querySelectorAll("path").forEach((path) => path.setAttribute("d", toPath(points)));
    }
    const [endX, endY] = points[points.length - 1];
    line.querySelector("rect")!.setAttribute("transform", `translate(${endX} ${endY})`);
    view.style.height = `${windowHeight}px`;

    const Timeline = scrollTimeline();
    root.classList.toggle("is-live", !!Timeline && !isStill());
    if (!Timeline || isStill()) return;
    // The browser ties both to the scroll position, so they cannot fall behind the page.
    const timeline = new Timeline({ source: document.documentElement });
    motions = [
      past.animate([{ transform: "none" }, { transform: `translateY(${-range}px)` }], { timeline, fill: "both" }),
      box.animate(ride(points, half, range), { timeline, fill: "both" }),
    ];
  };

  const redraw = () => {
    frame ||= requestAnimationFrame(draw);
  };
  const sizes = new ResizeObserver(redraw);
  sizes.observe(main);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  still.addEventListener("change", redraw);
  window.addEventListener("resize", redraw);
  return () => {
    cancelAnimationFrame(frame);
    motions.forEach((m) => m.cancel());
    sizes.disconnect();
    still.removeEventListener("change", redraw);
    window.removeEventListener("resize", redraw);
  };
}

// One line from the large logo down to the links, past the chip of every section. The red box rides it at the middle of the window,
// and the line is red above it. Decoration only: without scroll timelines, or with reduced motion, it is a finished line.
export function Circuit() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => (root.current ? startCircuit(root.current) : undefined), []);
  return (
    <div ref={root} className="circuit" aria-hidden="true">
      <svg><path /><rect x="-8" y="-8" width="16" height="16" /></svg>
      <div className="circuit-view">
        <div className="circuit-past"><svg><path className="circuit-glow" /><path /></svg></div>
        <div className="circuit-box" />
      </div>
    </div>
  );
}
