"use client";

import { useState } from "react";

const questions = [
  {
    question: "What is the capital of the Philippines?",
    options: ["Cebu", "Manila", "Davao", "Quezon City"],
    answer: "Manila",
  },
  {
    question: "What is the largest planet in our solar system?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: "Jupiter",
  },
  {
    question: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlink Text Machine Language",
    ],
    answer: "HyperText Markup Language",
  },
  {
    question: "What is 5 x 6?",
    options: ["11", "30", "25", "36"],
    answer: "30",
  },
  {
    question: "Which company created Next.js?",
    options: ["Google", "Meta", "Vercel", "Microsoft"],
    answer: "Vercel",
  },
  {
    question: "Which language runs in the web browser?",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: "JavaScript",
  },
  {
    question: "What is the chemical formula of water?",
    options: ["CO2", "O2", "H2O", "NaCl"],
    answer: "H2O",
  },
  {
    question: "Who is the national hero of the Philippines?",
    options: ["Andres Bonifacio", "Jose Rizal", "Emilio Aguinaldo", "Apolinario Mabini"],
    answer: "Jose Rizal",
  },
  {
    question: "How many continents are there?",
    options: ["5", "6", "7", "8"],
    answer: "7",
  },
  {
    question: "Which React hook is used to store state?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: "useState",
  },
];

export default function Home() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[current];

  function handleSelect(option) {
    if (selected) return; // only one answer per question
    setSelected(option);
    if (option === q.answer) {
      setScore(score + 1);
    }
  }

  function handleNext() {
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  }

  function handleRestart() {
    setStarted(false);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  function getOptionStyle(option) {
    if (!selected) {
      return "border-gray-300 hover:bg-gray-100";
    }
    if (option === q.answer) {
      return "border-green-500 bg-green-100";
    }
    if (option === selected) {
      return "border-red-500 bg-red-100";
    }
    return "border-gray-200 opacity-50";
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white text-gray-800 rounded-xl shadow-md p-6">
        {/* START SCREEN */}
        {!started && (
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Quiz App</h1>
            <p className="text-gray-500 mb-6">
              Answer {questions.length} simple questions and see your score.
            </p>
            <button
              onClick={() => setStarted(true)}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              Start Quiz
            </button>
          </div>
        )}

        {/* QUESTION SCREEN */}
        {started && !finished && (
          <div>
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>
                Question {current + 1} of {questions.length}
              </span>
              <span>Score: {score}</span>
            </div>

            <div className="w-full bg-gray-200 h-2 rounded-full mb-6">
              <div
                className="bg-blue-600 h-2 rounded-full"
                style={{ width: `${((current + 1) / questions.length) * 100}%` }}
              />
            </div>

            <h2 className="text-xl font-semibold mb-4">{q.question}</h2>

            <div className="flex flex-col gap-3">
              {q.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleSelect(option)}
                  className={`text-left border-2 rounded-lg px-4 py-3 ${getOptionStyle(option)}`}
                >
                  {option}
                </button>
              ))}
            </div>

            {selected && (
              <div className="mt-6">
                <p
                  className={`mb-3 font-medium ${
                    selected === q.answer ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {selected === q.answer
                    ? "Correct!"
                    : `Wrong! The answer is ${q.answer}.`}
                </p>
                <button
                  onClick={handleNext}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
                >
                  {current + 1 < questions.length ? "Next Question" : "See Results"}
                </button>
              </div>
            )}
          </div>
        )}

        {/* RESULT SCREEN */}
        {finished && (
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Quiz Finished!</h1>
            <p className="text-gray-500 mb-4">Your score:</p>
            <p className="text-5xl font-bold text-blue-600 mb-4">
              {score} / {questions.length}
            </p>
            <p className="mb-6">
              {score === questions.length
                ? "Perfect score!"
                : score >= questions.length / 2
                ? "Good job!"
                : "Keep practicing!"}
            </p>
            <button
              onClick={handleRestart}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </main>
  );
}