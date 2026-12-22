import Image from "next/image";
import Link from "next/link";
import { Contributions } from "@/components/contributions";
import { Page } from "@/components/page";
import { ProjectCards, ProjectRows } from "@/components/project-list";
import { BUILT, FACTS, HEADLINE, INTRO, LEARNING, NAME, TAGLINE, TAGS } from "@/lib/data";

export default function Home() {
  return (
    <Page>
      <section className="stack gap-xl">
        <div className="identity">
          <Image src="/avatar.jpg" alt="" width={64} height={64} className="avatar" preload />
          <div>
            <p className="identity-name">{NAME}</p>
            <p className="identity-role mono">{TAGLINE}</p>
          </div>
        </div>

        <h1 className="display">
          <span className="title-line">{HEADLINE.first}</span>{" "}
          <span className="title-line title-second">{HEADLINE.second}</span>
        </h1>

        <p className="lead">
          {INTRO} <Link href="/about" className="link">More about me</Link>
        </p>

        <ul className="tags">
          {TAGS.map((t) => <li key={t.label} className={`tag tag-${t.tone} mono`}>{t.label}</li>)}
        </ul>

        <dl className="facts">
          {FACTS.map((f) => (
            <div key={f.label} className="fact">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="stack gap-3xl">
        <ProjectCards title="Things I built" projects={BUILT} linkToAll />
        <ProjectRows title="Learning in the open" projects={LEARNING} />
      </div>

      <Contributions />
    </Page>
  );
}
