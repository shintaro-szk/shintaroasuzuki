import { Section } from "@/components/section";
import { Slot, Value } from "@/components/slot";
import { SwipeRow } from "@/components/swipe-row";
import { HIGHLIGHTS } from "@/lib/data";

export function Highlights() {
  return (
    <Section id="highlights">
      <SwipeRow className="slots">
        {HIGHLIGHTS.map((h, i) => (
          <li key={i}>
            <Slot>
              <h3 className="entry-title"><Value>{h.title}</Value></h3>
              <p><Value>{h.note}</Value></p>
            </Slot>
          </li>
        ))}
      </SwipeRow>
    </Section>
  );
}
