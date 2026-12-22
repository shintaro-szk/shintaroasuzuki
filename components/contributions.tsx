import { GraphReadout } from "@/components/graph-readout";
import { GITHUB_URL, HANDLE } from "@/lib/data";

type Day = { date: string; count: number; level: number };
type Year = { days: Day[]; total: number };

const TWELVE_HOURS = 60 * 60 * 12;

function isDay(value: unknown): value is Day {
  if (typeof value !== "object" || value === null) return false;
  const { date, count, level } = value as Record<string, unknown>;
  return typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date) && typeof count === "number" && typeof level === "number" && level >= 0 && level <= 4;
}

// GitHub has no public endpoint for this graph, so a community API reads it from the profile page.
async function loadYear(): Promise<Year | null> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${HANDLE}?y=last`, {
      next: { revalidate: TWELVE_HOURS },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`status ${res.status}`);
    const json: { contributions?: unknown; total?: { lastYear?: unknown } } = await res.json();
    const days = Array.isArray(json.contributions) ? json.contributions.filter(isDay) : [];
    const total = json.total?.lastYear;
    if (!days.length || typeof total !== "number") throw new Error("unexpected response");
    return { days, total };
  } catch (error) {
    console.error("GitHub graph not loaded:", error);
    return null;
  }
}

// Columns start on Sunday, like the graph on GitHub. Newest week first (see .graph in globals.css).
function toWeeks(days: Day[]) {
  const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const weeks: Day[][] = [];
  days.forEach((day, i) => (weeks[Math.floor((i + offset) / 7)] ??= []).push(day));
  return weeks.reverse();
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// A month is named above the week that holds its first day. The two newest weeks have no room for a name.
function monthLabel(week: Day[], index: number) {
  const first = week.find((day) => day.date.endsWith("-01"));
  return first && index > 1 ? MONTHS[Number(first.date.slice(5, 7)) - 1] : undefined;
}

export async function Contributions() {
  const year = await loadYear();
  return (
    <section>
      <div className="section-head">
        <h2 className="section-title">On GitHub</h2>
        {year && <span className="small">{year.total.toLocaleString("en-US")} contributions in the last year</span>}
      </div>
      <div className="stack gap-m graph-body">
        {year ? (
          <GraphReadout label={`GitHub activity: ${year.total.toLocaleString("en-US")} contributions in the last year`}>
            {toWeeks(year.days).map((week, i, all) => (
              <div key={week[0].date} className="graph-week">
                <div className="graph-month">{monthLabel(week, i)}</div>
                {i === all.length - 1 && Array.from({ length: 7 - week.length }, (_, n) => <div key={n} className="graph-pad" />)}
                {week.map((day) => <div key={day.date} className="graph-day" data-level={day.level} data-date={day.date} data-count={day.count} />)}
              </div>
            ))}
          </GraphReadout>
        ) : (
          <p className="small">The activity graph did not load. The profile has the full history.</p>
        )}
        <p><a href={GITHUB_URL} target="_blank" rel="noreferrer" className="link link-alone">See {HANDLE} on GitHub</a></p>
      </div>
    </section>
  );
}
