"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icons } from "@/components/icons";
import { Lightbox } from "@/components/lightbox";
import type { CommunityEvent } from "@/lib/data";
import { isStill } from "@/lib/motion";

const plural = (n: number) => `${n} ${n === 1 ? "photo" : "photos"}`;

// The two squares of the banner stand somewhere else on every empty tile.
const squares = (i: number) => ({ "--x": 2 + ((i * 3) % 7), "--y": 2 + ((i * 3) % 4) }) as React.CSSProperties;

// The picture and the name of one event. "CodeKada: The Online Hackathon" goes on two lines, split after the colon.
function Tile({ event, at }: { event: CommunityEvent; at: number }) {
  const [name, more] = event.title.split(/(?<=:) /);
  const cover = event.photos[0];
  return (
    <>
      <span className="event-media">
        {cover ? (
          <Image src={cover.src} alt="" width={cover.width} height={cover.height} sizes="(max-width: 700px) 50vw, 340px" />
        ) : (
          <span className="blank grid-lines corners" style={squares(at)}>
            <span className="square square-solid" />
            <span className="square square-open" />
          </span>
        )}
        {cover && <span className="shot-cue"><Icons.expand />{plural(event.photos.length)}</span>}
      </span>
      <span className="event-name">{name}</span>
      {more && <span className="event-more"> {more}</span>}
    </>
  );
}

// Reads the row as it stands: how many events are on a page (--per in globals.css), where each page starts, and which one is in view.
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

// All events in two rows that run on sideways, one full page at a time.
export function EventGallery({ events }: { events: CommunityEvent[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [{ page, pages }, setPlace] = useState({ page: 0, pages: Math.ceil(events.length / 6) });
  // Where the row is gliding to, so that fast clicks add up.
  const goal = useRef<number | null>(null);
  const [viewing, setViewing] = useState<{ event: number; photo: number } | null>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const look = () => {
      const now = measure(el);
      if (now.page === goal.current) goal.current = null;
      setPlace((last) => (last.page === now.page && last.pages === now.starts.length ? last : { page: now.page, pages: now.starts.length }));
    };
    const sizes = new ResizeObserver(look);
    sizes.observe(el);
    el.addEventListener("scroll", look, { passive: true });
    return () => {
      sizes.disconnect();
      el.removeEventListener("scroll", look);
    };
  }, []);

  const go = (to: number) => {
    const el = track.current;
    if (!el) return;
    const { starts } = measure(el);
    goal.current = Math.min(starts.length - 1, Math.max(0, to));
    el.scrollTo({ left: starts[goal.current], behavior: isStill() ? "auto" : "smooth" });
  };
  const step = (by: number) => go((goal.current ?? page) + by);
  const byHand = () => {
    goal.current = null;
  };

  // The keyboard brings the page of the reached event into full view.
  const onFocus = (e: React.FocusEvent<HTMLUListElement>) => {
    const item = e.target.closest("li");
    if (item && e.target.matches(":focus-visible")) go(Math.floor([...e.currentTarget.children].indexOf(item) / measure(e.currentTarget).per));
  };

  const open = viewing && events[viewing.event];

  return (
    <div className="stack gap-m">
      <ul ref={track} className="events" onWheel={byHand} onPointerDown={byHand} onFocus={onFocus}>
        {events.map((event, i) => (
          <li key={event.title}>
            {event.photos.length > 0 ? (
              <button type="button" className="event" aria-label={`${event.title}, ${plural(event.photos.length)}`} onClick={() => setViewing({ event: i, photo: 0 })}><Tile event={event} at={i} /></button>
            ) : (
              <div className="event"><Tile event={event} at={i} /></div>
            )}
          </li>
        ))}
      </ul>
      <div className="carousel-foot">
        <p className="carousel-caption">{events.length} so far, newest first</p>
        <span className="carousel-count mono" aria-live="polite">{page + 1} / {pages}</span>
        <div className="step-btns">
          <button type="button" className="step-btn tap" onClick={() => step(-1)} disabled={page === 0} aria-label="Newer events"><Icons.left /></button>
          <button type="button" className="step-btn tap" onClick={() => step(1)} disabled={page === pages - 1} aria-label="Older events"><Icons.right /></button>
        </div>
      </div>
      <Lightbox
        shots={open ? open.photos : []}
        label={open ? open.title : "Photos"}
        title={open ? open.title : undefined}
        index={viewing ? viewing.photo : null}
        onIndex={(photo) => viewing && setViewing({ event: viewing.event, photo })}
        onClose={() => setViewing(null)}
      />
    </div>
  );
}
