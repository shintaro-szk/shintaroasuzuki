"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Blank } from "@/components/blank";
import { Gallery } from "@/components/gallery";
import { Icons } from "@/components/icons";
import { SheetLink } from "@/components/sheet";
import type { Shot } from "@/lib/data";

export type PostCard = { href: string; title: string; opening: string; cover?: Shot; focus?: string; label: string };

// All posts in one row of cards. Each one opens in the sheet, on top of the page.
export function PostGallery({ posts }: { posts: PostCard[] }) {
  // From one open post to the next, the row follows. So closing leads back to the card of the last one.
  const pathname = usePathname();
  const open = posts.findIndex((p) => p.href === pathname);

  return (
    <Gallery items={posts} className="posts" per={3} name="posts" showing={open < 0 ? null : open}>
      {({ href, title, opening, cover, focus, label }, i, isNear) => (
        <li key={href}>
          <SheetLink href={href} className="card tap">
            <div className="card-media">
              {cover ? (
                <Image src={cover.src} alt="" width={cover.width} height={cover.height} sizes="(max-width: 673px) 86vw, (max-width: 1100px) 45vw, 340px" loading={isNear ? "eager" : "lazy"} style={{ objectPosition: focus }} />
              ) : (
                <Blank at={i} />
              )}
              {cover && <span className="shot-cue">{cover.video ? <Icons.play /> : <Icons.expand />}{label}</span>}
            </div>
            <div className="card-body">
              <div className="card-text">
                <h3 className="card-title">{title}</h3>
                <p className="card-summary">{opening}</p>
              </div>
            </div>
          </SheetLink>
        </li>
      )}
    </Gallery>
  );
}
