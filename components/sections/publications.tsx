import { EntryRow } from "@/components/entry";
import { ProjectLink } from "@/components/project-sheet";
import { Section } from "@/components/section";
import { Value } from "@/components/slot";
import { PUBLICATIONS } from "@/lib/data";

export function Publications() {
  return (
    <Section id="publications">
      <ul className="entries">
        {PUBLICATIONS.map((p) => (
          <EntryRow key={p.title} entry={p}>
            <p>{p.summary}</p>
            <p><Value>{p.link}</Value></p>
            <ul className="chips">
              <li><ProjectLink href={`/projects/${p.project}`} className="chip tap">About the project</ProjectLink></li>
            </ul>
          </EntryRow>
        ))}
      </ul>
    </Section>
  );
}
