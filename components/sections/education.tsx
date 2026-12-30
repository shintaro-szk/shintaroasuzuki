import { EntryRow } from "@/components/entry";
import { SheetLink } from "@/components/sheet";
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
                <li key={r.href}><SheetLink href={r.href} className="chip tap">{r.label}</SheetLink></li>
              ))}
            </ul>
          </EntryRow>
        ))}
      </ul>
    </Section>
  );
}
