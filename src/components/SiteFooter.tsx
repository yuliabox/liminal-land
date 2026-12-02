import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-carpet/60 bg-void text-void-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-2xl font-bold">לימינל לנד</p>
          <p className="mt-2 max-w-sm text-sm text-void-foreground/70">
            אם אתם שומעים זמזום של נורות פלורסנט, אתם כבר בפנים.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          <nav aria-label="ניווט תחתון" className="flex gap-5 text-sm">
            <Link to="/" className="hover:text-fluorescent">
              ראשי
            </Link>
            <Link to="/blog/" className="hover:text-fluorescent">
              בלוג
            </Link>
            <Link to="/about/" className="hover:text-fluorescent">
              אודות
            </Link>
          </nav>
          <p dir="ltr" className="font-mono text-lg tracking-widest text-accent">
            LEVEL 0 · EXIT NOT FOUND
          </p>
        </div>
      </div>
    </footer>
  );
}
