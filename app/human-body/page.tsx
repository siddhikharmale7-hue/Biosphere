"use client";

import React from "react";
import Link from "next/link";
import { Activity, Sparkles, Clock, ArrowRight, HeartPulse } from "lucide-react";
import HumanAnatomy3D from "@/components/visualizations/HumanAnatomy3D";
import { INITIAL_LESSONS } from "@/lib/seed-data";

export default function HumanBodyPage() {
  const lessons = INITIAL_LESSONS.filter((l) => l.moduleSlug === "human-body");

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Module Hero */}
      <div className="rounded-3xl bg-gradient-to-r from-deep via-deep to-midnight border border-electric/30 p-8 shadow-glow-blue">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric/10 border border-electric/30 text-electric text-xs font-mono">
            <Activity className="w-3.5 h-3.5" />
            <span>Module 02 • Macroscopic Physiology</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading font-black text-softwhite">
            Human Body Explorer: Anatomy & Pathology
          </h1>
          <p className="text-sm text-slate-light leading-relaxed">
            Navigate the human physiological architecture in real-time 3D. Compare healthy hemodynamic flow with acute coronary occlusion, emphysema bullae, ischemic stroke penumbras, and diabetic glucotoxicity.
          </p>
        </div>
      </div>

      {/* Signature 3D Anatomy Visualizer */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-heading font-bold text-softwhite flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-electric" />
            Interactive 3D Organ & Disease Comparison
          </h2>
          <span className="text-xs font-mono text-slate">Toggle Healthy vs Diseased</span>
        </div>
        <HumanAnatomy3D />
      </div>

      {/* Lessons Grid */}
      <div className="space-y-4 pt-4">
        <h2 className="text-xl font-heading font-bold text-softwhite">
          Anatomy & Physiology Lessons ({lessons.length})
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
