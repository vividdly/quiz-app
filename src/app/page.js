"use client";

import { useEffect, useState } from "react";

// The FIRST option in each list is the correct answer.
// Options are shuffled automatically when the quiz starts.
const QUESTIONS = [
  {
    question: "What does CPU stand for?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Core Processing Unit",
    ],
    explanation: "CPU stands for Central Processing Unit.",
  },
  {
    question: "What is the main function of a CPU?",
    options: [
      "Processes instructions and performs calculations",
      "Stores files permanently, even when turned off",
      "Displays images and video on the screen",
      "Supplies power to all the other components",
    ],
    explanation:
      "The CPU processes instructions and performs calculations. It acts as the brain of the computer.",
  },
  {
    question: "What does RAM stand for?",
    options: [
      "Random Access Memory",
      "Read Access Memory",
      "Rapid Action Memory",
      "Run Application Module",
    ],
    explanation: "RAM stands for Random Access Memory.",
  },
  {
    question: "What is the purpose of RAM?",
    options: [
      "Temporarily stores data and programs currently in use",
      "Permanently stores the operating system and files",
      "Renders graphics, images and visual effects",
      "Connects all the components of the computer",
    ],
    explanation:
      "RAM temporarily stores the data and programs the computer is currently using.",
  },
  {
    question: "What is ROM?",
    options: [
      "Read-Only Memory that keeps essential instructions even when off",
      "Random-Output Memory that clears when the computer shuts down",
      "Removable Optical Media used to install software",
      "Rapid Operation Memory used to speed up programs",
    ],
    explanation:
      "ROM is Read-Only Memory. It stores essential instructions that generally remain even when the computer is turned off.",
  },
  {
    question: "What does GPU stand for?",
    options: [
      "Graphics Processing Unit",
      "General Processing Unit",
      "Graphical Power Utility",
      "Global Processing Unit",
    ],
    explanation: "GPU stands for Graphics Processing Unit.",
  },
  {
    question: "What is the function of a GPU?",
    options: [
      "Processes graphics, images, videos and visual effects",
      "Stores data using spinning magnetic disks",
      "Manages the network and internet connection",
      "Holds data temporarily while programs run",
    ],
    explanation:
      "The GPU processes graphics, images, videos and visual effects.",
  },
  {
    question: "What is an SSD?",
    options: [
      "Solid State Drive, storage that uses flash memory",
      "Super Speed Disk, storage that uses spinning platters",
      "System Storage Device, a type of temporary memory",
      "Solid Software Driver, a program that controls storage",
    ],
    explanation:
      "An SSD is a Solid State Drive, a storage device that uses flash memory to store data.",
  },
  {
    question: "What is an HDD?",
    options: [
      "Hard Disk Drive, storage that uses spinning magnetic disks",
      "High Density Display, a type of computer monitor",
      "Hard Data Device, storage that uses flash memory",
      "Hybrid Digital Drive, a type of optical disc reader",
    ],
    explanation:
      "An HDD is a Hard Disk Drive, a storage device that uses spinning magnetic disks to store data.",
  },
  {
    question: "What is the motherboard?",
    options: [
      "The main circuit board that connects all the components",
      "The chip that processes every instruction",
      "The card that handles graphics output",
      "The unit that converts power from the wall outlet",
    ],
    explanation:
      "The motherboard is the main circuit board. It connects the computer's components and lets them communicate.",
  },
];

