import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { getPost } from "@/lib/posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "כתבה לא נמצאה — לימינל לנד" }, { name: "robots", content: "noindex" }],
      };
    }
    const { post } = loaderData;
    const title = `${post.title} — לימינל לנד`;
    return {
      meta: [
        { title },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/blog/${params.slug}/` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}/` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.isoDate,
            inLanguage: "he",
          }),
        },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: PostNotFound,
  errorComponent: PostError,
});

function PostPage() {
  const { post } = Route.useLoaderData();
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <Link to="/blog/" className="text-sm font-bold underline underline-offset-4 hover:text-carpet">
        → חזרה לבלוג
      </Link>
      <p dir="ltr" className="mt-8 text-end font-mono text-2xl tracking-widest text-carpet">
        {post.level} · {post.readMinutes} MIN READ
      </p>
      <h1 className="mt-1 text-4xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">{post.date}</p>
      <div className="scanlines shadow-room relative mt-8 aspect-4/3 overflow-hidden border border-border sm:aspect-video">
        <img
          src={post.image}
          alt={post.imageAlt}
          fetchPriority="high"
          width={1200}
          height={900}
          className="size-full object-cover"
        />
      </div>
      <p className="mt-8 border-s-4 border-accent ps-4 text-xl leading-relaxed">{post.excerpt}</p>
      <div className="mt-8 space-y-8 text-lg leading-loose">
        {post.sections.map((section, index) => (
          <section key={section.heading ?? index} className="space-y-4">
            {section.heading ? <h2 className="text-2xl font-bold">{section.heading}</h2> : null}
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}

function PostNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-4xl font-bold">הכתבה הזאת לא נמצאה</h1>
      <p className="mt-3 text-muted-foreground">אולי היא עברה לרמה אחרת.</p>
      <Link to="/blog/" className="mt-6 inline-block font-bold underline underline-offset-4">
        חזרה לבלוג
      </Link>
    </div>
  );
}

function PostError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-4xl font-bold">הכתבה לא נטענה</h1>
      <Link to="/blog/" className="mt-6 inline-block font-bold underline underline-offset-4">
        חזרה לבלוג
      </Link>
    </div>
  );
}
