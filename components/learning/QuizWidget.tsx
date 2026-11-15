"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { CheckCircle2, XCircle, Award, Sparkles, HelpCircle, ArrowRight, RotateCcw } from "lucide-react";
import { Quiz } from "@/types";
import { LocalStorageManager } from "@/lib/storage";
import { useAuth } from "@/lib/auth-context";

interface QuizWidgetProps {
  quiz: Quiz;
  onPassed?: () => void;
}

export default function QuizWidget({ quiz, onPassed }: QuizWidgetProps) {
  const { user, awardXP } = useAuth();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const currentQ = quiz.questions[currentQuestionIndex];

  const handleSelectOption = (optionIndex: number) => {
    if (submitted) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIndex]: optionIndex,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    quiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });

    const calculatedScore = Math.round((correctCount / quiz.questions.length) * 100);
    setScore(calculatedScore);
    setSubmitted(true);

    const passed = calculatedScore >= quiz.passingScore;
    if (passed) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
      awardXP(quiz.xpReward);
      if (onPassed) onPassed();
    }

    LocalStorageManager.saveQuizAttempt({
      userId: user.id,
      quizId: quiz.id,
      score: calculatedScore,
      totalQuestions: quiz.questions.length,
      passed,
      answers: Object.entries(selectedAnswers).reduce((acc, [k, v]) => ({ ...acc, [k]: v }), {}),
    });
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setCurrentQuestionIndex(0);
    setScore(0);
  };

  const isCurrentAnswered = selectedAnswers[currentQuestionIndex] !== undefined;
  const isAllAnswered = Object.keys(selectedAnswers).length === quiz.questions.length;

  return (
    <div className="rounded-2xl bg-deep/80 border border-deep-border p-6 shadow-card space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-4 border-b border-deep-border gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-gold/20 text-gold border border-gold/30">
              Interactive Assessment
            </span>
            <span className="text-xs font-mono text-slate">Passing threshold: {quiz.passingScore}%</span>
          </div>
          <h3 className="text-xl font-heading font-bold text-softwhite mt-1">
            {quiz.title}
          </h3>
          <p className="text-xs text-slate-light mt-0.5">{quiz.description}</p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-gold bg-gold/10 px-3 py-1.5 rounded-xl border border-gold/20">
          <Award className="w-4 h-4" />
          <span>Reward: +{quiz.xpReward} XP</span>
        </div>
      </div>

      {!submitted ? (
        <div className="space-y-5">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs font-mono text-slate">
            <span>
              Question {currentQuestionIndex + 1} of {quiz.questions.length}
            </span>
            <div className="flex gap-1">
              {quiz.questions.map((_, i) => (
                <div
                  key={i}
                  className={`w-6 h-1.5 rounded-full transition-all ${
                    currentQuestionIndex === i
                      ? "bg-biocyan"
                      : selectedAnswers[i] !== undefined
                      ? "bg-mint"
                      : "bg-midnight"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Question Text */}
          <div className="p-4 rounded-xl bg-midnight/80 border border-deep-border">
            <h4 className="text-sm font-heading font-semibold text-softwhite leading-relaxed">
              {currentQ.question}
            </h4>
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {currentQ.options.map((option, idx) => {
              const isSelected = selectedAnswers[currentQuestionIndex] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs font-mono transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-electric/20 border-electric text-softwhite shadow-glow-blue"
                      : "bg-midnight/60 border-deep-border text-slate hover:text-softwhite hover:bg-midnight"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-deep flex items-center justify-center font-bold text-slate">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                  </span>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-electric shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Nav Controls */}
          <div className="flex items-center justify-between pt-3 border-t border-deep-border">
            <button
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className="px-4 py-2 rounded-xl text-xs font-mono text-slate hover:text-softwhite disabled:opacity-30"
            >
              Previous
            </button>

            {currentQuestionIndex < quiz.questions.length - 1 ? (
              <button
                onClick={handleNext}
                disabled={!isCurrentAnswered}
                className="px-5 py-2.5 rounded-xl bg-electric text-white text-xs font-heading font-semibold disabled:opacity-40"
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={handleSubmitQuiz}
                disabled={!isAllAnswered}
                className="px-6 py-2.5 rounded-xl bg-mint text-midnight text-xs font-heading font-bold shadow-glow disabled:opacity-40"
              >
                Submit Assessment
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Results View */
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-midnight/90 border border-deep-border text-center space-y-3">
            <div className="inline-flex p-3 rounded-full bg-deep border border-deep-border">
              {score >= quiz.passingScore ? (
                <CheckCircle2 className="w-10 h-10 text-mint" />
              ) : (
                <XCircle className="w-10 h-10 text-red-400" />
              )}
            </div>

            <h4 className="text-xl font-heading font-bold text-softwhite">
              {score >= quiz.passingScore
                ? "Congratulations! Assessment Passed"
                : "Assessment Incomplete"}
            </h4>

            <div className="text-3xl font-heading font-black text-biocyan">
              {score}% Score
            </div>

            <p className="text-xs text-slate max-w-md mx-auto">
              {score >= quiz.passingScore
                ? `You have validated mastery of these concepts and earned +${quiz.xpReward} XP!`
                : `You scored below the ${quiz.passingScore}% threshold. Review the explanations below and try again.`}
            </p>

            {score < quiz.passingScore && (
              <button
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-deep border border-deep-border text-xs font-mono text-softwhite hover:border-slate mt-2"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
              </button>
            )}
          </div>

          {/* Detailed Explanations for Each Question */}
          <div className="space-y-4">
            <h5 className="font-heading font-bold text-softwhite text-sm">
              Question Analysis & Clinical Explanations
            </h5>

            {quiz.questions.map((q, idx) => {
              const isCorrect = selectedAnswers[idx] === q.correctAnswer;
              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-xl border space-y-2 text-xs ${
                    isCorrect
                      ? "bg-mint/5 border-mint/30"
                      : "bg-red-950/20 border-red-500/30"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono font-semibold">
                    <span className="text-softwhite">Question {idx + 1}</span>
                    <span className={isCorrect ? "text-mint" : "text-red-400"}>
                      {isCorrect ? "Correct" : "Incorrect"}
                    </span>
                  </div>
                  <p className="text-softwhite font-heading">{q.question}</p>
                  <p className="text-slate-light leading-relaxed">
                    <strong className="text-biocyan">Explanation: </strong>
                    {q.explanation}
                  </p>
                  {q.scientificContext && (
                    <p className="text-slate leading-relaxed border-t border-deep-border/50 pt-1.5">
                      <strong className="text-mint">Scientific Context: </strong>
                      {q.scientificContext}
                    </p>
                  )}
                  {q.businessImplication && (
                    <p className="text-slate leading-relaxed border-t border-deep-border/50 pt-1.5">
                      <strong className="text-neural">Healthcare Business Implication: </strong>
                      {q.businessImplication}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
