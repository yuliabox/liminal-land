import { createFileRoute, Link } from "@tanstack/react-router";
import playground from "@/assets/empty-playground.jpg";

const TITLE = "אודות — לימינל לנד";
const DESCRIPTION =
  "מי עומד מאחורי לימינל לנד, למה אנחנו אוהבים מקומות ריקים ומה תמצאו באתר.";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about/" }],
  }),
});

const rules = [
  "לא מפחידים סתם. האווירה חשובה יותר מהבהלה.",
  "כותבים בעברית פשוטה, גם על דברים שנולדו באנגלית.",
  "מכבדים את היוצרים: מציינים מאיפה כל רעיון הגיע.",
];

function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
      <p dir="ltr" className="text-end font-mono text-2xl tracking-widest text-carpet">
        ABOUT · FILE 001
      </p>
      <h1 className="mt-1 text-4xl font-bold sm:text-6xl">אודות</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="space-y-5 text-lg leading-loose">
          <p>
            לימינל לנד הוא אתר קטן למי שעצר פעם במסדרון ריק והרגיש שמשהו שם לא בדיוק כמו שצריך,
            ונהנה מזה.
          </p>
          <p>
            אנחנו אוספים וכותבים על מרחבים לימינליים: הבאקרומס, חדרי הבריכה, קניונים נטושים, בתי
            ספר בלילה וכל מקום אחר שנמצא בין לבין. בלי ספוילרים למציאות.
          </p>
          <p>
            בבלוג תמצאו הסברים, קצת היסטוריה של האינטרנט והרבה מחשבות על השאלה למה חדר ריק עם
            תאורה צהובה מצליח לרגש כל כך הרבה אנשים.
          </p>
          <Link
            to="/blog/"
            className="inline-block bg-primary px-6 py-3 text-base font-bold text-primary-foreground transition-colors hover:bg-carpet"
          >
            לקרוא את הכתבות
          </Link>
        </div>
        <div className="scanlines shadow-room relative aspect-4/3 overflow-hidden border border-border">
          <img
            src={playground}
            alt="מגרש משחקים מקורה וריק בשעת דמדומים"
            fetchPriority="high"
            width={1200}
            height={900}
            className="size-full object-cover"
          />
        </div>
      </div>

      <section className="mt-16 border border-border bg-card p-6 sm:p-10">
        <h2 className="text-2xl font-bold sm:text-3xl">הכללים של המקום</h2>
        <ol className="mt-6 space-y-4">
          {rules.map((rule, index) => (
            <li key={rule} className="flex items-baseline gap-4 text-lg">
              <span dir="ltr" className="font-mono text-3xl text-carpet">
                0{index + 1}
              </span>
              <span>{rule}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
