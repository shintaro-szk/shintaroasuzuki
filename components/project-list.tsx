import Link from "next/link";
import { Icons } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { PROJECTS, STATUS_LABEL, type Project } from "@/lib/data";

type CardsProps = {
  title: string;
  projects: Project[];
  // Home links to the full list. The full list has no such link.
  linkToAll?: boolean;
  // Set it where the first card is visible without scrolling.
  preload?: boolean;
};

export function ProjectCards({ title, projects, linkToAll = false, preload = false }: CardsProps) {
  return (
    <section className="stack gap-m">
      <div className="section-head is-open">
        <h2 className="section-title">{title}</h2>
        {linkToAll && (
          <Link href="/projects" className="head-link tap">All {PROJECTS.length} projects<Icons.right /></Link>
        )}
      </div>
      <ul className="cards">
        {projects.map((p, i) => (
          <li key={p.slug}><ProjectCard project={p} wide={i === 0} preload={preload && i === 0} /></li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectRows({ title, projects }: { title: string; projects: Project[] }) {
  return (
    <section>
      <div className="section-head"><h2 className="section-title">{title}</h2></div>
      <ul>
        {projects.map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="row project-row tap">
              <div className="row-body">
                <h3 className="row-title">{p.title}</h3>
                <p className="row-sub">{p.summary}</p>
              </div>
              <div className="row-meta">
                {p.status && <span className="status">{STATUS_LABEL[p.status]}</span>}
                <span>{p.kind}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
