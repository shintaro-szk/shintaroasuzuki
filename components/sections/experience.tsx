import { EntryRow } from "@/components/entry";
import { Icons } from "@/components/icons";
import { Section } from "@/components/section";
import { Slot, Value } from "@/components/slot";
import { EXPERIENCE, ORGANIZATIONS } from "@/lib/data";

export function Experience() {
  return (
    <Section id="experience">
      <div className="stack gap-l">
        <h3 className="section-title">Experience</h3>
        <ol className="timeline">
          {EXPERIENCE.map((job) => (
            <li key={job.role} className={`stop${job.current ? " is-current" : ""}`}>
              <p className="stop-period">{job.period}</p>
              <div className="stop-main">
                <h4 className="entry-title">{job.role}</h4>
                <p className="entry-place">{job.place}</p>
                <p className="stop-note"><Value>{job.note}</Value></p>
                {job.highlight && (
                  <p className="stop-note">
                    {job.highlight.text}{" "}
                    <a href={job.highlight.link.href} target="_blank" rel="noreferrer" className="link">{job.highlight.link.label}</a>
                  </p>
                )}
                {job.before && <p className="stop-before"><Icons.up />{job.before.role}, {job.before.period}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <div className="section-head"><h3 className="section-title">Organizations</h3></div>
        <ul>{ORGANIZATIONS.map((o) => <EntryRow key={o.title} entry={o} as="h4" />)}</ul>
        <Slot className="slot-row"><p><Value>[The other organizations from LinkedIn]</Value></p></Slot>
      </div>
    </Section>
  );
}
