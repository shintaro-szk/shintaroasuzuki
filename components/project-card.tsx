import Image from "next/image";
import Link from "next/link";
import { ShotMorph } from "@/components/shot-morph";
import { STATUS_LABEL, type Project } from "@/lib/data";

type ProjectCardProps = {
  project: Project;
  // The first card spans the full column.
  wide: boolean;
  preload: boolean;
};

export function ProjectCard({ project, wide, preload }: ProjectCardProps) {
  const cover = project.shots[0];
  return (
    <Link href={`/projects/${project.slug}`} className="card tap">
      <ShotMorph slug={project.slug}>
        <div className="card-media">
          {cover ? (
            <Image src={cover.src} alt="" width={cover.width} height={cover.height} sizes={wide ? "(max-width: 900px) 100vw, 1040px" : "(max-width: 700px) 100vw, 510px"} preload={preload} />
          ) : (
            <div className="blank grid-lines corners">
              <div className="square square-solid" />
              <div className="square square-open" />
            </div>
          )}
        </div>
      </ShotMorph>
      <div className="card-body">
        <div className="card-text">
          <h3 className="card-title">{project.title}</h3>
          <p className="card-summary">{project.summary}</p>
        </div>
        <div className="card-meta">
          <span>{project.kind}</span>
          {project.status && <span className="status">{STATUS_LABEL[project.status]}</span>}
        </div>
      </div>
    </Link>
  );
}
