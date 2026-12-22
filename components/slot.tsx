// Everything here belongs to blanks: values in lib/data.ts that are still in [square brackets].
const isBlank = (value: string) => value.startsWith("[");

// Prints a value. A blank gets its own look, so it reads as a template and not as a mistake.
export function Value({ children }: { children: string }) {
  return isBlank(children) ? <span className="blank-value">{children.slice(1, -1)}</span> : children;
}

// A place kept free for something that is not there yet.
export function Slot({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`slot corners ${className}`}>{children}</div>;
}
