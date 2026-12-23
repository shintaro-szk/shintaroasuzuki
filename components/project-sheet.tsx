"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { raiseCursor } from "@/components/cursor";
import { Icons } from "@/components/icons";
import { glide } from "@/lib/motion";

const OPEN_MS = 520;
const CLOSE_MS = 380;
const SWAP_MS = 140;

type Sheet = { slug: string; title: string; content: React.ReactNode };

const OpenProject = createContext<((href: string) => void) | null>(null);

// A link to a project. On the one page it opens the sheet. Everywhere else, and in a new tab, it leads to the project's own page.
export function ProjectLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const open = useContext(OpenProject);
  if (!open) return <Link href={href} className={className}>{children}</Link>;

  const onClick = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    open(href);
  };
  return <a href={href} className={className} onClick={onClick}>{children}</a>;
}

// The picture of a project's card, when it is on screen. The sheet grows out of it and shrinks back into it.
function cardPicture(slug: string) {
  const picture = document.querySelector<HTMLImageElement>(`.card[href="/projects/${slug}"] img`);
  const box = picture?.getBoundingClientRect();
  // On a phone the cards stand in a row, so a card can also be out of sight to the side.
  const inSight = box && box.bottom > 0 && box.top < window.innerHeight && box.right > 0 && box.left < window.innerWidth;
  return picture && inSight ? picture : null;
}

// Flies a copy of the picture between two places. Both are 16:9, so it only moves and scales.
function fly(layer: HTMLElement, picture: HTMLImageElement, from: DOMRect, to: DOMRect, ms: number) {
  const copy = picture.cloneNode() as HTMLImageElement;
  copy.className = "sheet-flight";
  copy.removeAttribute("loading");
  copy.style.cssText = `left:${to.left}px;top:${to.top}px;width:${to.width}px;height:${to.height}px`;
  layer.append(copy);
  const start = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
  return { copy, motion: glide(copy, { transform: "none", opacity: 1 }, ms, { transform: start, opacity: 1 }) };
}

// The address says which project is open, so the back button closes the sheet and a copied link works.
// The page below stays as it is.
export function ProjectSheet({ sheets, children }: { sheets: Sheet[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const wanted = sheets.find((s) => pathname === `/projects/${s.slug}`)?.slug ?? null;
  const [shown, setShown] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const flight = useRef<HTMLImageElement | null>(null);
  const sheet = sheets.find((s) => s.slug === shown);
  const closing = shown !== null && wanted === null;

  if (wanted !== null && wanted !== shown) setShown(wanted);

  const open = useCallback((href: string) => {
    const el = body.current;
    // From one project to the next: the text goes out first. The step replaces the address, so one step back still closes the sheet.
    if (el) glide(el, { opacity: 0 }, SWAP_MS).finished.then(() => window.history.replaceState(null, "", href), () => {});
    else window.history.pushState(null, "", href);
  }, []);

  const close = () => window.history.back();

  // Opening and stepping to another project.
  useLayoutEffect(() => {
    const el = dialog.current;
    if (!shown || !el || !scrim.current || !surface.current || !body.current) return;
    if (el.open) {
      body.current.scrollTo(0, 0);
      glide(body.current, { opacity: 1, transform: "none" }, OPEN_MS, { opacity: 0, transform: "translateY(16px)" });
      return;
    }
    el.showModal();
    raiseCursor();
    const picture = cardPicture(shown);
    const place = body.current.querySelector(".shot")?.getBoundingClientRect();
    if (picture && place) {
      const { copy, motion } = fly(el, picture, picture.getBoundingClientRect(), place, OPEN_MS);
      flight.current = copy;
      const land = () => {
        copy.remove();
        if (flight.current === copy) flight.current = null;
      };
      // The copy stays until the sharper picture below it has loaded.
      const sharp = body.current.querySelector<HTMLImageElement>(".shot img");
      motion.finished.then(() => sharp?.decode()).then(land, land);
    }
    glide(scrim.current, { opacity: 1 }, OPEN_MS, { opacity: 0 });
    glide(surface.current, { opacity: 1, transform: "none" }, OPEN_MS, { opacity: 0, transform: "translateY(28px) scale(0.985)" });
    glide(body.current, { opacity: 1, transform: "none" }, OPEN_MS, { opacity: 0, transform: "translateY(28px)" });
  }, [shown]);

  // Closing. The address already points at the page again.
  useEffect(() => {
    const el = dialog.current;
    const veil = scrim.current;
    const back = surface.current;
    const front = body.current;
    if (!closing || !el || !veil || !back || !front) return;
    const shot = front.querySelector<HTMLImageElement>(".shot img");
    const from = (flight.current ?? shot)?.getBoundingClientRect();
    const picture = cardPicture(shown);
    flight.current?.remove();
    flight.current = null;
    let copy: HTMLImageElement | undefined;
    if (picture && from && from.bottom > 0) copy = fly(el, picture, from, picture.getBoundingClientRect(), CLOSE_MS).copy;
    const motions = [
      glide(veil, { opacity: 0 }, CLOSE_MS),
      glide(back, { opacity: 0, transform: "translateY(20px) scale(0.985)" }, CLOSE_MS),
      glide(front, { opacity: 0, transform: "translateY(20px)" }, CLOSE_MS / 2),
    ];
    let stopped = false;
    Promise.all(motions.map((m) => m.finished)).then(() => {
      if (stopped) return;
      el.close();
      setShown(null);
    }, () => {});
    return () => {
      stopped = true;
      copy?.remove();
      // The forward button brought the project back while it was closing.
      if (!el.open) return;
      glide(veil, { opacity: 1 }, CLOSE_MS);
      for (const part of [back, front]) glide(part, { opacity: 1, transform: "none" }, CLOSE_MS);
    };
  }, [closing, shown]);

  // The tab carries the name of the open project.
  useEffect(() => {
    if (!sheet) return;
    const before = document.title;
    document.title = `${sheet.title} | ${before.split(" | ")[0]}`;
    return () => {
      document.title = before;
    };
  }, [sheet]);

  return (
    <OpenProject value={open}>
      {children}
      <dialog
        ref={dialog}
        className="sheet"
        aria-label={sheet?.title}
        onCancel={(e) => {
          // Escape in the screenshot viewer, which opens above this sheet, also arrives here.
          if (e.target !== e.currentTarget) return;
          e.preventDefault();
          close();
        }}
      >
        {sheet && (
          <>
            <div ref={scrim} className="sheet-scrim" onClick={close} />
            <div className="sheet-box">
              <div ref={surface} className="sheet-surface corners" />
              <div ref={body} className="sheet-body">
                <div className="sheet-bar">
                  <button type="button" className="icon-btn tap" onClick={close} aria-label="Close project"><Icons.close /></button>
                </div>
                <div className="sheet-page">{sheet.content}</div>
              </div>
            </div>
          </>
        )}
      </dialog>
    </OpenProject>
  );
}
