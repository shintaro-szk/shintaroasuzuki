"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const DOT = 12;
const FREE = 24; // Side of the outlined square while it follows
const ARM = 12; // Side of a corner piece. Half of FREE, so four of them close the square. Matches .cursor-ring i in globals.css.
// Space between the outline and the control it frames, sideways and up. Below 0, it lies inside.
const AROUND = [5, 5];
const INSIDE = [-3, -3];
const ON_PILL = [-11, -6]; // A row of the menu is wider and taller than its pill
const PRESS = 3; // How far the outline tightens on press
const PULL = 640; // Spring that moves the outline. Higher is faster.
const DRAG = 43; // Friction of that spring. Just enough that it does not swing past its goal.
const STEP_S = 0.004; // The spring is computed in steps this long, so it moves the same at any frame rate.
const WATCH_MS = 600; // After a click or page change, controls can move or vanish without a pointer event.
const SCROLL_REST_MS = 90; // The outline lets go while the page scrolls and looks again after this pause.

const ALLOWED = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)";
const CONTROLS = "a[href], button:not(:disabled)";
const RED = ".connect, .btn-main, .tile, .square-solid, .clip-mark, .nav-link[aria-current]";
const RED_CONTROLS = ".connect, .nav-link[aria-current]"; // The outline lies on top of these, not around them.
const NEAR = 5; // Space around a line of text that still counts as text, so the caret does not flicker between lines.
const SIDES = ["x", "y", "w", "h"] as const;

type Box = { x: number; y: number; w: number; h: number };

let raise = () => {};

// A dialog opens above everything that was there before it, so the cursor has to be stacked again.
export function raiseCursor() {
  raise();
}

