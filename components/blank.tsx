// The place of a missing picture, drawn as a piece of the banner. With `at`, the two squares stand somewhere else on every tile of a row.
export function Blank({ at }: { at?: number }) {
  const place = at === undefined ? undefined : ({ "--x": 2 + ((at * 3) % 7), "--y": 2 + ((at * 3) % 4) } as React.CSSProperties);
  return (
    <span className="blank grid-lines corners" style={place}>
      <span className="square square-solid" />
      <span className="square square-open" />
    </span>
  );
}
