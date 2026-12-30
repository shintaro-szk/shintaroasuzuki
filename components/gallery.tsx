"use client";

import { useEffect, useRef, useState } from "react";
import { Icons } from "@/components/icons";
import { isStill } from "@/lib/motion";

// Reads the row as it stands: how many items are on a page (--per in globals.css), where each page starts, and which one is in view.
function measure(el: HTMLElement) {
  const per = Number(getComputedStyle(el).getPropertyValue("--per"));
  const items = [...el.children] as HTMLElement[];
  const starts = items.filter((_, i) => i % per === 0).map((item) => item.offsetLeft - items[0].offsetLeft);
  const far = (x: number) => Math.abs(x - el.scrollLeft);
  // The last page can be too short to reach the left edge, so the end of the way counts for it.
  const atEnd = el.scrollLeft > 0 && el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
  const page = atEnd ? starts.length - 1 : starts.reduce((best, x, i) => (far(x) < far(starts[best]) ? i : best), 0);
  return { per, starts, page };
}

type GalleryProps<T> = {
  items: T[];
  // Its class in globals.css decides the layout. On wide screens a page holds `per` items.
  className: string;
  per: number;
  // What the items are called, for the labels of the arrows.
  name: string;
  // The item to keep in view while something in front of the row leafs through them.
  showing?: number | null;
  // Returns the <li>. The pictures of the page in view and of the next one are near: they load before the row gets there.
  children: (item: T, i: number, isNear: boolean) => React.ReactNode;
};

// A row that runs on sideways, one full page at a time.
export function Gallery<T>({ items, className, per, name, showing = null, children }: GalleryProps<T>) {
  const track = useRef<HTMLUListElement>(null);
  const [place, setPlace] = useState({ page: 0, per, pages: Math.ceil(items.length / per) });
  const [isSeen, setIsSeen] = useState(false);
  // Where the row is gliding to, so that fast clicks add up.
  const goal = useRef<number | null>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const look = () => {
      const now = measure(el);
      if (now.page === goal.current) goal.current = null;
      const next = { page: now.page, per: now.per, pages: now.starts.length };
      setPlace((last) => (last.page === next.page && last.per === next.per && last.pages === next.pages ? last : next));
    };
    const sizes = new ResizeObserver(look);
    sizes.observe(el);
    el.addEventListener("scroll", look, { passive: true });
    const sight = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsSeen(true);
      sight.disconnect();
    }, { rootMargin: "50% 0px" });
    sight.observe(el);
    return () => {
      sizes.disconnect();
      sight.disconnect();
      el.removeEventListener("scroll", look);
    };
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el || showing === null) return;
    const now = measure(el);
    el.scrollTo({ left: now.starts[Math.floor(showing / now.per)] });
  }, [showing]);

  const go = (to: number) => {
    const el = track.current;
    if (!el) return;
    const { starts } = measure(el);
    goal.current = Math.min(starts.length - 1, Math.max(0, to));
    el.scrollTo({ left: starts[goal.current], behavior: isStill() ? "auto" : "smooth" });
  };
  const step = (by: number) => {
    // Asks the row itself: during a glide, the page number on the screen can be one frame behind.
    if (track.current) go((goal.current ?? measure(track.current).page) + by);
  };
  const byHand = () => {
    goal.current = null;
  };

  // The keyboard brings the page of the reached item into full view.
  const onFocus = (e: React.FocusEvent<HTMLUListElement>) => {
    const item = e.target.closest("li");
    if (item && e.target.matches(":focus-visible")) go(Math.floor([...e.currentTarget.children].indexOf(item) / measure(e.currentTarget).per));
  };

  return (
    <div className="stack gap-m">
      <ul ref={track} className={`gallery ${className}`} onWheel={byHand} onPointerDown={byHand} onFocus={onFocus}>
        {items.map((item, i) => children(item, i, isSeen && i < (place.page + 2) * place.per))}
      </ul>
      <div className="carousel-foot">
        <p className="carousel-caption">{items.length} so far, newest first</p>
        <span className="carousel-count mono" aria-live="polite">{place.page + 1} / {place.pages}</span>
        <div className="step-btns">
          <button type="button" className="step-btn tap" onClick={() => step(-1)} disabled={place.page === 0} aria-label={`Newer ${name}`}><Icons.left /></button>
          <button type="button" className="step-btn tap" onClick={() => step(1)} disabled={place.page === place.pages - 1} aria-label={`Older ${name}`}><Icons.right /></button>
        </div>
      </div>
    </div>
  );
}
