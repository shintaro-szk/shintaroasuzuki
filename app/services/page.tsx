import { SectionPage, sectionMetadata } from "@/components/section-page";
import { Slot, Value } from "@/components/slot";
import { LINKTREE_URL, SERVICES } from "@/lib/data";

export const metadata = sectionMetadata("/services");

export default function ServicesPage() {
  return (
    <SectionPage href="/services">
      <ul className="slots">
        {SERVICES.map((s, i) => (
          <li key={i}>
            <Slot>
              <h2 className="entry-title"><Value>{s.title}</Value></h2>
              <p><Value>{s.note}</Value></p>
            </Slot>
          </li>
        ))}
      </ul>
      <section className="band">
        <p className="band-text">Have something in mind already?</p>
        <a href={LINKTREE_URL} target="_blank" rel="noreferrer" className="btn btn-main tap">Let&apos;s connect</a>
      </section>
    </SectionPage>
  );
}
