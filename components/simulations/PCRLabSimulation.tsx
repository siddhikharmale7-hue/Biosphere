"use client";

import React, { useState, useEffect } from "react";
import {
  FlaskConical,
  Play,
  RotateCcw,
  CheckCircle,
  AlertTriangle,
  Activity,
  Layers,
  Thermometer,
  FileCheck2,
  ChevronRight,
  Sparkles
} from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

interface SampleOption {
  id: string;
  name: string;
  patientHistory: string;
  targetPathogen: string;
  expectedCt: number;
  controlValid: boolean;
}

const SAMPLES: SampleOption[] = [
  {
    id: "sample-1",
    name: "Patient A: Nasopharyngeal Swab",
    patientHistory: "42-year-old presenting with acute febrile respiratory illness, dry cough, and fatigue for 3 days.",
    targetPathogen: "SARS-CoV-2 (N2 Gene Target)",
    expectedCt: 19.4,
    controlValid: true,
  },
  {
    id: "sample-2",
    name: "Patient B: Whole Blood EDTA",
    patientHistory: "68-year-old post-chemotherapy inpatient with shivering rigors and suspected catheter bacteremia.",
    targetPathogen: "Staphylococcus aureus (nuc Gene Target)",
    expectedCt: 25.8,
    controlValid: true,
  },
  {
    id: "sample-3",
    name: "Negative Environmental Control",
    patientHistory: "Nuclease-free PCR-grade deionized water run through identical extraction column.",
    targetPathogen: "Negative Control Run",
    expectedCt: 40.0,
    controlValid: true,
  }
];

