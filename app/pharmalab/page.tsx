"use client";

import React from "react";
import Link from "next/link";
import { FlaskConical, Sparkles, Clock, ArrowRight } from "lucide-react";
import DrugPipeline3D from "@/components/visualizations/DrugPipeline3D";
import { INITIAL_LESSONS } from "@/lib/seed-data";

export default function PharmaLabPage() {
  const lessons = INITIAL_LESSONS.filter((l) => l.moduleSlug === "pharmalab");

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Hero */}
      <div className="rounded-3xl bg-gradient-to-r from-deep via-deep to-midnight border border-neural/30 p-8 shadow-glow-violet">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neural/10 border border-neural/30 text-neural text-xs font-mono">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>Module 03 • Pharmaceutical Sciences</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading font-black text-softwhite">
            PharmaLab: Drug Discovery & Translation
          </h1>
          <p className="text-sm text-slate-light leading-relaxed">
            Trace the 12-year journey of a molecular entity. Master target validation, high-throughput screening, ADME pharmacokinetics, dosage formulations, clinical trial phases, and FDA regulatory approval economics.
          </p>
        </div>
      </div>

      {/* Signature 7-Stage Pipeline Visualizer */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-heading font-bold text-softwhite flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-neural" />
            Interactive 7-Stage Drug Pipeline Journey
          </h2>
          <span className="text-xs font-mono text-slate">Click stages to inspect economics & assays</span>
        </div>
        <DrugPipeline3D />
      </div>

      {/* Lessons */}
      <div className="space-y-4 pt-4">
        <h2 className="text-xl font-heading font-bold text-softwhite">
          Pharmaceutical Science Lessons ({lessons.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/lesson/${lesson.slug}`}
              className="p-5 rounded-2xl bg-deep/60 border border-deep-border hover:border-neural transition-all space-y-3 group"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-midnight text-neural border border-deep-border">
                  Lesson 0{lesson.displayOrder}
                </span>
                <span className="text-xs font-mono text-slate flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {lesson.estimatedMinutes} min
                </span>
              </div>

              <h4 className="text-sm font-heading font-bold text-softwhite group-hover:text-neural transition-colors">
                {lesson.title}
              </h4>
              <p className="text-xs text-slate-light line-clamp-2 leading-relaxed">
                {lesson.summary}
              </p>

              <div className="pt-2 flex items-center justify-between text-xs font-mono text-slate border-t border-deep-border/50">
                <span className="text-mint font-semibold capitalize">
                  {lesson.lessonType.replace("_", " ")}
                </span>
                <span className="text-neural group-hover:translate-x-1 transition-transform flex items-center gap-1 font-semibold">
                  Start Lesson <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
