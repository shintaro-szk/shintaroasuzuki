import { PostGallery } from "@/components/post-gallery";
import { Section } from "@/components/section";
import { POSTS } from "@/lib/data";
import { mediaLabel } from "@/lib/media";

// The row only gets what the cards show. The texts are in the sheets already (see app/page.tsx).
const CARDS = POSTS.map(({ slug, title, opening, media, focus }) => ({ href: `/posts/${slug}`, title, opening, cover: media[0], focus, label: mediaLabel(media) }));

export function Posts() {
  return (
    <Section id="posts">
      <PostGallery posts={CARDS} />
    </Section>
  );
}
