"use client";

import { useEffect, useRef } from "react";
import { drawTile, drawWall, type Wall } from "@/lib/tiles";

const REACH = 1.9; // Tiles around the pointer that light up
const RISE_S = 0.05; // How quickly a tile takes its light
const FALL_S = 0.45; // How slowly it loses it
const STRENGTH = 0.1;
const BEHIND_TEXT = 0.1; // Share of the light left where there is something to read
const NONE = 0.01;
const STILL_MS = 60; // The pointer rests when it has not moved for this long. From then on the browser finishes the motion without a script.
const FADE_MS = 1000; // The lit tiles go out

const ALLOWED = "(prefers-reduced-motion: no-preference) and (forced-colors: none)";
const READABLE = ["a", "button", "h1", "h2", "h3", "h4", "p", "dt", "dd", "time", "img", ".small", ".graph", ".graph-foot", ".event", ".identity", ".tag", ".footer"].map((s) => `.page ${s}`).join();
const LOOK_AGAIN_MS = 1000; // How long the noted places of the texts are trusted

type Place = { left: number; right: number; top: number; bottom: number }; // From the left of the window and the top of the page
type Cell = { col: number; row: number; light: number; goal: number };

const mix = (a: number, b: number, share: number) => a + (b - a) * share;

function startLights(root: HTMLElement) {
  const [tiles, sparks] = root.querySelectorAll("canvas");
  const pen = sparks.getContext("2d")!;
  // The wall is hundreds of small shapes, drawn once. The processor does that faster and more evenly than the graphics chip,
  // and "willReadFrequently" leaves it to the processor.
  const brush = tiles.getContext("2d", { willReadFrequently: true })!;
  const stamp = document.createElement("canvas");
  let scale = 1; // Pixels of the screen per pixel of the page
  const cells = new Map<string, Cell>();
  const allowed = window.matchMedia(ALLOWED);
  let wall: Wall = { width: 0, height: 0, cell: 44, left: 0, right: 0 };
  let last: { x: number; y: number } | null = null;
  let frame = 0;
  let movedAt = -Infinity;
  let fading: Animation | undefined;
  let before = 0;
  let places: Place[] = [];
  let notedAt = -Infinity;

  // ---------- the wall ----------

  const fit = (canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, width: number, height: number) => {
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
  };

  // A lit tile. Several light up at once, and copying a finished one is cheaper than drawing each anew.
  const makeStamp = (color: string) => {
    const context = stamp.getContext("2d")!;
    fit(stamp, context, wall.cell, wall.cell);
    drawTile(context, 0, 0, wall.cell);
    context.fillStyle = context.strokeStyle = color;
    context.globalAlpha = STRENGTH;
    context.fill();
    context.globalAlpha = STRENGTH * 3;
    context.stroke();
  };

  const draw = () => {
    const style = getComputedStyle(root);
    const read = (name: string) => style.getPropertyValue(name).trim();
    const column = document.querySelector(".page")?.getBoundingClientRect();
    wall = { cell: parseFloat(read("--cell")), width: Math.max(1, root.clientWidth), height: Math.max(1, root.clientHeight), left: column?.left ?? 0, right: column?.right ?? 0 };
    scale = Math.min(2, window.devicePixelRatio || 1);
    fit(tiles, brush, wall.width, wall.height);
    fit(sparks, pen, wall.width, wall.height);
    drawWall(brush, wall, { face: read("--tile-face"), edge: read("--tile-edge") });
    makeStamp(read("--ink"));
  };

  // ---------- the tiles around the pointer ----------

  // Asking the browser what lies under every tile is slow. So the places of all texts are noted once and then only compared.
  const notePlaces = () => {
    if (performance.now() - notedAt < LOOK_AGAIN_MS) return;
    notedAt = performance.now();
    places = [];
    for (const el of document.querySelectorAll(READABLE)) {
      const box = el.getBoundingClientRect();
      if (box.width) places.push({ left: box.left, right: box.right, top: box.top + window.scrollY, bottom: box.bottom + window.scrollY });
    }
  };

  const isBehindText = (col: number, row: number) => {
    const { cell } = wall;
    const x = col * cell;
    const y = row * cell + window.scrollY;
    return places.some((p) => p.left < x + cell && p.right > x && p.top < y + cell && p.bottom > y);
  };

  const give = (col: number, row: number, amount: number) => {
    if (col < 0 || row < 0) return;
    const key = `${col},${row}`;
    let cell = cells.get(key);
    if (!cell || cell.goal < amount) {
      const goal = isBehindText(col, row) ? amount * BEHIND_TEXT : amount;
      if (!cell) cells.set(key, (cell = { col, row, light: 0, goal }));
      cell.goal = Math.max(cell.goal, goal);
    }
  };

  const spread = (x: number, y: number) => {
    const { cell } = wall;
    const col = Math.floor(x / cell);
    const row = Math.floor(y / cell);
    const around = Math.ceil(REACH);
    for (let i = -around; i <= around; i++) {
      for (let j = -around; j <= around; j++) {
        const far = Math.hypot((col + i + 0.5) * cell - x, (row + j + 0.5) * cell - y) / cell;
        if (far < REACH) give(col + i, row + j, 1 - far / REACH);
      }
    }
  };

  const tick = (now: number) => {
    const passed = Math.min(0.05, (now - before) / 1000);
    before = now;
    const rise = 1 - Math.exp(-passed / RISE_S);
    const fall = Math.exp(-passed / FALL_S);
    pen.clearRect(0, 0, wall.width, wall.height);
    for (const [key, cell] of cells) {
      cell.light += (cell.goal - cell.light) * rise;
      cell.goal *= fall;
      if (cell.goal < NONE && cell.light < NONE) {
        cells.delete(key);
        continue;
      }
      pen.globalAlpha = cell.light;
      pen.drawImage(stamp, cell.col * wall.cell, cell.row * wall.cell, wall.cell, wall.cell);
    }
    const isBusy = now - movedAt < STILL_MS;
    frame = isBusy ? requestAnimationFrame(tick) : 0;
    if (!isBusy) handOver();
  };

  // The pointer rests: the browser lets the lit tiles go out, all at once.
  const handOver = () => {
    fading = sparks.animate({ opacity: [1, 0] }, { duration: FADE_MS, easing: "ease-out", fill: "forwards" });
    fading.finished.then(() => {
      cells.clear();
      pen.clearRect(0, 0, wall.width, wall.height);
      sparks.style.visibility = "";
    }, () => {});
  };

  const takeOver = () => {
    if (!fading) return;
    const left = 1 - (fading.effect?.getComputedTiming().progress ?? 1);
    for (const cell of cells.values()) {
      cell.light *= left;
      cell.goal *= left;
    }
    fading.cancel();
    fading = undefined;
  };

  // Draws only while something is lit.
  const wake = () => {
    notePlaces();
    if (frame) return;
    takeOver();
    before = performance.now();
    sparks.style.visibility = "visible";
    frame = requestAnimationFrame(tick);
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !allowed.matches) return;
    if ((e.target as Element).closest(".panel, dialog")) {
      last = null;
      return;
    }
    movedAt = performance.now();
    wake();
    const { clientX: x, clientY: y } = e;
    // A fast pointer skips tiles between two events, so the way in between is filled in.
    const steps = last ? Math.min(12, Math.ceil(Math.hypot(x - last.x, y - last.y) / wall.cell)) : 1;
    const start = last ?? { x, y };
    for (let i = 1; i <= Math.max(1, steps); i++) spread(mix(start.x, x, i / Math.max(1, steps)), mix(start.y, y, i / Math.max(1, steps)));
    last = { x, y };
  };

  // The tiles stay in the window while the page moves, so text can slide over a lit one.
  const onScroll = () => {
    if (fading?.playbackRate === 1) fading.updatePlaybackRate(4);
    for (const cell of cells.values()) cell.goal = Math.min(cell.goal, BEHIND_TEXT);
  };

  // ---------- start ----------

  draw();
  root.classList.add("is-there");

  let isFirst = true;
  const sizes = new ResizeObserver(() => {
    // It also reports the size it starts with.
    if (isFirst) return (isFirst = false);
    draw();
  });
  sizes.observe(root);
  const themes = new MutationObserver(draw);
  themes.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const listeners = new AbortController();
  const passive = { passive: true, signal: listeners.signal };
  document.addEventListener("pointermove", onMove, passive);
  document.addEventListener("scroll", onScroll, passive);

  return () => {
    listeners.abort();
    sizes.disconnect();
    themes.disconnect();
    cancelAnimationFrame(frame);
    fading?.cancel();
  };
}

// The wall of tiles behind everything. It rests. Only the tiles around the mouse light up a little and fade again.
export function GridLights() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => (root.current ? startLights(root.current) : undefined), []);
  return (
    <div ref={root} className="lights" aria-hidden="true">
      <canvas className="lights-tiles" />
      <canvas className="lights-sparks" />
    </div>
  );
}
