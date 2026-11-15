"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, Clock, ArrowRight, Flame, Zap, Award } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { LocalStorageManager } from "@/lib/storage";
import { INITIAL_LESSONS, INITIAL_MODULES } from "@/lib/seed-data";
import { formatXP } from "@/lib/utils";

export default function MyLearningPage() {
  const { user } = useAuth();
  const [progress, setProgress] = useState(LocalStorageManager.getProgress(user.id));
  const [filter, setFilter] = useState<"all" | "completed" | "in_progress">("all");

  useEffect(() => {
    setProgress(LocalStorageManager.getProgress(user.id));
  }, [user.id]);

  const filteredProgress = progress.filter((p) => {
    if (filter === "completed") return p.status === "completed";
    if (filter === "in_progress") return p.status === "in_progress";
    return true;
  });

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-deep-border gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-electric/20 text-electric border border-electric/30">
              Student Transcript
            </span>
            <span className="text-xs text-slate font-mono">Academic Activity Log</span>
          </div>
          <h1 className="text-2xl font-heading font-bold text-softwhite mt-1">
            My Learning Journey & Progress
          </h1>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1.5 p-1 bg-deep rounded-xl border border-deep-border text-xs font-mono">
          {[
            { id: "all", label: "All Lessons" },
            { id: "in_progress", label: "In Progress" },
            { id: "completed", label: "Completed" },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id as typeof filter)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filter === f.id
                  ? "bg-electric text-white font-semibold shadow-glow-blue"
                  : "text-slate hover:text-softwhite"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Progress Cards List */}
      <div className="space-y-3">
        {filteredProgress.length > 0 ? (
          filteredProgress.map((item) => {
            const lesson = INITIAL_LESSONS.find((l) => l.id === item.lessonId);
            if (!lesson) return null;

            return (
              <div
                key={item.lessonId}
                className="p-5 rounded-2xl bg-deep/60 border border-deep-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-slate/60 transition-all shadow-card"
              >
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-midnight text-biocyan border border-deep-border uppercase">
                      {lesson.moduleSlug}
                    </span>
                    <span className="text-[11px] font-mono text-slate">
                      Last accessed: {new Date(item.lastAccessedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-softwhite text-sm">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-slate line-clamp-1">
                    {lesson.summary}
                  </p>
                </div>

                <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                  <div className="text-right">
                    <span className="text-xs font-mono text-softwhite font-semibold block">
                      {item.completionPercentage}% Complete
                    </span>
                    <span className={`text-[10px] font-mono ${
                      item.status === "completed" ? "text-mint" : "text-gold"
                    }`}>
                      {item.status === "completed" ? "✓ Mastered" : "In Progress"}
                    </span>
                  </div>

                  <Link
                    href={`/lesson/${lesson.slug}`}
                    className="px-4 py-2 rounded-xl bg-midnight border border-deep-border hover:bg-deep text-softwhite text-xs font-heading font-semibold flex items-center gap-1.5 transition-all shrink-0"
                  >
                    Resume <ArrowRight className="w-3.5 h-3.5 text-biocyan" />
                  </Link>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-12 text-center rounded-2xl bg-deep/40 border border-deep-border space-y-3">
            <BookOpen className="w-10 h-10 text-slate mx-auto" />
            <h4 className="text-base font-heading font-bold text-softwhite">
              No lessons match this filter.
            </h4>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-electric text-white font-heading font-semibold text-xs shadow-glow-blue"
            >
              Browse Curriculum Directory
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
