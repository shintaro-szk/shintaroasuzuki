import Image from "next/image";
import { ProjectLink } from "@/components/project-sheet";
import { STATUS_LABEL, type Project } from "@/lib/data";

// The first card spans the full column.
export function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  const cover = project.shots[0];
  return (
    <ProjectLink href={`/projects/${project.slug}`} className="card tap">
      <div className="card-media">
        {cover ? (
          <Image src={cover.src} alt="" width={cover.width} height={cover.height} loading="eager" fetchPriority="low" sizes={wide ? "(max-width: 900px) 100vw, 1040px" : "(max-width: 700px) 100vw, 510px"} />
        ) : (
          <div className="blank grid-lines corners">
            <div className="square square-solid" />
            <div className="square square-open" />
          </div>
        )}
      </div>
      <div className="card-body">
        <div className="card-text">
          <h4 className="card-title">{project.title}</h4>
          <p className="card-summary">{project.summary}</p>
        </div>
        <div className="card-meta">
          <span>{project.kind}</span>
          {project.status && <span className="status">{STATUS_LABEL[project.status]}</span>}
        </div>
      </div>
    </ProjectLink>
  );
}
