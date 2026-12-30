import { Carousel } from "@/components/carousel";
import { Icons } from "@/components/icons";
import { Frame } from "@/components/page";
import { Pager } from "@/components/pager";
import { PROJECTS, STATUS_LABEL, type Project } from "@/lib/data";

// Everything about one project. It has a page of its own, and it opens in a sheet on top of the one page,
// where the page already has its h1, so every title moves one level down.
export function ProjectDetail({ project, inSheet = false }: { project: Project; inSheet?: boolean }) {
  const Title = inSheet ? "h2" : "h1";
  const Part = inSheet ? "h3" : "h2";
  const at = PROJECTS.indexOf(project);
  const neighbor = (step: number) => {
    const { slug, title } = PROJECTS[(at + step + PROJECTS.length) % PROJECTS.length];
    return { href: `/projects/${slug}`, title };
  };

  return (
    <article className="stack gap-2xl">
      <header className="stack gap-m">
        <Title className="title">{project.title}</Title>
        <p className="lead">{project.summary}</p>
      </header>

      <div className="strip">
        <div className="strip-meta">
          <span>{project.kind}</span>
          <span>{project.credit}</span>
          {project.status && <span className="status">{STATUS_LABEL[project.status]}</span>}
        </div>
        {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className="btn tap">View the code<Icons.out /></a>}
      </div>

      {project.shots.length > 0 ? <Carousel shots={project.shots} label={`${project.title} screenshots`} /> : <Frame><p>No screenshots yet.</p></Frame>}

      <div className="split">
        <div className="stack gap-2xl">
          <section className="stack gap-m">
            <Part className="section-title">Overview</Part>
            {project.overview.map((p) => <p key={p} className="lead">{p}</p>)}
          </section>

          {project.features.length > 0 && (
            <section className="stack gap-m">
              <Part className="section-title">What it does</Part>
              <ul className="points">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </section>
          )}
        </div>

        {project.builtWith.length > 0 && (
          <section>
            <div className="section-head"><Part className="section-title">Built with</Part></div>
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

      <Pager label="More projects" previous={neighbor(-1)} next={neighbor(1)} />
    </article>
  );
}
