"use client";

import Image from "next/image";
import { useState } from "react";
import { Gallery } from "@/components/gallery";
import { Icons } from "@/components/icons";
import { Lightbox } from "@/components/lightbox";
import type { CommunityEvent } from "@/lib/data";

const plural = (n: number) => `${n} ${n === 1 ? "photo" : "photos"}`;

// The two squares of the banner stand somewhere else on every empty tile.
const squares = (i: number) => ({ "--x": 2 + ((i * 3) % 7), "--y": 2 + ((i * 3) % 4) }) as React.CSSProperties;

// The picture and the name of one event. "CodeKada: The Online Hackathon" goes on two lines, split after the colon.
function Tile({ event, at, isNear }: { event: CommunityEvent; at: number; isNear: boolean }) {
  const [name, more] = event.title.split(/(?<=:) /);
  const cover = event.photos[0];
  return (
    <>
      <span className="event-media">
        {cover ? (
          <Image src={cover.src} alt="" width={cover.width} height={cover.height} sizes="(max-width: 700px) 50vw, 340px" loading={isNear ? "eager" : "lazy"} />
        ) : (
          <span className="blank grid-lines corners" style={squares(at)}>
            <span className="square square-solid" />
            <span className="square square-open" />
          </span>
        )}
        {cover && <span className="shot-cue"><Icons.expand />{plural(event.photos.length)}</span>}
      </span>
      <span className="event-name">{name}</span>
      {more && <span className="event-more"> {more}</span>}
    </>
  );
}

// All events in two rows. The photos of an event open in the viewer.
export function EventGallery({ events }: { events: CommunityEvent[] }) {
  const [viewing, setViewing] = useState<{ event: number; photo: number } | null>(null);
  const open = viewing && events[viewing.event];

  return (
    <>
      <Gallery items={events} className="events" per={6} name="events">
        {(event, i, isNear) => (
          <li key={event.title}>
            {event.photos.length > 0 ? (
              <button type="button" className="event" aria-label={`${event.title}, ${plural(event.photos.length)}`} onClick={() => setViewing({ event: i, photo: 0 })}><Tile event={event} at={i} isNear={isNear} /></button>
            ) : (
              <div className="event"><Tile event={event} at={i} isNear={isNear} /></div>
            )}
          </li>
        )}
      </Gallery>
      <Lightbox
        shots={open ? open.photos : []}
        label={open ? open.title : "Photos"}
        title={open ? open.title : undefined}
        index={viewing ? viewing.photo : null}
        onIndex={(photo) => viewing && setViewing({ event: viewing.event, photo })}
        onClose={() => setViewing(null)}
      />
    </>
  );
}
