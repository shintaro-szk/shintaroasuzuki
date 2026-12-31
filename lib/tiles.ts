// The wall of lacquer tiles behind the page, with circuit lines in the grooves between them. Only draws; components/grid-lights.tsx decides when.

export type Point = [x: number, y: number];
export type Paint = Record<"face" | "edge" | "red" | "steel" | "line", string>;
export type Wall = { width: number; height: number; cell: number; left: number; right: number }; // left and right: where the text column is

const GROOVE = 1.5; // Half the space between two tiles
const ROUND = 6;
const CALM = 0.5; // Share of the strength behind the text column
const CALM_FULL = 0.44; // The same where the text takes the whole width, as on phones
const CALM_COLOR = 0.5; // Colored tiles and lines step back even more there
const EDGE = 1; // The lines start and end this many cells outside the window

// The same tile always gets the same number from 0 to 1. It decides how deep the tile looks, and which few have a color.
function chance(col: number, row: number) {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5;
  return n - Math.floor(n);
}

// The same color, but invisible. Canvas mixes a color with plain "transparent" through gray.
export function clearOf(pen: CanvasRenderingContext2D, color: string) {
  pen.fillStyle = color;
  return pen.fillStyle.replace(/[\d.]+\)$/, "0)");
}

export function drawTile(pen: CanvasRenderingContext2D, x: number, y: number, cell: number) {
  pen.beginPath();
  pen.roundRect(x + GROOVE, y + GROOVE, cell - GROOVE * 2, cell - GROOVE * 2, ROUND);
}

export function drawWall(pen: CanvasRenderingContext2D, wall: Wall, paint: Paint) {
  const { width, height, cell, left, right } = wall;
  const quiet = right - left > width * 0.8 ? CALM_FULL : CALM;
  // The upper edge catches the light.
  const edge = pen.createLinearGradient(0, 0, 0, cell);
  edge.addColorStop(0, paint.edge);
  edge.addColorStop(1, clearOf(pen, paint.edge));
  pen.lineWidth = 1;
  for (let col = 0; col * cell < width; col++) {
    for (let row = 0; row * cell < height; row++) {
      const x = col * cell;
      const y = row * cell;
      const calm = x + cell > left && x < right ? quiet : 1;
      const luck = chance(col, row);
      pen.save();
      pen.translate(x, y);
      drawTile(pen, 0, 0, cell);
      pen.globalAlpha = calm * (0.35 + 0.65 * luck);
      pen.fillStyle = paint.face;
      pen.fill();
      if (luck > 0.986 || luck < 0.04) {
        pen.globalAlpha = calm < 1 ? calm * CALM_COLOR : 1;
        pen.fillStyle = luck > 0.5 ? paint.red : paint.steel;
        pen.fill();
      }
      pen.globalAlpha = calm * (0.65 + 0.35 * luck);
      pen.strokeStyle = edge;
      pen.stroke();
      pen.restore();
    }
  }
}

const STEPS = { d: [0, 1], u: [0, -1], r: [1, 0], l: [-1, 0], dr: [1, 1], dl: [-1, 1], ur: [1, -1], ul: [-1, -1] } as const;
type Way = { from: Point; steps: [keyof typeof STEPS, number][] };

// Where the lines start, as shares of the window, and how they go on, in cells. A line leaves the window or ends on a node.
const OUT = 99;
const WAYS: Way[] = [
  { from: [0.21, 0], steps: [["d", 6], ["dl", 2], ["d", OUT]] },
  { from: [0.66, 0], steps: [["d", 2], ["dr", 2], ["r", 3], ["dr", 1], ["d", 5], ["dr", 1], ["d", OUT]] },
  { from: [1, 0.62], steps: [["l", 4], ["dl", 2], ["l", 6], ["dl", 1], ["d", OUT]] },
  { from: [0, 0.8], steps: [["r", 5], ["dr", 1], ["r", 7], ["ur", 1], ["r", 4], ["dr", 2], ["r", OUT]] },
  { from: [0.44, 0], steps: [["d", 1], ["dr", 1], ["r", 3], ["dr", 1], ["d", 3]] },
];

// The corners of every line, in pixels. They run at right angles or at 45 degrees, like the logo.
export function wallLines({ width, height, cell }: Wall): Point[][] {
  const cols = Math.ceil(width / cell);
  const rows = Math.ceil(height / cell);
  return WAYS.map(({ from: [across, down], steps }) => {
    let col = across === 0 ? -EDGE : across === 1 ? cols + EDGE : Math.round(cols * across);
    let row = down === 0 ? -EDGE : Math.round(rows * down);
    const line: Point[] = [[col, row]];
    for (const [way, count] of steps) {
      const [x, y] = STEPS[way];
      // Not further than just outside the window.
      const room = Math.min(x ? (x > 0 ? cols + EDGE - col : col + EDGE) : OUT, y ? (y > 0 ? rows + EDGE - row : row + EDGE) : OUT);
      const far = Math.min(count, Math.max(0, room));
      if (!far) break;
      col += x * far;
      row += y * far;
      line.push([col, row]);
    }
    return line.map(([c, r]): Point => [c * cell, r * cell]);
  });
}

function traceLines(pen: CanvasRenderingContext2D, lines: Point[][]) {
  for (const line of lines) {
    pen.beginPath();
    line.forEach(([x, y], i) => (i ? pen.lineTo(x, y) : pen.moveTo(x, y)));
    pen.stroke();
    // A node on every second corner, and on an end inside the window.
    line.forEach(([x, y], i) => {
      if (i % 2 === 0 && i > 0) {
        pen.beginPath();
        pen.roundRect(x - 3.5, y - 3.5, 7, 7, 2);
        pen.fill();
      }
    });
  }
}

export function drawLines(pen: CanvasRenderingContext2D, lines: Point[][], paint: Paint, { width, height, left, right }: Wall) {
  pen.strokeStyle = pen.fillStyle = paint.line;
  pen.lineWidth = 1.5;
  pen.lineJoin = "round";
  // Beside the text column in full strength, behind it calmer.
  for (const [from, to, strength] of [[0, left, 1], [left, right, CALM * CALM_COLOR], [right, width, 1]]) {
    if (to <= from) continue;
    pen.save();
    pen.beginPath();
    pen.rect(from, 0, to - from, height);
    pen.clip();
    pen.globalAlpha = strength;
    traceLines(pen, lines);
    pen.restore();
  }
}
