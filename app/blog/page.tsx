import Link from "next/link";
import { Frame } from "@/components/page";
import { SectionPage, sectionMetadata } from "@/components/section-page";
import { POSTS } from "@/lib/data";
import { formatDate } from "@/lib/dates";

export const metadata = sectionMetadata("/blog");

export default function BlogPage() {
  return (
    <SectionPage href="/blog">
      {POSTS.length > 0 ? (
        <ul>
          {POSTS.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="row post-row tap">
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
    </SectionPage>
  );
}
