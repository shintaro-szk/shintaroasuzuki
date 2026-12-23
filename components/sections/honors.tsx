import { EntryRow } from "@/components/entry";
import { Section } from "@/components/section";
import { HONORS } from "@/lib/data";

export function Honors() {
  return (
    <Section id="honors">
      <ul className="entries">{HONORS.map((h) => <EntryRow key={h.title} entry={h} />)}</ul>
    </Section>
  );
}
