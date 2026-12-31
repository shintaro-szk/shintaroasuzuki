"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { raiseCursor } from "@/components/cursor";
import { Icons } from "@/components/icons";
import type { Shot } from "@/lib/data";

const SWIPE_PX = 50;
const CONTROLS_PX = 64; // Height of the controls of a video. A finger there moves through the video.
const WINDOW_WIDTH = () => "(max-width: 900px) 100vw, 1040px";

type LightboxProps = {
  shots: Shot[];
  label: string;
  // Shown above the caption when the page behind the viewer does not say what the pictures belong to.
  title?: string;
  // For stories and photos: all of it on one screen. Without a title, the caption is only read out.
  isWhole?: boolean;
  // The `sizes` a picture has on the page behind the viewer. So the viewer starts with the copy that is there already.
  previewSizes?: (shot: Shot) => string;
  // The open shot, or null when the viewer is closed.
  index: number | null;
  onIndex: (index: number) => void;
  onClose: () => void;
};

// Fetches a copy for the page before it is needed. The browser picks the same one that it will show.
function fetchPreview({ src, width, height }: Shot, sizes: string) {
  const { props } = getImageProps({ src, width, height, sizes, alt: "" });
  const image = new window.Image();
  image.sizes = sizes;
  image.srcset = props.srcSet ?? "";
  image.src = props.src;
  return image;
}

// Shows the original file, uncropped. A smaller copy stands in for it until it is there. Wide shots, photos and stories fit the window; tall screenshots keep a readable width and scroll.
export function Lightbox({ shots, label, title, isWhole = false, previewSizes = WINDOW_WIDTH, index, onIndex, onClose }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const ahead = useRef<HTMLImageElement[]>([]);
  const open = index !== null;
  const shot = open ? shots[index] : undefined;
  // The address of the last original that has arrived.
  const [arrived, setArrived] = useState<string | null>(null);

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

  // Copies of the pictures around the open one load ahead, so the next step shows a picture at once.
  useEffect(() => {
    if (index === null) return;
    ahead.current = [shots[index + 1], shots[index - 1], shots[index + 2]].filter(Boolean).map((s) => fetchPreview(s, previewSizes(s)));
  }, [index, shots, previewSizes]);

  // The next original only follows when the open one is there. So it never slows that one down.
  useEffect(() => {
    if (index === null || arrived !== shots[index]?.src || !shots[index + 1]) return;
    const image = new window.Image();
    image.src = shots[index + 1].src;
    ahead.current.push(image);
  }, [arrived, index, shots]);

  const go = (step: number) => {
    if (index === null) return;
    const next = index + step;
    if (next >= 0 && next < shots.length) onIndex(next);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    // In a video, the arrows move through the video.
    if (e.target instanceof HTMLVideoElement) return;
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const { clientX: x, clientY: y } = e.touches[0];
    const isOnControls = e.target instanceof HTMLVideoElement && e.target.getBoundingClientRect().bottom - y < CONTROLS_PX;
    touch.current = e.touches.length === 1 && !isOnControls ? { x, y } : null;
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
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div
              key={shot.src}
              className={`viewer-shot${!isWhole && shot.height > shot.width ? " is-tall" : ""}`}
              style={{ "--shot-w": `${shot.width}px`, "--shot-ratio": shot.width / shot.height } as React.CSSProperties}
            >
              <Image src={shot.src} alt="" width={shot.width} height={shot.height} sizes={previewSizes(shot)} loading="eager" />
              {shot.video ? (
                // Loads on play. Until then, its still picture shows through.
                <video src={shot.video} aria-label={shot.alt} controls playsInline preload="none" />
              ) : (
                <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} unoptimized loading="eager" className={arrived === shot.src ? "is-there" : undefined} onLoad={() => setArrived(shot.src)} />
              )}
            </div>
          </div>
          <div className={isWhole && !title ? "unseen" : "viewer-foot"}>
            {title && <p className="viewer-title">{title}</p>}
            <p aria-live="polite">{shot.alt}</p>
          </div>
        </>
      )}
    </dialog>
  );
}
