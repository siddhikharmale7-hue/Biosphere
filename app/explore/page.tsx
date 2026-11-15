"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Compass,
  Search,
  Filter,
  ArrowRight,
  Clock,
  Sparkles,
  Binary,
  Activity,
  FlaskConical,
  Microscope,
  FileSpreadsheet,
  Briefcase,
  Cpu,
  Layers
} from "lucide-react";
import { INITIAL_MODULES, INITIAL_LESSONS } from "@/lib/seed-data";

export default function ExplorePage() {
  const [selectedWorld, setSelectedWorld] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filteredLessons = INITIAL_LESSONS.filter((l) => {
    const matchesWorld = selectedWorld === "all" || l.moduleSlug === selectedWorld;
    const matchesSearch =
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.summary.toLowerCase().includes(search.toLowerCase()) ||
      l.moduleSlug.toLowerCase().includes(search.toLowerCase());
    return matchesWorld && matchesSearch;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-biocyan/10 border border-biocyan/30 text-biocyan text-xs font-mono">
          <Compass className="w-3.5 h-3.5" />
          <span>Curriculum Directory</span>
        </div>
        <h1 className="text-3xl font-heading font-black text-softwhite">
          Explore Science & Healthcare Worlds
        </h1>
        <p className="text-sm text-slate-light max-w-2xl">
          Browse lessons, interactive 3D simulations, and clinical product management challenges across all seven learning domains.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-deep/60 border border-deep-border shadow-card">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-biocyan absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search topics, enzymes, PCR, stents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-midnight border border-deep-border text-softwhite rounded-xl pl-10 pr-4 py-2 text-xs outline-none focus:border-biocyan font-mono"
          />
        </div>

        {/* World Pill Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {[
            { id: "all", label: "All Worlds" },
            { id: "microworld", label: "MicroWorld" },
            { id: "human-body", label: "Anatomy" },
            { id: "pharmalab", label: "PharmaLab" },
            { id: "diagnostics", label: "Diagnostics" },
            { id: "clinical-research", label: "Trials" },
            { id: "healthcare-business", label: "Business" },
            { id: "future-healthcare", label: "Future Tech" },
          ].map((w) => (
            <button
              key={w.id}
              onClick={() => setSelectedWorld(w.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono shrink-0 transition-all ${
                selectedWorld === w.id
                  ? "bg-electric text-white font-semibold shadow-glow-blue"
                  : "bg-midnight/70 text-slate hover:text-softwhite border border-deep-border"
              }`}
            >
              {w.label}
            </button>
          ))}
        </div>
      </div>

      {/* Seven Worlds Cards */}
      {selectedWorld === "all" && !search && (
        <div className="space-y-4">
          <h2 className="text-xl font-heading font-bold text-softwhite">
            The Seven Core Learning Worlds
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INITIAL_MODULES.map((mod) => (
              <Link
                key={mod.id}
                href={`/${mod.slug}`}
                className="group p-5 rounded-2xl bg-deep/60 border border-deep-border hover:border-biocyan transition-all space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold"
                      style={{ backgroundColor: `${mod.accentColor}20`, color: mod.accentColor }}
                    >
                      {mod.totalLessons} Lessons • {mod.estimatedHours}h
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate group-hover:text-biocyan group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="text-base font-heading font-bold text-softwhite group-hover:text-biocyan transition-colors mt-2">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-slate-light leading-relaxed line-clamp-2 mt-1">
                    {mod.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-deep-border flex flex-wrap gap-1">
                  {mod.topics.slice(0, 3).map((t, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-midnight text-slate-light border border-deep-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Filtered Lessons List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-heading font-bold text-softwhite">
            Curated Lessons ({filteredLessons.length})
          </h2>
          <span className="text-xs font-mono text-slate">
            Click any lesson to launch interactive experience
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredLessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/lesson/${lesson.slug}`}
              className="p-5 rounded-2xl bg-deep/60 border border-deep-border hover:border-biocyan transition-all space-y-3 group"
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-midnight text-biocyan border border-deep-border uppercase">
                  {lesson.moduleSlug}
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
                  {lesson.lessonType.replace("_", " ")} Mode
                </span>
                <span className="text-biocyan group-hover:translate-x-1 transition-transform flex items-center gap-1 font-semibold">
                  Launch Lesson <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
