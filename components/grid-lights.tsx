"use client";

import { useEffect, useRef } from "react";
import { restWhenIdle, SETTLE_MS, SOFT, travel } from "@/lib/motion";
import { HOME } from "@/lib/site";
import { clearOf, drawLines, drawTile, drawWall, wallLines, type Paint, type Point, type Wall } from "@/lib/tiles";

const REACH = 2.4; // Tiles around the pointer that light up
const RISE_S = 0.05; // How quickly a tile takes its light
const FALL_S = 0.45; // How slowly it loses it
const WAVE_SPEED = 13; // Tiles per second
const WAVE_REACH = 7;
const BEHIND_TEXT = 0.1; // Share of the light left where there is something to read
const NONE = 0.01;

const LAMP = 400; // Radius of the soft light, in pixels
const VEIL = 512; // Side of the picture that covers the wall around the light. It is stretched, so a small one does.
const FOLLOW_S = 0.22; // How far the light lags behind the pointer
const STILL_MS = 60; // The pointer rests when it has not moved for this long. From then on the browser finishes the motion without a script.
const ARRIVE_MS = 900; // The light covers the rest of its way
const FADE_MS = 1000; // The lit tiles go out
const REST_MS = 2200; // It drifts on when the pointer has been still for this long
const VISIT_AFTER_MS = 150;
const VISIT_MS = 1100;
const DRIFT: Point[] = [[0.74, 0.22], [0.92, 0.62], [0.55, 0.86], [0.14, 0.7], [0.36, 0.18]]; // Shares of the window
const DRIFT_MS = 9000; // From one of these places to the next
const RUN_SPEED = 150; // Pixels per second of the lights on the lines
const OPENING_MS = 1100; // The first visit: the wall grows out of the logo, and its tiles light up
const OPENING_LIGHT = 0.7;
const OPENING_GLOW = 5; // The light of a new tile is gone when the wall has grown by this many more

const ALLOWED = "(prefers-reduced-motion: no-preference) and (forced-colors: none)";
const CONTROLS = "a, button, dialog, .panel, .topbar, .dock";
const READABLE = ["a", "button", "h1", "h2", "h3", "h4", "p", "dt", "dd", "time", "img", ".small", ".graph", ".graph-foot", ".event", ".identity", ".tag", ".footer"].map((s) => `.page ${s}`).join();
const LOOK_AGAIN_MS = 1000; // How long the noted places of the texts are trusted

type Place = { left: number; right: number; top: number; bottom: number }; // From the left of the window and the top of the page
type Cell = { col: number; row: number; light: number; goal: number };
type Wave = { x: number; y: number; start: number; reached: number };

// About one tile in nine lights up in red. The same tile always has the same color.
const isRed = (col: number, row: number) => (col * 7 + row * 11) % 9 === 0;
// About one in three lights up while the wall opens
const isGreeting = (col: number, row: number) => (col * 5 + row * 3) % 7 < 2;

const mix = (a: number, b: number, share: number) => a + (b - a) * share;

