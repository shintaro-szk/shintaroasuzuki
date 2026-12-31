import type { Shot } from "@/lib/data";
import files from "@/lib/files.json";

// Every picture and video in public/ with its size. Written by `npm run media`.
const SIZES: Record<string, number[]> = files;

// One picture. If there is a video of the same name next to it, the picture is the still picture of that video.
export function shot(src: string, alt: string): Shot {
  if (!SIZES[src]) throw new Error(`${src} is not in lib/files.json. Run: npm run media`);
  const [width, height] = SIZES[src];
  const video = src.replace(/\.\w+$/, ".mp4");
  return { src, alt, width, height, video: SIZES[video] && video };
}

// The names of the folders inside a folder of public/ that hold pictures.
export const foldersIn = (folder: string) => [...new Set(Object.keys(SIZES).filter((name) => name.startsWith(`/${folder}/`)).map((name) => name.split("/")[2]))];

// All pictures and videos of a folder in public/, in the order of their names: 01, 02 and so on.
// `words` says what each one shows, or what the whole folder is about.
export function album(folder: string, words: string | string[]): Shot[] {
  const pictures = Object.keys(SIZES).filter((name) => name.startsWith(`/${folder}/`) && !name.endsWith(".mp4"));
  if (pictures.length === 0) throw new Error(`public/${folder}/ is not in lib/files.json. Run: npm run media`);
  if (typeof words !== "string" && words.length !== pictures.length) throw new Error(`public/${folder}/ has ${pictures.length} files, but ${words.length} descriptions in lib/data.ts.`);
  return pictures.map((src, i) => shot(src, typeof words === "string" ? `${words}, ${i + 1} of ${pictures.length}` : words[i]));
}
