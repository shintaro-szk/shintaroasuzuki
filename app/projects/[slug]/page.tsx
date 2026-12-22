import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Carousel } from "@/components/carousel";
import { Icons } from "@/components/icons";
import { Frame, Page, PageHeader } from "@/components/page";
import { Pager } from "@/components/pager";
import { ShotMorph } from "@/components/shot-morph";
import { PROJECTS, STATUS_LABEL, getProject, getSection } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return { title: project?.title, description: project?.summary };
}

// The first and last project have one neighbor, so the free side leads back to the full list.
function neighbors(slug: string) {
  const at = PROJECTS.findIndex((p) => p.slug === slug);
  const toStop = (hint: string, project?: (typeof PROJECTS)[number]) =>
    project ? { href: `/projects/${project.slug}`, hint, title: project.title } : { href: "/projects", hint: "Projects", title: "See all projects" };
  return { previous: toStop("Previous", PROJECTS[at - 1]), next: toStop("Next", PROJECTS[at + 1]) };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <Page>
      <PageHeader back={{ href: "/projects", label: "All projects" }} title={project.title} intro={project.summary} section={getSection("/projects").at} />

      <div className="stack gap-2xl">
        <div className="strip">
          <div className="strip-meta">
            <span>{project.kind}</span>
            <span>{project.credit}</span>
            {project.status && <span className="status">{STATUS_LABEL[project.status]}</span>}
          </div>
          {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className="btn tap">View the code<Icons.out /></a>}
        </div>

        {project.shots.length > 0 ? (
          <Carousel shots={project.shots} label={`${project.title} screenshots`} slug={project.slug} />
        ) : (
          <ShotMorph slug={project.slug}><Frame><p>No screenshots yet.</p></Frame></ShotMorph>
        )}

        <div className="split">
          <div className="stack gap-2xl">
            <section className="stack gap-m">
              <h2 className="section-title">Overview</h2>
              {project.overview.map((p) => <p key={p} className="lead">{p}</p>)}
            </section>

            {project.features.length > 0 && (
              <section className="stack gap-m">
                <h2 className="section-title">What it does</h2>
                <ul className="points">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
              </section>
            )}
          </div>

          {project.builtWith.length > 0 && (
            <section>
              <div className="section-head"><h2 className="section-title">Built with</h2></div>
              <dl>
                {project.builtWith.map((g) => (
                  <div key={g.category} className="pair">
                    <dt>{g.category}</dt>
                    <dd>{g.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      </div>

      <Pager label="More projects" {...neighbors(project.slug)} />
    </Page>
  );
}
