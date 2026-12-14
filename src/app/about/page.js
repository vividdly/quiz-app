import Link from "next/link";

export const metadata = { title: "About | Tech Quiz" };

const MEMBERS = ["Kryz", "Vincent", "Hero"];

export default function About() {
  return (
    <main className="min-h-screen flex flex-col">
      <header className="w-full max-w-2xl mx-auto px-6 pt-8 flex items-center justify-between text-sm">
        <Link href="/" className="font-mono tracking-tight text-muted hover:text-fg transition-colors">
          tech<span className="text-gold">.</span>quiz
        </Link>
        <Link href="/" className="font-mono text-muted hover:text-gold transition-colors">
          ← back to quiz
        </Link>
      </header>

      <section className="animate-enter flex-1 w-full max-w-2xl mx-auto px-6 py-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-5">About</p>
        <h1 className="text-4xl font-semibold tracking-tight leading-tight mb-5">
          A quiz app built with Next.js
        </h1>
        <p className="text-muted text-lg leading-relaxed mb-12">
          Tech Quiz tests what you know about computer hardware, software and
          networking. It was made as our final project and is deployed on Vercel.
        </p>

        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-4">Group members</h2>
        <ul className="border-t border-line mb-12">
          {MEMBERS.map((name) => (
            <li key={name} className="py-3 border-b border-line">{name}</li>
          ))}
        </ul>

        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-4">Built with</h2>
        <ul className="border-t border-line mb-12">
          <li className="py-3 border-b border-line">Next.js: pages, routing and an API route</li>
          <li className="py-3 border-b border-line">React: useState and useEffect</li>
          <li className="py-3 border-b border-line">Tailwind CSS: styling</li>
          <li className="py-3 border-b border-line">GitHub and Vercel: code hosting and deployment</li>
        </ul>

        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-4">Features</h2>
        <ul className="border-t border-line">
          <li className="py-3 border-b border-line">Three categories: Hardware, Software, Networking</li>
          <li className="py-3 border-b border-line">Questions and choices shuffled every round</li>
          <li className="py-3 border-b border-line">Instant feedback with explanations</li>
          <li className="py-3 border-b border-line">Best score saved per category</li>
          <li className="py-3 border-b border-line">Keyboard controls and mobile support</li>
        </ul>
      </section>
    </main>
  );
}