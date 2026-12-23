import { Icons } from "@/components/icons";
import { ProjectLink } from "@/components/project-sheet";

type Stop = { slug: string; title: string };

// The two projects next to this one.
export function Pager({ previous, next }: { previous: Stop; next: Stop }) {
  return (
    <nav className="pager" aria-label="More projects">
      <ProjectLink href={`/projects/${previous.slug}`} className="tap">
        <Icons.left />
        <span className="pager-text"><span className="small">Previous</span><span className="pager-title">{previous.title}</span></span>
      </ProjectLink>
      <ProjectLink href={`/projects/${next.slug}`} className="tap">
        <span className="pager-text"><span className="small">Next</span><span className="pager-title">{next.title}</span></span>
        <Icons.right />
      </ProjectLink>
    </nav>
  );
}
