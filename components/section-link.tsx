import Link from "next/link";

export type SectionLinkProps = {
  id: string; // One of PLACES in lib/site.ts
  isHome: boolean;
  active?: boolean;
  className: string;
  onClick?: () => void;
  label?: string;
  children: React.ReactNode;
};

// A link to a section. On the one page it glides there (see components/shell.tsx). From any other page it leads to the section on the one page.
export function SectionLink({ id, isHome, active = false, className, onClick, label, children }: SectionLinkProps) {
  const rest = { className, onClick, children, "aria-label": label, "aria-current": active ? ("true" as const) : undefined };
  return isHome ? <a href={`/${id}`} {...rest} /> : <Link href={`/${id}`} {...rest} />;
}
