import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/components/carousel";
import { SectionPage, sectionMetadata } from "@/components/section-page";
import { ABOUT, ABOUT_PHOTOS, LINKTREE_URL, LOCATION, NAME, TAGLINE } from "@/lib/data";

export const metadata = sectionMetadata("/about");

export default function AboutPage() {
  return (
    <SectionPage href="/about">
      <section className="about">
        {ABOUT_PHOTOS.length > 0 ? (
          <Carousel shots={ABOUT_PHOTOS} label="Photos" />
        ) : (
          <div className="portrait corners"><Image src="/avatar.jpg" alt={`Portrait of ${NAME}`} width={400} height={400} sizes="(max-width: 900px) 90vw, 400px" preload /></div>
        )}
        <div className="stack gap-l">
          <div>
            <p className="identity-name">{NAME}</p>
            <p className="identity-role mono">{TAGLINE}</p>
            <p className="small">{LOCATION}</p>
          </div>
          {ABOUT.map((p) => <p key={p} className="lead">{p}</p>)}
          <div className="actions">
            <a href={LINKTREE_URL} target="_blank" rel="noreferrer" className="btn btn-main tap">Let&apos;s connect</a>
            <Link href="/experience" className="btn tap">See my experience</Link>
          </div>
        </div>
      </section>
    </SectionPage>
  );
}
