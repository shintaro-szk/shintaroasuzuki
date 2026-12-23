import { ProjectCard } from "@/components/project-card";
import { ProjectLink } from "@/components/project-sheet";
import { SwipeRow } from "@/components/swipe-row";
import { STATUS_LABEL, type Project } from "@/lib/data";

type ListProps = { title: string; projects: Project[] };

export function ProjectCards({ title, projects }: ListProps) {
  return (
    <div className="stack gap-m">
      <h3 className="section-title">{title}</h3>
      <SwipeRow className="cards">
        {projects.map((p, i) => <li key={p.slug}><ProjectCard project={p} wide={i === 0} /></li>)}
      </SwipeRow>
    </div>
  );
}

export function ProjectRows({ title, projects }: ListProps) {
  return (
    <div>
      <div className="section-head"><h3 className="section-title">{title}</h3></div>
      <ul>
        {projects.map((p) => (
          <li key={p.slug}>
            <ProjectLink href={`/projects/${p.slug}`} className="row project-row tap">
              <div className="row-body">
                <h4 className="row-title">{p.title}</h4>
                <p className="row-sub">{p.summary}</p>
              </div>
              <div className="row-meta">
                {p.status && <span className="status">{STATUS_LABEL[p.status]}</span>}
                <span>{p.kind}</span>
              </div>
            </ProjectLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
