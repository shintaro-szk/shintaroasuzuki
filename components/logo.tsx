// One S. Two short strokes close it into an 8, and its lower half is an A with the open box between the legs.
// On its side it is infinity. app/icon.svg and public/brand/ hold copies of these shapes.
export const LOGO = {
  s: "M7.6 -5.34V-7.66L3.86 -11.4H-3.86L-7.6 -7.66V-5.34L4.24 6.5L2.54 8.2H-2.54L-6.5 4.24L-7.6 5.34V7.66L-3.86 11.4H3.86L7.6 7.66V5.34L-4.24 -6.5L-2.54 -8.2H2.54L6.5 -4.24Z",
  upper: "M0.53 -2.79L3.71 -5.97L5.97 -3.71L2.79 -0.53Z",
  lower: "M-5.97 3.71L-2.79 0.53L-0.53 2.79L-3.71 5.97Z",
  solid: "M-1.55 -7.45H1.55V-4.35H-1.55Z",
  open: "M-1.55 4.35H1.55V7.45H-1.55ZM-0.55 5.35V6.45H0.55V5.35Z",
  // The part of the S that is also the right leg of the A.
  leg: "M0 -2.26L6.93 4.67L4.67 6.93L-2.26 0Z",
};

// The parts light up one after the other on hover (see .logo in globals.css).
export function Logo() {
  return (
    <svg className="logo" viewBox="-12 -12 24 24" fill="currentColor" aria-hidden="true">
      <path className="logo-s" d={LOGO.s} />
      <path className="logo-leg" d={LOGO.leg} />
      <path className="logo-upper" d={LOGO.upper} />
      <path className="logo-lower" d={LOGO.lower} />
      <path className="logo-solid" d={LOGO.solid} />
      <path className="logo-open" d={LOGO.open} fillRule="evenodd" />
    </svg>
  );
}
