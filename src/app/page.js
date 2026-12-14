"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LETTERS = ["A", "B", "C", "D"];

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Shuffle the question order, and the options inside each question.
// Options are plain text: the browser does NOT know which one is correct.
function buildDeck(questions) {
  return shuffle(questions).map((q) => ({ ...q, options: shuffle(q.options) }));
}

function pad(n) {
  return String(n).padStart(2, "0");
}

function loadBest() {
  try {
    return JSON.parse(localStorage.getItem("quiz-best") || "{}");
  } catch {
    return {};
  }
}

function saveBest(best) {
  try {
    localStorage.setItem("quiz-best", JSON.stringify(best));
  } catch {}
}

export default function Home() {
  const [categories, setCategories] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0); // bump this to load again
  const [best, setBest] = useState({});
  const [category, setCategory] = useState(null);
  const [screen, setScreen] = useState("start"); // start | quiz | result
  const [deck, setDeck] = useState([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answers, setAnswers] = useState([]); // one result from /api/check per answered question
  const [checkError, setCheckError] = useState(false);
  const [newBest, setNewBest] = useState(false);

  // Load the questions from our API route, then the saved best scores.
  // Runs again when "Try again" is pressed.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/questions")
      .then((res) => {
        if (!res.ok) throw new Error(`API returned ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setCategories(data.categories);
        setBest(loadBest()); // saved best scores from this browser
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Failed to load questions:", err);
        setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [loadAttempt]);

  const q = deck[index];
  const result = answers[index]; // the server's answer for the current question, once checked
  const score = answers.filter((a) => a.correct).length;
  const isLast = index === deck.length - 1;

  function retryLoad() {
    setLoadError(false);
    setCategories(null);
    setLoadAttempt((n) => n + 1);
  }

  function start(cat) {
    setCategory(cat);
    setDeck(buildDeck(cat.questions));
    setIndex(0);
    setPicked(null);
    setAnswers([]);
    setCheckError(false);
    setNewBest(false);
    setScreen("quiz");
  }

  // Send the chosen answer to the server, which says if it is correct
  async function choose(i) {
    if (picked !== null) return;
    setPicked(i);
    setCheckError(false);

    try {
      const res = await fetch("/api/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ categoryId: category.id, questionId: q.id, answer: q.options[i] }),
      });
      if (!res.ok) throw new Error(`Check returned ${res.status}`);
      const data = await res.json();
      setAnswers((prev) => [
        ...prev,
        { picked: i, correct: data.correct, correctAnswer: data.correctAnswer, explanation: data.explanation },
      ]);
    } catch (err) {
      console.error("Failed to check answer:", err);
      setPicked(null); // let the player choose again
      setCheckError(true);
    }
  }

  function next() {
    if (!result) return;
    if (isLast) {
      const previous = best[category.id];
      if (previous === undefined || score > previous) {
        const updated = { ...best, [category.id]: score };
        setBest(updated);
        saveBest(updated);
        setNewBest(previous !== undefined);
      }
      setScreen("result");
    } else {
      setIndex(index + 1);
      setPicked(null);
    }
  }

  // Keyboard controls.
  // No dependency array on purpose: the listener is re-added after every
  // render, so it always sees the latest screen, question and answer.
  useEffect(() => {
    function onKey(e) {
      if (e.target.tagName === "BUTTON" && e.key === "Enter") return;

      if (screen === "start" && categories) {
        const i = Number(e.key) - 1;
        if (i >= 0 && i < categories.length) start(categories[i]);
      }

      if (screen === "quiz") {
        const byNumber = ["1", "2", "3", "4"].indexOf(e.key);
        const byLetter = ["a", "b", "c", "d"].indexOf(e.key.toLowerCase());
        const choice = byNumber !== -1 ? byNumber : byLetter;
        if (choice !== -1 && picked === null) choose(choice);
        else if (e.key === "Enter" && result) next();
      }

      if (screen === "result" && e.key === "Enter") start(category);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function optionStyle(option, i) {
    if (picked === null)
      return "border-line bg-panel hover:border-muted hover:bg-panel-hover active:scale-[0.99] cursor-pointer";
    if (!result) return i === picked ? "border-gold/60 bg-panel animate-pulse" : "border-line bg-panel opacity-60";
    if (option === result.correctAnswer) return "border-good/60 bg-good/10";
    if (i === picked) return "border-bad/60 bg-bad/10";
    return "border-line bg-panel opacity-40";
  }

  function badgeStyle(option, i) {
    if (picked === null)
      return "border-line text-muted group-hover:border-muted group-hover:text-fg";
    if (!result) return i === picked ? "border-gold text-gold" : "border-line text-muted";
    if (option === result.correctAnswer) return "border-good bg-good text-ink";
    if (i === picked) return "border-bad bg-bad text-ink";
    return "border-line text-muted";
  }

  function resultMessage() {
    const pct = score / deck.length;
    if (pct === 1) return "Perfect score. You really know this topic.";
    if (pct >= 0.8) return "Great work. Only a couple slipped past you.";
    if (pct >= 0.5) return "Not bad. A quick look at the review below will lock it in.";
    return "Worth another round. Go through the review below first.";
  }

  const primaryBtn =
    "group inline-flex items-center gap-3 bg-gold text-ink font-medium px-6 py-3.5 rounded-full hover:bg-fg transition-colors duration-300";

  return (
    <main className="min-h-screen flex flex-col">
      <header className="w-full max-w-2xl mx-auto px-6 pt-8 flex items-center justify-between text-sm">
        <span className="font-mono tracking-tight text-muted">
          tech<span className="text-gold">.</span>quiz
        </span>
        {screen === "quiz" ? (
          <span className="font-mono text-muted">
            {category.name.toLowerCase()} · score <span className="text-fg">{score}</span>
          </span>
        ) : (
          <Link href="/about" className="font-mono text-muted hover:text-gold transition-colors">
            about
          </Link>
        )}
      </header>

      <section className="flex-1 w-full max-w-2xl mx-auto px-6 py-12 flex flex-col justify-center">
        {/* START */}
        {screen === "start" && (
          <div key="start" className="animate-enter">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-5">Tech Quiz</p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] mb-5">
              How well do you know computers?
            </h1>
            <p className="text-muted text-lg leading-relaxed mb-10 max-w-lg">
              Pick a category to begin. The questions and choices are shuffled every time you play.
            </p>

            {loadError && (
              <div className="flex flex-wrap items-center gap-4">
                <p className="text-bad">Could not load the questions.</p>
                <button
                  onClick={retryLoad}
                  className="px-5 py-2.5 rounded-full border border-line text-fg hover:border-gold hover:text-gold transition-colors duration-300"
                >
                  Try again
                </button>
              </div>
            )}
            {!categories && !loadError && (
              <p className="font-mono text-sm text-muted">Loading questions...</p>
            )}

            {categories && (
              <div className="flex flex-col gap-3">
                {categories.map((cat, i) => (
                  <button
                    key={cat.id}
                    onClick={() => start(cat)}
                    className="group flex items-center gap-4 w-full text-left rounded-xl border border-line bg-panel px-5 py-4 hover:border-gold/60 hover:bg-panel-hover active:scale-[0.99] transition-all duration-300"
                  >
                    <span className="shrink-0 grid place-items-center w-8 h-8 rounded-lg border border-line font-mono text-xs text-muted group-hover:border-gold group-hover:text-gold transition-colors duration-300">
                      {i + 1}
                    </span>
                    <span className="flex-1">
                      <span className="block font-medium">{cat.name}</span>
                      <span className="block text-sm text-muted">{cat.description}</span>
                    </span>
                    <span className="shrink-0 text-right font-mono text-xs text-muted">
                      <span className="block">{cat.questions.length} questions</span>
                      {best[cat.id] !== undefined && (
                        <span className="block text-gold">
                          best {best[cat.id]}/{cat.questions.length}
                        </span>
                      )}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* QUIZ */}
        {screen === "quiz" && q && (
          <div>
            <div className="flex gap-1.5 mb-12">
              {deck.map((_, i) => {
                let color = "bg-line";
                if (i < answers.length) color = answers[i].correct ? "bg-good" : "bg-bad";
                else if (i === index) color = "bg-fg";
                return (
                  <div key={i} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${color}`} />
                );
              })}
            </div>

            <div key={index} className="animate-enter">
              <p className="font-mono text-sm text-muted mb-4">
                <span className="text-gold">{pad(index + 1)}</span> / {pad(deck.length)}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug mb-8">
                {q.question}
              </h2>

              <div className="flex flex-col gap-3">
                {q.options.map((option, i) => (
                  <button
                    key={option}
                    onClick={() => choose(i)}
                    disabled={picked !== null}
                    className={`group flex items-center gap-4 w-full text-left rounded-xl border px-4 py-4 transition-all duration-300 ${optionStyle(option, i)}`}
                  >
                    <span className={`shrink-0 grid place-items-center w-8 h-8 rounded-lg border font-mono text-xs transition-colors duration-300 ${badgeStyle(option, i)}`}>
                      {LETTERS[i]}
                    </span>
                    <span className="leading-snug">{option}</span>
                  </button>
                ))}
              </div>

              {picked !== null && !result && (
                <p className="mt-8 font-mono text-sm text-muted">Checking...</p>
              )}

              {checkError && (
                <p className="mt-8 text-bad">Could not check your answer. Pick again.</p>
              )}

              {result && (
                <div className="animate-enter mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div aria-live="polite">
                    <p className={`font-medium mb-1 ${result.correct ? "text-good" : "text-bad"}`}>
                      {result.correct ? "Correct" : "Not quite"}
                    </p>
                    <p className="text-muted text-sm leading-relaxed max-w-md">{result.explanation}</p>
                  </div>
                  <button
                    onClick={next}
                    className="group shrink-0 inline-flex items-center gap-2 bg-fg text-ink font-medium px-5 py-3 rounded-full hover:bg-gold transition-colors duration-300"
                  >
                    {isLast ? "See results" : "Next"}
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* RESULT */}
        {screen === "result" && (
          <div key="result" className="animate-enter">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-5">
              {category.name} · Results
            </p>
            <div className="flex items-baseline gap-3 mb-3">
              <span className="text-7xl sm:text-8xl font-semibold tracking-tighter">{score}</span>
              <span className="text-2xl text-muted font-mono">/ {deck.length}</span>
              {newBest && (
                <span className="ml-2 self-center font-mono text-xs uppercase tracking-widest text-ink bg-gold px-2.5 py-1 rounded-full">
                  New best
                </span>
              )}
            </div>
            <p className="text-lg text-muted mb-2">{resultMessage()}</p>
            <p className="font-mono text-sm text-muted mb-12">
              Best score: <span className="text-gold">{best[category.id]}/{deck.length}</span>
            </p>

            <div className="border-t border-line mb-12">
              {deck.map((item, i) => {
                const a = answers[i];
                return (
                  <div
                    key={i}
                    className="animate-enter flex gap-4 py-4 border-b border-line"
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    <span className={`font-mono text-xs pt-0.5 ${a.correct ? "text-good" : "text-bad"}`}>
                      {pad(i + 1)}
                    </span>
                    <div className="text-sm leading-relaxed">
                      <p className="mb-1">{item.question}</p>
                      {a.correct ? (
                        <p className="text-muted">{a.correctAnswer}</p>
                      ) : (
                        <>
                          <p className="text-bad/80 line-through decoration-bad/40">{item.options[a.picked]}</p>
                          <p className="text-good">{a.correctAnswer}</p>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button onClick={() => start(category)} className={primaryBtn}>
                Try again
                <span className="transition-transform duration-300 group-hover:-rotate-180">↻</span>
              </button>
              <button
                onClick={() => setScreen("start")}
                className="px-6 py-3.5 rounded-full border border-line text-fg hover:border-muted transition-colors duration-300"
              >
                Change category
              </button>
            </div>
          </div>
        )}
      </section>

      <footer className="hidden sm:block w-full max-w-2xl mx-auto px-6 pb-8 font-mono text-xs text-muted">
        {screen === "start" && `press 1–${categories ? categories.length : 5} to pick a category`}
        {screen === "quiz" && "press 1–4 to answer · enter to continue"}
        {screen === "result" && "press enter to play again"}
      </footer>
    </main>
  );
}
