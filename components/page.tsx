import Link from "next/link";
import { ViewTransition } from "react";
import { Icons } from "@/components/icons";
import { NAME } from "@/lib/data";

export function Page({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-fade" exit="page-fade" default="none">
      <div className="page">
        <main id="content" tabIndex={-1}>{children}</main>
        <footer className="footer">
          <span>© {NAME}</span>
          <a href="#top" className="footer-top tap">Back to top<Icons.top /></a>
        </footer>
      </div>
    </ViewTransition>
  );
}

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="back tap"><Icons.left />{children}</Link>;
}

type PageHeaderProps = { title: string; intro?: string; back: { href: string; label: string } };

export function PageHeader({ title, intro, back }: PageHeaderProps) {
  return (
    <header className="stack gap-l">
      <BackLink href={back.href}>{back.label}</BackLink>
      <h1 className="title">{title}</h1>
      {intro && <p className="lead">{intro}</p>}
    </header>
  );
}

// An empty picture, drawn as a piece of the banner.
export function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="frame grid-lines corners">
      <div className="square square-solid" aria-hidden="true" />
      <div className="square square-open" aria-hidden="true" />
      {children}
    </div>
  );
}
