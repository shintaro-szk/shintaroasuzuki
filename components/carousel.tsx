"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Icons } from "@/components/icons";
import type { Shot } from "@/lib/data";

export function Carousel({ shots, label }: { shots: Shot[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: still ? "auto" : "smooth" });
  };

  return (
    <div className="stack gap-s" role="group" aria-label={label}>
      <div ref={track} className="carousel" onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {shots.map((s, i) => (
          <a key={s.src} href={s.src} target="_blank" rel="noreferrer" className="shot">
            <Image src={s.src} alt={`${s.alt}. Opens the full image.`} width={s.width} height={s.height} sizes="(max-width: 900px) 100vw, 640px" preload={i === 0} />
          </a>
        ))}
      </div>
      <div className="carousel-foot">
        <p className="carousel-caption" aria-live="polite">{shots[index]?.alt}</p>
        {shots.length > 1 && (
          <>
            <span className="carousel-count mono">{index + 1} / {shots.length}</span>
            <div className="carousel-buttons">
              <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous image"><Icons.left /></button>
              <button type="button" onClick={() => go(index + 1)} disabled={index === shots.length - 1} aria-label="Next image"><Icons.right /></button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
