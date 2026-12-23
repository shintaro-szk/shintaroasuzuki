import { ProjectLink } from "@/components/project-sheet";
import { Section } from "@/components/section";
import { SKILLS, projectsUsing } from "@/lib/data";

export function Skills() {
  return (
    <Section id="skills">
      <div>
        <p className="skill-key">Solid boxes are skills used in a project on this site.</p>
        {SKILLS.map(({ group, items }) => (
          <div key={group} className="skill-group">
            <h3 className="section-title">{group}</h3>
            <ul className="skills">
              {items.map((skill) => {
                const projects = projectsUsing(skill);
                return (
                  <li key={skill.name} className={`skill${projects.length > 0 ? " is-used" : ""}`}>
                    <span className="skill-name">{skill.name}</span>
                    {projects.map((p) => <ProjectLink key={p.slug} href={`/projects/${p.slug}`} className="skill-use">{p.title}</ProjectLink>)}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
