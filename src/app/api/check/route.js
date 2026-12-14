import { categories } from "../../../data/questions";

// POST /api/check
// Body: { "categoryId": "hardware", "questionId": 0, "answer": "Central Processing Unit" }
// Returns: { "correct": true, "correctAnswer": "...", "explanation": "..." }
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be JSON." }, { status: 400 });
  }

  const { categoryId, questionId, answer } = body ?? {};

  if (typeof categoryId !== "string" || !Number.isInteger(questionId) || typeof answer !== "string") {
    return Response.json(
      { error: "Send categoryId (text), questionId (whole number) and answer (text)." },
      { status: 400 }
    );
  }

  const category = categories.find((cat) => cat.id === categoryId);
  const question = category?.questions[questionId];

  if (!question) {
    return Response.json({ error: "Question not found." }, { status: 404 });
  }

  // In the data file, the first option is always the correct one.
  const correctAnswer = question.options[0];

  return Response.json({
    correct: answer === correctAnswer,
    correctAnswer,
    explanation: question.explanation,
  });
}
