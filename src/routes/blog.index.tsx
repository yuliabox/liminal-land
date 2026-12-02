import { createFileRoute } from "@tanstack/react-router";
import { PostCard } from "@/components/PostCard";
import { posts } from "@/lib/posts";

const TITLE = "הבלוג — לימינל לנד";
const DESCRIPTION =
  "כתבות על מרחבים לימינליים: מה זה לימינל, מאיפה הגיעו הבאקרומס, חדרי הבריכה וקניונים מתים.";

export const Route = createFileRoute("/blog/")({
  component: BlogPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/blog/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/blog/" }],
  }),
});

function BlogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
      <p dir="ltr" className="text-end font-mono text-2xl tracking-widest text-carpet">
        ARCHIVE · {posts.length} ENTRIES
      </p>
      <h1 className="mt-1 text-4xl font-bold sm:text-6xl">הבלוג</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        רשימות מהמסדרון. כל כתבה היא דלת לעוד חדר.
      </p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
