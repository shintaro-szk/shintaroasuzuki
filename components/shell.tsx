"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CopyEmailButton } from "@/components/copy-email";
import { Icons } from "@/components/icons";
import { ThemeToggle } from "@/components/theme";
import { LOCATION, NAME, POSTS, PROJECTS, SOCIAL_LINKS, TIMEZONE, WORK_LINKS } from "@/lib/data";

type NavItem = { href: string; label: string; icon: "blog" | "links" | "projects" | "about"; count?: number };

const GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Explore",
    items: [
      { href: "/blog", label: "Blog", icon: "blog", count: POSTS.length || undefined },
      // The extra one is the email row.
      { href: "/links", label: "Links", icon: "links", count: WORK_LINKS.length + SOCIAL_LINKS.length + 1 },
    ],
  },
  {
    title: "Portfolio",
    items: [
      { href: "/projects", label: "Projects", icon: "projects", count: PROJECTS.length },
      { href: "/about", label: "More about me", icon: "about" },
    ],
  },
];

// Grid position of the solid square, in banner squares. Home matches the banner.
const HOME = { row: 1, col: 3 };
// Rows above the first nav group: four empty rows, the name, and the email button.
const ROWS_ABOVE_NAV = 6;

const NAV_ROW = new Map<string, number>();
GROUPS.reduce((row, group) => {
  group.items.forEach((item, i) => NAV_ROW.set(item.href, row + 1 + i));
  return row + 1 + group.items.length;
}, ROWS_ABOVE_NAV);

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

function squarePosition(pathname: string) {
  for (const [href, row] of NAV_ROW) if (isActive(pathname, href)) return { row, col: 0 };
  return HOME;
}

// Marks the current page. It sits on the banner's grid at home and walks to the nav row of any other page.
function WalkingSquare({ pathname }: { pathname: string }) {
  const at = squarePosition(pathname);
  const [walk, setWalk] = useState({ at, rows: 1, cols: 1 });
  if (walk.at.row !== at.row || walk.at.col !== at.col) {
    setWalk({
      at,
      rows: Math.max(1, Math.abs(at.row - walk.at.row)),
      cols: Math.max(1, Math.abs(at.col - walk.at.col)),
    });
  }
  const style = { "--row": at.row, "--col-x": at.col, "--rows": walk.rows, "--cols": walk.cols } as React.CSSProperties;
  return (
    <div className="walker" style={style} aria-hidden="true">
      <div className="walker-row">
        <div className="walker-col" />
      </div>
    </div>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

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
            <div className="square square-open" style={{ transform: "translate(calc(var(--cell) * 4), calc(var(--cell) * 2))" }} aria-hidden="true" />
            <WalkingSquare pathname={pathname} />
            <button ref={closeButton} type="button" className="icon-btn panel-close" aria-label="Close menu" onClick={close}>
              <Icons.close />
            </button>
            <div className="panel-top" />
            <div className="panel-id">
              <Link href="/" aria-current={isHome ? "page" : undefined} onClick={() => setOpen(false)}>{NAME}</Link>
            </div>
            <CopyEmailButton className="panel-cta" withIcon />
            <nav aria-label="Main">
              {GROUPS.map((group) => (
                <div key={group.title}>
                  <p className="nav-label" id={`nav-${group.title}`}>{group.title}</p>
                  <ul aria-labelledby={`nav-${group.title}`}>
                    {group.items.map((item) => {
                      const Icon = Icons[item.icon];
                      return (
                        <li key={item.href}>
                          <Link href={item.href} className="nav-link" aria-current={isActive(pathname, item.href) ? "page" : undefined} onClick={() => setOpen(false)}>
                            <span className="nav-icon"><Icon /></span>
                            {item.label}
                            {item.count !== undefined && <span className="nav-count mono">{String(item.count).padStart(2, "0")}</span>}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>
        <div className="panel-foot">
          <div className="panel-foot-text">
            <div>{LOCATION}</div>
            <div className="mono">{TIMEZONE}</div>
          </div>
          <ThemeToggle />
        </div>
        <div className="panel-bar" />
      </aside>

      {open && <div className="scrim" onClick={close} aria-hidden="true" />}

      <div className="main" inert={open}>
        {isHome && (
          <>
            <div className="topbar">
              <button ref={menuButton} type="button" className="icon-btn" aria-label="Open menu" aria-expanded={open} aria-controls="panel" onClick={() => setOpen(true)}>
                <Icons.menu />
              </button>
              <span className="topbar-name">{NAME}</span>
            </div>
            <div className="hero-grid grid-lines" aria-hidden="true">
              <div className="square square-solid" />
              <div className="square square-open" />
            </div>
          </>
        )}
        <div className={`main-inner${isHome ? "" : " is-sub"}`}>{children}</div>
        <div className="main-bar" />
      </div>
    </div>
  );
}
