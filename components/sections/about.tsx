import Image from "next/image";
import { Carousel } from "@/components/carousel";
import { Section } from "@/components/section";
import { Value } from "@/components/slot";
import { ABOUT, ABOUT_PHOTOS, NAME } from "@/lib/data";

export function About() {
  return (
    <Section id="about">
      <div className="about">
        {ABOUT_PHOTOS.length > 0 ? (
          <Carousel shots={ABOUT_PHOTOS} label="Photos" />
        ) : (
          <div className="portrait corners"><Image src="/portrait.jpg" alt={`Portrait of ${NAME}`} width={820} height={820} sizes="(max-width: 599px) 100vw, 400px" /></div>
        )}
        <div className="stack gap-l">
          {ABOUT.map((p) => <p key={p} className="lead"><Value>{p}</Value></p>)}
          <div className="actions">
            <a href="#links" className="btn btn-main tap">Let&apos;s connect</a>
            <a href="#experience" className="btn tap">See my experience</a>
          </div>
        </div>
      </div>
    </Section>
  );
}
