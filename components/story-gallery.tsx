"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Gallery } from "@/components/gallery";
import { Icons } from "@/components/icons";
import { Lightbox } from "@/components/lightbox";
import type { Shot } from "@/lib/data";

// All stories in one row of tall tiles. Each one opens in the viewer, which leafs through all of them.
export function StoryGallery({ stories }: { stories: Shot[] }) {
  const [viewing, setViewing] = useState<number | null>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);

  // The row follows the viewer, so closing it leads back to the story that was open last.
  const onClose = () => {
    if (viewing !== null) tiles.current[viewing]?.focus({ preventScroll: true });
    setViewing(null);
  };

  return (
    <>
      <Gallery items={stories} className="stories" per={5} name="stories" showing={viewing}>
        {(story, i, isNear) => (
          <li key={story.src}>
            <button ref={(el) => { tiles.current[i] = el; }} type="button" className="story" onClick={() => setViewing(i)}>
              <Image src={story.src} alt={story.alt} width={story.width} height={story.height} sizes="(max-width: 673px) 33vw, 200px" loading={isNear ? "eager" : "lazy"} />
              <span className="story-cue"><Icons.expand /></span>
            </button>
          </li>
        )}
      </Gallery>
      <Lightbox shots={stories} label="Highlights (Stories)" isStory index={viewing} onIndex={setViewing} onClose={onClose} />
    </>
  );
}
