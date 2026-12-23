import { EntryRow } from "@/components/entry";
import { Section } from "@/components/section";
import { Slot, Value } from "@/components/slot";
import { LICENSES, TEST_SCORES } from "@/lib/data";

export function Licenses() {
  return (
    <Section id="licenses">
      <div>
        <div className="section-head"><h3 className="section-title">Certificates</h3></div>
        <ul>{LICENSES.map((l) => <EntryRow key={l.title} entry={l} as="h4" />)}</ul>
        <Slot className="slot-row"><p><Value>[The other certificates from LinkedIn]</Value></p></Slot>
      </div>
      <div>
        <div className="section-head"><h3 className="section-title">Test scores</h3></div>
        <ul>{TEST_SCORES.map((t) => <EntryRow key={t.title} entry={t} as="h4" />)}</ul>
        <Slot className="slot-row"><p><Value>[The other test scores from LinkedIn]</Value></p></Slot>
      </div>
    </Section>
  );
}
