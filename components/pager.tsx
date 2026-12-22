import Link from "next/link";
import { Icons } from "@/components/icons";

type Stop = { href: string; hint: string; title: string };

export function Pager({ label, previous, next }: { label: string; previous: Stop; next: Stop }) {
  return (
    <nav className="pager" aria-label={label}>
      <Link href={previous.href} className="tap">
        <Icons.left />
        <span className="pager-text"><span className="small">{previous.hint}</span><span className="pager-title">{previous.title}</span></span>
      </Link>
      <Link href={next.href} className="tap">
        <span className="pager-text"><span className="small">{next.hint}</span><span className="pager-title">{next.title}</span></span>
        <Icons.right />
      </Link>
    </nav>
  );
}
