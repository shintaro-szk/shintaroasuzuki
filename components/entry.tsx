import { Value } from "@/components/slot";
import type { Entry } from "@/lib/data";

// One line of a record: what it is on the left, what there is to say about it on the right.
// Below a section title the name is an h3. On a page without section titles it is an h2.
export function EntryRow({ entry, as: Title = "h3", children }: { entry: Entry; as?: "h2" | "h3"; children?: React.ReactNode }) {
  return (
    <li className="entry">
      <div className="entry-main">
        <Title className="entry-title"><Value>{entry.title}</Value></Title>
        <p className="entry-place"><Value>{entry.place}</Value></p>
      </div>
      <p className="entry-period"><Value>{entry.period}</Value></p>
      {(entry.note || children) && (
        <div className="entry-more">
          {entry.note && <p><Value>{entry.note}</Value></p>}
          {children}
        </div>
      )}
    </li>
  );
}
