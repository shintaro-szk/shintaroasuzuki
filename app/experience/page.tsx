import { Icons } from "@/components/icons";
import { EntryRow } from "@/components/entry";
import { SectionPage, sectionMetadata } from "@/components/section-page";
import { Slot, Value } from "@/components/slot";
import { EXPERIENCE, ORGANIZATIONS } from "@/lib/data";

export const metadata = sectionMetadata("/experience");

export default function ExperiencePage() {
  return (
    <SectionPage href="/experience">
      <section className="stack gap-l">
        <h2 className="section-title">Experience</h2>
        <ol className="timeline">
          {EXPERIENCE.map((job) => (
            <li key={job.role} className={`stop${job.current ? " is-current" : ""}`}>
              <p className="stop-period">{job.period}</p>
              <div className="stop-main">
                <h3 className="entry-title">{job.role}</h3>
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
      </section>

      <section>
        <div className="section-head"><h2 className="section-title">Organizations</h2></div>
        <ul>{ORGANIZATIONS.map((o) => <EntryRow key={o.title} entry={o} />)}</ul>
        <Slot className="slot-row"><p><Value>[The other organizations from LinkedIn]</Value></p></Slot>
      </section>
    </SectionPage>
  );
}
