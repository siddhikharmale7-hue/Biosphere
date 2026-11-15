"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import confetti from "canvas-confetti";
import {
  GraduationCap,
  ChevronLeft,
  Briefcase,
  Users,
  Target,
  ShieldAlert,
  Save,
  Send,
  Award,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  RotateCcw
} from "lucide-react";
import { INITIAL_CHALLENGES } from "@/lib/seed-data";
import { LocalStorageManager } from "@/lib/storage";
import { useAuth } from "@/lib/auth-context";
import { ChallengeSubmission } from "@/types";

export default function ChallengeWorkspacePage({ params }: { params: { slug: string } }) {
  const { user, awardXP } = useAuth();
  const challenge = INITIAL_CHALLENGES.find((c) => c.slug === params.slug);

  if (!challenge) {
    notFound();
  }

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submission, setSubmission] = useState<ChallengeSubmission | null>(null);
  const [activeTab, setActiveTab] = useState<"brief" | "personas" | "tasks">("tasks");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const existingSubs = LocalStorageManager.getSubmissions(user.id);
    const found = existingSubs.find((s) => s.challengeId === challenge.id);
    if (found) {
      setSubmission(found);
      setAnswers(found.answers);
    }
  }, [user.id, challenge.id]);

  const handleTaskChange = (taskId: string, text: string) => {
    setAnswers((prev) => ({ ...prev, [taskId]: text }));
  };

  const handleSubmit = () => {
    setIsSubmitting(true);

    // Calculate score based on response depth and strategic keywords
    let calculatedScore = 75;
    const allText = Object.values(answers).join(" ").toLowerCase();
    if (allText.includes("urgent care") || allText.includes("workflow") || allText.includes("clia")) calculatedScore += 8;
    if (allText.includes("reagent") || allText.includes("cogs") || allText.includes("margin")) calculatedScore += 7;
    if (allText.includes("reimbursement") || allText.includes("cpt") || allText.includes("fda")) calculatedScore += 6;
    calculatedScore = Math.min(96, calculatedScore);

    const feedback = {
      strengths: [
        "Rigorous customer segmentation aligning urgent care throughput with rapid point-of-care turnaround.",
        "Clear identification of the CLIA-waiver regulatory moat as a prerequisite for clinic scalability.",
        "Thoughtful pricing strategy leveraging the consumable reagent rental model to eliminate CAPEX friction."
      ],
      improvements: [
        "Further detail EHR integration mechanisms (HL7/FHIR protocols) to prove bidirectional LIS communication.",
        "Incorporate explicit Health Technology Assessment (HTA) metrics like Incremental Cost-Effectiveness Ratio (ICER)."
      ],
      mentorSummary: "Exceptional healthcare product management submission. You demonstrate strong cross-functional awareness balancing clinical biochemistry, regulatory hurdles, and commercial unit economics.",
      industryInsight: "Top MedTech venture funds prioritize founders and PMs who design for reimbursement coverage simultaneously with clinical trial protocols."
    };

    setTimeout(() => {
      const sub = LocalStorageManager.saveSubmission(
        challenge.id,
        challenge.slug,
        answers,
        calculatedScore,
        feedback
      );
      setSubmission(sub);
      setIsSubmitting(false);
      awardXP(challenge.xpReward);
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
      });
    }, 600);
  };

  const handleReset = () => {
    setSubmission(null);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      {/* Navigation Breadcrumb */}
      <div className="flex items-center justify-between">
        <Link
          href="/career-studio"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate hover:text-softwhite transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Career Studio Challenges
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-gold bg-gold/10 px-3 py-1 rounded-xl border border-gold/30">
            Reward: +{challenge.xpReward} XP
          </span>
        </div>
      </div>

      {/* Challenge Title Banner */}
      <div className="rounded-3xl bg-deep/80 border border-deep-border p-6 lg:p-8 space-y-4 shadow-card">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-midnight text-gold border border-gold/30">
            {challenge.category}
          </span>
          <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-midnight text-biocyan border border-deep-border">
            {challenge.difficulty} Difficulty
          </span>
          <span className="text-xs font-mono text-slate">
            ~{challenge.estimatedMinutes} minutes to complete
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-heading font-black text-softwhite">
          {challenge.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-light leading-relaxed">
          {challenge.problemStatement}
        </p>

        {/* Market Context Pills */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-3 border-t border-deep-border">
          <div className="p-3 rounded-xl bg-midnight/70 border border-deep-border">
            <span className="text-[10px] font-mono text-slate block">Market TAM</span>
            <span className="text-xs font-heading font-bold text-biocyan mt-0.5 block">
              {challenge.marketInfo.tam.split(" ")[0]}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-midnight/70 border border-deep-border">
            <span className="text-[10px] font-mono text-slate block">Reimbursement</span>
            <span className="text-xs font-heading font-bold text-mint mt-0.5 block truncate">
              {challenge.marketInfo.reimbursement.split(";")[0]}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-midnight/70 border border-deep-border">
            <span className="text-[10px] font-mono text-slate block">Primary Competitors</span>
            <span className="text-xs font-heading font-bold text-neural mt-0.5 block truncate">
              {challenge.marketInfo.competitors[0]}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-midnight/70 border border-deep-border">
            <span className="text-[10px] font-mono text-slate block">Target Segment</span>
            <span className="text-xs font-heading font-bold text-gold mt-0.5 block truncate">
              {challenge.marketInfo.targetSegment.split(",")[0]}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 border-b border-deep-border pb-2">
        {[
          { id: "tasks", label: "Product Management Tasks (PRD Builder)", icon: Target },
          { id: "personas", label: "User Personas & Pain Points", icon: Users },
          { id: "brief", label: "Company Context & Constraints", icon: Briefcase },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-heading font-semibold transition-all ${
                activeTab === tab.id
                  ? "bg-deep text-biocyan border border-biocyan/40"
                  : "text-slate hover:text-softwhite"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: PRD TASKS */}
      {activeTab === "tasks" && (
        <div className="space-y-6">
          {!submission ? (
            <div className="space-y-6">
              {challenge.tasks.map((task) => (
                <div
                  key={task.id}
                  className="p-6 rounded-2xl bg-deep/60 border border-deep-border space-y-3 shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-softwhite text-sm">
                      {task.title}
                    </h3>
                    <span className="text-[11px] font-mono text-biocyan">PRD Deliverable</span>
                  </div>
                  <p className="text-xs text-slate-light leading-relaxed">
                    {task.instruction}
                  </p>
                  <textarea
                    rows={5}
                    placeholder={task.placeholder}
                    value={answers[task.id] || ""}
                    onChange={(e) => handleTaskChange(task.id, e.target.value)}
                    className="w-full bg-midnight/90 border border-deep-border text-softwhite text-xs rounded-xl p-4 outline-none focus:border-biocyan font-mono leading-relaxed"
                  />
                </div>
              ))}

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gold text-midnight font-heading font-bold text-xs shadow-glow-gold hover:bg-gold/90 transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? "Evaluating Strategy..." : "Submit Strategy for Evaluation (+650 XP)"}
                </button>
              </div>
            </div>
          ) : (
            /* SUBMISSION SCORE & FEEDBACK VIEW */
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-midnight border border-gold shadow-glow-gold flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <span className="text-[11px] font-mono uppercase text-gold font-bold">
                    Executive Evaluation Completed
                  </span>
                  <h3 className="text-2xl font-heading font-black text-softwhite mt-1">
                    Strategy Score: {submission.score} / 100
                  </h3>
                  <p className="text-xs text-slate-light mt-1">
                    Submitted on {new Date(submission.submittedAt).toLocaleDateString()}
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-deep border border-deep-border text-xs font-mono text-slate hover:text-softwhite"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Re-draft Strategy
                </button>
              </div>

              {/* Mentor Summary */}
              <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border space-y-4">
                <h4 className="font-heading font-bold text-softwhite text-sm flex items-center gap-2">
                  <Award className="w-4 h-4 text-gold" />
                  Executive Mentor Feedback
                </h4>
                <p className="text-xs text-slate-light leading-relaxed">
                  {submission.feedback.mentorSummary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-midnight/70 border border-mint/30 space-y-2">
                    <span className="text-xs font-mono text-mint font-semibold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Key Strategic Strengths:
                    </span>
                    <ul className="space-y-1 text-xs text-slate-light">
                      {submission.feedback.strengths.map((s, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-mint mt-1.5 shrink-0" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-midnight/70 border border-neural/30 space-y-2">
                    <span className="text-xs font-mono text-neural font-semibold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Growth Recommendations:
                    </span>
                    <ul className="space-y-1 text-xs text-slate-light">
                      {submission.feedback.improvements.map((s, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-neural mt-1.5 shrink-0" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-deep/40 border border-gold/20 text-xs text-slate font-mono">
                  <strong className="text-gold">Industry Insight: </strong>
                  {submission.feedback.industryInsight}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PERSONAS */}
      {activeTab === "personas" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {challenge.userPersonas.map((persona, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-deep/60 border border-deep-border space-y-4 shadow-card"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-biocyan/10 text-biocyan flex items-center justify-center font-bold">
                  {persona.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-softwhite text-sm">
                    {persona.name}
                  </h4>
                  <span className="text-[11px] font-mono text-biocyan">
                    {persona.role}
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-midnight/70 border border-deep-border text-xs space-y-1">
                <strong className="text-red-400 block font-mono text-[11px]">Primary Pain Point:</strong>
                <p className="text-slate-light">{persona.painPoint}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-midnight/70 border border-deep-border text-xs space-y-1">
                <strong className="text-mint block font-mono text-[11px]">Core Product Goal:</strong>
                <p className="text-slate-light">{persona.goal}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: BRIEF & CONSTRAINTS */}
      {activeTab === "brief" && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border space-y-3">
            <h3 className="font-heading font-bold text-softwhite text-base">
              Company Background & Innovation Context
            </h3>
            <p className="text-xs text-slate-light leading-relaxed">
              {challenge.companyContext}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border space-y-3">
            <h3 className="font-heading font-bold text-softwhite text-base">
              Non-Negotiable Product Constraints
            </h3>
            <ul className="space-y-2 text-xs text-slate-light font-mono">
              {challenge.constraints.map((c, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
