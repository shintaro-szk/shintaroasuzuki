"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { Clip } from "@/components/clip";
import { Icons } from "@/components/icons";
import { Lightbox } from "@/components/lightbox";
import type { Shot } from "@/lib/data";
import { isStill } from "@/lib/motion";

type CarouselProps = {
  shots: Shot[];
  label: string;
  // Photos and videos of any shape: each one shows whole, and its words are only read out.
  isWhole?: boolean;
};

const ratioOf = (shot: Shot) => shot.width / shot.height;

const FULL_WIDTH = "(max-width: 900px) 100vw, 1040px";

// The width a picture really gets in a frame that shows all of it. The frame is 16:9. On phones it has the shape `frame` (.is-whole in globals.css).
function sizesIn(frame: number, shot: Shot) {
  const share = (shape: number) => Math.min(1, ratioOf(shot) / shape);
  return `(max-width: 673px) ${Math.round(share(frame) * 100)}vw, ${Math.round(share(16 / 9) * 1040)}px`;
}

export function Carousel({ shots, label, isWhole = false }: CarouselProps) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [viewing, setViewing] = useState<number | null>(null);
  // The viewer only takes pictures. A video plays in its place.
  const pictures = shots.filter((s) => !s.video);
  // On phones, tall pictures get a square. With wide ones only, the frame is as flat as they are.
  const frame = Math.max(1, Math.min(...shots.map(ratioOf)));
  const sizesOf = useCallback((shot: Shot) => (isWhole ? sizesIn(frame, shot) : FULL_WIDTH), [isWhole, frame]);

  const go = (i: number, smooth = true) => {
    const el = track.current;
    el?.scrollTo({ left: i * el.clientWidth, behavior: smooth && !isStill() ? "smooth" : "auto" });
  };

  // The strip follows the viewer, so closing it leaves the same shot on the page.
  const view = (i: number) => {
    setViewing(i);
    go(shots.indexOf(pictures[i]), false);
  };

  return (
    <div className="stack gap-s" role="group" aria-label={label}>
      <div ref={track} className={`carousel ${isWhole ? "is-whole" : ""}`} style={isWhole ? ({ "--frame": frame } as React.CSSProperties) : undefined} onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {shots.map((s, i) => {
          const picture = <Image src={s.src} alt={s.video ? "" : s.alt} width={s.width} height={s.height} sizes={sizesOf(s)} loading={i <= index + 1 ? "eager" : "lazy"} />;
          if (s.video) return <Clip key={s.src} shot={s} isShown={i === index}>{picture}</Clip>;
          return (
            <button key={s.src} type="button" className="shot" onClick={() => view(pictures.indexOf(s))}>
              {picture}
              <span className="shot-cue"><Icons.expand /><span className="shot-cue-text">View full size</span></span>
            </button>
          );
        })}
      </div>
      <div className="carousel-foot">
        <p className={isWhole ? "unseen" : "carousel-caption"} aria-live="polite">{shots[index]?.alt}</p>
        {shots.length > 1 && (
          <>
            <span className="carousel-count mono">{index + 1} / {shots.length}</span>
            <div className="step-btns">
              <button type="button" className="step-btn tap" onClick={() => go(index - 1)} disabled={index === 0} aria-label={isWhole ? "Previous" : "Previous image"}><Icons.left /></button>
              <button type="button" className="step-btn tap" onClick={() => go(index + 1)} disabled={index === shots.length - 1} aria-label={isWhole ? "Next" : "Next image"}><Icons.right /></button>
            </div>
          </>
        )}
      </div>
      <Lightbox shots={pictures} label={label} isWhole={isWhole} previewSizes={sizesOf} index={viewing} onIndex={view} onClose={() => setViewing(null)} />
    </div>
  );
}
