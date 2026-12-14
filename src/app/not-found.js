import Link from "next/link";

// Shown for any page that doesn't exist, like /hello
export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col justify-center w-full max-w-2xl mx-auto px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-5">Error 404</p>
      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] mb-5">
        This page doesn&apos;t exist.
      </h1>
      <p className="text-muted text-lg leading-relaxed mb-10 max-w-lg">
        Maybe the link is wrong, or the page was moved.
      </p>
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-3 bg-gold text-ink font-medium px-6 py-3.5 rounded-full hover:bg-fg transition-colors duration-300"
        >
          ← Back to the quiz
        </Link>
      </div>
    </main>
  );
}
