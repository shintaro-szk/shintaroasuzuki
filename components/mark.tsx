"use client";

import { useEffect, useRef } from "react";
import { LOGO } from "@/components/logo";
import { isStill, restWhenIdle, SETTLE_MS, travel } from "@/lib/motion";
import type { Point } from "@/lib/tiles";

const WIDTH = 24; // Units of the drawing across. The light moves in shares of this width, so it fits every size.
const UNIT = 100 / WIDTH;
const SPEED = 8; // Units per second
const HURRY = 3.5; // Times faster while the pointer is on the logo

// The middle line of the logo on its side: one closed line that crosses itself, as infinity does. It starts at the crossing.
const LOOP: Point[] = [[0, 0], [-6, -6], [-7, -6], [-9.8, -3.2], [-9.8, 3.2], [-7, 6], [-6, 6], [6, -6], [7, -6], [9.8, -3.2], [9.8, 3.2], [7, 6], [6, 6], [0, 0]];

// The logo on its side, large, in the free space of the first view: polished lacquer, with a light that runs around it.
// The circuit line starts on its right end (see components/circuit.tsx). On small screens it opens the page.
export function Mark() {
  const light = useRef<HTMLElement>(null);
  const trip = useRef<Animation>(undefined);

  useEffect(() => {
    if (!light.current || isStill()) return;
    const running = travel(light.current, LOOP.map(([x, y]): Point => [x * UNIT, y * UNIT]), { speed: SPEED * UNIT, tail: 2 * UNIT, unit: "%", delay: SETTLE_MS });
    trip.current = running;
    const stopWatch = restWhenIdle(light.current, () => [running]);
    return () => {
      stopWatch();
      running.cancel();
    };
  }, []);

  return (
    <div className="stage" aria-hidden="true">
      <div className="mark" onPointerEnter={() => trip.current?.updatePlaybackRate(HURRY)} onPointerLeave={() => trip.current?.updatePlaybackRate(1)}>
        <svg viewBox="-12 -8 24 16">
          <defs>
            <linearGradient id="mark-face" x1="0" x2="1" y1="0" y2="0.25">
              <stop className="mark-lit" />
              <stop className="mark-mid" offset="0.42" />
              <stop className="mark-deep" offset="1" />
            </linearGradient>
          </defs>
          <g className="mark-body" transform="rotate(90)">
            <path d={LOGO.s} />
            <path d={LOGO.upper} />
            <path d={LOGO.lower} />
          </g>
          <path className="mark-loop" d={`M${LOOP.map(([x, y]) => `${x} ${y}`).join("L")}`} />
          <path className="mark-boxes" transform="rotate(90)" d={LOGO.solid} />
          <path className="mark-boxes" transform="rotate(90)" d={LOGO.open} fillRule="evenodd" />
        </svg>
        <i ref={light} className="run is-red" />
      </div>
    </div>
  );
}
