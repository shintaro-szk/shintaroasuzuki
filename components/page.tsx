import Link from "next/link";
import { CopyEmailButton } from "@/components/copy-email";
import { Icons } from "@/components/icons";
import { NAME, SOCIAL_LINKS, WORK_LINKS } from "@/lib/data";

function Footer() {
  return (
    <footer className="footer">
      <span>© {NAME}</span>
      <ul>
        <li><CopyEmailButton /></li>
        {[...WORK_LINKS, ...SOCIAL_LINKS].map((l) => (
          <li key={l.href}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>
        ))}
      </ul>
    </footer>
  );
}

export function Page({ children }: { children: React.ReactNode }) {
  return (
    <div className="column">
      <main id="content" className="column" tabIndex={-1}>{children}</main>
      <Footer />
    </div>
  );
}

type PageHeaderProps = {
  title: string;
  intro?: string;
  back: { href: string; label: string };
};

export function PageHeader({ title, intro, back }: PageHeaderProps) {
  return (
    <header className="stack gap-l">
      <Link href={back.href} className="back"><Icons.left />{back.label}</Link>
      <h1 className="title">{title}</h1>
      {intro && <p className="lead">{intro}</p>}
    </header>
  );
}

// An empty state drawn as a piece of the banner.
export function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="frame grid-lines">
      <div className="square square-solid" aria-hidden="true" />
      <div className="square square-open" aria-hidden="true" />
      {children}
    </div>
  );
}
