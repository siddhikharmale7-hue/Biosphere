"use client";

import React from "react";
import Link from "next/link";
import { Briefcase, Sparkles, Clock, ArrowRight } from "lucide-react";
import BusinessSimulator from "@/components/simulations/BusinessSimulator";
import { INITIAL_LESSONS } from "@/lib/seed-data";

export default function HealthcareBusinessPage() {
  const lessons = INITIAL_LESSONS.filter((l) => l.moduleSlug === "healthcare-business");

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Hero */}
      <div className="rounded-3xl bg-gradient-to-r from-deep via-deep to-midnight border border-electric/30 p-8 shadow-glow-blue">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric/10 border border-electric/30 text-electric text-xs font-mono">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Module 06 • Commercial Execution</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading font-black text-softwhite">
            Healthcare Business School: Product Strategy
          </h1>
          <p className="text-sm text-slate-light leading-relaxed">
            Bridge medical breakthroughs with sustainable commercial success. Master the tripartite payer-provider-patient dynamic, FDA 510(k) vs PMA regulatory clearances, CPT reimbursement codes, hospital procurement cycles, and HealthTech unit economics.
          </p>
        </div>
      </div>

      {/* Signature Business Simulator */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-heading font-bold text-softwhite flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-electric" />
            Diagnostic Product Launch Simulator
          </h2>
          <span className="text-xs font-mono text-slate">Case Study: RapidBio</span>
        </div>
        <BusinessSimulator />
      </div>

      {/* Lessons */}
      <div className="space-y-4 pt-4">
        <h2 className="text-xl font-heading font-bold text-softwhite">
          Healthcare Business Lessons ({lessons.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/lesson/${lesson.slug}`}
              className="p-5 rounded-2xl bg-deep/60 border border-deep-border hover:border-electric transition-all space-y-3 group"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-midnight text-electric border border-deep-border">
                  Lesson 0{lesson.displayOrder}
                </span>
                <span className="text-xs font-mono text-slate flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {lesson.estimatedMinutes} min
                </span>
              </div>

              <h4 className="text-sm font-heading font-bold text-softwhite group-hover:text-electric transition-colors">
                {lesson.title}
              </h4>
              <p className="text-xs text-slate-light line-clamp-2 leading-relaxed">
                {lesson.summary}
              </p>

              <div className="pt-2 flex items-center justify-between text-xs font-mono text-slate border-t border-deep-border/50">
                <span className="text-mint font-semibold capitalize">
                  {lesson.lessonType.replace("_", " ")}
                </span>
                <span className="text-electric group-hover:translate-x-1 transition-transform flex items-center gap-1 font-semibold">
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
