import { GITHUB_URL, HANDLE } from "@/lib/data";

type Day = { date: string; level: number };
type Year = { days: Day[]; total: number };

const TWELVE_HOURS = 60 * 60 * 12;

function isDay(value: unknown): value is Day {
  if (typeof value !== "object" || value === null) return false;
  const { date, level } = value as Record<string, unknown>;
  return typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date) && typeof level === "number" && level >= 0 && level <= 4;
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

export async function Contributions() {
  const year = await loadYear();
  return (
    <section>
      <div className="section-head">
        <h2 className="section-title">On GitHub</h2>
        {year && <span className="small">{year.total.toLocaleString("en-US")} contributions in the last year</span>}
      </div>
      <div className="stack gap-s" style={{ paddingTop: 16 }}>
        {year ? (
          <div className="graph" role="img" aria-label={`GitHub activity: ${year.total.toLocaleString("en-US")} contributions in the last year`} tabIndex={0}>
            {toWeeks(year.days).map((week, i, all) => (
              <div key={week[0].date} className="graph-week" style={i === all.length - 1 ? { justifyContent: "flex-end" } : undefined}>
                {week.map((day) => <div key={day.date} className="graph-day" data-level={day.level} />)}
              </div>
            ))}
          </div>
        ) : (
          <p className="small">The activity graph did not load. The profile has the full history.</p>
        )}
        <p><a href={GITHUB_URL} target="_blank" rel="noreferrer" className="link">See {HANDLE} on GitHub</a></p>
      </div>
    </section>
  );
}
