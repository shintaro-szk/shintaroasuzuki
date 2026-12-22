"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Icons } from "@/components/icons";
import { Lightbox } from "@/components/lightbox";
import { ShotMorph } from "@/components/shot-morph";
import type { Shot } from "@/lib/data";

// Pass the project's slug to grow the first shot out of the project's card.
type CarouselProps = { shots: Shot[]; label: string; slug?: string };

export function Carousel({ shots, label, slug }: CarouselProps) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [viewing, setViewing] = useState<number | null>(null);

  const go = (i: number, smooth = true) => {
    const el = track.current;
    if (!el) return;
    const still = !smooth || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: still ? "auto" : "smooth" });
  };

  // The strip follows the viewer, so closing it leaves the same shot on the page.
  const view = (i: number) => {
    setViewing(i);
    go(i, false);
  };

  return (
    <div className="stack gap-s" role="group" aria-label={label}>
      <div ref={track} className="carousel" onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {shots.map((s, i) => {
          const frame = (
            <div className="shot-frame">
              <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(max-width: 900px) 100vw, 1040px" preload={i === 0} />
            </div>
          );
          return (
            <button key={s.src} type="button" className="shot" onClick={() => view(i)}>
              {slug && i === 0 ? <ShotMorph slug={slug}>{frame}</ShotMorph> : frame}
              <span className="shot-cue"><Icons.expand /><span className="shot-cue-text">View full size</span></span>
            </button>
          );
        })}
      </div>
      <div className="carousel-foot">
        <p className="carousel-caption" aria-live="polite">{shots[index]?.alt}</p>
        {shots.length > 1 && (
          <>
            <span className="carousel-count mono">{index + 1} / {shots.length}</span>
            <div className="step-btns">
              <button type="button" className="step-btn tap" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous image"><Icons.left /></button>
              <button type="button" className="step-btn tap" onClick={() => go(index + 1)} disabled={index === shots.length - 1} aria-label="Next image"><Icons.right /></button>
            </div>
          </>
        )}
      </div>
      <Lightbox shots={shots} label={label} index={viewing} onIndex={view} onClose={() => setViewing(null)} />
    </div>
  );
}
