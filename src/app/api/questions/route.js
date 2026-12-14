import { connection } from "next/server";
import { categories } from "../../../data/questions";

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// GET /api/questions
// Sends the questions WITHOUT the correct answers or explanations.
// The browser asks /api/check to find out if an answer is right.
export async function GET() {
  // Run on every request (not once at build time) so the options are reshuffled each time.
  await connection();

  const publicCategories = categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    description: cat.description,
    questions: cat.questions.map((q, index) => ({
      id: index,
      question: q.question,
      options: shuffle(q.options),
    })),
  }));

  return Response.json({ categories: publicCategories });
}