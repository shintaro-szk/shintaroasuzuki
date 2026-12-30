"use client";

import { useEffect, useRef, useState } from "react";
import { Icons } from "@/components/icons";
import type { Shot } from "@/lib/data";

type ClipProps = {
  shot: Shot;
  // Whether it is the one in view. Out of view, it stops.
  isShown: boolean;
  // Its still picture.
  children: React.ReactNode;
};

// A video in a carousel. Nothing of it loads before the click on play: until then there is only its still picture.
export function Clip({ shot, isShown, children }: ClipProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [isOn, setIsOn] = useState(false);

  useEffect(() => {
    if (isOn) video.current?.focus({ preventScroll: true });
  }, [isOn]);

  useEffect(() => {
    if (!isShown) video.current?.pause();
  }, [isShown]);

  return (
    <div className="shot">
      {children}
      {isOn ? (
        <video ref={video} className="clip" src={shot.video} aria-label={shot.alt} controls autoPlay playsInline />
      ) : (
        <button type="button" className="clip-play" onClick={() => setIsOn(true)} aria-label={`Play the video: ${shot.alt}`}>
          <span className="clip-mark"><Icons.play /></span>
        </button>
      )}
    </div>
  );
}
