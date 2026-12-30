import { Icons } from "@/components/icons";
import { SheetLink } from "@/components/sheet";

type Stop = { href: string; title: string };

// The two projects or posts next to this one.
export function Pager({ label, previous, next }: { label: string; previous: Stop; next: Stop }) {
  return (
    <nav className="pager" aria-label={label}>
      <SheetLink href={previous.href} className="tap">
        <Icons.left />
        <span className="pager-text"><span className="small">Previous</span><span className="pager-title">{previous.title}</span></span>
      </SheetLink>
      <SheetLink href={next.href} className="tap">
        <span className="pager-text"><span className="small">Next</span><span className="pager-title">{next.title}</span></span>
        <Icons.right />
      </SheetLink>
    </nav>
  );
}
