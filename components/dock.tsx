"use client";

import { useEffect, useRef } from "react";
import { Icons } from "@/components/icons";
import { SectionLink } from "@/components/section-link";
import { isStill } from "@/lib/motion";
import { HOME, LINKS_SECTION, SECTIONS } from "@/lib/site";

// The sidebar of small screens: a bar at the bottom, in reach of the thumb. It holds every section in the order of the sidebar.
const STOPS: { id: string; label: string; icon: keyof typeof Icons }[] = [
  { id: HOME, label: "Home", icon: "home" },
  ...[...SECTIONS, LINKS_SECTION].map(({ id, label, short, icon }) => ({ id, label: short ?? label, icon })),
];

type DockProps = {
  isHome: boolean;
  current: string;
  open: boolean;
  menuButton: React.Ref<HTMLButtonElement>;
  onMenu: () => void;
  onNavigate: () => void;
};

export function Dock({ isHome, current, open, menuButton, onMenu, onNavigate }: DockProps) {
  const row = useRef<HTMLDivElement>(null);
  const hasMoved = useRef(false);
  const at = STOPS.findIndex((s) => s.id === current);

  // The current section stays in the middle of the bar. The first time it is simply there.
  useEffect(() => {
    const el = row.current;
    const item = el?.querySelectorAll<HTMLElement>(".dock-item")[at];
    if (!el || !item) return;
    const behavior = hasMoved.current && !isStill() ? "smooth" : "instant";
    hasMoved.current = true;
    el.scrollTo({ left: item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2, behavior });
  }, [at]);

  return (
    <nav className="dock" aria-label="Main sections">
      <div ref={row} className="dock-row">
        <div className={`dock-walker${at < 0 || open ? " is-in" : ""}`} style={{ "--at": Math.max(0, at) } as React.CSSProperties} aria-hidden="true" />
        {STOPS.map(({ id, label, icon }, i) => {
          const Icon = Icons[icon];
          return (
            <SectionLink key={id} id={id} isHome={isHome} active={at === i} onClick={onNavigate} className={`dock-item${at === i && !open ? " is-lit" : ""}`}>
              <Icon />
              <span>{label}</span>
            </SectionLink>
          );
        })}
      </div>
      <button ref={menuButton} type="button" className={`dock-item dock-menu${open ? " is-lit" : ""}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="panel" onClick={onMenu}>
        <span className={`dock-swap${open ? " is-open" : ""}`}><Icons.menu /><Icons.close /></span>
        <span>{open ? "Close" : "Menu"}</span>
      </button>
    </nav>
  );
}
