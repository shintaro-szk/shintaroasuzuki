import Image from "next/image";
import { Carousel } from "@/components/carousel";
import { Section } from "@/components/section";
import { ABOUT, ABOUT_PHOTOS, NAME } from "@/lib/data";

export function About() {
  return (
    <Section id="about">
      <div className="about">
        {ABOUT_PHOTOS.length > 0 ? (
          <Carousel shots={ABOUT_PHOTOS} label="Photos" />
        ) : (
          <div className="portrait corners"><Image src="/avatar.jpg" alt={`Portrait of ${NAME}`} width={400} height={400} sizes="(max-width: 900px) 90vw, 400px" /></div>
        )}
        <div className="stack gap-l">
          {ABOUT.map((p) => <p key={p} className="lead">{p}</p>)}
          <div className="actions">
            <a href="#links" className="btn btn-main tap">Let&apos;s connect</a>
            <a href="#experience" className="btn tap">See my experience</a>
          </div>
        </div>
      </div>
    </Section>
  );
}
