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

type Sheet = { href: string; title: string; content: React.ReactNode };

const OpenSheet = createContext<((href: string) => void) | null>(null);

// A link to a project or a post. On the one page it opens the sheet. Everywhere else, and in a new tab, it leads to a page of its own.
export function SheetLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const open = useContext(OpenSheet);
  if (!open) return <Link href={href} className={className}>{children}</Link>;

  const onClick = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    open(href);
  };
  return <a href={href} className={className} onClick={onClick}>{children}</a>;
}

// Cards and the pictures of an open sheet also stand in rows, so a picture can be out of sight to the side.
function isInSight(picture: HTMLImageElement, row: string) {
  const a = picture.getBoundingClientRect();
  const b = picture.closest(row)?.getBoundingClientRect();
  return !!b && a.bottom > 0 && a.top < window.innerHeight && a.right > b.left + 1 && a.left < b.right - 1;
}

// The picture of a card, when it has loaded and is on screen. The sheet grows out of it and shrinks back into it.
function cardPicture(href: string) {
  const picture = document.querySelector<HTMLImageElement>(`.card[href="${href}"] img`);
  return picture && picture.naturalWidth > 0 && isInSight(picture, "ul") ? picture : null;
}

type Place = { left: number; top: number; width: number; height: number; clipPath: string };

// Where a whole picture lies, with the part that its box cuts off. A card fills its box with it, an open post shows all of it.
function placeOf(picture: HTMLImageElement): Place {
  const box = picture.getBoundingClientRect();
  const { objectFit, objectPosition, clipPath } = getComputedStyle(picture);
  const ratio = Number(picture.getAttribute("width")) / Number(picture.getAttribute("height"));
  const [fit, fill] = [box.width, box.height * ratio].sort((a, b) => a - b);
  const width = objectFit === "contain" ? fit : fill;
  const height = width / ratio;
  const [x, y] = objectPosition.split(" ").map((v) => parseFloat(v) / 100);
  const left = box.left + (box.width - width) * x;
  const top = box.top + (box.height - height) * y;
  const cut = (px: number, side: number) => `${(Math.max(0, px) / side) * 100}%`;
  const inset = [cut(box.top - top, height), cut(left + width - box.right, width), cut(top + height - box.bottom, height), cut(box.left - left, width)];
  // A copy on its way brings its own cut along.
  return { left, top, width, height, clipPath: clipPath === "none" ? `inset(${inset.join(" ")})` : clipPath };
}

// Flies a copy of the picture between two places. It keeps its shape: it moves, grows and shows more or less of its edges.
function fly(layer: HTMLElement, picture: HTMLImageElement, from: Place, to: Place, ms: number) {
  const copy = picture.cloneNode() as HTMLImageElement;
  copy.className = "sheet-flight";
  copy.removeAttribute("loading");
  copy.style.cssText = `left:${to.left}px;top:${to.top}px;width:${to.width}px;height:${to.height}px`;
  layer.append(copy);
  const start = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`;
  return { copy, motion: glide(copy, { transform: "none", opacity: 1, clipPath: to.clipPath }, ms, { transform: start, opacity: 1, clipPath: from.clipPath }) };
}

// Projects and posts open here, on top of the page, which stays as it is.
// The address says which one is open, so the back button closes the sheet and a copied link works.
export function SheetHost({ sheets, children }: { sheets: Sheet[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const wanted = sheets.find((s) => s.href === pathname)?.href ?? null;
  const [shown, setShown] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const flight = useRef<HTMLImageElement | null>(null);
  const sheet = sheets.find((s) => s.href === shown);
  const closing = shown !== null && wanted === null;

  if (wanted !== null && wanted !== shown) setShown(wanted);

  const open = useCallback((href: string) => {
    const el = body.current;
    // From one to the next: the text goes out first. The step replaces the address, so one step back still closes the sheet.
    if (el) glide(el, { opacity: 0 }, SWAP_MS).finished.then(() => window.history.replaceState(null, "", href), () => {});
    else window.history.pushState(null, "", href);
  }, []);

  const close = () => window.history.back();

  // Opening, and stepping to another one.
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
    const sharp = body.current.querySelector<HTMLImageElement>(".shot img");
    if (picture && sharp) {
      const { copy, motion } = fly(el, picture, placeOf(picture), placeOf(sharp), OPEN_MS);
      flight.current = copy;
      // The small picture lands inside the frame, as its background. There it moves with the frame until the sharp one has loaded on top of it.
      motion.finished.then(() => {
        const { objectFit, objectPosition } = getComputedStyle(sharp);
        sharp.style.background = `${objectPosition} / ${objectFit} no-repeat url("${picture.currentSrc}")`;
        requestAnimationFrame(() => requestAnimationFrame(() => {
          copy.remove();
          if (flight.current === copy) flight.current = null;
        }));
      }, () => {});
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
    front.querySelectorAll("video").forEach((video) => video.pause());
    const shot = front.querySelector<HTMLImageElement>(".shot img");
    const start = flight.current ?? (shot && isInSight(shot, ".carousel") ? shot : null);
    const from = start && placeOf(start);
    const picture = cardPicture(shown);
    flight.current?.remove();
    flight.current = null;
    let copy: HTMLImageElement | undefined;
    if (picture && from) copy = fly(el, picture, from, placeOf(picture), CLOSE_MS).copy;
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
      // The forward button brought it back while it was closing.
      if (!el.open) return;
      glide(veil, { opacity: 1 }, CLOSE_MS);
      for (const part of [back, front]) glide(part, { opacity: 1, transform: "none" }, CLOSE_MS);
    };
  }, [closing, shown]);

  // The tab carries the name of what is open.
  useEffect(() => {
    if (!sheet) return;
    const before = document.title;
    document.title = `${sheet.title} | ${before.split(" | ")[0]}`;
    return () => {
      document.title = before;
    };
  }, [sheet]);

  return (
    <OpenSheet value={open}>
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
              <div ref={surface} className="sheet-surface" />
              <div ref={body} className="sheet-body">
                <div className="sheet-bar">
                  <span className="sheet-name" aria-hidden="true">{sheet.title}</span>
                  <button type="button" className="icon-btn tap" onClick={close} aria-label="Close"><Icons.close /></button>
                </div>
                <div key={sheet.href} className="sheet-page">{sheet.content}</div>
              </div>
            </div>
          </>
        )}
      </dialog>
    </OpenSheet>
  );
}
