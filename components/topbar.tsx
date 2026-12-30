import { useState } from "react";
import { Logo } from "@/components/logo";
import { SectionLink } from "@/components/section-link";
import { ThemeToggle } from "@/components/theme";
import { NAME } from "@/lib/site";

// Says where the visitor is. The old text leaves while the new one arrives.
function Place({ text, atTop }: { text: string; atTop: boolean }) {
  const [now, setNow] = useState({ text, before: "", turn: 0 });
  if (now.text !== text) setNow({ text, before: now.text, turn: now.turn + 1 });
  return (
    <div className={`topbar-place${atTop ? " is-start" : ""}`} aria-hidden="true">
      {now.turn > 0 && <span key={`out-${now.turn}`} className="is-out">{now.before}</span>}
      <span key={`in-${now.turn}`} className={now.turn > 0 ? "is-new" : undefined}>{now.text}</span>
    </div>
  );
}

type TopbarProps = { isHome: boolean; atTop: boolean; place: string; onNavigate: () => void };

// The bar of small screens. The line below it is the circuit line on its side: on a phone the red box rides it
// from left to right while the page scrolls (see .progress in globals.css).
export function Topbar({ isHome, atTop, place, onNavigate }: TopbarProps) {
  return (
    <header className="topbar">
      <SectionLink id="home" isHome={isHome} active={atTop} onClick={onNavigate} className="home-link topbar-logo" label={`${NAME}, start of the page`}><Logo /></SectionLink>
      <Place text={place} atTop={atTop} />
      <ThemeToggle />
      {isHome && <div className="progress" aria-hidden="true"><div className="progress-past" /><div className="progress-box" /></div>}
    </header>
  );
}
