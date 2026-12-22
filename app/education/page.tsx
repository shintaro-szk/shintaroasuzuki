import Link from "next/link";
import { EntryRow } from "@/components/entry";
import { SectionPage, sectionMetadata } from "@/components/section-page";
import { EDUCATION } from "@/lib/data";

export const metadata = sectionMetadata("/education");

export default function EducationPage() {
  return (
    <SectionPage href="/education">
      <ul className="entries">
        {EDUCATION.map((school) => (
          <EntryRow key={school.title} entry={school} as="h2">
            <p className="small">Work from this time</p>
            <ul className="chips">
              {school.related.map((r) => <li key={r.href}><Link href={r.href} className="chip tap">{r.label}</Link></li>)}
            </ul>
          </EntryRow>
        ))}
      </ul>
    </SectionPage>
  );
}
