import { Section } from "@/components/section";
import { Slot, Value } from "@/components/slot";
import { SwipeRow } from "@/components/swipe-row";
import { SERVICES } from "@/lib/data";

export function Services() {
  return (
    <Section id="services">
      <SwipeRow className="slots">
        {SERVICES.map((s, i) => (
          <li key={i}>
            <Slot>
              <h3 className="entry-title"><Value>{s.title}</Value></h3>
              <p><Value>{s.note}</Value></p>
            </Slot>
          </li>
        ))}
      </SwipeRow>
      <div className="band">
        <p className="band-text">Have something in mind already?</p>
        <a href="#links" className="btn btn-main tap">Let&apos;s connect</a>
      </div>
    </Section>
  );
}
