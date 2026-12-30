import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Page, PageHeader } from "@/components/page";
import { POSTS, getPost } from "@/lib/data";
import { formatDate } from "@/lib/dates";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  return { title: post?.title, description: post?.summary };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <Page>
      <PageHeader back={{ href: "/#posts", label: "All posts" }} title={post.title} intro={post.summary} />
      <article className="stack gap-xl">
        <time dateTime={post.date} className="small">{formatDate(post.date)}</time>
        {post.sections.map((s, i) => (
          <section key={i} className="stack gap-m">
            {s.heading && <h2 className="section-title">{s.heading}</h2>}
            {s.paragraphs.map((p) => <p key={p} className="lead">{p}</p>)}
            {s.bullets && <ul className="points">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
          </section>
        ))}
      </article>
    </Page>
  );
}
