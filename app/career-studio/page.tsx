"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Sparkles,
  Award,
  ArrowRight,
  Briefcase,
  FileCheck2,
  Users,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Download
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { LocalStorageManager } from "@/lib/storage";
import { INITIAL_CHALLENGES } from "@/lib/seed-data";

const PM_SYLLABUS = [
  { id: 1, title: "1. Foundations of Healthcare Product Management", duration: "1.5 hrs" },
  { id: 2, title: "2. The Tripartite Buyer Dynamic (Payer, Provider, Patient)", duration: "2.0 hrs" },
  { id: 3, title: "3. Clinical Discovery & Observational User Research", duration: "1.8 hrs" },
  { id: 4, title: "4. Persona Synthesis: Clinicians vs Health System CIOs", duration: "1.5 hrs" },
  { id: 5, title: "5. Clinical Journey & EHR Workflow Mapping (Epic/Cerner)", duration: "2.2 hrs" },
  { id: 6, title: "6. Healthcare PRDs & Software as a Medical Device (SaMD)", duration: "2.5 hrs" },
  { id: 7, title: "7. User Stories, Acceptance Criteria & ISO 13485 Compliance", duration: "1.8 hrs" },
  { id: 8, title: "8. Agile & Scrum in Regulated Life Sciences Software", duration: "2.0 hrs" },
  { id: 9, title: "9. MedTech Roadmapping & RICE Feature Prioritization", duration: "1.5 hrs" },
  { id: 10, title: "10. Healthcare Unit Economics, CAC, LTV & Hospital Procurement", duration: "2.5 hrs" },
  { id: 11, title: "11. Reimbursement Strategy: CPT, HCPCS & Coverage Decisions", duration: "3.0 hrs" },
  { id: 12, title: "12. Comprehensive HealthTech Go-To-Market (GTM) Launch", duration: "3.0 hrs" },
];

