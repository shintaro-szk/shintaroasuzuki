import Link from "next/link";
import { EntryRow } from "@/components/entry";
import { SectionPage, sectionMetadata } from "@/components/section-page";
import { Value } from "@/components/slot";
import { PUBLICATIONS } from "@/lib/data";

export const metadata = sectionMetadata("/publications");

export default function PublicationsPage() {
  return (
    <SectionPage href="/publications">
      <ul className="entries">
        {PUBLICATIONS.map((p) => (
          <EntryRow key={p.title} entry={p} as="h2">
            <p>{p.summary}</p>
            <p><Value>{p.link}</Value></p>
            <ul className="chips">
              <li><Link href={`/projects/${p.project}`} className="chip tap">About the project</Link></li>
            </ul>
          </EntryRow>
        ))}
      </ul>
    </SectionPage>
  );
}
