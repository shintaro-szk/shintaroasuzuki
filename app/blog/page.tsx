import type { Metadata } from "next";
import Link from "next/link";
import { Frame, Page, PageHeader } from "@/components/page";
import { POSTS } from "@/lib/data";
import { formatDate } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes by Shintaro A. Suzuki on building with AI and cloud.",
};

export default function BlogPage() {
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="Blog" intro="Notes on what I am building and learning." />
      {POSTS.length > 0 ? (
        <ul>
          {POSTS.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="row post-row">
                <span className="row-body">
                  <time dateTime={p.date} className="small">{formatDate(p.date)}</time>
                  <span className="row-title">{p.title}</span>
                  <span className="row-sub">{p.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Frame>
          <p>No posts yet. Until the first one, the <Link href="/projects" className="link">project pages</Link> show what I am working on.</p>
        </Frame>
      )}
    </Page>
  );
}
