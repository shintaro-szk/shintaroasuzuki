import type { Shot } from "@/lib/data";

export const photoCount = (n: number) => `${n} ${n === 1 ? "photo" : "photos"}`;

// "19 photos", or "Video + 4 photos".
export function mediaLabel(shots: Shot[]) {
  const videos = shots.filter((s) => s.video).length;
  const photos = shots.length - videos;
  return [videos > 0 && (videos === 1 ? "Video" : `${videos} videos`), photos > 0 && photoCount(photos)].filter(Boolean).join(" + ");
}
