import { NextRequest, NextResponse } from "next/server";
import { INITIAL_QUIZZES } from "@/lib/seed-data";

export async function POST(req: NextRequest) {
  try {
    const { quizId, answers, userId } = await req.json();

    const quiz = INITIAL_QUIZZES.find((q) => q.id === quizId);
    if (!quiz) {
      return NextResponse.json({ error: "Quiz not found" }, { status: 404 });
    }

    let correctCount = 0;
    quiz.questions.forEach((q, idx) => {
      if (answers && answers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });

    const score = Math.round((correctCount / quiz.questions.length) * 100);
    const passed = score >= quiz.passingScore;

    return NextResponse.json({
      quizId,
      score,
      passed,
      passingScore: quiz.passingScore,
      xpAwarded: passed ? quiz.xpReward : 0,
      totalQuestions: quiz.questions.length,
    });
  } catch (error) {
    return NextResponse.json({ error: "Evaluation failed" }, { status: 500 });
  }
}