const LETTERS = ["A", "B", "C", "D"];

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildDeck() {
  return QUESTIONS.map((q) => ({
    ...q,
    options: shuffle(
      q.options.map((text, i) => ({ text, correct: i === 0 }))
    ),
  }));
}

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function Home() {
  const [screen, setScreen] = useState("start"); // start | quiz | result
  const [deck, setDeck] = useState([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answers, setAnswers] = useState([]);

  const q = deck[index];
  const score = answers.filter((a) => a.correct).length;
  const isCorrect = picked !== null && q && q.options[picked].correct;
  const isLast = index === deck.length - 1;

  function start() {
    setDeck(buildDeck());
    setIndex(0);
    setPicked(null);
    setAnswers([]);
    setScreen("quiz");
  }

  function choose(i) {
    if (picked !== null) return;
    setPicked(i);
    setAnswers((prev) => [...prev, { picked: i, correct: q.options[i].correct }]);
  }

  function next() {
    if (picked === null) return;
    if (isLast) {
      setScreen("result");
    } else {
      setIndex(index + 1);
      setPicked(null);
    }
  }

  // Keyboard: 1-4 or A-D to answer, Enter to continue
  useEffect(() => {
    function onKey(e) {
      if (e.target.tagName === "BUTTON" && e.key === "Enter") return;

      if (screen === "start" && e.key === "Enter") start();

      if (screen === "quiz") {
        const byNumber = ["1", "2", "3", "4"].indexOf(e.key);
        const byLetter = ["a", "b", "c", "d"].indexOf(e.key.toLowerCase());
        const choice = byNumber !== -1 ? byNumber : byLetter;
        if (choice !== -1 && picked === null) choose(choice);
        else if (e.key === "Enter" && picked !== null) next();
      }

      if (screen === "result" && e.key === "Enter") start();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function optionStyle(option, i) {
    if (picked === null)
      return "border-line bg-panel hover:border-muted hover:bg-panel-hover active:scale-[0.99] cursor-pointer";
    if (option.correct) return "border-good/60 bg-good/10";
    if (i === picked) return "border-bad/60 bg-bad/10";
    return "border-line bg-panel opacity-40";
  }

  function badgeStyle(option, i) {
    if (picked === null)
      return "border-line text-muted group-hover:border-muted group-hover:text-fg";
    if (option.correct) return "border-good bg-good text-ink";
    if (i === picked) return "border-bad bg-bad text-ink";
    return "border-line text-muted";
  }

  function resultMessage() {
    if (score === deck.length) return "Perfect score. You really know your hardware.";
    if (score >= 8) return "Great work. Only a couple slipped past you.";
    if (score >= 5) return "Not bad. A quick look at the review below will lock it in.";
    return "Worth another round. Go through the review below first.";
  }

  return (
    <main className="min-h-screen flex flex-col">
      {/* Top bar */}
      <header className="w-full max-w-2xl mx-auto px-6 pt-8 flex items-center justify-between text-sm">
        <span className="font-mono tracking-tight text-muted">
          hardware<span className="text-gold">.</span>quiz
        </span>
        {screen === "quiz" && (
          <span className="font-mono text-muted">
            score <span className="text-fg">{score}</span>
          </span>
        )}
      </header>

      <section className="flex-1 w-full max-w-2xl mx-auto px-6 py-12 flex flex-col justify-center">
        {/* START */}
        {screen === "start" && (
          <div key="start" className="animate-enter">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-5">
              Computer Hardware
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] mb-5">
              How well do you know what is inside your computer?
            </h1>
            <p className="text-muted text-lg leading-relaxed mb-10 max-w-lg">
              Ten questions on the parts that make a computer work, from the
              CPU to the motherboard.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                onClick={start}
                className="group inline-flex items-center gap-3 bg-gold text-ink font-medium px-6 py-3.5 rounded-full hover:bg-fg transition-colors duration-300"
              >
                Start quiz
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
              <span className="font-mono text-xs text-muted">
                10 questions · about 3 min
              </span>
            </div>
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
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full transition-colors duration-500 ${color}`}
                  />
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
                    key={option.text}
                    onClick={() => choose(i)}
                    disabled={picked !== null}
                    className={`group flex items-center gap-4 w-full text-left rounded-xl border px-4 py-4 transition-all duration-300 ${optionStyle(option, i)}`}
                  >
                    <span
                      className={`shrink-0 grid place-items-center w-8 h-8 rounded-lg border font-mono text-xs transition-colors duration-300 ${badgeStyle(option, i)}`}
                    >
                      {LETTERS[i]}
                    </span>
                    <span className="leading-snug">{option.text}</span>
                  </button>
                ))}
              </div>

              {picked !== null && (
                <div className="animate-enter mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div>
                    <p className={`font-medium mb-1 ${isCorrect ? "text-good" : "text-bad"}`}>
                      {isCorrect ? "Correct" : "Not quite"}
                    </p>
                    <p className="text-muted text-sm leading-relaxed max-w-md">
                      {q.explanation}
                    </p>
                  </div>
                  <button
                    onClick={next}
                    className="group shrink-0 inline-flex items-center gap-2 bg-fg text-ink font-medium px-5 py-3 rounded-full hover:bg-gold transition-colors duration-300"
                  >
                    {isLast ? "See results" : "Next"}
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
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
              Results
            </p>
            <div className="flex items-baseline gap-3 mb-3">
              <span className="text-7xl sm:text-8xl font-semibold tracking-tighter">
                {score}
              </span>
              <span className="text-2xl text-muted font-mono">/ {deck.length}</span>
            </div>
            <p className="text-lg text-muted mb-12">{resultMessage()}</p>

            <div className="border-t border-line mb-12">
              {deck.map((item, i) => {
                const a = answers[i];
                const right = item.options.find((o) => o.correct);
                return (
                  <div
                    key={i}
                    className="animate-enter flex gap-4 py-4 border-b border-line"
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    <span
                      className={`font-mono text-xs pt-0.5 ${a.correct ? "text-good" : "text-bad"}`}
                    >
                      {pad(i + 1)}
                    </span>
                    <div className="text-sm leading-relaxed">
                      <p className="mb-1">{item.question}</p>
                      {a.correct ? (
                        <p className="text-muted">{right.text}</p>
                      ) : (
                        <>
                          <p className="text-bad/80 line-through decoration-bad/40">
                            {item.options[a.picked].text}
                          </p>
                          <p className="text-good">{right.text}</p>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={start}
              className="group inline-flex items-center gap-3 bg-gold text-ink font-medium px-6 py-3.5 rounded-full hover:bg-fg transition-colors duration-300"
            >
              Try again
              <span className="transition-transform duration-300 group-hover:-rotate-180">
                ↻
              </span>
            </button>
          </div>
        )}
      </section>

      {/* Keyboard hint */}
      <footer className="hidden sm:block w-full max-w-2xl mx-auto px-6 pb-8 font-mono text-xs text-muted">
        {screen === "quiz"
          ? "press 1–4 to answer · enter to continue"
          : "press enter to start"}
      </footer>
    </main>
  );
}