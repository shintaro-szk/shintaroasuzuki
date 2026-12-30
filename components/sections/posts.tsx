import Link from "next/link";
import { Section } from "@/components/section";
import { Slot, Value } from "@/components/slot";
import { POSTS } from "@/lib/data";
import { formatDate } from "@/lib/dates";

export function Posts() {
  return (
    <Section id="posts">
      {POSTS.length > 0 ? (
        <ul>
          {POSTS.map((p) => (
            <li key={p.slug}>
              <Link href={`/posts/${p.slug}`} className="row post-row tap">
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
        <Slot className="slot-alone">
          <p className="entry-title"><Value>[First post]</Value></p>
          <p>No posts yet. Until the first one, the <a href="#projects" className="link">projects</a> show what I am working on.</p>
        </Slot>
      )}
    </Section>
  );
}
