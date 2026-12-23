import Link from "next/link";

export type SectionLinkProps = {
  id: string; // "top" is the start of the page
  isHome: boolean;
  active: boolean;
  className: string;
  onClick: () => void;
  label?: string;
  children: React.ReactNode;
};

// A link to a section. On the one page it glides there. From any other page it leads to the section on the one page.
export function SectionLink({ id, isHome, active, className, onClick, label, children }: SectionLinkProps) {
  const rest = { className, onClick, children, "aria-label": label, "aria-current": active ? ("true" as const) : undefined };
  return isHome ? <a href={`#${id}`} {...rest} /> : <Link href={id === "top" ? "/" : `/#${id}`} {...rest} />;
}
