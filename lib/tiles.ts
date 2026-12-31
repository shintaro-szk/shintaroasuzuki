// The wall of lacquer tiles behind the page. Only draws; components/grid-lights.tsx decides when.

export type Point = [x: number, y: number];
export type Paint = Record<"face" | "edge", string>;
export type Wall = { width: number; height: number; cell: number; left: number; right: number }; // left and right: where the text column is

const GROOVE = 1.5; // Half the space between two tiles
const ROUND = 6;
const CALM = 0.5; // Share of the strength behind the text column
const DEPTH = 0.45; // How much one tile can differ from the next

// The same tile always gets the same number from 0 to 1. It decides how deep the tile looks.
function chance(col: number, row: number) {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5;
  return n - Math.floor(n);
}

// The same color, but invisible. Canvas mixes a color with plain "transparent" through gray.
function clearOf(pen: CanvasRenderingContext2D, color: string) {
  pen.fillStyle = color;
  return pen.fillStyle.replace(/[\d.]+\)$/, "0)");
}

export function drawTile(pen: CanvasRenderingContext2D, x: number, y: number, cell: number) {
  pen.beginPath();
  pen.roundRect(x + GROOVE, y + GROOVE, cell - GROOVE * 2, cell - GROOVE * 2, ROUND);
}

export function drawWall(pen: CanvasRenderingContext2D, { width, height, cell, left, right }: Wall, paint: Paint) {
  // The upper edge catches the light.
  const edge = pen.createLinearGradient(0, 0, 0, cell);
  edge.addColorStop(0, paint.edge);
  edge.addColorStop(1, clearOf(pen, paint.edge));
  pen.lineWidth = 1;
  pen.fillStyle = paint.face;
  pen.strokeStyle = edge;
  for (let col = 0; col * cell < width; col++) {
    for (let row = 0; row * cell < height; row++) {
      const x = col * cell;
      pen.save();
      pen.translate(x, row * cell);
      pen.globalAlpha = (x + cell > left && x < right ? CALM : 1) * (1 - DEPTH * chance(col, row));
      drawTile(pen, 0, 0, cell);
      pen.fill();
      pen.stroke();
      pen.restore();
    }
  }
}
