import { Link } from "@tanstack/react-router";
import type { Post } from "@/lib/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group shadow-room flex flex-col border border-border bg-card">
      <Link
        to="/blog/$slug/"
        params={{ slug: post.slug }}
        className="scanlines relative block aspect-4/3 overflow-hidden"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src={post.image}
          alt=""
          loading="lazy"
          width={1200}
          height={900}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p dir="ltr" className="text-end font-mono text-lg text-muted-foreground">
          {post.level} · {post.readMinutes} MIN
        </p>
        <h3 className="text-xl font-bold leading-snug">
          <Link
            to="/blog/$slug/"
            params={{ slug: post.slug }}
            className="underline-offset-4 hover:underline"
          >
            {post.title}
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <p className="mt-auto pt-2 text-xs text-muted-foreground">{post.date}</p>
      </div>
    </article>
  );
}
