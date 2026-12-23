"use client";

import { usePathname, useSelectedLayoutSegment } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Circuit } from "@/components/circuit";
import { ConnectLabel } from "@/components/connect";
import { Dock } from "@/components/dock";
import { GridLights } from "@/components/grid-lights";
import { Icons } from "@/components/icons";
import { Logo } from "@/components/logo";
import { SectionLink } from "@/components/section-link";
import { ThemeToggle } from "@/components/theme";
import { Topbar } from "@/components/topbar";
import { LINKS_SECTION, LOCATION, NAME, SECTIONS, TIMEZONE } from "@/lib/data";

const HOME = "home";
const REST_MS = 500; // A pause this long means the glide is over. A busy computer can pause for a moment on the way.

// Which section the visitor is in: the one that crosses a line a third down the window.
function useActiveSection(isHome: boolean) {
  const [active, setActive] = useState(HOME);

  useEffect(() => {
    if (!isHome) return;
    // While the page glides to a chosen section, the sections it passes do not count.
    let gliding = false;
    let goal = HOME;
    let passing = HOME;
    let movedAt = 0;
    let rest: ReturnType<typeof setTimeout>;
    const waitForRest = () => {
      clearTimeout(rest);
      rest = setTimeout(() => (gliding = false), REST_MS);
    };
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element).closest('a[href^="#"]')?.getAttribute("href");
      if (!href || e.defaultPrevented) return;
      gliding = true;
      goal = href === "#top" ? HOME : href.slice(1);
      setActive(goal);
      waitForRest();
    };
    const onScroll = () => {
      movedAt = performance.now();
      if (gliding) waitForRest();
    };
    // Scrolling by hand takes over from the glide. A press on a link does not: its click comes next.
    const onHand = (e: Event) => {
      if (!gliding || (e.type === "pointerdown" && (e.target as Element).closest("a"))) return;
      gliding = false;
      clearTimeout(rest);
      if (performance.now() - movedAt < REST_MS / 4) setActive(passing);
    };

    let watcher: IntersectionObserver | undefined;
    const watch = () => {
      watcher?.disconnect();
      const height = document.documentElement.clientHeight;
      const line = Math.round(Math.min(height / 3, 300));
      watcher = new IntersectionObserver(
        (entries) => {
          const inside = entries.find((e) => e.isIntersecting);
          if (!inside) return;
          passing = inside.target.id;
          if (passing === goal) gliding = false;
          if (!gliding) setActive(passing);
        },
        { rootMargin: `-${line}px 0px -${height - line - 1}px 0px` },
      );
      document.querySelectorAll("main > section[id]").forEach((s) => watcher?.observe(s));
    };
    watch();

    document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    const hands = ["wheel", "touchmove", "pointerdown", "keydown"] as const;
    hands.forEach((name) => window.addEventListener(name, onHand, { passive: true }));
    window.addEventListener("resize", watch);
    return () => {
      clearTimeout(rest);
      watcher?.disconnect();
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
      hands.forEach((name) => window.removeEventListener(name, onHand));
      window.removeEventListener("resize", watch);
    };
  }, [isHome]);

  return isHome ? active : null;
}

// Links within the page are plain # links: the browser glides there, moves the keyboard position and fills the history.
// Next.js keeps its own notes in each history entry, so an entry made by the browser gets a copy of them. Without it, going back would not work.
function useHashHistory(pathname: string) {
  const notes = useRef<unknown>(null);
  useEffect(() => {
    if (window.history.state) notes.current = window.history.state;
    const onHash = () => {
      if (window.history.state) notes.current = window.history.state;
      else window.history.replaceState(notes.current, "");
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [pathname]);
}

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // The address changes when a project opens on top of the page. The segment does not.
  const isHome = useSelectedLayoutSegment() === null;
  const active = useActiveSection(isHome);
  useHashHistory(pathname);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  // A project's own page belongs to Projects.
  const current = active ?? pathname.split("/")[1];
  // The red square. Row 0 is the logo and the row after the last item is the contact button. It is out of sight on both.
  const last = SECTIONS.length + 1;
  const row = current === LINKS_SECTION.id ? last : SECTIONS.findIndex((s) => s.id === current) + 1;
  // On small screens the items stand in two columns.
  const square = { "--row": row, "--pair-col": (row - 1) % 2, "--pair-row": Math.floor((row - 1) / 2) } as React.CSSProperties;
  const place = [...SECTIONS, LINKS_SECTION].find((s) => s.id === current)?.label ?? NAME;

  // Any page change closes the menu, whichever link was used.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // The opening belongs to the first view of the page. Without this it would play again on every return.
  useEffect(() => {
    if (!isHome) delete document.documentElement.dataset.intro;
  }, [isHome]);

  const close = () => {
    setOpen(false);
    menuButton.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    // The keyboard goes on inside the menu.
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      // Tab stays in the menu and the dock. An "inert" page would do the same, but then the browser styles the whole page again,
      // right when the menu should start to move.
      const stops = [...document.querySelectorAll<HTMLElement>(".panel a, .panel button, .dock a, .dock button")].filter((el) => el.checkVisibility());
      const at = stops.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (at > 0 ? at : stops.length) - 1 : (at + 1) % stops.length;
      e.preventDefault();
      stops[next].focus();
    };
    // The menu only opens and closes on small screens.
    const wide = window.matchMedia("(min-width: 901px)");
    const onWide = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const link = { isHome, onClick: () => setOpen(false) };

  return (
    <div className="shell">
      <a href="#content" className="skip-link">Skip to content</a>

      <aside ref={panel} id="panel" className={`panel${open ? " is-open" : ""}`} aria-label="Site menu" tabIndex={-1}>
        <div className="panel-scroll">
          <div className="panel-grid grid-lines">
            <div className={`walker${row === 0 || row === last ? " is-in" : ""}`} style={square} aria-hidden="true" />
            <SectionLink {...link} id="top" active={active === HOME} className="home-link panel-id"><Logo />{NAME}</SectionLink>
            <nav aria-label="Main">
              <ul>
                {SECTIONS.map(({ id, icon, label }) => {
                  const Icon = Icons[icon];
                  return (
                    <li key={id}>
                      <SectionLink {...link} id={id} active={current === id} className="nav-link tap">
                        <span className="nav-icon"><Icon /></span>
                        {label}
                      </SectionLink>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
        <div className="panel-foot">
          <SectionLink {...link} id={LINKS_SECTION.id} active={current === LINKS_SECTION.id} className="connect"><ConnectLabel /></SectionLink>
          <div className="panel-place">
            <div>
              <div>{LOCATION}</div>
              <div className="mono">{TIMEZONE}</div>
            </div>
            <ThemeToggle />
          </div>
        </div>
        <div className="panel-bar" />
      </aside>

      {open && <div className="scrim" onClick={close} aria-hidden="true" />}

      <div className="main" aria-hidden={open || undefined}>
        <GridLights />
        {isHome && <Circuit />}
        <Topbar isHome={isHome} atTop={active === HOME} place={place} onNavigate={() => setOpen(false)} />
        <div className={`main-inner${isHome ? " is-home" : ""}`}>{children}</div>
        <div className="main-bar" />
      </div>

      <Dock isHome={isHome} current={current === HOME ? "top" : current} open={open} menuButton={menuButton} onMenu={() => (open ? close() : setOpen(true))} onNavigate={() => setOpen(false)} />
    </div>
  );
}
