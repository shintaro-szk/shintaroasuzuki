"use client";

import { useSyncExternalStore } from "react";
import { Icons } from "@/components/icons";

const KEY = "theme";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const isDark = () => document.documentElement.dataset.theme === "dark";

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Storage is blocked: the choice lasts until the page reloads.
    }
  };

  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label="Dark theme" aria-pressed={dark}>
      <Icons.theme />
    </button>
  );
}
