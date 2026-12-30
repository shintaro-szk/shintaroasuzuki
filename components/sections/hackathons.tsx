import { EntryRow } from "@/components/entry";
import { Section } from "@/components/section";
import { HACKATHONS } from "@/lib/data";

export function Hackathons() {
  return (
    <Section id="hackathons">
      <ul className="entries">{HACKATHONS.map((h) => <EntryRow key={h.title} entry={h} />)}</ul>
    </Section>
  );
}
