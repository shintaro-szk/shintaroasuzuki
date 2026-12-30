import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink, Page } from "@/components/page";
import { PostDetail } from "@/components/post-detail";
import { POSTS, getPost } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  return { title: post?.title, description: post?.opening };
}

// For direct links. On the one page a post opens in a sheet instead (see components/sheet.tsx).
export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <Page>
      <BackLink href="/#posts">All posts</BackLink>
      <PostDetail post={post} />
    </Page>
  );
}
