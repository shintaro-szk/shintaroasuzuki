"use client";

import { useState } from "react";
import { formatDate } from "@/lib/dates";

const LEVELS = [0, 1, 2, 3, 4];

// The server renders the days as children. This part only reads the day under the pointer or finger.
export function GraphReadout({ label, children }: { label: string; children: React.ReactNode }) {
  const [day, setDay] = useState<string | null>(null);

  const read = (e: React.SyntheticEvent) => {
    const { date, count } = (e.target as HTMLElement).dataset;
    if (!date) return;
    const n = Number(count);
    setDay(`${n.toLocaleString("en-US")} ${n === 1 ? "contribution" : "contributions"} on ${formatDate(date)}`);
  };

  return (
    <>
      <div className="graph" role="img" aria-label={label} tabIndex={0} onPointerOver={read} onClick={read}>{children}</div>
      <div className="graph-foot">
        <span>{day ?? "Point at or tap a day to see its count."}</span>
        <span className="graph-key" aria-hidden="true">
          <span>Less</span>
          {LEVELS.map((level) => <i key={level} className="graph-day" data-level={level} />)}
          <span>More</span>
        </span>
      </div>
    </>
  );
}
