import { Link } from "@tanstack/react-router";

const linkClass =
  "px-2 py-1 text-sm font-medium text-void-foreground/75 transition-colors hover:text-fluorescent sm:px-3 sm:text-base";
const activeClass = "text-fluorescent underline decoration-accent decoration-2 underline-offset-8";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-carpet/60 bg-void/95 backdrop-blur-sm">
      <div className="tube h-1 w-full" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="font-display text-xl font-bold text-void-foreground sm:text-2xl">
          לימינל לנד
        </Link>
        <nav aria-label="ניווט ראשי" className="flex items-center gap-1">
          <Link
            to="/"
            className={linkClass}
            activeProps={{ className: activeClass }}
            activeOptions={{ exact: true }}
          >
            ראשי
          </Link>
          <Link to="/blog/" className={linkClass} activeProps={{ className: activeClass }}>
            בלוג
          </Link>
          <Link to="/about/" className={linkClass} activeProps={{ className: activeClass }}>
            אודות
          </Link>
        </nav>
      </div>
    </header>
  );
}
