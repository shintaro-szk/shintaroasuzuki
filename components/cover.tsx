"use client";

import Image from "next/image";
import { useState } from "react";
import type { Shot } from "@/lib/data";

type CoverProps = {
  shot: Shot;
  sizes: string;
  // Rows know which of their pages is next. Without it, the browser decides when the visitor is near.
  isNear?: boolean;
  // The part to keep in view, as in object-position.
  focus?: string;
};

// The picture of a card or a tile. It loads once the visitor gets near, and fades in. The card itself says what it shows.
export function Cover({ shot, sizes, isNear, focus }: CoverProps) {
  const [isWanted, setIsWanted] = useState(false);
  const [isThere, setIsThere] = useState(false);
  const isLeftToBrowser = isNear === undefined;
  if (isNear && !isWanted) setIsWanted(true);
  return (
    <span className="cover-box">
      {(isWanted || isLeftToBrowser) && (
        <Image src={shot.src} alt="" width={shot.width} height={shot.height} sizes={sizes} loading={isLeftToBrowser ? "lazy" : "eager"} onLoad={() => setIsThere(true)} className={`cover${isThere ? " is-there" : ""}`} style={{ objectPosition: focus }} />
      )}
    </span>
  );
}
