import Image from "next/image";
import { Mark } from "@/components/mark";
import { Value } from "@/components/slot";
import { FACTS, HEADLINE, INTRO, TAGS } from "@/lib/data";
import { NAME, TAGLINE } from "@/lib/site";

// Breaks only between the parts, so "Tech Community Leader" stays on one line.
const ROLE = TAGLINE.split(" | ").map((part) => part.replaceAll(" ", "\u00a0")).join(" | ");

export function Home() {
  return (
    <section id="home" className="hero stack gap-xl" aria-label="Home" tabIndex={-1}>
      <div className="identity">
        <Image src="/portrait-small.png" alt="" width={440} height={440} sizes="112px" className="avatar" preload />
        <div>
          <p className="identity-name">{NAME}</p>
          <p className="identity-role mono">{ROLE}</p>
        </div>
      </div>

      <h1 className="display">
        <span className="title-line">{HEADLINE.first}</span>{" "}
        <span className="title-line title-second">{HEADLINE.second}</span>
      </h1>

      <div className="hero-middle">
        <div className="stack gap-xl">
          <p className="lead"><Value>{INTRO}</Value></p>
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
