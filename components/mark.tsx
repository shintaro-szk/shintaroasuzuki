import { LOGO } from "@/components/logo";

// The middle line of the logo on its side: one closed line that crosses itself, as infinity does.
const LOOP = "M-6 -6H-7L-9.8 -3.2V3.2L-7 6H-6L6 -6H7L9.8 -3.2V3.2L7 6H6Z";

// The logo on its side, large, in the free space of the first view. The circuit line starts on its right end
// (see components/circuit.tsx). Pointing at it sends a light around. On small screens it opens the page, on a piece of the grid.
export function Mark() {
  return (
    <div className="stage" aria-hidden="true">
      <svg className="mark" viewBox="-12 -8 24 16">
        <g className="mark-body" transform="rotate(90)">
          <path d={LOGO.s} />
          <path d={LOGO.upper} />
          <path d={LOGO.lower} />
        </g>
        <path className="mark-loop" d={LOOP} />
        <path className="mark-light" d={LOOP} pathLength={100} />
        <path className="mark-boxes" transform="rotate(90)" d={LOGO.solid} />
        <path className="mark-boxes" transform="rotate(90)" d={LOGO.open} fillRule="evenodd" />
      </svg>
    </div>
  );
}