export default function PCRLabSimulation() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedSample, setSelectedSample] = useState<SampleOption>(SAMPLES[0]);
  const [isCycling, setIsCycling] = useState<boolean>(false);
  const [currentCycle, setCurrentCycle] = useState<number>(0);
  const [cyclePhase, setCyclePhase] = useState<"Denaturation (95°C)" | "Annealing (55°C)" | "Extension (72°C)">("Denaturation (95°C)");
  const [chartData, setChartData] = useState<{ cycle: number; fluorescence: number; baseline: number }[]>([]);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Thermal Cycling Simulation Effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCycling && currentCycle < 40) {
      interval = setInterval(() => {
        setCurrentCycle((prev) => {
          const next = prev + 1;

          // Phase oscillation
          if (next % 3 === 1) setCyclePhase("Denaturation (95°C)");
          else if (next % 3 === 2) setCyclePhase("Annealing (55°C)");
          else setCyclePhase("Extension (72°C)");

          // Calculate sigmoidal fluorescence curve based on expected Ct
          let fluo = 5 + Math.random() * 2;
          if (selectedSample.expectedCt < 40) {
            if (next >= selectedSample.expectedCt - 4) {
              const delta = next - (selectedSample.expectedCt - 4);
              fluo += Math.min(95, Math.pow(1.45, delta) * 2.5);
            }
          }

          setChartData((prevData) => [
            ...prevData,
            { cycle: next, fluorescence: Math.round(fluo * 10) / 10, baseline: 15 }
          ]);

          if (next >= 40) {
            setIsCycling(false);
            setCurrentStep(5);
          }
          return next;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isCycling, currentCycle, selectedSample]);

  const handleStartThermalCycling = () => {
    setChartData([]);
    setCurrentCycle(0);
    setIsCycling(true);
    setCurrentStep(4);
  };

  const handleReset = () => {
    setCurrentStep(1);
    setIsCycling(false);
    setCurrentCycle(0);
    setChartData([]);
    setQuizAnswer(null);
    setQuizSubmitted(false);
  };

  const isPositive = selectedSample.expectedCt < 35;

  return (
    <div className="w-full rounded-2xl bg-deep/80 border border-deep-border backdrop-blur-xl p-6 shadow-card">
      {/* Simulation Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-4 border-b border-deep-border gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-mint/20 text-mint border border-mint/30">
              Virtual Laboratory Simulator
            </span>
            <span className="text-xs text-slate font-mono">CLIA Simulated Environment</span>
          </div>
          <h3 className="text-xl font-heading font-bold text-softwhite mt-1">
            Real-Time qPCR Pathogen Detection Experiment
          </h3>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-slate hover:text-softwhite bg-midnight/80 border border-deep-border hover:bg-deep transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Experiment
        </button>
      </div>

      {/* Progress Steps Breadcrumb */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 my-5">
        {[
          { num: 1, title: "1. Select Sample" },
          { num: 2, title: "2. DNA Lysis" },
          { num: 3, title: "3. Master Mix" },
          { num: 4, title: "4. Thermal Run" },
          { num: 5, title: "5. Analysis" },
          { num: 6, title: "6. Interpretation" },
        ].map((s) => (
          <div
            key={s.num}
            className={`p-2.5 rounded-xl border text-center transition-all ${
              currentStep === s.num
                ? "bg-biocyan/10 border-biocyan text-biocyan font-semibold shadow-glow"
                : currentStep > s.num
                ? "bg-deep/40 border-mint/40 text-mint font-medium"
                : "bg-midnight/60 border-deep-border text-slate opacity-60"
            }`}
          >
            <span className="text-xs font-mono">{s.title}</span>
          </div>
        ))}
      </div>

      {/* Simulation Content Based on Step */}
      <div className="rounded-xl bg-midnight/90 border border-deep-border p-6 min-h-[380px] flex flex-col justify-between">
        {/* STEP 1: Select Patient Sample */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <div>
              <h4 className="text-base font-heading font-bold text-softwhite">
                Step 1: Choose Diagnostic Specimen
              </h4>
              <p className="text-xs text-slate mt-1">
                Select a clinical accession sample to load into the molecular testing workflow.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {SAMPLES.map((sample) => (
                <div
                  key={sample.id}
                  onClick={() => setSelectedSample(sample)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selectedSample.id === sample.id
                      ? "bg-deep border-biocyan shadow-glow"
                      : "bg-deep/40 border-deep-border hover:border-slate/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-biocyan font-semibold">{sample.id}</span>
                    {selectedSample.id === sample.id && (
                      <CheckCircle className="w-4 h-4 text-biocyan" />
                    )}
                  </div>
                  <h5 className="font-heading font-semibold text-softwhite text-sm mt-2">
                    {sample.name}
                  </h5>
                  <p className="text-xs text-slate mt-1.5 leading-relaxed">
                    {sample.patientHistory}
                  </p>
                  <div className="mt-3 pt-2 border-t border-deep-border text-[11px] font-mono text-slate-light">
                    Target: <span className="text-softwhite">{sample.targetPathogen}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setCurrentStep(2)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-electric text-white font-heading font-semibold text-xs shadow-glow-blue hover:bg-electric-hover transition-all"
              >
                Proceed to Extraction
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Extraction & Lysis */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <h4 className="text-base font-heading font-bold text-softwhite">
              Step 2: Nucleic Acid Extraction & Lysis
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="p-3.5 rounded-lg bg-deep/60 border border-deep-border text-xs text-slate-light leading-relaxed">
                  <p>
                    <strong className="text-biocyan">Lysis Buffer Added: </strong>
                    Guanidinium thiocyanate denatures cellular nucleases while chaotropic salts rupture phospholipid membrane envelopes.
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-deep/60 border border-deep-border text-xs text-slate-light leading-relaxed">
                  <p>
                    <strong className="text-mint">Magnetic Silica Bead Binding: </strong>
                    Negatively charged phosphate backbones of viral/bacterial RNA/DNA adsorb selectively onto silica-coated paramagnetic nanoparticles.
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-deep/60 border border-deep-border text-xs text-slate-light leading-relaxed">
                  <p>
                    <strong className="text-gold">Ethanol Wash & Elution: </strong>
                    Salt and protein contaminants are washed away; high-purity purified nucleic acid is eluted in sterile TE buffer.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center p-6 rounded-xl bg-deep/40 border border-deep-border text-center">
                <FlaskConical className="w-16 h-16 text-biocyan animate-pulse-slow mb-3" />
                <span className="text-xs font-mono text-softwhite font-semibold">
                  Purified Template Extracted
                </span>
                <span className="text-[11px] font-mono text-mint mt-1">
                  $A_{260}/A_{280}$ Ratio: 1.92 (High Purity)
                </span>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setCurrentStep(1)}
                className="px-4 py-2 rounded-xl text-xs text-slate hover:text-softwhite bg-deep"
              >
                Back
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-electric text-white font-heading font-semibold text-xs shadow-glow-blue hover:bg-electric-hover transition-all"
              >
                Prepare Master Mix
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Master Mix */}
        {currentStep === 3 && (
          <div className="space-y-4">
            <h4 className="text-base font-heading font-bold text-softwhite">
              Step 3: Multiplex Master Mix Formulation
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {[
                { name: "Taq DNA Polymerase", role: "Thermostable DNA synthesis enzyme with 5' to 3' exonuclease activity" },
                { name: "Target Forward & Reverse Primers", role: "20-bp oligonucleotides complementary to conserved target pathogen sequences" },
                { name: "TaqMan Fluorogenic Probe", role: "FAM-labeled probe with Black Hole Quencher (BHQ-1)" },
                { name: "dNTP Nucleotide Triphosphates", role: "Equimolar mix of dATP, dCTP, dGTP, dTTP building blocks" },
              ].map((c, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-deep/50 border border-deep-border">
                  <span className="text-xs font-mono font-semibold text-biocyan">{c.name}</span>
                  <p className="text-[11px] text-slate mt-1.5 leading-relaxed">{c.role}</p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-deep/30 border border-biocyan/30 flex items-center justify-between">
              <div>
                <span className="text-xs font-heading font-bold text-softwhite">
                  Reaction Tube Prepared: 25 μL Total Volume
                </span>
                <p className="text-xs text-slate mt-0.5">
                  Sample: {selectedSample.name} | Loaded in 96-well optical block
                </p>
              </div>
              <button
                onClick={handleStartThermalCycling}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-mint text-midnight font-heading font-bold text-xs shadow-glow hover:bg-mint/90 transition-all"
              >
                <Play className="w-4 h-4" />
                Launch 40-Cycle Run
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Real-time Thermal Cycling */}
        {currentStep === 4 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-base font-heading font-bold text-softwhite flex items-center gap-2">
                  <Activity className="w-4 h-4 text-mint animate-pulse" />
                  Thermal Cycling in Progress...
                </h4>
                <p className="text-xs text-slate font-mono">
                  Current Cycle: {currentCycle} / 40 | Phase: <span className="text-biocyan">{cyclePhase}</span>
                </p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-deep border border-deep-border text-xs font-mono text-gold">
                <Thermometer className="w-3.5 h-3.5" />
                Block Temp: {cyclePhase.includes("95") ? "95.0°C" : cyclePhase.includes("55") ? "55.0°C" : "72.0°C"}
              </div>
            </div>

            {/* Live Chart */}
            <div className="h-64 w-full bg-midnight/80 rounded-xl border border-deep-border p-3">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E3352" />
                  <XAxis dataKey="cycle" stroke="#91A2B9" label={{ value: "PCR Cycles (n)", position: "insideBottom", offset: -5, fill: "#91A2B9", fontSize: 11 }} />
                  <YAxis stroke="#91A2B9" label={{ value: "Fluorescence (RFU)", angle: -90, position: "insideLeft", fill: "#91A2B9", fontSize: 11 }} />
                  <Tooltip contentStyle={{ backgroundColor: "#14243C", borderColor: "#1E3352", color: "#F2F6FC", fontSize: 12 }} />
                  <Line type="monotone" dataKey="fluorescence" stroke="#38D9E6" strokeWidth={2.5} dot={false} isAnimationActive={false} />
                  <Line type="monotone" dataKey="baseline" stroke="#6B7C93" strokeDasharray="5 5" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* STEP 5: Results & Ct Readout */}
        {currentStep === 5 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-heading font-bold text-softwhite">
                Step 5: Amplification Curve & Ct Analysis
              </h4>
              <span className="text-xs font-mono text-mint flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4" /> Run Complete
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-deep/50 border border-deep-border">
                <span className="text-xs font-mono text-slate">Observed Ct Value</span>
                <div className="text-2xl font-heading font-bold text-biocyan mt-1">
                  {selectedSample.expectedCt < 40 ? selectedSample.expectedCt.toFixed(1) : "Undetected (>40)"}
                </div>
                <p className="text-[11px] text-slate mt-1 font-mono">
                  Threshold: 15.0 RFU
                </p>
              </div>

              <div className="p-4 rounded-xl bg-deep/50 border border-deep-border">
                <span className="text-xs font-mono text-slate">Qualitative Result</span>
                <div className={`text-xl font-heading font-bold mt-1 ${isPositive ? "text-red-400" : "text-mint"}`}>
                  {isPositive ? "POSITIVE" : "NEGATIVE"}
                </div>
                <p className="text-[11px] text-slate mt-1 font-mono">
                  {selectedSample.targetPathogen}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-deep/50 border border-deep-border">
                <span className="text-xs font-mono text-slate">Internal Extraction Control</span>
                <div className="text-xl font-heading font-bold text-mint mt-1">
                  VALID (RNase P Ct = 22.4)
                </div>
                <p className="text-[11px] text-slate mt-1 font-mono">
                  No PCR Inhibition Detected
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-3">
              <button
                onClick={() => setCurrentStep(6)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-electric text-white font-heading font-semibold text-xs shadow-glow-blue hover:bg-electric-hover transition-all"
              >
                Interpret & Complete Clinical Assessment
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 6: Clinical Assessment */}
        {currentStep === 6 && (
          <div className="space-y-4">
            <h4 className="text-base font-heading font-bold text-softwhite">
              Step 6: Clinical Assessment & Interpretation
            </h4>

            <div className="p-4 rounded-xl bg-deep/40 border border-deep-border space-y-3">
              <span className="text-xs font-mono text-biocyan font-semibold uppercase">
                Diagnostic Interpretation Question
              </span>
              <p className="text-sm font-heading font-medium text-softwhite">
                Given the observed Cycle Threshold (Ct = {selectedSample.expectedCt < 40 ? selectedSample.expectedCt.toFixed(1) : "Undetected"}), what is the correct clinical conclusion?
              </p>

              <div className="space-y-2 mt-2">
                {[
                  `The patient has high target pathogen load, confirming active acute infection requiring targeted clinical management.`,
                  `The assay was contaminated because high fluorescence always indicates a faulty pipetting procedure.`,
                  `A Ct value under 25 means the patient is completely uninfected and should be discharged immediately.`,
                  `PCR results cannot be used to detect pathogen nucleic acids.`
                ].map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => setQuizAnswer(idx)}
                    className={`w-full text-left p-3 rounded-lg text-xs font-mono border transition-all ${
                      quizAnswer === idx
                        ? "bg-electric/20 border-electric text-softwhite"
                        : "bg-midnight/80 border-deep-border text-slate hover:text-softwhite"
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}. {option}
                  </button>
                ))}
              </div>

              {!quizSubmitted ? (
                <button
                  disabled={quizAnswer === null}
                  onClick={() => setQuizSubmitted(true)}
                  className="mt-3 px-5 py-2 rounded-xl bg-mint text-midnight font-heading font-semibold text-xs disabled:opacity-50"
                >
                  Submit Interpretation
                </button>
              ) : (
                <div className={`p-3 rounded-lg text-xs mt-3 ${
                  quizAnswer === 0 ? "bg-mint/10 border border-mint text-mint" : "bg-red-500/10 border border-red-500 text-red-400"
                }`}>
                  {quizAnswer === 0 ? (
                    <div>
                      <strong className="block mb-1 font-heading">Correct Interpretation! +150 XP Awarded</strong>
                      A low Ct value reflects early, robust exponential amplification, proving high starting target copy concentration in the patient specimen.
                    </div>
                  ) : (
                    <div>
                      <strong className="block mb-1 font-heading">Incorrect.</strong>
                      Remember: Ct is inversely proportional to pathogen concentration. A lower Ct number indicates a higher viral or bacterial pathogen load.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <p className="text-[11px] text-slate font-mono mt-3 text-center">
        *Disclaimer: All diagnostic data, amplification curves, and Ct values are simulated for educational instruction and are not intended for real-world patient diagnosis.
      </p>
    </div>
  );
}
