import Link from "next/link";

export const metadata = {
  title: "About · Hardware Quiz",
  description: "About the Tech Quiz project and the team that built it.",
};

// TODO: put your real group members here
const members = [
  { name: "Kryz", role: "Developer" },
  { name: "Vincent", role: "Questions" },
  { name: "Hero", role: "Design" },
];

const features = [
  "5 categories with 10 questions each",
  "Questions and choices are shuffled every game",
  "Answers are checked on the server, so they can't be seen in the browser",
  "Instant feedback with an explanation for every question",
  "Best score per category saved in your browser",
  "Keyboard controls: 1–4 or A–D to answer, Enter to continue",
];

const tech = [
  { name: "Next.js (App Router)", use: "pages and routing" },
  { name: "Next.js Route Handlers", use: "GET /api/questions and POST /api/check" },
  { name: "React", use: "quiz screens and state" },
  { name: "Tailwind CSS", use: "styling" },
  { name: "Vercel", use: "hosting and deployment" },
];

export default function About() {
  return (
    <main className="min-h-screen flex flex-col">
      <header className="w-full max-w-2xl mx-auto px-6 pt-8 flex items-center justify-between text-sm">
        <Link href="/" className="font-mono tracking-tight text-muted hover:text-fg transition-colors">
          tech<span className="text-gold">.</span>quiz
        </Link>
        <Link href="/" className="font-mono text-muted hover:text-gold transition-colors">
          ← play
        </Link>
      </header>

      <section className="flex-1 w-full max-w-2xl mx-auto px-6 py-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-5">About</p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] mb-5">
          A quiz about the computer you&apos;re using.
        </h1>
        <p className="text-muted text-lg leading-relaxed mb-12 max-w-lg">
          Tech Quiz tests what you know about computer hardware, devices, ports, software and
          networking. It was built as our final project.
        </p>

        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-4">Features</h2>
        <ul className="border-t border-line mb-12">
          {features.map((f) => (
            <li key={f} className="py-3 border-b border-line text-sm leading-relaxed">
              {f}
            </li>
          ))}
        </ul>

        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-4">Built with</h2>
        <ul className="border-t border-line mb-12">
          {tech.map((t) => (
            <li key={t.name} className="flex justify-between gap-4 py-3 border-b border-line text-sm">
              <span>{t.name}</span>
              <span className="text-muted text-right">{t.use}</span>
            </li>
          ))}
        </ul>

        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-4">Group members</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {members.map((m) => (
            <div key={m.name} className="rounded-xl border border-line bg-panel px-5 py-4">
              <p className="font-medium">{m.name}</p>
              <p className="text-sm text-muted">{m.role}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
