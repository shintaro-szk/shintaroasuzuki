import { EntryRow } from "@/components/entry";
import { ProjectLink } from "@/components/project-sheet";
import { Section } from "@/components/section";
import { EDUCATION } from "@/lib/data";

export function Education() {
  return (
    <Section id="education">
      <ul className="entries">
        {EDUCATION.map((school) => (
          <EntryRow key={school.title} entry={school}>
            <p className="small">Work from this time</p>
            <ul className="chips">
              {school.related.map((r) => (
                <li key={r.href}>
                  {r.href.startsWith("#") ? <a href={r.href} className="chip tap">{r.label}</a> : <ProjectLink href={r.href} className="chip tap">{r.label}</ProjectLink>}
                </li>
              ))}
            </ul>
          </EntryRow>
        ))}
      </ul>
    </Section>
  );
}
