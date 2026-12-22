import { ViewTransition } from "react";

// The same name on the card and on the project page tells the browser they are one picture, so it grows from one into the other.
export function ShotMorph({ slug, children }: { slug: string; children: React.ReactNode }) {
  return <ViewTransition name={`shot-${slug}`} share="shot-morph" default="none">{children}</ViewTransition>;
}
