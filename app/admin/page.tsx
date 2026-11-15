"use client";

import React, { useState } from "react";
import { ShieldCheck, Plus, CheckCircle2, BookOpen, Users, BarChart3, Lock, Eye, Edit } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { INITIAL_MODULES, INITIAL_LESSONS } from "@/lib/seed-data";

export default function AdminPage() {
  const { user } = useAuth();
  const [lessons, setLessons] = useState(INITIAL_LESSONS);
  const [newTitle, setNewTitle] = useState("");
  const [newModule, setNewModule] = useState("microworld");
  const [newSummary, setNewSummary] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  const handleCreateLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newLes = {
      id: `les-custom-${Date.now()}`,
      moduleId: `mod-${newModule}`,
      moduleSlug: newModule as any,
      title: newTitle,
      slug: newTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      summary: newSummary || "Curated instructional content added via BioSphere Admin Console.",
      content: "### Overview\n\nDetailed educational lesson material configured by institutional faculty.",
      lessonType: "text" as const,
      estimatedMinutes: 15,
      displayOrder: lessons.length + 1,
      keyTakeaways: ["Key clinical concept", "Diagnostic utility", "Economic implication"],
    };

    setLessons([newLes, ...lessons]);
    setNewTitle("");
    setNewSummary("");
    setShowAddForm(false);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-deep-border gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-red-500/20 text-red-400 border border-red-500/30">
              Admin & Faculty Console
            </span>
            <span className="text-xs text-slate font-mono">Role-Based Access Control</span>
          </div>
          <h1 className="text-2xl font-heading font-bold text-softwhite mt-1">
            Curriculum Administration & Content Management
          </h1>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-electric text-white font-heading font-semibold text-xs shadow-glow-blue hover:bg-electric-hover transition-all"
        >
          <Plus className="w-4 h-4" /> Add New Lesson
        </button>
      </div>

      {/* Admin KPI Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-deep/60 border border-deep-border">
          <span className="text-xs font-mono text-slate">Active Modules</span>
          <div className="text-2xl font-heading font-bold text-softwhite mt-1">7 Worlds</div>
          <span className="text-[10px] font-mono text-mint">100% Published</span>
        </div>
        <div className="p-4 rounded-xl bg-deep/60 border border-deep-border">
          <span className="text-xs font-mono text-slate">Total Lessons</span>
          <div className="text-2xl font-heading font-bold text-biocyan mt-1">{lessons.length} Lessons</div>
          <span className="text-[10px] font-mono text-slate">Interactive & 3D</span>
        </div>
        <div className="p-4 rounded-xl bg-deep/60 border border-deep-border">
          <span className="text-xs font-mono text-slate">Active Learners</span>
          <div className="text-2xl font-heading font-bold text-gold mt-1">1,240 Enrolled</div>
          <span className="text-[10px] font-mono text-mint">+18% this month</span>
        </div>
        <div className="p-4 rounded-xl bg-deep/60 border border-deep-border">
          <span className="text-xs font-mono text-slate">Simulations Run</span>
          <div className="text-2xl font-heading font-bold text-neural mt-1">4,890 Runs</div>
          <span className="text-[10px] font-mono text-slate">qPCR & RCT Simulators</span>
        </div>
      </div>

      {/* Modal/Accordion for adding lesson */}
      {showAddForm && (
        <form onSubmit={handleCreateLesson} className="p-6 rounded-2xl bg-deep border border-biocyan shadow-glow space-y-4">
          <h3 className="text-base font-heading font-bold text-softwhite">
            Publish New Educational Lesson
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-slate mb-1">Lesson Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Next-Generation Nanoparticle Formulations"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full bg-midnight border border-deep-border text-softwhite rounded-xl p-2.5 text-xs outline-none focus:border-biocyan font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate mb-1">Target Module World</label>
              <select
                value={newModule}
                onChange={(e) => setNewModule(e.target.value)}
                className="w-full bg-midnight border border-deep-border text-softwhite rounded-xl p-2.5 text-xs outline-none focus:border-biocyan font-mono"
              >
                {INITIAL_MODULES.map((m) => (
                  <option key={m.slug} value={m.slug}>
                    {m.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate mb-1">Summary Abstract</label>
            <textarea
              rows={3}
              placeholder="Brief instructional description of the lesson content..."
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              className="w-full bg-midnight border border-deep-border text-softwhite rounded-xl p-3 text-xs outline-none focus:border-biocyan font-mono"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-xl text-xs font-mono text-slate hover:text-softwhite"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-biocyan text-midnight font-heading font-bold text-xs shadow-glow hover:bg-biocyan/90"
            >
              Publish Lesson to BioSphere
            </button>
          </div>
        </form>
      )}

      {/* Curriculum Inventory Table */}
      <div className="rounded-2xl bg-deep/60 border border-deep-border overflow-hidden shadow-card">
        <div className="p-4 border-b border-deep-border flex items-center justify-between">
          <h3 className="font-heading font-bold text-softwhite text-sm">
            Curriculum Inventory & Publishing Status
          </h3>
          <span className="text-xs font-mono text-slate">Live Catalog</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-midnight/80 text-slate border-b border-deep-border">
              <tr>
                <th className="p-3">Lesson Title</th>
                <th className="p-3">Module</th>
                <th className="p-3">Duration</th>
                <th className="p-3">Format</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-deep-border text-slate-light">
              {lessons.map((les) => (
                <tr key={les.id} className="hover:bg-midnight/40 transition-colors">
                  <td className="p-3 font-semibold text-softwhite max-w-xs truncate">
                    {les.title}
                  </td>
                  <td className="p-3 uppercase text-biocyan">{les.moduleSlug}</td>
                  <td className="p-3">{les.estimatedMinutes} min</td>
                  <td className="p-3 capitalize">{les.lessonType.replace("_", " ")}</td>
                  <td className="p-3">
                    <span className="inline-flex items-center gap-1 text-[11px] text-mint">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Published
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
