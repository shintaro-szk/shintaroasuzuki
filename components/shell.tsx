"use client";

import { usePathname, useSelectedLayoutSegment } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Circuit } from "@/components/circuit";
import { ConnectLabel } from "@/components/connect";
import { Dock } from "@/components/dock";
import { GridLights } from "@/components/grid-lights";
import { Icons } from "@/components/icons";
import { Logo } from "@/components/logo";
import { SectionLink } from "@/components/section-link";
import { ThemeToggle } from "@/components/theme";
import { Topbar } from "@/components/topbar";
import { HOME, LINKS_SECTION, LOCATION, NAME, PLACES, SECTIONS, TIMEZONE } from "@/lib/site";

const ONE_PAGE = "(one)"; // The folder of the page with all sections, in app/
const REST_MS = 500; // A pause this long means the glide is over. A busy computer can pause for a moment on the way.
const NOTE_MS = 150; // The address waits until the page has been still for this long. A new address costs the browser a frame or two, which shows while scrolling.

const placeIn = (path: string | null) => PLACES.find((id) => path === `/${id}`);

// The section that a click leads to. Clicks for a new tab or window belong to the browser.
function placeOf(e: MouseEvent) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return undefined;
  const href = (e.target as Element).closest("a")?.getAttribute("href") ?? null;
  return href === "#top" ? HOME : placeIn(href);
}

function moveTo(id: string, behavior: ScrollBehavior = "auto") {
  const section = document.getElementById(id);
  if (id === HOME) window.scrollTo({ top: 0, behavior });
  else section?.scrollIntoView({ behavior });
  // The keyboard and screen readers go on from there.
  section?.focus({ preventScroll: true });
}

