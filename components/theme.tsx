"use client";

import { useSyncExternalStore } from "react";
import { Icons } from "@/components/icons";

const KEY = "theme";
const WIPE_MS = 420;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const isDark = () => document.documentElement.dataset.theme !== "light";

let wipe: ViewTransition | undefined;

// The new theme crosses the page one banner square at a time, starting at the edge of the sidebar.
function applyTheme(next: "dark" | "light") {
  const root = document.documentElement;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !document.startViewTransition) {
    root.dataset.theme = next;
    return;
  }

  const cell = parseFloat(getComputedStyle(root).getPropertyValue("--cell"));
  const from = Math.max(0, document.querySelector(".main")?.getBoundingClientRect().left ?? 0);
  const steps = Math.ceil((window.innerWidth - from) / cell);
  root.style.setProperty("--wipe-from", `${from}px`);
  root.style.setProperty("--wipe-to", `${from + steps * cell}px`);
  root.style.setProperty("--wipe-steps", String(steps));
  root.style.setProperty("--wipe-time", `${WIPE_MS}ms`);
  root.dataset.wipe = "";

  const current = document.startViewTransition(() => {
    root.dataset.theme = next;
  });
  wipe = current;

  // During a wipe the browser sends every click to <html>. A press ends the wipe, and the click goes to the control under it.
  const onPress = (press: PointerEvent) => {
    if (press.target !== root) return;
    current.skipTransition();
    root.addEventListener("click", (click) => {
      if (click.target !== root) return;
      document.elementFromPoint(click.clientX, click.clientY)?.closest<HTMLElement>("a[href], button")?.click();
    }, { once: true });
  };
  root.addEventListener("pointerdown", onPress);

  // Ending a wipe early rejects "ready". The theme is still applied.
  current.ready.catch(() => {});
  current.finished.finally(() => {
    root.removeEventListener("pointerdown", onPress);
    if (wipe === current) delete root.dataset.wipe;
  });
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, () => true);

  const toggle = () => {
    const next = dark ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Storage is blocked: the choice lasts until the page reloads.
    }
  };

  return (
    <button type="button" className="icon-btn tap" onClick={toggle} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
      <span className="icon-sun"><Icons.sun /></span>
      <span className="icon-moon"><Icons.moon /></span>
    </button>
  );
}
