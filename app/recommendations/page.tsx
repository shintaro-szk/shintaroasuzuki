import { SectionPage, sectionMetadata } from "@/components/section-page";
import { Slot, Value } from "@/components/slot";
import { RECOMMENDATIONS } from "@/lib/data";

export const metadata = sectionMetadata("/recommendations");

export default function RecommendationsPage() {
  return (
    <SectionPage href="/recommendations">
      <ul className="slots slots-wide">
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
      </ul>
    </SectionPage>
  );
}
