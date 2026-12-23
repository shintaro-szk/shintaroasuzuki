import { Section } from "@/components/section";
import { Slot, Value } from "@/components/slot";
import { SwipeRow } from "@/components/swipe-row";
import { RECOMMENDATIONS } from "@/lib/data";

export function Recommendations() {
  return (
    <Section id="recommendations">
      <SwipeRow className="slots slots-wide">
        {RECOMMENDATIONS.map((r, i) => (
          <li key={i}>
            <Slot>
              <blockquote className="quote"><Value>{r.quote}</Value></blockquote>
              <div>
                <p className="entry-title"><Value>{r.name}</Value></p>
                <p><Value>{r.role}</Value></p>
              </div>
            </Slot>
          </li>
        ))}
      </SwipeRow>
    </Section>
  );
}