function startLights(root: HTMLElement) {
  const [tiles, veil, sparks] = root.querySelectorAll("canvas");
  const runs = root.querySelectorAll<HTMLElement>(".run");
  const pen = sparks.getContext("2d")!;
  const front = tiles.getContext("2d")!;
  // The wall is hundreds of small shapes. They are drawn once, out of sight, and then only copied.
  // The processor draws them faster and more evenly than the graphics chip, and "willReadFrequently" leaves it to the processor.
  const print = document.createElement("canvas");
  const brush = print.getContext("2d", { willReadFrequently: true })!;
  let stamps: { hot: HTMLCanvasElement; cool: HTMLCanvasElement };
  let scale = 1; // Pixels of the screen per pixel of the page
  const cells = new Map<string, Cell>();
  const allowed = window.matchMedia(ALLOWED);
  let wall: Wall = { width: 0, height: 0, cell: 44, left: 0, right: 0 };
  let paint: Paint & { veil: string; glow: string; hot: string; cool: string };
  let waves: Wave[] = [];
  let last: { x: number; y: number } | null = null;
  let frame = 0;
  let movedAt = -Infinity;
  let fading: Animation | undefined;
  let opening = 0;
  let before = 0;
  let places: Place[] = [];
  let notedAt = -Infinity;
  let trips: Animation[] = [];

  // ---------- the wall ----------

  const readPaint = () => {
    const style = getComputedStyle(root);
    const read = (name: string) => style.getPropertyValue(name).trim();
    wall.cell = parseFloat(read("--cell"));
    paint = {
      face: read("--tile-face"), edge: read("--tile-edge"), red: read("--tile-red"), steel: read("--tile-steel"), line: read("--tile-line"),
      veil: read("--veil"), glow: read("--tile-glow"), hot: read("--headline"), cool: read("--link"),
    };
  };

  const fit = (canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, width: number, height: number) => {
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
  };

  // A lit tile. Many light up at once, and copying a finished one is much cheaper than drawing each anew.
  const makeStamp = (color: string, strength: number) => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d")!;
    fit(canvas, context, wall.cell, wall.cell);
    drawTile(context, 0, 0, wall.cell);
    context.fillStyle = context.strokeStyle = color;
    context.globalAlpha = strength;
    context.fill();
    context.globalAlpha = 0.7;
    context.stroke();
    return canvas;
  };

  // Everything on the wall is drawn once, in full light. The veil lies over it and has a soft hole: the light is where the hole is.
  const drawVeil = () => {
    const brush = veil.getContext("2d")!;
    const side = Math.max(wall.width, wall.height) * 2;
    const middle = VEIL / 2;
    const reach = (LAMP / side) * VEIL;
    const hole = brush.createRadialGradient(middle, middle, 0, middle, middle, reach);
    for (let i = 0; i <= 8; i++) hole.addColorStop(i / 8, `rgb(0 0 0 / ${(1 - (i / 8) ** 2) ** 2})`);
    const glow = brush.createRadialGradient(middle, middle, 0, middle, middle, reach * 1.4);
    glow.addColorStop(0, paint.glow);
    glow.addColorStop(1, clearOf(brush, paint.glow));
    veil.width = veil.height = VEIL;
    brush.fillStyle = paint.veil;
    brush.fillRect(0, 0, VEIL, VEIL);
    brush.globalCompositeOperation = "destination-out";
    brush.fillStyle = hole;
    brush.fillRect(0, 0, VEIL, VEIL);
    brush.globalCompositeOperation = "source-over";
    brush.fillStyle = glow;
    brush.fillRect(0, 0, VEIL, VEIL);
    veil.style.width = veil.style.height = `${side}px`;
    veil.style.left = veil.style.top = `${-side / 2}px`;
  };

  const prepare = () => {
    cancelAnimationFrame(opening);
    readPaint();
    brush.clearRect(0, 0, wall.width, wall.height);
    drawWall(brush, wall, paint);
    drawLines(brush, wallLines(wall), paint, wall);
    drawVeil();
    stamps = { hot: makeStamp(paint.hot, 0.42), cool: makeStamp(paint.cool, 0.13) };
  };

  const showWall = () => {
    front.clearRect(0, 0, wall.width, wall.height);
    front.drawImage(print, 0, 0, wall.width, wall.height);
  };

  const drawAll = () => {
    prepare();
    showWall();
  };

  // The first visit: the wall grows out of the logo in rings of tiles, and some of the new tiles are lit for a moment.
  // It only draws when the next ring is due, because the page has a lot to do while it loads.
  const open = () => {
    prepare();
    notePlaces();
    const { cell } = wall;
    const logo = document.querySelector(".mark")?.getBoundingClientRect();
    const x = logo?.width ? logo.left + logo.width / 2 : wall.width / 2;
    const y = logo?.width ? logo.top + logo.height / 2 : wall.height / 3;
    const far = Math.hypot(Math.max(x, wall.width - x), Math.max(y, wall.height - y)) / cell + OPENING_GLOW;
    let start = 0;
    let shown = -1;
    const step = (now: number) => {
      start ||= now;
      const share = Math.min(1, (now - start) / OPENING_MS);
      if (share === 1) return showWall();
      opening = requestAnimationFrame(step);
      const ring = Math.floor(far * (1 - (1 - share) ** 2));
      if (ring === shown) return;
      for (let col = 0; col * cell < wall.width; col++) {
        for (let row = 0; row * cell < wall.height; row++) {
          const age = ring - Math.floor(Math.hypot((col + 0.5) * cell - x, (row + 0.5) * cell - y) / cell);
          // Rings that a slow frame skipped are caught up on.
          if (age < 0 || age > OPENING_GLOW + ring - shown) continue;
          front.clearRect(col * cell, row * cell, cell, cell);
          front.drawImage(print, col * cell * scale, row * cell * scale, cell * scale, cell * scale, col * cell, row * cell, cell, cell);
          if (age >= OPENING_GLOW || !isGreeting(col, row) || isBehindText(col, row)) continue;
          front.globalAlpha = OPENING_LIGHT * (1 - age / OPENING_GLOW);
          front.drawImage(isRed(col, row) ? stamps.hot : stamps.cool, col * cell, row * cell, cell, cell);
          front.globalAlpha = 1;
        }
      }
      shown = ring;
    };
    opening = requestAnimationFrame(step);
  };

  const measure = () => {
    const column = document.querySelector(".page")?.getBoundingClientRect();
    wall = { ...wall, width: Math.max(1, root.clientWidth), height: Math.max(1, root.clientHeight), left: column?.left ?? 0, right: column?.right ?? 0 };
    scale = Math.min(2, window.devicePixelRatio || 1);
    fit(print, brush, wall.width, wall.height);
    fit(tiles, front, wall.width, wall.height);
    fit(sparks, pen, wall.width, wall.height);
  };

  const sendRuns = () => {
    trips.forEach((t) => t.cancel());
    trips = allowed.matches ? wallLines(wall).map((line, i) => travel(runs[i], line, { speed: RUN_SPEED, tail: 34, pause: 3 + i, delay: SETTLE_MS + 900 * i })) : [];
  };

  // ---------- the light ----------

  const lamp = { x: 0, y: 0, goalX: 0, goalY: 0, follows: false };
  let drifting: Animation | undefined;
  let stop = 0; // The next place it drifts to
  let isAwake = true;
  let rest: ReturnType<typeof setTimeout>;
  const at = (x: number, y: number) => `translate(${x}px, ${y}px)`;

  // Takes the light over from a motion of the browser, at the place where it is right now.
  const hold = () => {
    if (!drifting) return;
    // Worked out from the motion itself. Reading it from the page would make the browser measure everything again.
    const done = drifting.effect?.getComputedTiming().progress ?? 1;
    lamp.x = mix(lamp.x, lamp.goalX, done);
    lamp.y = mix(lamp.y, lamp.goalY, done);
    veil.style.transform = at(lamp.x, lamp.y);
    drifting.cancel();
    drifting = undefined;
  };

  const send = (x: number, y: number, duration: number, easing: string, then: () => void) => {
    hold();
    lamp.goalX = x;
    lamp.goalY = y;
    const motion = veil.animate([{ transform: at(lamp.x, lamp.y) }, { transform: at(x, y) }], { duration, easing, fill: "both" });
    drifting = motion;
    motion.finished.then(then, () => {});
  };

  // From place to place, on and on. The browser does each way on its own, without a script.
  const drift = () => {
    if (!allowed.matches || !isAwake) return;
    const [x, y] = DRIFT[stop];
    stop = (stop + 1) % DRIFT.length;
    send(x * wall.width, y * wall.height, DRIFT_MS, "ease-in-out", drift);
  };

  const driftLater = () => {
    clearTimeout(rest);
    rest = setTimeout(drift, REST_MS);
  };

  const follow = (x: number, y: number) => {
    hold();
    lamp.goalX = x;
    lamp.goalY = y;
    lamp.follows = true;
    driftLater();
  };

  // A new section: the light passes over its chip, or over the large logo at the top. Unless the visitor leads it.
  const visit = (section: string | null) => {
    if (!allowed.matches || performance.now() - movedAt < REST_MS) return;
    clearTimeout(rest);
    // A click has a lot to do already, so the light sets off a moment later.
    rest = setTimeout(() => {
      const goal = document.querySelector(section === HOME ? ".mark" : `#${section} .chip-stop`)?.getBoundingClientRect();
      if (!goal?.width) return driftLater();
      send(goal.left + goal.width / 2, Math.min(Math.max(goal.top + goal.height / 2, 0), wall.height / 3), VISIT_MS, SOFT, driftLater);
    }, VISIT_AFTER_MS);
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
        if (far < REACH) give(col + i, row + j, (1 - far / REACH) ** 1.4);
      }
    }
  };

  const roll = (now: number) => {
    waves = waves.filter((w) => w.reached < WAVE_REACH);
    for (const w of waves) {
      const radius = Math.min(WAVE_REACH, ((now - w.start) / 1000) * WAVE_SPEED);
      const reach = Math.ceil(radius);
      const col = Math.floor(w.x / wall.cell);
      const row = Math.floor(w.y / wall.cell);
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
    if (cells.size > 0) pen.clearRect(0, 0, wall.width, wall.height);
    for (const [key, cell] of cells) {
      cell.light += (cell.goal - cell.light) * rise;
      cell.goal *= fall;
      if (cell.goal < NONE && cell.light < NONE) {
        cells.delete(key);
        continue;
      }
      pen.globalAlpha = cell.light;
      pen.drawImage(isRed(cell.col, cell.row) ? stamps.hot : stamps.cool, cell.col * wall.cell, cell.row * wall.cell, wall.cell, wall.cell);
    }
    if (lamp.follows) {
      const share = 1 - Math.exp(-passed / FOLLOW_S);
      lamp.x = mix(lamp.x, lamp.goalX, share);
      lamp.y = mix(lamp.y, lamp.goalY, share);
      veil.style.transform = at(lamp.x, lamp.y);
    }
    const isBusy = waves.length > 0 || now - movedAt < STILL_MS;
    frame = isBusy ? requestAnimationFrame(tick) : 0;
    if (!isBusy) handOver();
  };

  // The pointer rests: the browser brings the light to it and lets the lit tiles go out, all at once.
  const handOver = () => {
    if (lamp.follows) send(lamp.goalX, lamp.goalY, ARRIVE_MS, SOFT, () => {});
    lamp.follows = false;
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
    follow(e.clientX, e.clientY);
    movedAt = performance.now();
    wake();
    const { clientX: x, clientY: y } = e;
    // A fast pointer skips tiles between two events, so the way in between is filled in.
    const steps = last ? Math.min(12, Math.ceil(Math.hypot(x - last.x, y - last.y) / wall.cell)) : 1;
    const start = last ?? { x, y };
    for (let i = 1; i <= Math.max(1, steps); i++) spread(mix(start.x, x, i / Math.max(1, steps)), mix(start.y, y, i / Math.max(1, steps)));
    last = { x, y };
  };

  const onClick = (e: MouseEvent) => {
    if (!allowed.matches || (e.target as Element).closest(CONTROLS)) return;
    wake();
    waves.push({ x: e.clientX, y: e.clientY, start: performance.now(), reached: 0 });
  };

  // The tiles stay in the window while the page moves, so text can slide over a lit one.
  const onScroll = () => {
    if (fading?.playbackRate === 1) fading.updatePlaybackRate(4);
    for (const cell of cells.values()) cell.goal = Math.min(cell.goal, BEHIND_TEXT);
  };

  // ---------- start ----------

  const begin = () => {
    lamp.x = DRIFT[0][0] * wall.width;
    lamp.y = DRIFT[0][1] * wall.height;
    veil.style.transform = at(lamp.x, lamp.y);
  };

  const onAllowed = () => {
    sendRuns();
    if (allowed.matches) return drift();
    clearTimeout(rest);
    hold();
    begin();
  };

  measure();
  begin();
  if (allowed.matches && "intro" in document.documentElement.dataset) open();
  else drawAll();
  root.classList.add("is-there");
  sendRuns();
  driftLater();

  const stopWatch = restWhenIdle(root, () => trips, (awake) => {
    isAwake = awake;
    if (awake) driftLater();
  });
  let isFirst = true;
  const sizes = new ResizeObserver(() => {
    // It also reports the size it starts with.
    if (isFirst) return (isFirst = false);
    measure();
    drawAll();
    sendRuns();
    if (!allowed.matches) begin();
  });
  sizes.observe(root);
  const themes = new MutationObserver(drawAll);
  themes.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const listeners = new AbortController();
  const passive = { passive: true, signal: listeners.signal };
  document.addEventListener("pointermove", onMove, passive);
  document.addEventListener("click", onClick, passive);
  document.addEventListener("scroll", onScroll, passive);
  allowed.addEventListener("change", onAllowed, { signal: listeners.signal });

  return {
    visit,
    stop() {
      listeners.abort();
      sizes.disconnect();
      themes.disconnect();
      stopWatch();
      clearTimeout(rest);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(opening);
      drifting?.cancel();
      fading?.cancel();
      trips.forEach((t) => t.cancel());
    },
  };
}

// The wall of tiles behind everything. A soft light drifts across it, follows the mouse, and passes over the chip of a new section.
// The tiles around the pointer light up and fade, and a click or tap on a free spot sends one wave.
export function GridLights({ section }: { section: string | null }) {
  const root = useRef<HTMLDivElement>(null);
  const lights = useRef<ReturnType<typeof startLights> | null>(null);

  useEffect(() => {
    if (!root.current) return;
    const started = startLights(root.current);
    lights.current = started;
    return () => started.stop();
  }, []);

  useEffect(() => lights.current?.visit(section), [section]);

  return (
    <div ref={root} className="lights" aria-hidden="true">
      <canvas className="lights-tiles" />
      <canvas className="lights-veil" />
      <canvas className="lights-sparks" />
      <i className="run" /><i className="run is-red" /><i className="run" /><i className="run is-red" /><i className="run" />
    </div>
  );
}
