"use client";

import React, { useState } from "react";
import { Briefcase, TrendingUp, DollarSign, Award, CheckCircle2, AlertCircle, RotateCcw, ChevronRight } from "lucide-react";

interface DecisionState {
  targetSegment: string;
  valueProp: string;
  businessModel: string;
  regulatoryRoute: string;
  distributionChannel: string;
}

export default function BusinessSimulator() {
  const [step, setStep] = useState<number>(1);
  const [decisions, setDecisions] = useState<DecisionState>({
    targetSegment: "",
    valueProp: "",
    businessModel: "",
    regulatoryRoute: "",
    distributionChannel: "",
  });
  const [isEvaluated, setIsEvaluated] = useState<boolean>(false);

  const calculateScore = () => {
    let score = 50;
    if (decisions.targetSegment === "urgent_care") score += 15;
    if (decisions.valueProp === "multiplex_speed") score += 12;
    if (decisions.businessModel === "reagent_rental") score += 13;
    if (decisions.regulatoryRoute === "clia_waived") score += 10;
    return Math.min(98, score);
  };

  const handleFinish = () => {
    setIsEvaluated(true);
  };

  const handleReset = () => {
    setDecisions({
      targetSegment: "",
      valueProp: "",
      businessModel: "",
      regulatoryRoute: "",
      distributionChannel: "",
    });
    setStep(1);
    setIsEvaluated(false);
  };

  const finalScore = calculateScore();

  return (
    <div className="w-full rounded-2xl bg-deep/80 border border-deep-border backdrop-blur-xl p-6 shadow-card">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-4 border-b border-deep-border gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-electric/20 text-electric border border-electric/30">
              Healthcare Business Simulator
            </span>
            <span className="text-xs text-slate font-mono">MedTech Commercial Strategy</span>
          </div>
          <h3 className="text-xl font-heading font-bold text-softwhite mt-1">
            Diagnostic Product Launch Simulation (RapidBio Case)
          </h3>
        </div>

        {isEvaluated && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-slate hover:text-softwhite bg-midnight/80 border border-deep-border"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Restart Scenario
          </button>
        )}
      </div>

      {!isEvaluated ? (
        <div className="mt-5 space-y-5">
          {/* Scenario Overview */}
          <div className="p-4 rounded-xl bg-midnight/60 border border-deep-border text-xs leading-relaxed text-slate-light">
            <span className="text-biocyan font-heading font-semibold block mb-1">
              Case Scenario: RapidBio Point-of-Care Molecular Analyzer
            </span>
            Your venture-backed startup has developed an automated microfluidic cartridge instrument delivering PCR-grade pathogen results in 15 minutes. As Senior Director of Product Strategy, your decisions will determine commercial viability, regulatory timelines, and multi-million dollar annual revenue.
          </div>

          {/* Decision 1: Target Customer Segment */}
          {step === 1 && (
            <div className="space-y-3">
              <h4 className="text-sm font-heading font-bold text-softwhite">
                Decision 1/5: Select Beachhead Customer Segment
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  {
                    id: "urgent_care",
                    title: "Urgent Care Clinic Chains",
                    desc: "High volume (30-60 respiratory patients/day). Rapid patient turnaround is paramount. Low procurement bureaucracy compared to hospitals.",
                  },
                  {
                    id: "academic_ed",
                    title: "Large Academic Hospital EDs",
                    desc: "Trauma and complex ICU admissions. Severe procurement friction; 12-18 month committee purchasing cycles with high clinical bar.",
                  },
                  {
                    id: "pediatric",
                    title: "Outpatient Pediatric Clinics",
                    desc: "High sensitivity to pediatric swab comfort. Lower capital budget; sensitive to out-of-pocket patient copays.",
                  }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setDecisions({ ...decisions, targetSegment: opt.id })}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      decisions.targetSegment === opt.id
                        ? "bg-deep border-biocyan shadow-glow text-softwhite"
                        : "bg-midnight/70 border-deep-border text-slate hover:text-softwhite"
                    }`}
                  >
                    <span className="font-heading font-semibold text-xs block text-softwhite mb-1">
                      {opt.title}
                    </span>
                    <p className="text-[11px] text-slate-light leading-relaxed">{opt.desc}</p>
                  </button>
                ))}
              </div>
              <div className="flex justify-end pt-3">
                <button
                  disabled={!decisions.targetSegment}
                  onClick={() => setStep(2)}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-electric text-white text-xs font-heading font-semibold disabled:opacity-40"
                >
                  Next Decision <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Decision 2: Value Proposition */}
          {step === 2 && (
            <div className="space-y-3">
              <h4 className="text-sm font-heading font-bold text-softwhite">
                Decision 2/5: Primary Value Proposition & Differentiation
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  {
                    id: "multiplex_speed",
                    title: "15-Minute Multiplex (Speed + Scope)",
                    desc: "Detect 12 respiratory viruses/bacteria simultaneously in under 15 minutes before the patient leaves the exam room.",
                  },
                  {
                    id: "lowest_cost",
                    title: "Ultra Low Cost ($15 Cartridge)",
                    desc: "Compete purely on price against lateral-flow antigen tests, sacrificing multiplexing to detect only COVID/Flu A/B.",
                  },
                  {
                    id: "ehr_integration",
                    title: "EHR Cloud Connectivity",
                    desc: "Focus on automated bidirectional FHIR integration with Epic and Cerner, minimizing clinical documentation time.",
                  }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setDecisions({ ...decisions, valueProp: opt.id })}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      decisions.valueProp === opt.id
                        ? "bg-deep border-biocyan shadow-glow text-softwhite"
                        : "bg-midnight/70 border-deep-border text-slate hover:text-softwhite"
                    }`}
                  >
                    <span className="font-heading font-semibold text-xs block text-softwhite mb-1">
                      {opt.title}
                    </span>
                    <p className="text-[11px] text-slate-light leading-relaxed">{opt.desc}</p>
                  </button>
                ))}
              </div>
              <div className="flex justify-between pt-3">
                <button onClick={() => setStep(1)} className="text-xs text-slate hover:text-softwhite">
                  Back
                </button>
                <button
                  disabled={!decisions.valueProp}
                  onClick={() => setStep(3)}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-electric text-white text-xs font-heading font-semibold disabled:opacity-40"
                >
                  Next Decision <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Decision 3: Business Model */}
          {step === 3 && (
            <div className="space-y-3">
              <h4 className="text-sm font-heading font-bold text-softwhite">
                Decision 3/5: Equipment Acquisition & Monetization Model
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  {
                    id: "reagent_rental",
                    title: "Reagent Rental (Placement Model)",
                    desc: "Place instrument at $0 upfront cost with a contractual commitment of 50 cartridges/month at $48/cartridge. Lowers capital expenditure barrier.",
                  },
                  {
                    id: "capital_sale",
                    title: "Capital Equipment Sale",
                    desc: "Sell instrument upfront for $12,500 and cartridges at $32/unit. High upfront revenue but slower sales velocity due to clinic CAPEX budget cycles.",
                  }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setDecisions({ ...decisions, businessModel: opt.id })}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      decisions.businessModel === opt.id
                        ? "bg-deep border-biocyan shadow-glow text-softwhite"
                        : "bg-midnight/70 border-deep-border text-slate hover:text-softwhite"
                    }`}
                  >
                    <span className="font-heading font-semibold text-xs block text-softwhite mb-1">
                      {opt.title}
                    </span>
                    <p className="text-[11px] text-slate-light leading-relaxed">{opt.desc}</p>
                  </button>
                ))}
              </div>
              <div className="flex justify-between pt-3">
                <button onClick={() => setStep(2)} className="text-xs text-slate hover:text-softwhite">
                  Back
                </button>
                <button
                  disabled={!decisions.businessModel}
                  onClick={() => setStep(4)}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-electric text-white text-xs font-heading font-semibold disabled:opacity-40"
                >
                  Next Decision <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Decision 4: Regulatory Strategy */}
          {step === 4 && (
            <div className="space-y-3">
              <h4 className="text-sm font-heading font-bold text-softwhite">
                Decision 4/5: FDA Regulatory & CLIA Classification Route
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  {
                    id: "clia_waived",
                    title: "FDA 510(k) with CLIA Waiver Application",
                    desc: "Demonstrates that test is so simple that anyone (medical assistants/nurses) can operate it with negligible risk of error. Expands addressable sites to 250,000+ CLIA-waived clinics.",
                  },
                  {
                    id: "moderate_complexity",
                    title: "Moderate Complexity Laboratory Clearance",
                    desc: "Cheaper clinical trials, but restricts device usage strictly to certified clinical laboratories with licensed medical technologists.",
                  }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setDecisions({ ...decisions, regulatoryRoute: opt.id })}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      decisions.regulatoryRoute === opt.id
                        ? "bg-deep border-biocyan shadow-glow text-softwhite"
                        : "bg-midnight/70 border-deep-border text-slate hover:text-softwhite"
                    }`}
                  >
                    <span className="font-heading font-semibold text-xs block text-softwhite mb-1">
                      {opt.title}
                    </span>
                    <p className="text-[11px] text-slate-light leading-relaxed">{opt.desc}</p>
                  </button>
                ))}
              </div>
              <div className="flex justify-between pt-3">
                <button onClick={() => setStep(3)} className="text-xs text-slate hover:text-softwhite">
                  Back
                </button>
                <button
                  disabled={!decisions.regulatoryRoute}
                  onClick={handleFinish}
                  className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-mint text-midnight font-heading font-bold text-xs shadow-glow disabled:opacity-40"
                >
                  Evaluate Strategic Decisions
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Evaluation Results */
        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-midnight border border-biocyan shadow-glow">
              <span className="text-xs font-mono text-slate">Product Strategy Score</span>
              <div className="text-3xl font-heading font-bold text-biocyan mt-1">
                {finalScore} / 100
              </div>
              <span className="text-[11px] font-mono text-mint">
                {finalScore >= 80 ? "Top Quartile Execution" : "Viable with Trade-offs"}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-midnight border border-deep-border">
              <span className="text-xs font-mono text-slate">Projected Year 1 ARR</span>
              <div className="text-2xl font-heading font-bold text-gold mt-1">
                {decisions.businessModel === "reagent_rental" ? "$14.8M ARR" : "$6.2M ARR"}
              </div>
              <span className="text-[11px] font-mono text-slate">
                Gross Margin: ~68%
              </span>
            </div>

            <div className="p-4 rounded-xl bg-midnight border border-deep-border">
              <span className="text-xs font-mono text-slate">Market Penetration Velocity</span>
              <div className="text-2xl font-heading font-bold text-neural mt-1">
                {decisions.regulatoryRoute === "clia_waived" ? "High (450 Clinics)" : "Limited (75 Labs)"}
              </div>
              <span className="text-[11px] font-mono text-slate">
                TAM: $8.4B
              </span>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-midnight/80 border border-deep-border space-y-3">
            <h5 className="font-heading font-bold text-softwhite text-sm flex items-center gap-2">
              <Award className="w-4 h-4 text-gold" />
              Executive Mentor Strategic Feedback
            </h5>
            <div className="text-xs text-slate-light leading-relaxed space-y-2">
              <p>
                <strong className="text-biocyan">Customer Selection: </strong>
                {decisions.targetSegment === "urgent_care"
                  ? "Outstanding choice. Urgent care clinics have urgent need for 15-minute turnaround to avoid empirical antibiotic prescriptions and high patient throughput."
                  : "Hospital EDs have long purchasing cycles (12-18 months), which drains startup runway. Urgent care is a superior beachhead."}
              </p>
              <p>
                <strong className="text-mint">Reagent Rental Strategy: </strong>
                {decisions.businessModel === "reagent_rental"
                  ? "Brilliant medtech move. Eliminating upfront CAPEX overcomes clinic budget friction, accelerating placement velocity while securing 3-year recurring consumable revenue."
                  : "Capital sales create high upfront cash, but clinics often delay purchases until annual budgeting cycles, causing lumpy revenue."}
              </p>
              <p>
                <strong className="text-neural">CLIA Waiver Criticality: </strong>
                {decisions.regulatoryRoute === "clia_waived"
                  ? "Crucial insight. A CLIA waiver unlocks 250,000+ non-laboratory sites where registered nurses and medical assistants perform tests."
                  : "Restricting to moderate complexity limits you to hospital central laboratories, where you face entrenched competition from Roche and Abbott."}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
