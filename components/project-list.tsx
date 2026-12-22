"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { STATUS_LABEL, type Project } from "@/lib/data";

function RowContent({ project }: { project: Project }) {
  const cover = project.shots[0];
  return (
    <>
      {cover ? (
        <Image src={cover.src} alt="" width={176} height={112} className="thumb" />
      ) : (
        <span className="thumb thumb-blank grid-lines" aria-hidden="true">
          <span className="square square-solid" />
          <span className="square square-open" />
        </span>
      )}
      <span className="row-body">
        <span className="row-title">{project.title}</span>
        <span className="row-sub">{project.summary}</span>
      </span>
      <span className="row-meta">
        <span>{project.kind}</span>
        {project.status && <span className="status">{STATUS_LABEL[project.status]}</span>}
      </span>
    </>
  );
}

type ProjectListProps = {
  title: string;
  projects: Project[];
  // Rows to show before the button. Leave it out to show every row.
  visible?: number;
};

export function ProjectList({ title, projects, visible }: ProjectListProps) {
  const [open, setOpen] = useState(false);
  const limit = visible ?? projects.length;
  const hidden = Math.max(0, projects.length - limit);
  const shown = open ? projects : projects.slice(0, limit);
  const peek = open ? undefined : projects[limit];

  return (
    <section className="stack gap-l">
      <div>
        <div className="section-head">
          <h2 className="section-title">{title}</h2>
          <span className="count mono">{String(projects.length).padStart(2, "0")}</span>
        </div>
        <ul>
          {shown.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="row project-row"><RowContent project={p} /></Link>
            </li>
          ))}
          {peek && (
            <li key="peek" className="row project-row row-faded" aria-hidden="true"><RowContent project={peek} /></li>
          )}
        </ul>
      </div>
      {hidden > 0 && (
        <button type="button" className="btn more" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          {open ? "Show fewer" : `Show ${hidden} more`}
        </button>
      )}
    </section>
  );
}
