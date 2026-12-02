import { createFileRoute, Link } from "@tanstack/react-router";
import heroImage from "@/assets/backrooms-hero.jpg";
import { IsraelClock } from "@/components/IsraelClock";
import { PostCard } from "@/components/PostCard";
import { posts } from "@/lib/posts";

const TITLE = "לימינל לנד — המקום שבין המקומות";
const DESCRIPTION =
  "בלוג בעברית על מרחבים לימינליים והבאקרומס: מסדרונות ריקים, חדרי בריכה, קניונים נטושים והתחושה המוזרה שהם משאירים.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const signs = [
  {
    code: "01",
    title: "מוכר, אבל לא בדיוק",
    text: "מקום שנראה כמו מאה מקומות שכבר הייתם בהם, ואף אחד מהם במדויק.",
  },
  {
    code: "02",
    title: "ריק מדי",
    text: "חלל שנבנה בשביל המון אנשים, ועכשיו אין בו אף אחד. רק אתם והזמזום.",
  },
  {
    code: "03",
    title: "בלי התחלה ובלי סוף",
    text: "מסדרון שמוביל לעוד מסדרון. אין כניסה, אין יציאה, ואין שעון על הקיר.",
  },
];

function Index() {
  return (
    <>
      <section className="scanlines relative isolate flex min-h-[78vh] items-end overflow-hidden bg-void text-void-foreground">
        <img
          src={heroImage}
          alt=""
          fetchPriority="high"
          width={1600}
          height={900}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div
          className="absolute inset-0 -z-10 bg-linear-to-t from-void via-void/55 to-void/10"
          aria-hidden="true"
        />
        <p
          dir="ltr"
          className="absolute end-4 top-6 font-mono text-xl tracking-widest text-fluorescent sm:end-8 sm:text-2xl"
        >
          <span className="text-destructive">●</span> REC 03:17 AM · LEVEL 0
        </p>
        <IsraelClock className="absolute end-4 top-16 text-end sm:end-8 sm:top-20" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 pt-40 sm:pb-24">
          <p className="font-mono text-2xl tracking-widest text-accent" dir="ltr">
            YOU ARE HERE
          </p>
          <h1 className="text-glow mt-2 text-6xl font-bold leading-none sm:text-8xl">לימינל לנד</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-void-foreground/85 sm:text-xl">
            ברוכים הבאים למקום שבין המקומות. מסדרונות שלא נגמרים, בריכות בלי מתרחצים וקניונים
            שהאורות בהם עדיין דולקים.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/blog/"
              className="bg-accent px-6 py-3 font-bold text-accent-foreground transition-colors hover:bg-fluorescent"
            >
              להיכנס לבלוג
            </Link>
            <Link
              to="/about/"
              className="border border-void-foreground/50 px-6 py-3 font-bold text-void-foreground transition-colors hover:border-fluorescent hover:text-fluorescent"
            >
              מי אנחנו
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <h2 className="text-3xl font-bold sm:text-4xl">איך יודעים שהגעתם?</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          מרחב לימינלי הוא מקום מעבר: לא כאן ולא שם. שלושה סימנים שיעזרו לכם לזהות אחד.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {signs.map((sign) => (
            <div key={sign.code} className="shadow-room border border-border bg-card p-6">
              <p dir="ltr" className="text-end font-mono text-4xl text-carpet">
                {sign.code}
              </p>
              <h3 className="mt-2 text-xl font-bold">{sign.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{sign.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold sm:text-4xl">כתבות אחרונות</h2>
            <Link to="/blog/" className="font-bold underline underline-offset-4 hover:text-carpet">
              לכל הכתבות
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
