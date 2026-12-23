import { Value } from "@/components/slot";
import type { Entry } from "@/lib/data";

// One line of a record: what it is on the left, what there is to say about it on the right.
// Its name is an h3 right below the section title, and an h4 where the section has titles of its own.
export function EntryRow({ entry, as: Title = "h3", children }: { entry: Entry; as?: "h3" | "h4"; children?: React.ReactNode }) {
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