// Which section the visitor is in: the one that crosses a line a third down the window. The address follows it.
// A click on a link makes a new step in the history. Scrolling does not, or the back button would run through every section on the way.
function useActiveSection(isHome: boolean, pathname: string) {
  const [active, setActive] = useState(placeIn(pathname) ?? HOME);
  const [wasHome, setWasHome] = useState(isHome);
  const isArriving = useRef(false);

  if (wasHome !== isHome) {
    setWasHome(isHome);
    setActive(placeIn(pathname) ?? HOME);
  }

  // From the page of a post or a project to a section. Going back is different: then the browser returns to the old spot.
  useLayoutEffect(() => {
    if (isHome && isArriving.current) moveTo(placeIn(pathname) ?? HOME, "instant");
    isArriving.current = false;
  }, [isHome, pathname]);

  useEffect(() => {
    if (isHome) return;
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest('a[href="#top"]')) {
        e.preventDefault();
        moveTo(HOME);
      } else if (placeOf(e)) isArriving.current = true;
    };
    // Before the click reaches the link itself.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [isHome]);

  useEffect(() => {
    if (!isHome) return;
    // While the page glides to a chosen section, the sections it passes do not count.
    let gliding = false;
    let goal = HOME;
    let passing = placeIn(window.location.pathname) ?? HOME;
    let movedAt = 0;
    let rest: ReturnType<typeof setTimeout>;
    let later: ReturnType<typeof setTimeout>;
    const waitForRest = () => {
      clearTimeout(rest);
      rest = setTimeout(() => (gliding = false), REST_MS);
    };
    const headFor = (id: string) => {
      gliding = true;
      goal = id;
      setActive(id);
      waitForRest();
    };
    const note = () => {
      const { pathname: path } = window.location;
      // An open project or post has the address to itself.
      const isOurs = path === "/" || placeIn(path) !== undefined;
      if (isOurs && !gliding && path !== `/${passing}`) window.history.replaceState(null, "", `/${passing}`);
    };
    const noteAtRest = () => {
      clearTimeout(later);
      later = setTimeout(note, NOTE_MS);
    };
    const pass = () => {
      setActive(passing);
      noteAtRest();
    };
    const onClick = (e: MouseEvent) => {
      const id = placeOf(e);
      if (!id) return;
      e.preventDefault();
      headFor(id);
      if (placeIn(window.location.pathname) !== id) window.history.pushState(null, "", `/${id}`);
      moveTo(id);
    };
    // Back and forward: the browser moves the page to where it was.
    const onStep = () => {
      const id = placeIn(window.location.pathname);
      if (id) headFor(id);
    };
    const onScroll = () => {
      movedAt = performance.now();
      if (gliding) waitForRest();
      noteAtRest();
    };
    // Scrolling by hand takes over from the glide. A press on a link does not: its click comes next.
    const onHand = (e: Event) => {
      if (!gliding || (e.type === "pointerdown" && (e.target as Element).closest("a"))) return;
      gliding = false;
      clearTimeout(rest);
      if (performance.now() - movedAt < REST_MS / 4) pass();
    };
    headFor(passing);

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
          if (!gliding) pass();
        },
        { rootMargin: `-${line}px 0px -${height - line - 1}px 0px` },
      );
      document.querySelectorAll("main > section[id]").forEach((s) => watcher?.observe(s));
    };
    watch();

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onStep);
    window.addEventListener("scroll", onScroll, { passive: true });
    const hands = ["wheel", "touchmove", "pointerdown", "keydown"] as const;
    hands.forEach((name) => window.addEventListener(name, onHand, { passive: true }));
    window.addEventListener("resize", watch);
    return () => {
      clearTimeout(rest);
      clearTimeout(later);
      watcher?.disconnect();
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onStep);
      window.removeEventListener("scroll", onScroll);
      hands.forEach((name) => window.removeEventListener(name, onHand));
      window.removeEventListener("resize", watch);
    };
  }, [isHome]);

  return isHome ? active : null;
}

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // The address changes with every section, and when a project opens on top of the page. The segment does not.
  const isHome = useSelectedLayoutSegment() === ONE_PAGE;
  const active = useActiveSection(isHome, pathname);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  // A project's own page belongs to Projects.
  const current = active ?? pathname.split("/")[1];
  // The red pill. Row 0 is the logo and the row after the last item is the contact button. It is out of sight on both.
  const last = SECTIONS.length + 1;
  const row = current === LINKS_SECTION.id ? last : SECTIONS.findIndex((s) => s.id === current) + 1;
  // On small screens the items stand in two columns. The last one can have its row to itself.
  const isAlone = row === SECTIONS.length && row % 2 === 1;
  const spot = { "--row": row, "--pair-col": (row - 1) % 2, "--pair-row": Math.floor((row - 1) / 2), "--pair-span": isAlone ? 2 : 1 } as React.CSSProperties;
  const place = [...SECTIONS, LINKS_SECTION].find((s) => s.id === current)?.label ?? NAME;

  // Its links close the menu, and so do the back and forward buttons.
  useEffect(() => {
    const onStep = () => setOpen(false);
    window.addEventListener("popstate", onStep);
    return () => window.removeEventListener("popstate", onStep);
  }, []);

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

  // Without the browser's own jump, which would leave "#content" in the address.
  const skip = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("content")?.focus();
  };

  const link = { isHome, onClick: () => setOpen(false) };

  return (
    <div className="shell">
      <a href="#content" className="skip-link" onClick={skip}>Skip to content</a>
      <GridLights section={active} />

      <aside ref={panel} id="panel" className={`panel${open ? " is-open" : ""}`} aria-label="Site menu" tabIndex={-1}>
        <div className="panel-scroll">
          <div className="panel-grid">
            <div className={`walker${row === 0 || row === last ? " is-in" : ""}`} style={spot} aria-hidden="true" />
            <SectionLink {...link} id={HOME} active={active === HOME} className="home-link panel-id"><Logo />{NAME}</SectionLink>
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
      </aside>

      {open && <div className="scrim" onClick={close} aria-hidden="true" />}

      <div className="main" aria-hidden={open || undefined}>
        {isHome && <Circuit />}
        <Topbar isHome={isHome} atTop={active === HOME} place={place} onNavigate={() => setOpen(false)} />
        <div className={`main-inner${isHome ? " is-home" : ""}`}>{children}</div>
      </div>

      <Dock isHome={isHome} current={current} open={open} menuButton={menuButton} onMenu={() => (open ? close() : setOpen(true))} onNavigate={() => setOpen(false)} />
    </div>
  );
}
