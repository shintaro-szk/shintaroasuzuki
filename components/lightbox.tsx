"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { raiseCursor } from "@/components/cursor";
import { Icons } from "@/components/icons";
import type { Shot } from "@/lib/data";

const SWIPE_PX = 50;

type LightboxProps = {
  shots: Shot[];
  label: string;
  // Shown above the caption when the page behind the viewer does not say what the pictures belong to.
  title?: string;
  // For stories and the photos of a post: the file itself, all of it on one screen. The caption is only read out.
  isWhole?: boolean;
  // The open shot, or null when the viewer is closed.
  index: number | null;
  onIndex: (index: number) => void;
  onClose: () => void;
};

// Shows a picture uncropped. Wide shots, photos and stories fit the window; tall screenshots keep a readable width and scroll.
export function Lightbox({ shots, label, title, isWhole = false, index, onIndex, onClose }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const ahead = useRef<HTMLImageElement[]>([]);
  const open = index !== null;
  const shot = open ? shots[index] : undefined;

  useEffect(() => {
    if (!open || dialog.current?.open) return;
    dialog.current?.showModal();
    raiseCursor();
  }, [open]);

  useEffect(() => {
    const view = window.visualViewport;
    if (!open || !view) return;
    const look = () => stage.current?.toggleAttribute("data-zoomed", view.scale > 1.01);
    look();
    view.addEventListener("resize", look);
    return () => view.removeEventListener("resize", look);
  }, [open]);

  useEffect(() => {
    stage.current?.scrollTo(0, 0);
  }, [index]);

  // The pictures around the open one load ahead, so the next step shows a picture at once.
  useEffect(() => {
    if (!isWhole || index === null) return;
    ahead.current = [shots[index + 1], shots[index - 1], shots[index + 2]].filter(Boolean).map(({ src }) => {
      const image = new window.Image();
      image.src = src;
      return image;
    });
  }, [isWhole, index, shots]);

  const go = (step: number) => {
    if (index === null) return;
    const next = index + step;
    if (next >= 0 && next < shots.length) onIndex(next);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    const end = e.changedTouches[0];
    touch.current = null;
    // On a zoomed picture, a finger moves around in it.
    if (!start || !end || stage.current?.hasAttribute("data-zoomed")) return;
    const dx = end.clientX - start.x;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(end.clientY - start.y) * 1.5) go(dx < 0 ? 1 : -1);
  };

  return (
    // Escape and the close button both end in the dialog's own close event, which also returns focus to the picture.
    <dialog ref={dialog} className="viewer" aria-label={label} onClose={onClose} onKeyDown={onKeyDown}>
      {shot && index !== null && (
        <>
          <div className="viewer-bar">
            <span className="carousel-count mono">{index + 1} / {shots.length}</span>
            {shots.length > 1 && (
              <div className="step-btns">
                <button type="button" className="step-btn tap" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous image"><Icons.left /></button>
                <button type="button" className="step-btn tap" onClick={() => go(1)} disabled={index === shots.length - 1} aria-label="Next image"><Icons.right /></button>
              </div>
            )}
            <button type="button" className="icon-btn tap" onClick={() => dialog.current?.close()} aria-label="Close viewer"><Icons.close /></button>
          </div>
          <div
            ref={stage}
            className="viewer-stage"
            role="group"
            aria-label="Picture"
            tabIndex={0}
            onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
            onTouchStart={(e) => { touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }}
            onTouchEnd={onTouchEnd}
          >
            <Image
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="100vw"
              loading="eager"
              unoptimized={isWhole}
              className={!isWhole && shot.height > shot.width ? "is-tall" : undefined}
              style={{ "--shot-w": `${shot.width}px`, "--shot-ratio": shot.width / shot.height } as React.CSSProperties}
            />
          </div>
          <div className={isWhole ? "unseen" : "viewer-foot"}>
            {title && <p className="viewer-title">{title}</p>}
            <p aria-live="polite">{shot.alt}</p>
          </div>
        </>
      )}
    </dialog>
  );
}
