import { EntryRow } from "@/components/entry";
import { SectionPage, sectionMetadata } from "@/components/section-page";
import { Slot, Value } from "@/components/slot";
import { LICENSES, TEST_SCORES } from "@/lib/data";

export const metadata = sectionMetadata("/licenses");

export default function LicensesPage() {
  return (
    <SectionPage href="/licenses">
      <section>
        <div className="section-head"><h2 className="section-title">Certificates</h2></div>
        <ul>{LICENSES.map((l) => <EntryRow key={l.title} entry={l} />)}</ul>
        <Slot className="slot-row"><p><Value>[The other certificates from LinkedIn]</Value></p></Slot>
      </section>
      <section>
        <div className="section-head"><h2 className="section-title">Test scores</h2></div>
        <ul>{TEST_SCORES.map((t) => <EntryRow key={t.title} entry={t} />)}</ul>
        <Slot className="slot-row"><p><Value>[The other test scores from LinkedIn]</Value></p></Slot>
      </section>
    </SectionPage>
  );
}
