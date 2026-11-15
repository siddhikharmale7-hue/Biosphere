"use client";

import React from "react";
import Link from "next/link";
import { Cpu, Sparkles, Clock, ArrowRight, Dna, Bot, ShieldCheck } from "lucide-react";
import { INITIAL_LESSONS } from "@/lib/seed-data";

export default function FutureHealthcarePage() {
  const lessons = INITIAL_LESSONS.filter((l) => l.moduleSlug === "future-healthcare");

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Hero */}
      <div className="rounded-3xl bg-gradient-to-r from-deep via-deep to-midnight border border-biocyan/30 p-8 shadow-glow">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-biocyan/10 border border-biocyan/30 text-biocyan text-xs font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>Module 07 • Emerging Frontiers</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading font-black text-softwhite">
            Future of Healthcare: AI, CRISPR & Digital Health
          </h1>
          <p className="text-sm text-slate-light leading-relaxed">
            Explore 21st-century technological frontiers reshaping clinical practice: deep learning computer vision in emergency radiology, foundation clinical LLMs, CRISPR-Cas base editing, continuous wearable biosensors, and decentralized trials.
          </p>
        </div>
      </div>

      {/* Interactive Emerging Tech Radar Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border space-y-3 hover:border-biocyan transition-all shadow-card">
          <div className="w-10 h-10 rounded-xl bg-biocyan/10 text-biocyan flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <h3 className="text-base font-heading font-bold text-softwhite">
            Clinical AI & SaMD Triage
          </h3>
          <p className="text-xs text-slate-light leading-relaxed">
            Over 700 FDA-cleared AI algorithms. Vision transformers reprioritize emergent head CT intracranial hemorrhage scans in under 45 seconds to compress door-to-needle intervention windows.
          </p>
          <span className="text-[11px] font-mono text-biocyan block pt-2">
            CMS NTAP Reimbursement Approved
          </span>
        </div>

        <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border space-y-3 hover:border-neural transition-all shadow-card">
          <div className="w-10 h-10 rounded-xl bg-neural/10 text-neural flex items-center justify-center">
            <Dna className="w-5 h-5" />
          </div>
          <h3 className="text-base font-heading font-bold text-softwhite">
            CRISPR & Epigenetic Base Editing
          </h3>
          <p className="text-xs text-slate-light leading-relaxed">
            Transitioning from double-strand break nucleases to precision prime editing and viral delivery vectors for sickle cell disease and in vivo liver enzyme expression.
          </p>
          <span className="text-[11px] font-mono text-neural block pt-2">
            Curative Monogenic Therapeutics
          </span>
        </div>

        <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border space-y-3 hover:border-mint transition-all shadow-card">
          <div className="w-10 h-10 rounded-xl bg-mint/10 text-mint flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-base font-heading font-bold text-softwhite">
            Wearable Telemetry & Hospital-at-Home
          </h3>
          <p className="text-xs text-slate-light leading-relaxed">
            Continuous biosensors capturing interstitial glucose, optical PPG hemodynamics, and acoustic lung sounds, streaming directly to automated clinical escalation workflows.
          </p>
          <span className="text-[11px] font-mono text-mint block pt-2">
            RPM CPT Codes 99453 / 99454
          </span>
        </div>
      </div>

      {/* Lessons */}
      <div className="space-y-4 pt-4">
        <h2 className="text-xl font-heading font-bold text-softwhite">
          Future of Healthcare Lessons ({lessons.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/lesson/${lesson.slug}`}
              className="p-5 rounded-2xl bg-deep/60 border border-deep-border hover:border-biocyan transition-all space-y-3 group"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-midnight text-biocyan border border-deep-border">
                  Lesson 0{lesson.displayOrder}
                </span>
                <span className="text-xs font-mono text-slate flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {lesson.estimatedMinutes} min
                </span>
              </div>

              <h4 className="text-sm font-heading font-bold text-softwhite group-hover:text-biocyan transition-colors">
                {lesson.title}
              </h4>
              <p className="text-xs text-slate-light line-clamp-2 leading-relaxed">
                {lesson.summary}
              </p>

              <div className="pt-2 flex items-center justify-between text-xs font-mono text-slate border-t border-deep-border/50">
                <span className="text-mint font-semibold capitalize">
                  {lesson.lessonType.replace("_", " ")}
                </span>
                <span className="text-biocyan group-hover:translate-x-1 transition-transform flex items-center gap-1 font-semibold">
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
