import { Section } from "@/components/section";
import { StoryGallery } from "@/components/story-gallery";
import { HIGHLIGHTS } from "@/lib/data";

export function Highlights() {
  return (
    <Section id="highlights">
      <StoryGallery stories={HIGHLIGHTS} />
    </Section>
  );
}
