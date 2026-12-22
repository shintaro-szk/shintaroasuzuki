"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ConnectButton } from "@/components/connect";
import { Icons } from "@/components/icons";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme";
import { LOCATION, NAME, SECTIONS, TIMEZONE } from "@/lib/data";

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

// Marks the current page. It waits behind the logo, which is row 0, and walks down to the row of any other page.
function WalkingSquare({ pathname }: { pathname: string }) {
  const row = SECTIONS.findIndex((s) => isActive(pathname, s.href)) + 1;
  const [walk, setWalk] = useState({ row, rows: 1 });
  if (walk.row !== row) setWalk({ row, rows: Math.abs(row - walk.row) });
  const style = { "--row": row, "--rows": walk.rows } as React.CSSProperties;
  return <div className={`walker${row === 0 ? " is-in" : ""}`} style={style} aria-hidden="true" />;
}

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Any page change closes the drawer, whichever link was used.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // The opening belongs to the first view of Home. Without this it would play again on every return.
  useEffect(() => {
    if (!isHome) delete document.documentElement.dataset.intro;
  }, [isHome]);

  const close = () => {
    setOpen(false);
    // The page is inert until the drawer closes, so focus moves back one frame later.
    requestAnimationFrame(() => menuButton.current?.focus());
  };

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    // The drawer only exists on narrow screens.
    const wide = window.matchMedia("(min-width: 901px)");
    const onWide = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <div className="shell">
      <a href="#content" className="skip-link">Skip to content</a>

      <aside id="panel" className={`panel${open ? " is-open" : ""}`} aria-label="Site menu">
        <div className="panel-scroll">
          <div className="panel-grid grid-lines">
            <WalkingSquare pathname={pathname} />
            <Link href="/" className="home-link panel-id" aria-current={isHome ? "page" : undefined} onClick={() => setOpen(false)}>
              <Logo />{NAME}
            </Link>
            <button ref={closeButton} type="button" className="icon-btn panel-close tap" aria-label="Close menu" onClick={close}>
              <Icons.close />
            </button>
            <nav aria-label="Main">
              <ul>
                {SECTIONS.map((s) => {
                  const Icon = Icons[s.icon];
                  return (
                    <li key={s.href}>
                      <Link href={s.href} className="nav-link tap" aria-current={isActive(pathname, s.href) ? "page" : undefined} onClick={() => setOpen(false)}>
                        <span className="nav-icon"><Icon /></span>
                        {s.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
        <div className="panel-foot">
          <ConnectButton />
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

      <div className="main" inert={open}>
        <div className="ticks" aria-hidden="true"><i /><i /></div>
        <header className="topbar">
          <button ref={menuButton} type="button" className="icon-btn tap" aria-label="Open menu" aria-expanded={open} aria-controls="panel" onClick={() => setOpen(true)}>
            <Icons.menu />
          </button>
          <Link href="/" className="home-link topbar-name" aria-current={isHome ? "page" : undefined}><Logo />{NAME}</Link>
          <ThemeToggle />
        </header>
        {isHome && (
          <div className="hero-grid grid-lines" aria-hidden="true">
            <div className="square square-solid" />
            <div className="square square-open" />
          </div>
        )}
        <div className={`main-inner${isHome ? "" : " is-sub"}`}>{children}</div>
        <div className="main-bar" />
      </div>
    </div>
  );
}
