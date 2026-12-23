import Image from "next/image";
import { Mark } from "@/components/mark";
import { FACTS, HEADLINE, INTRO, NAME, TAGLINE, TAGS } from "@/lib/data";

export function Home() {
  return (
    <section id="home" className="hero stack gap-xl">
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

      <div className="hero-middle">
        <div className="stack gap-xl">
          <p className="lead">{INTRO}</p>
          <ul className="tags">
            {TAGS.map((t) => <li key={t.label} className={`tag tag-${t.tone} mono`}>{t.label}</li>)}
          </ul>
        </div>
        <Mark />
      </div>

      <dl className="facts">
        {FACTS.map((f) => (
          <div key={f.label} className="fact">
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
