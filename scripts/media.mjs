// npm run media: run it after adding, replacing or removing a file in public/.
// Pictures and videos keep their full quality. Only hidden data goes (location, camera, dates), because the repo is public.
// The sizes of all files end up in lib/files.json, where lib/data.ts finds them.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { extname } from "node:path";
import sharp from "sharp";

const ROOT = "public";
const LIST = "lib/files.json";
const GITHUB_MAX = 100 * 1024 * 1024;
const VERCEL_MAX_SIDE = 8192;

const problems = [];

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : [`${dir}/${e.name}`]));

// A JPG is a chain of parts. Kept: the picture itself, its colors (ICC, Adobe) and the way it is turned.
function cleanJpg(file, orientation) {
  const kept = [file.subarray(0, 2)];
  if (orientation > 1) {
    const exif = Buffer.from("ffe1002245786966000049492a0008000000010012010300010000000000000000000000", "hex");
    exif[28] = orientation;
    kept.push(exif);
  }
  let at = 2;
  while (at < file.length) {
    const marker = file[at + 1];
    if (marker === 0xd9) return Buffer.concat([...kept, file.subarray(at, at + 2)]);
    const end = at + 2 + file.readUInt16BE(at + 2);
    const name = file.toString("latin1", at + 4, at + 15);
    const isExtra = (marker >= 0xe1 && marker <= 0xef && marker !== 0xee && !(marker === 0xe2 && name === "ICC_PROFILE")) || marker === 0xfe;
    if (!isExtra) kept.push(file.subarray(at, end));
    at = end;
    if (marker !== 0xda) continue;
    // The pixels follow, up to the next marker that is not part of them.
    const start = at;
    while (file[at] !== 0xff || file[at + 1] === 0 || file[at + 1] === 0xff || (file[at + 1] >= 0xd0 && file[at + 1] <= 0xd7)) at++;
    kept.push(file.subarray(start, at));
  }
  throw new Error("The file has no end. It may be damaged.");
}

function cleanPng(file) {
  const kept = [file.subarray(0, 8)];
  for (let at = 8; at < file.length; ) {
    const end = at + 12 + file.readUInt32BE(at);
    const name = file.toString("latin1", at + 4, at + 8);
    if (!["eXIf", "tEXt", "zTXt", "iTXt", "tIME"].includes(name)) kept.push(file.subarray(at, end));
    if (name === "IEND") break;
    at = end;
  }
  return Buffer.concat(kept);
}

function cleanWebp(file) {
  const kept = [];
  for (let at = 12; at < file.readUInt32LE(4) + 8; ) {
    const size = file.readUInt32LE(at + 4);
    const end = at + 8 + size + (size % 2);
    const name = file.toString("latin1", at, at + 4);
    const part = Buffer.from(file.subarray(at, end));
    if (name === "VP8X") part[8] &= ~0b1100; // Says that no EXIF and no XMP follow.
    if (name !== "EXIF" && name !== "XMP ") kept.push(part);
    at = end;
  }
  const body = Buffer.concat(kept);
  const head = Buffer.from(file.subarray(0, 12));
  head.writeUInt32LE(body.length + 4, 4);
  return Buffer.concat([head, body]);
}

const pixels = (file) => sharp(file).raw().toBuffer();

async function picture(path) {
  const before = readFileSync(path);
  const { format, width, height, orientation = 1 } = await sharp(before).metadata();
  const after = format === "jpeg" ? cleanJpg(before, orientation) : format === "png" ? cleanPng(before) : cleanWebp(before);
  if (!after.equals(before)) {
    if (!(await pixels(before)).equals(await pixels(after))) throw new Error("The pixels changed. The file stays as it was.");
    writeFileSync(path, after);
    console.log("hidden data removed", path);
  }
  if (Math.max(width, height) > VERCEL_MAX_SIDE) problems.push(`${path}: more than ${VERCEL_MAX_SIDE} pixels on one side. Vercel cannot resize it for the page.`);
  return orientation > 4 ? [height, width] : [width, height];
}

const run = (tool, args) => execFileSync(tool, ["-v", "error", ...args], { encoding: "utf8" });

// The list of contents ("moov") has to come before the pictures ("mdat"). Only then does a video start before all of it has loaded.
function startsAtOnce(file) {
  for (let at = 0; at < file.length; ) {
    const name = file.toString("latin1", at + 4, at + 8);
    if (name === "moov" || name === "mdat") return name === "moov";
    at += file.readUInt32BE(at);
  }
  return false;
}

function video(path) {
  const file = readFileSync(path);
  if (!startsAtOnce(file) || /location|\u00a9xyz/.test(file.toString("latin1"))) {
    const copy = path.replace(/\.mp4$/, ".new.mp4");
    run("ffmpeg", ["-y", "-i", path, "-map", "0:v:0", "-map", "0:a:0?", "-c", "copy", "-map_metadata", "-1", "-movflags", "+faststart", copy]);
    renameSync(copy, path);
    console.log("repacked", path);
  }
  const still = path.replace(/\.mp4$/, "");
  if (!["jpg", "png", "webp"].some((type) => existsSync(`${still}.${type}`))) {
    run("ffmpeg", ["-y", "-ss", "1", "-i", path, "-frames:v", "1", `${still}.png`]);
    console.log("still picture made", `${still}.png`);
  }
  return run("ffprobe", ["-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", path]).trim().split(",").map(Number);
}

const sizes = {};
// Videos first: a still picture that is made here is then in the list of pictures.
for (const type of ["video", "picture"]) {
  for (const path of walk(ROOT)) {
    const ending = extname(path).toLowerCase();
    if (ending === ".svg" || (ending === ".mp4") !== (type === "video")) continue;
    if (![".jpg", ".jpeg", ".png", ".webp", ".mp4"].includes(ending)) {
      problems.push(`${path}: browsers cannot show this type. Save it as JPG, PNG, WebP or MP4.`);
      continue;
    }
    if (!/^[\w./-]+$/.test(path)) {
      problems.push(`${path}: use only letters, digits, "-" and "_" in the name.`);
      continue;
    }
    try {
      sizes[path.slice(ROOT.length)] = type === "video" ? video(path) : await picture(path);
    } catch (error) {
      problems.push(`${path}: ${error.message}`);
    }
    if (statSync(path).size > GITHUB_MAX) problems.push(`${path}: more than 100 MB. GitHub refuses it.`);
  }
}

const names = Object.keys(sizes).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
writeFileSync(LIST, `{\n${names.map((name) => `  ${JSON.stringify(name)}: ${JSON.stringify(sizes[name])}`).join(",\n")}\n}\n`);
console.log(`${names.length} files in ${LIST}`);

if (problems.length > 0) {
  console.error(`\nPlease look at:\n${problems.join("\n")}`);
  process.exitCode = 1;
}
