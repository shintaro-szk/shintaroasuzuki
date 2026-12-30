import { Carousel } from "@/components/carousel";
import { Icons } from "@/components/icons";
import { Pager } from "@/components/pager";
import { SheetLink } from "@/components/sheet";
import { Value } from "@/components/slot";
import { POSTS, type Post } from "@/lib/data";
import { formatDate } from "@/lib/dates";
import { mediaLabel } from "@/lib/media";

// Turns every address in a text into a link that shows it in short.
function Words({ children }: { children: string }) {
  return children.split(/(https:\/\/\S+)/).map((part, i) =>
    part.startsWith("https://") ? <a key={i} href={part} target="_blank" rel="noreferrer" className="link">{part.replace(/^https:\/\/(www\.)?|\/$/g, "")}</a> : part,
  );
}

// Everything about one post. Like a project, it has a page of its own and opens in a sheet on top of the one page,
// where every title moves one level down.
export function PostDetail({ post, inSheet = false }: { post: Post; inSheet?: boolean }) {
  const Title = inSheet ? "h2" : "h1";
  const Part = inSheet ? "h3" : "h2";
  const at = POSTS.indexOf(post);
  const neighbor = (step: number) => {
    const { slug, title } = POSTS[(at + step + POSTS.length) % POSTS.length];
    return { href: `/posts/${slug}`, title };
  };

  return (
    <article className="stack gap-2xl">
      <header className="stack gap-l">
        <Title className="title">{post.title}</Title>
        <div className="strip">
          <div className="strip-meta">
            {post.date.startsWith("[") ? <Value>{post.date}</Value> : <time dateTime={post.date}>{formatDate(post.date)}</time>}
            {post.media.length > 0 && <span>{mediaLabel(post.media)}</span>}
          </div>
          {post.project && <SheetLink href={`/projects/${post.project}`} className="btn tap">See the project<Icons.right /></SheetLink>}
        </div>
      </header>

      {post.media.length > 0 && <Carousel shots={post.media} label={`${post.title}, ${mediaLabel(post.media)}`} isWhole />}

      <div className="post-text">
        <p className="post-opening">{post.opening}</p>
        {post.text.map((part, i) => {
          if (typeof part === "string") return <p key={i}><Words>{part}</Words></p>;
          if ("heading" in part) return <Part key={i} className="section-title">{part.heading}</Part>;
          return (
            <ul key={i} className="points">
              {part.points.map((p) => (typeof p === "string" ? <li key={p}><Words>{p}</Words></li> : <li key={p.name}><strong>{p.name}</strong> {p.text}</li>))}
            </ul>
          );
        })}
      </div>

      <Pager label="More posts" previous={neighbor(-1)} next={neighbor(1)} />
    </article>
  );
}
