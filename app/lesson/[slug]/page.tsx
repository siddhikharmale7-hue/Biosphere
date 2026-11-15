"use client";

import React, { useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import confetti from "canvas-confetti";
import {
  Clock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ChevronLeft,
  BookOpen,
  FlaskConical,
  Briefcase,
  Layers,
  Award,
  Zap
} from "lucide-react";
import { LocalStorageManager } from "@/lib/storage";
import { useAuth } from "@/lib/auth-context";
import { INITIAL_LESSONS, INITIAL_QUIZZES } from "@/lib/seed-data";
import Microorganism3D from "@/components/visualizations/Microorganism3D";
import HumanAnatomy3D from "@/components/visualizations/HumanAnatomy3D";
import DrugPipeline3D from "@/components/visualizations/DrugPipeline3D";
import PCRLabSimulation from "@/components/simulations/PCRLabSimulation";
import ClinicalTrialSimulator from "@/components/simulations/ClinicalTrialSimulator";
import BusinessSimulator from "@/components/simulations/BusinessSimulator";
import QuizWidget from "@/components/learning/QuizWidget";

export default function LessonDetailPage({ params }: { params: { slug: string } }) {
  const { user, awardXP } = useAuth();
  const lesson = INITIAL_LESSONS.find((l) => l.slug === params.slug);

  if (!lesson) {
    notFound();
  }

  const [isCompleted, setIsCompleted] = useState<boolean>(() => {
    const progress = LocalStorageManager.getProgress(user.id);
    const existing = progress.find((p) => p.lessonId === lesson.id);
    return existing?.status === "completed";
  });

  const quiz = lesson.quizId ? INITIAL_QUIZZES.find((q) => q.id === lesson.quizId) : undefined;

  // Find next lesson
  const currentIndex = INITIAL_LESSONS.findIndex((l) => l.id === lesson.id);
  const nextLesson = currentIndex >= 0 && currentIndex < INITIAL_LESSONS.length - 1
    ? INITIAL_LESSONS[currentIndex + 1]
    : undefined;

  const handleMarkCompleted = () => {
    if (!isCompleted) {
      LocalStorageManager.saveLessonProgress(lesson.id, lesson.moduleId, 100, true);
      setIsCompleted(true);
      awardXP(100);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
      });
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-16">
      {/* Navigation Breadcrumb */}
      <div className="flex items-center justify-between">
        <Link
          href={`/${lesson.moduleSlug}`}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate hover:text-softwhite transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to {lesson.moduleSlug.toUpperCase()}
        </Link>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {lesson.estimatedMinutes} min read
          </span>
          <button
            onClick={handleMarkCompleted}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-heading font-semibold transition-all ${
              isCompleted
                ? "bg-mint/20 text-mint border border-mint/30"
                : "bg-deep border border-deep-border text-softwhite hover:border-mint"
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? "Completed (+100 XP)" : "Mark as Complete"}
          </button>
        </div>
      </div>

      {/* Lesson Title Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-biocyan/10 text-biocyan border border-biocyan/30 uppercase">
            {lesson.moduleSlug}
          </span>
          <span className="text-xs font-mono text-slate capitalize">
            {lesson.lessonType.replace("_", " ")} Format
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-heading font-black text-softwhite">
          {lesson.title}
        </h1>
        <p className="text-sm text-slate-light leading-relaxed">
          {lesson.summary}
        </p>

        {/* Key Takeaways Pills */}
        <div className="p-4 rounded-xl bg-deep/50 border border-deep-border space-y-2 mt-4">
          <span className="text-xs font-mono font-semibold text-biocyan uppercase tracking-wider block">
            Core Learning Takeaways
          </span>
          <ul className="space-y-1.5 text-xs text-slate-light">
            {lesson.keyTakeaways.map((point, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-mint mt-1.5 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Dynamic Interactive Experience (If applicable) */}
      {lesson.interactiveConfig && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-heading font-bold text-softwhite flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-biocyan" />
              Integrated Laboratory Simulation
            </h2>
            <span className="text-xs font-mono text-slate">Interactive Sandbox</span>
          </div>

          {lesson.interactiveConfig.type === "3d_bacteria" && <Microorganism3D />}
          {lesson.interactiveConfig.type === "3d_heart" && <HumanAnatomy3D />}
          {lesson.interactiveConfig.type === "3d_lungs" && <HumanAnatomy3D />}
          {lesson.interactiveConfig.type === "drug_timeline" && <DrugPipeline3D />}
          {lesson.interactiveConfig.type === "pcr_lab" && <PCRLabSimulation />}
          {lesson.interactiveConfig.type === "trial_simulator" && <ClinicalTrialSimulator />}
          {lesson.interactiveConfig.type === "business_sim" && <BusinessSimulator />}
        </div>
      )}

      {/* Structured Instructional Content */}
      <article className="prose prose-invert max-w-none text-xs sm:text-sm text-slate-light leading-relaxed space-y-4 pt-4 border-t border-deep-border">
        {lesson.content.split("\n\n").map((para, idx) => {
          if (para.startsWith("### ")) {
            return (
              <h3 key={idx} className="text-lg font-heading font-bold text-softwhite pt-4">
                {para.replace("### ", "")}
              </h3>
            );
          }
          if (para.startsWith("#### ")) {
            return (
              <h4 key={idx} className="text-base font-heading font-semibold text-biocyan pt-2">
                {para.replace("#### ", "")}
              </h4>
            );
          }
          return (
            <p key={idx} className="text-slate-light leading-relaxed">
              {para}
            </p>
          );
        })}
      </article>

      {/* Side-by-Side Science & Business Callouts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
        {lesson.scienceNote && (
          <div className="p-4 rounded-xl bg-deep/60 border border-biocyan/30 space-y-1.5 shadow-glow">
            <span className="text-xs font-mono font-semibold text-biocyan flex items-center gap-1.5">
              <FlaskConical className="w-3.5 h-3.5" /> Scientific Deep Dive
            </span>
            <p className="text-xs text-softwhite leading-relaxed">
              {lesson.scienceNote}
            </p>
          </div>
        )}

        {lesson.businessConnection && (
          <div className="p-4 rounded-xl bg-deep/60 border border-neural/30 space-y-1.5 shadow-glow-violet">
            <span className="text-xs font-mono font-semibold text-neural flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" /> Healthcare Business Connection
            </span>
            <p className="text-xs text-softwhite leading-relaxed">
              {lesson.businessConnection}
            </p>
          </div>
        )}
      </div>

      {/* Interactive Quiz Assessment */}
      {quiz && (
        <div className="pt-6">
          <QuizWidget quiz={quiz} onPassed={handleMarkCompleted} />
        </div>
      )}

      {/* Bottom Completion & Next Lesson Navigator */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-6 rounded-2xl bg-deep/60 border border-deep-border gap-4 mt-8">
        <div>
          <span className="text-xs font-mono text-slate block">Current Status</span>
          <span className={`text-sm font-heading font-bold ${isCompleted ? "text-mint" : "text-gold"}`}>
            {isCompleted ? "✓ Lesson Mastered" : "In Progress"}
          </span>
        </div>

        {nextLesson && (
          <Link
            href={`/lesson/${nextLesson.slug}`}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-electric text-white font-heading font-semibold text-xs shadow-glow-blue hover:bg-electric-hover transition-all"
          >
            <span>Next: {nextLesson.title.split(":")[0]}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
