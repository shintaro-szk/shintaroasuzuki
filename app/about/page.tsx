import type { Metadata } from "next";
import Link from "next/link";
import { Carousel } from "@/components/carousel";
import { Frame, Page, PageHeader } from "@/components/page";
import { ABOUT, ABOUT_PHOTOS, EXPERIENCE, LOCATION, NAME, TAGLINE } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "About Shintaro A. Suzuki: background, roles and experience.",
};

export default function AboutPage() {
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="More about me" />

      <section className="stack gap-l">
        {ABOUT_PHOTOS.length > 0 ? (
          <Carousel shots={ABOUT_PHOTOS} label="Photos" />
        ) : (
          <Frame><p>[Photos of you go here]</p></Frame>
        )}
        <div>
          <p className="identity-name">{NAME}</p>
          <p className="identity-role mono">{TAGLINE}</p>
          <p className="small">{LOCATION}</p>
        </div>
        {ABOUT.map((p) => <p key={p} className="lead">{p}</p>)}
        <div><Link href="/links" className="btn">Find me online</Link></div>
      </section>

      <section>
        <div className="section-head"><h2 className="section-title">Experience</h2></div>
        {EXPERIENCE.map((job) => (
          <div key={job.place} className="job">
            <div className="job-head">
              <h3 className="row-title">{job.role}, {job.place}</h3>
              <span className="count">{job.period}</span>
            </div>
            <p className="row-sub">{job.note}</p>
          </div>
        ))}
      </section>
    </Page>
  );
}
