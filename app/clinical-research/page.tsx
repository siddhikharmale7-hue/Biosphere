"use client";

import React from "react";
import Link from "next/link";
import { FileSpreadsheet, Sparkles, Clock, ArrowRight } from "lucide-react";
import ClinicalTrialSimulator from "@/components/simulations/ClinicalTrialSimulator";
import { INITIAL_LESSONS } from "@/lib/seed-data";

export default function ClinicalResearchPage() {
  const lessons = INITIAL_LESSONS.filter((l) => l.moduleSlug === "clinical-research");

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Hero */}
      <div className="rounded-3xl bg-gradient-to-r from-deep via-deep to-midnight border border-gold/30 p-8 shadow-glow-gold">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Module 05 • Evidence-Based Medicine</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading font-black text-softwhite">
            Clinical Research Hub: Trials & Biostatistics
          </h1>
          <p className="text-sm text-slate-light leading-relaxed">
            Understand how life-saving medical discoveries are proven in humans. Design randomized double-blind clinical trials, configure inclusion/exclusion criteria, calculate statistical power, and interpret Kaplan-Meier survival hazard ratios.
          </p>
        </div>
      </div>

      {/* Signature Trial Simulator */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-heading font-bold text-softwhite flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-gold" />
            Randomized Controlled Trial (RCT) Protocol Sandbox
          </h2>
          <span className="text-xs font-mono text-slate">ICH-GCP Simulation</span>
        </div>
        <ClinicalTrialSimulator />
      </div>

      {/* Lessons */}
      <div className="space-y-4 pt-4">
        <h2 className="text-xl font-heading font-bold text-softwhite">
          Clinical Research Lessons ({lessons.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/lesson/${lesson.slug}`}
              className="p-5 rounded-2xl bg-deep/60 border border-deep-border hover:border-gold transition-all space-y-3 group"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-midnight text-gold border border-deep-border">
                  Lesson 0{lesson.displayOrder}
                </span>
                <span className="text-xs font-mono text-slate flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {lesson.estimatedMinutes} min
                </span>
              </div>

              <h4 className="text-sm font-heading font-bold text-softwhite group-hover:text-gold transition-colors">
                {lesson.title}
              </h4>
              <p className="text-xs text-slate-light line-clamp-2 leading-relaxed">
                {lesson.summary}
              </p>

              <div className="pt-2 flex items-center justify-between text-xs font-mono text-slate border-t border-deep-border/50">
                <span className="text-mint font-semibold capitalize">
                  {lesson.lessonType.replace("_", " ")}
                </span>
                <span className="text-gold group-hover:translate-x-1 transition-transform flex items-center gap-1 font-semibold">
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