function startCursor(layer: HTMLElement) {
  const root = document.documentElement;
  const dot = layer.querySelector<HTMLElement>(".cursor-dot")!;
  const pulse = layer.querySelector<HTMLElement>(".cursor-pulse")!;
  const [topLeft, topRight, bottomRight, bottomLeft] = layer.querySelectorAll<HTMLElement>(".cursor-ring i");

  const at = { x: 0, y: 0 };
  const ring: Box = { x: 0, y: 0, w: FREE, h: FREE };
  const speed: Box = { x: 0, y: 0, w: 0, h: 0 };
  let under: Element | null = null;
  let control: Element | null = null;
  let text: Range | null = null;
  let shown = false;
  let pressed = false;
  let lookAt = 0; // When to look under the pointer again after a scroll. 0 means no need.
  let watchUntil = 0;
  let frame = 0;
  let last = 0;

  // Takes in what is under the pointer: a control to frame, red to stand out from, or text to read.
  const look = (el: Element | null) => {
    if (el !== under) {
      under = el;
      control = el?.closest(CONTROLS) ?? null;
      text = null;
      if (el && !control && [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim())) {
        text = document.createRange();
        text.selectNodeContents(el);
      }
      layer.classList.toggle("on-red", !!el?.closest(RED));
      layer.classList.toggle("ring-on-red", !!control?.matches(RED_CONTROLS));
    }
    // The element can be wider than its lines. Only the lines themselves are text.
    const isText = [...(text?.getClientRects() ?? [])].some((r) => at.x >= r.left - NEAR && at.x <= r.right + NEAR && at.y >= r.top - NEAR && at.y <= r.bottom + NEAR);
    layer.classList.toggle("is-text", isText);
  };

  // Where the outline should be: around the control under the pointer, or at the corner of the solid square, as in the banner.
  const target = (): Box => {
    const squeeze = pressed ? PRESS : 0;
    if (control?.isConnected) {
      // A link in running text can wrap. Frame only the line under the pointer.
      const rects = [...control.getClientRects()];
      const r = rects.find((c) => at.x >= c.left && at.x <= c.right && at.y >= c.top && at.y <= c.bottom) ?? rects[0];
      if (r) {
        const [across, up] = control.matches(".panel .nav-link") ? ON_PILL : control.closest(".panel, .topbar, .carousel") ? INSIDE : AROUND;
        const gapX = across - squeeze;
        const gapY = up - squeeze;
        // The outline stays inside the window, and inside an open sheet.
        const sheet = control.closest(".sheet-body")?.getBoundingClientRect();
        const top = Math.max(0, sheet?.top ?? 0);
        const bottom = Math.min(window.innerHeight, sheet?.bottom ?? Infinity);
        // Whole pixels, so the corners are sharp when they rest.
        const x = Math.round(Math.max(1, r.left - gapX));
        const y = Math.round(Math.max(top + 1, r.top - gapY));
        return { x, y, w: Math.round(Math.min(root.clientWidth - 1, r.right + gapX)) - x, h: Math.round(Math.min(bottom - 1, r.bottom + gapY)) - y };
      }
    }
    return { x: at.x + DOT / 2 + squeeze, y: at.y + DOT / 2 + squeeze, w: FREE - squeeze * 2, h: FREE - squeeze * 2 };
  };

  // Four corners that only move. Together they are a closed square, apart they are brackets.
  const drawRing = () => {
    const { x, y, w, h } = ring;
    const right = x + w - ARM;
    const bottom = y + h - ARM;
    topLeft.style.transform = `translate(${x}px, ${y}px)`;
    topRight.style.transform = `translate(${right}px, ${y}px)`;
    bottomRight.style.transform = `translate(${right}px, ${bottom}px)`;
    bottomLeft.style.transform = `translate(${x}px, ${bottom}px)`;
  };

  const settle = (goal: Box) => {
    Object.assign(ring, goal);
    for (const k of SIDES) speed[k] = 0;
  };

  const tick = (now: number) => {
    const watching = now < watchUntil;
    if (lookAt ? now >= lookAt : watching) {
      look(document.elementFromPoint(at.x, at.y));
      lookAt = 0;
    }
    const goal = target();
    const steps = Math.max(1, Math.round(Math.min(64, now - last) / 1000 / STEP_S));
    last = now;
    let rest = 0;
    for (const k of SIDES) {
      for (let i = 0; i < steps; i++) {
        speed[k] += ((goal[k] - ring[k]) * PULL - speed[k] * DRAG) * STEP_S;
        ring[k] += speed[k] * STEP_S;
      }
      rest = Math.max(rest, Math.abs(goal[k] - ring[k]), Math.abs(speed[k]) / 60);
    }
    if (rest < 0.3) settle(goal);
    drawRing();
    frame = rest >= 0.3 || watching || lookAt ? requestAnimationFrame(tick) : 0;
  };

  const wake = () => {
    if (frame || !shown) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const hide = () => {
    if (!shown) return;
    shown = false;
    lookAt = 0;
    cancelAnimationFrame(frame);
    frame = 0;
    root.classList.remove("has-cursor");
  };

  const watch = () => {
    watchUntil = performance.now() + WATCH_MS;
    wake();
  };

  const onMove = (e: PointerEvent) => {
    // A finger or pen has no cursor. The system arrow returns over the scrollbar and over a video, which hides it while it plays full screen.
    if (e.pointerType !== "mouse" || e.clientX >= root.clientWidth || e.target instanceof HTMLVideoElement) return hide();
    at.x = e.clientX;
    at.y = e.clientY;
    dot.style.transform = `translate(${at.x}px, ${at.y}px)`;
    if (!lookAt) look(e.target as Element);
    if (!shown) {
      shown = true;
      settle(target());
      drawRing();
      root.classList.add("has-cursor");
    }
    wake();
  };
  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return hide();
    pressed = true;
    const here = `translate(${e.clientX}px, ${e.clientY}px)`;
    pulse.animate({ transform: [`${here} scale(0.5)`, `${here} scale(2.4)`], opacity: [1, 0] }, { duration: 320, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" });
    wake();
  };
  const onUp = () => {
    pressed = false;
    watch();
  };
  const onScroll = () => {
    look(null);
    if (shown) lookAt = performance.now() + SCROLL_REST_MS;
    wake();
  };

  raise = () => {
    layer.hidePopover();
    layer.showPopover();
    watch();
  };

  layer.showPopover();
  const listeners = new AbortController();
  const passive = { passive: true, signal: listeners.signal };
  document.addEventListener("pointermove", onMove, passive);
  document.addEventListener("pointerdown", onDown, passive);
  document.addEventListener("pointerup", onUp, passive);
  document.addEventListener("pointercancel", onUp, passive);
  document.addEventListener("scroll", onScroll, { ...passive, capture: true });
  root.addEventListener("pointerleave", hide, passive);
  window.addEventListener("blur", hide, passive);
  window.addEventListener("resize", onScroll, passive);

  return {
    watch,
    stop() {
      listeners.abort();
      hide();
      raise = () => {};
      layer.hidePopover();
    },
  };
}

// The banner's two squares as a cursor. The solid one is the exact pointer, and a caret over text.
// The outlined one follows on a spring and opens into four brackets around controls.
// It is decoration only: the system cursor is hidden while this one is on screen, and stays for touch, reduced motion and high contrast.
export function Cursor() {
  const layer = useRef<HTMLDivElement>(null);
  const running = useRef<ReturnType<typeof startCursor> | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = layer.current;
    // Without popovers the cursor could not sit above the screenshot viewer.
    if (!el || typeof el.showPopover !== "function") return;
    const allowed = window.matchMedia(ALLOWED);
    const sync = () => {
      if (allowed.matches && !running.current) running.current = startCursor(el);
      if (!allowed.matches && running.current) {
        running.current.stop();
        running.current = null;
      }
    };
    sync();
    allowed.addEventListener("change", sync);
    return () => {
      allowed.removeEventListener("change", sync);
      running.current?.stop();
      running.current = null;
    };
  }, []);

  useEffect(() => running.current?.watch(), [pathname]);

  return (
    <div ref={layer} className="cursor" popover="manual" aria-hidden="true">
      <div className="cursor-ring"><i /><i /><i /><i /></div>
      <div className="cursor-pulse" />
      <div className="cursor-dot"><span /><span /></div>
    </div>
  );
}
