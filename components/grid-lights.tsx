"use client";

import { useEffect, useRef } from "react";

const REACH = 2.4; // Squares around the pointer that light up
const RISE_S = 0.05; // How quickly a square takes its light
const FALL_S = 0.45; // How slowly it loses it
const WAVE_SPEED = 13; // Squares per second
const WAVE_REACH = 7;
const BEHIND_TEXT = 0.1; // Share of the light left where there is something to read
const NONE = 0.01;

const ALLOWED = "(prefers-reduced-motion: no-preference) and (forced-colors: none)";
const CONTROLS = "a, button, dialog";
const READABLE = ["a", "button", "h1", "h2", "h3", "h4", "p", "dt", "dd", "time", "blockquote", "img", ".small", ".graph", ".graph-foot", ".skill", ".identity", ".tag", ".footer"].map((s) => `.page ${s}`).join();
const LOOK_AGAIN_MS = 1000; // How long the noted places of the texts are trusted

type Place = { left: number; right: number; top: number; bottom: number }; // From the left of the grid and the top of the page
type Cell = { col: number; row: number; light: number; goal: number };
type Wave = { x: number; y: number; start: number; reached: number };

// About one square in nine is vermilion. The same square always has the same color.
const isRed = (col: number, row: number) => (col * 7 + row * 11) % 9 === 0;

function startLights(canvas: HTMLCanvasElement) {
  const pen = canvas.getContext("2d")!;
  const cells = new Map<string, Cell>();
  const allowed = window.matchMedia(ALLOWED);
  let waves: Wave[] = [];
  let size = 44;
  let left = 0;
  let red = "";
  let teal = "";
  let last: { x: number; y: number } | null = null;
  let frame = 0;
  let before = 0;
  let places: Place[] = [];
  let notedAt = -Infinity;

  const measure = () => {
    const box = canvas.getBoundingClientRect();
    const scale = Math.min(2, window.devicePixelRatio || 1);
    left = box.left;
    canvas.width = Math.round(box.width * scale);
    canvas.height = Math.round(box.height * scale);
    pen.scale(scale, scale);
  };

  // The theme can have changed since the last time.
  const readColors = () => {
    const style = getComputedStyle(canvas);
    size = parseFloat(style.getPropertyValue("--cell"));
    red = style.getPropertyValue("--vermilion");
    teal = style.getPropertyValue("--link");
  };

  // Asking the browser what lies under every square is slow. So the places of all texts are noted once and then only compared.
  const notePlaces = () => {
    if (performance.now() - notedAt < LOOK_AGAIN_MS) return;
    notedAt = performance.now();
    places = [];
    for (const el of document.querySelectorAll(READABLE)) {
      const box = el.getBoundingClientRect();
      if (box.width) places.push({ left: box.left - left, right: box.right - left, top: box.top + window.scrollY, bottom: box.bottom + window.scrollY });
    }
  };

  const isBehindText = (col: number, row: number) => {
    const x = col * size;
    const y = row * size + window.scrollY;
    return places.some((p) => p.left < x + size && p.right > x && p.top < y + size && p.bottom > y);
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
    const col = Math.floor(x / size);
    const row = Math.floor(y / size);
    const around = Math.ceil(REACH);
    for (let i = -around; i <= around; i++) {
      for (let j = -around; j <= around; j++) {
        const far = Math.hypot((col + i + 0.5) * size - x, (row + j + 0.5) * size - y) / size;
        if (far < REACH) give(col + i, row + j, (1 - far / REACH) ** 1.4);
      }
    }
  };

  const roll = (now: number) => {
    waves = waves.filter((w) => w.reached < WAVE_REACH);
    for (const w of waves) {
      const radius = Math.min(WAVE_REACH, ((now - w.start) / 1000) * WAVE_SPEED);
      const reach = Math.ceil(radius);
      const col = Math.floor(w.x / size);
      const row = Math.floor(w.y / size);
      for (let i = -reach; i <= reach; i++) {
        for (let j = -reach; j <= reach; j++) {
          const far = Math.hypot(i, j);
          if (far > w.reached - 0.5 && far <= radius) give(col + i, row + j, 0.8 * (1 - far / (WAVE_REACH + 1)));
        }
      }
      w.reached = radius;
    }
  };

  const tick = (now: number) => {
    const passed = Math.min(0.05, (now - before) / 1000);
    before = now;
    roll(now);
    const rise = 1 - Math.exp(-passed / RISE_S);
    const fall = Math.exp(-passed / FALL_S);
    pen.clearRect(0, 0, canvas.width, canvas.height);
    for (const [key, cell] of cells) {
      cell.light += (cell.goal - cell.light) * rise;
      cell.goal *= fall;
      if (cell.goal < NONE && cell.light < NONE) {
        cells.delete(key);
        continue;
      }
      const hot = isRed(cell.col, cell.row);
      const x = cell.col * size;
      const y = cell.row * size;
      pen.fillStyle = pen.strokeStyle = hot ? red : teal;
      pen.globalAlpha = cell.light * (hot ? 0.5 : 0.14);
      pen.fillRect(x, y, size - 1, size - 1);
      pen.globalAlpha = cell.light * 0.7;
      pen.strokeRect(x - 0.5, y - 0.5, size, size);
    }
    frame = cells.size > 0 || waves.length > 0 ? requestAnimationFrame(tick) : 0;
    if (!frame) canvas.style.visibility = "";
  };

  // Draws only while something is lit.
  const wake = () => {
    notePlaces();
    if (frame) return;
    readColors();
    before = performance.now();
    canvas.style.visibility = "visible";
    frame = requestAnimationFrame(tick);
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !allowed.matches) return;
    if (e.clientX < left || document.querySelector("dialog[open]")) {
      last = null;
      return;
    }
    wake();
    const x = e.clientX - left;
    const y = e.clientY;
    // A fast pointer skips squares between two events, so the way in between is filled in.
    const steps = last ? Math.min(12, Math.ceil(Math.hypot(x - last.x, y - last.y) / size)) : 1;
    const start = last ?? { x, y };
    for (let i = 1; i <= Math.max(1, steps); i++) spread(start.x + ((x - start.x) * i) / Math.max(1, steps), start.y + ((y - start.y) * i) / Math.max(1, steps));
    last = { x, y };
  };

  const onClick = (e: MouseEvent) => {
    if (!allowed.matches || e.clientX < left || (e.target as Element).closest(CONTROLS)) return;
    wake();
    waves.push({ x: e.clientX - left, y: e.clientY, start: performance.now(), reached: 0 });
  };

  // The squares stay in the window while the page moves, so text can slide over a lit one.
  const onScroll = () => {
    for (const cell of cells.values()) cell.goal = Math.min(cell.goal, BEHIND_TEXT);
  };

  measure();
  const listeners = new AbortController();
  const passive = { passive: true, signal: listeners.signal };
  document.addEventListener("pointermove", onMove, passive);
  document.addEventListener("click", onClick, passive);
  document.addEventListener("scroll", onScroll, passive);
  const sizes = new ResizeObserver(measure);
  sizes.observe(canvas);
  return () => {
    listeners.abort();
    sizes.disconnect();
    cancelAnimationFrame(frame);
  };
}

// The grid of the sidebar, carried on across the page. Its squares light up around the pointer and fade,
// and a click or tap on a free spot sends one wave. Nothing moves by itself.
export function GridLights() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => (canvas.current ? startLights(canvas.current) : undefined), []);
  return <div className="lights" aria-hidden="true"><canvas ref={canvas} /></div>;
}