export default function CareerStudioPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"challenges" | "passport" | "path">("challenges");
  const submissions = LocalStorageManager.getSubmissions(user.id);

  // Passport 8 Skill Domains
  const skillDomains = [
    { name: "Microbiology & AMR", level: "Advanced", pct: 90, color: "text-biocyan" },
    { name: "Human Anatomy & Pathophysiology", level: "Proficient", pct: 75, color: "text-electric" },
    { name: "Pharmaceutical Sciences & ADME", level: "Intermediate", pct: 70, color: "text-neural" },
    { name: "Clinical Diagnostics & PCR", level: "Advanced", pct: 95, color: "text-mint" },
    { name: "Clinical Research & RCT Design", level: "Intermediate", pct: 65, color: "text-gold" },
    { name: "Healthcare Analytics & Economics", level: "Proficient", pct: 80, color: "text-electric" },
    { name: "Healthcare Product Management", level: "Advanced", pct: 85, color: "text-biocyan" },
    { name: "Reimbursement & Market Access", level: "Intermediate", pct: 60, color: "text-neural" },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-deep via-deep to-midnight border border-gold/30 p-8 shadow-glow-gold">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>BioSphere Signature Feature • Professional Career Studio</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading font-black text-softwhite">
            Healthcare Product Management Studio
          </h1>
          <p className="text-sm text-slate-light leading-relaxed">
            Bridge life sciences with high-impact HealthTech leadership. Solve realistic business challenges, build verified Product Requirement Documents (PRDs), and cultivate your industry-accredited Career Readiness Passport.
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 border-b border-deep-border pb-3">
        {[
          { id: "challenges", label: "Product Management Simulator", icon: Briefcase },
          { id: "passport", label: "Career Readiness Passport", icon: Award },
          { id: "path", label: "Healthcare PM Learning Path", icon: GraduationCap },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-heading font-semibold transition-all ${
                activeTab === tab.id
                  ? "bg-deep text-gold border border-gold/40 shadow-glow-gold"
                  : "text-slate hover:text-softwhite"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: PRODUCT MANAGEMENT SIMULATOR CHALLENGES */}
      {activeTab === "challenges" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold text-softwhite">
                Active Fictional Healthcare Product Challenges
              </h2>
              <p className="text-xs text-slate mt-1">
                Step into the shoes of a Senior HealthTech Product Manager. Solve clinical bottlenecks, define market positioning, and draft actionable PRDs.
              </p>
            </div>
            <span className="text-xs font-mono text-mint bg-mint/10 px-3 py-1.5 rounded-xl border border-mint/20">
              {submissions.length} Completed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INITIAL_CHALLENGES.map((challenge) => {
              const submission = submissions.find((s) => s.challengeId === challenge.id);
              return (
                <div
                  key={challenge.id}
                  className="rounded-2xl bg-deep/60 border border-deep-border p-6 flex flex-col justify-between hover:border-gold transition-all space-y-4 shadow-card group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-midnight text-gold border border-deep-border">
                        {challenge.category}
                      </span>
                      <span className="text-xs font-mono text-mint">
                        +{challenge.xpReward} XP
                      </span>
                    </div>

                    <h3 className="text-base font-heading font-bold text-softwhite group-hover:text-gold transition-colors">
                      {challenge.title}
                    </h3>
                    <p className="text-xs text-slate-light line-clamp-3 leading-relaxed">
                      {challenge.problemStatement}
                    </p>

                    <div className="pt-2 border-t border-deep-border/50 text-[11px] font-mono text-slate space-y-1">
                      <div>
                        TAM: <span className="text-softwhite">{challenge.marketInfo.tam.split(" ")[0]}</span>
                      </div>
                      <div>
                        Difficulty: <span className="text-biocyan">{challenge.difficulty}</span> • ~{challenge.estimatedMinutes}m
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    {submission ? (
                      <div className="p-3 rounded-xl bg-mint/10 border border-mint/30 flex items-center justify-between">
                        <span className="text-xs font-mono text-mint font-semibold flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" /> Score: {submission.score}%
                        </span>
                        <Link
                          href={`/career-studio/${challenge.slug}`}
                          className="text-xs font-mono text-softwhite underline"
                        >
                          Review
                        </Link>
                      </div>
                    ) : (
                      <Link
                        href={`/career-studio/${challenge.slug}`}
                        className="w-full py-2.5 rounded-xl bg-electric text-white font-heading font-semibold text-xs flex items-center justify-center gap-2 shadow-glow-blue hover:bg-electric-hover transition-all"
                      >
                        Enter Challenge Workspace
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: CAREER READINESS PASSPORT */}
      {activeTab === "passport" && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-gradient-to-r from-midnight to-deep border border-gold/40 shadow-glow-gold flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase text-gold font-bold tracking-widest flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Verified Credentials
              </span>
              <h3 className="text-xl font-heading font-bold text-softwhite">
                BioSphere Professional Life Sciences & PM Passport
              </h3>
              <p className="text-xs text-slate-light max-w-xl leading-relaxed">
                Learner: <strong className="text-softwhite">{user.fullName}</strong> • ID: <span className="font-mono">{user.id}</span>
                <br />
                Tracks documented competency across 8 core life sciences, clinical diagnostic, and healthtech strategy disciplines.
              </p>
            </div>

            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold text-midnight font-heading font-bold text-xs shadow-glow-gold hover:bg-gold/90 transition-all shrink-0"
            >
              <Download className="w-4 h-4" /> Export Passport / Certificate
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skillDomains.map((skill, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-deep/60 border border-deep-border space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-softwhite text-sm">
                    {skill.name}
                  </span>
                  <span className={`text-xs font-mono font-semibold ${skill.color}`}>
                    {skill.level} ({skill.pct}%)
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 rounded-full bg-midnight overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-biocyan to-electric rounded-full transition-all duration-500"
                    style={{ width: `${skill.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-slate font-mono text-center pt-2">
            *BioSphere course completion records document rigorous simulated educational competency and are distinguished from formal accredited medical licensure.
          </p>
        </div>
      )}

      {/* TAB 3: PM LEARNING PATH SYLLABUS */}
      {activeTab === "path" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold text-softwhite">
                12-Step Healthcare Product Manager Mastery Curriculum
              </h2>
              <p className="text-xs text-slate mt-1">
                From user discovery to FDA 510(k) and CPT reimbursement codes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PM_SYLLABUS.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-deep/50 border border-deep-border flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-electric/10 text-electric flex items-center justify-center font-mono font-bold text-xs">
                    {item.id}
                  </div>
                  <span className="text-xs font-heading font-semibold text-softwhite">
                    {item.title}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate">{item.duration}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
