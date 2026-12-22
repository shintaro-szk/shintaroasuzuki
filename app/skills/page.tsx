import Link from "next/link";
import { SectionPage, sectionMetadata } from "@/components/section-page";
import { SKILLS, projectsUsing } from "@/lib/data";

export const metadata = sectionMetadata("/skills");

export default function SkillsPage() {
  return (
    <SectionPage href="/skills">
      <div>
        <p className="skill-key">Solid boxes are skills used in a project on this site.</p>
        {SKILLS.map(({ group, items }) => (
          <section key={group} className="skill-group">
            <h2 className="section-title">{group}</h2>
            <ul className="skills">
              {items.map((skill) => {
                const projects = projectsUsing(skill);
                return (
                  <li key={skill.name} className={`skill${projects.length > 0 ? " is-used" : ""}`}>
                    <span className="skill-name">{skill.name}</span>
                    {projects.map((p) => <Link key={p.slug} href={`/projects/${p.slug}`} className="skill-use">{p.title}</Link>)}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </SectionPage>
  );
}
