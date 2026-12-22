import { EntryRow } from "@/components/entry";
import { SectionPage, sectionMetadata } from "@/components/section-page";
import { HONORS } from "@/lib/data";

export const metadata = sectionMetadata("/honors");

export default function HonorsPage() {
  return (
    <SectionPage href="/honors">
      <ul className="entries">{HONORS.map((h) => <EntryRow key={h.title} entry={h} as="h2" />)}</ul>
    </SectionPage>
  );
}
