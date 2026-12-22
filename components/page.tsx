import Link from "next/link";
import { ViewTransition } from "react";
import { Icons } from "@/components/icons";
import { Track } from "@/components/track";
import { LINKTREE_URL, NAME, SOCIAL_LINKS } from "@/lib/data";

function Footer() {
  return (
    <footer className="footer">
      <span>© {NAME}</span>
      <ul>
        {[{ label: "Linktree", href: LINKTREE_URL }, ...SOCIAL_LINKS].map((l) => (
          <li key={l.href}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>
        ))}
      </ul>
    </footer>
  );
}

export function Page({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-fade" exit="page-fade" default="none">
      <div className="page">
        <main id="content" tabIndex={-1}>{children}</main>
        <Footer />
      </div>
    </ViewTransition>
  );
}

type PageHeaderProps = {
  title: string;
  intro?: string;
  back: { href: string; label: string };
  // Position in the menu. It draws the infinity track with this page marked on it.
  section?: number;
};

export function PageHeader({ title, intro, back, section }: PageHeaderProps) {
  return (
    <header className={`page-head stack gap-l${section === undefined ? "" : " has-track"}`}>
      {section !== undefined && <Track index={section} />}
      <Link href={back.href} className="back tap"><Icons.left />{back.label}</Link>
      <h1 className="title">{title}</h1>
      {intro && <p className="lead">{intro}</p>}
    </header>
  );
}

// An empty state drawn as a piece of the banner.
export function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="frame grid-lines corners">
      <div className="square square-solid" aria-hidden="true" />
      <div className="square square-open" aria-hidden="true" />
      {children}
    </div>
  );
}
