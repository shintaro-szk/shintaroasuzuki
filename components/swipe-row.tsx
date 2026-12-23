"use client";

import { Children, useRef, useState } from "react";
import { isStill } from "@/lib/motion";

// A list that turns into a row to swipe on phones, with one small box per item below it: the solid one says where you are.
// On wider screens it is a plain list, and its own class decides the layout.
export function SwipeRow({ className, children }: { className: string; children: React.ReactNode }) {
  const row = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const count = Children.count(children);

  const onScroll = () => {
    const el = row.current;
    if (!el) return;
    const items = [...el.children] as HTMLElement[];
    const start = items[0].offsetLeft;
    // The last item cannot reach the left edge, so the end of the way counts for it.
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    const far = (item: HTMLElement) => Math.abs(item.offsetLeft - start - el.scrollLeft);
    setAt(atEnd ? count - 1 : items.reduce((best, item, i) => (far(item) < far(items[best]) ? i : best), 0));
  };

  // Browsers leave an item that peeks in where it is. With the keyboard, the row brings it into full view.
  const onFocus = (event: React.FocusEvent<HTMLUListElement>) => {
    const el = event.currentTarget;
    const item = event.target.closest<HTMLElement>(".swipe > li");
    if (!item || !event.target.matches(":focus-visible")) return;
    el.scrollTo({ left: item.offsetLeft - (el.children[0] as HTMLElement).offsetLeft, behavior: isStill() ? "auto" : "smooth" });
  };

  return (
    <div className="swipe-box">
      <ul ref={row} className={`swipe ${className}`} onScroll={onScroll} onFocus={onFocus}>{children}</ul>
      {count > 1 && (
        <div className="swipe-marks" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => <span key={i} className={i === at ? "is-at" : undefined} />)}
        </div>
      )}
    </div>
  );
}
