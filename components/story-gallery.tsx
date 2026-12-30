"use client";

import { useRef, useState } from "react";
import { Cover } from "@/components/cover";
import { Gallery, useOrder } from "@/components/gallery";
import { Icons } from "@/components/icons";
import { Lightbox } from "@/components/lightbox";
import type { Shot } from "@/lib/data";

const TILE = "(max-width: 673px) 33vw, 200px";
const tileSizes = () => TILE;

// All stories in one row of tall tiles. Each one opens in the viewer, which leafs through all of them.
export function StoryGallery({ stories }: { stories: Shot[] }) {
  const order = useOrder(stories);
  const [viewing, setViewing] = useState<number | null>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);

  // The row follows the viewer, so closing it leads back to the story that was open last.
  const onClose = () => {
    if (viewing !== null) tiles.current[viewing]?.focus({ preventScroll: true });
    setViewing(null);
  };

  return (
    <>
      <Gallery order={order} className="stories" per={5} name="stories" showing={viewing}>
        {(story, i, isNear) => (
          <li key={story.src}>
            <button ref={(el) => { tiles.current[i] = el; }} type="button" className="story" aria-label={story.alt} onClick={() => setViewing(i)}>
              <Cover shot={story} sizes={TILE} isNear={isNear} />
              <span className="story-cue"><Icons.expand /></span>
            </button>
          </li>
        )}
      </Gallery>
      <Lightbox shots={order.items} label="Highlights" isWhole previewSizes={tileSizes} index={viewing} onIndex={setViewing} onClose={onClose} />
    </>
  );
}
