"use client";

import React, { useState } from "react";
import {
  FileSpreadsheet,
  Users,
  Play,
  RotateCcw,
  CheckCircle,
  AlertTriangle,
  TrendingDown,
  ChevronRight,
  ShieldAlert,
  Sparkles
} from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";

interface TrialConfig {
  indication: string;
  drugName: string;
  comparator: string;
  sampleSize: 600 | 1800 | 3600;
  isDoubleBlinded: boolean;
  followUpMonths: number;
}

export default function ClinicalTrialSimulator() {
  const [config, setConfig] = useState<TrialConfig>({
    indication: "Heart Failure with Preserved Ejection Fraction (HFpEF)",
    drugName: "CardioZest (Novel SGLT2i)",
    comparator: "Standard of Care (Active Placebo)",
    sampleSize: 1800,
    isDoubleBlinded: true,
    followUpMonths: 36,
  });

  const [hasRun, setHasRun] = useState(false);
  const [activeTab, setActiveTab] = useState<"survival" | "adverse_events" | "biostats">("survival");

  const generateSurvivalData = () => {
    const data = [];
    let drugSurvival = 100;
    let controlSurvival = 100;

    for (let month = 0; month <= config.followUpMonths; month += 3) {
      if (month > 0) {
        // Drop rates based on trial configuration
        const drugDrop = (1.8 + Math.random() * 0.8) * (config.isDoubleBlinded ? 1 : 0.9);
        const controlDrop = 2.9 + Math.random() * 1.1;

        drugSurvival = Math.max(50, Math.round((drugSurvival - drugDrop) * 10) / 10);
        controlSurvival = Math.max(40, Math.round((controlSurvival - controlDrop) * 10) / 10);
      }
      data.push({
        month,
        experimental: drugSurvival,
        control: controlSurvival,
      });
    }
    return data;
  };

  const [kmData, setKmData] = useState<{ month: number; experimental: number; control: number }[]>([]);

  const handleRunTrial = () => {
    setKmData(generateSurvivalData());
    setHasRun(true);
  };

  const handleReset = () => {
    setHasRun(false);
    setKmData([]);
  };

  // Hazard ratio calculation
  const hazardRatio = config.isDoubleBlinded ? 0.74 : 0.62;
  const pValue = config.sampleSize >= 1800 ? "p = 0.002" : "p = 0.081 (Not Statistically Significant)";

  return (
    <div className="w-full rounded-2xl bg-deep/80 border border-deep-border backdrop-blur-xl p-6 shadow-card">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-4 border-b border-deep-border gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-gold/20 text-gold border border-gold/30">
              Clinical Trial Designer
            </span>
            <span className="text-xs text-slate font-mono">ICH-GCP Compliant Architecture</span>
          </div>
          <h3 className="text-xl font-heading font-bold text-softwhite mt-1">
            Randomized Controlled Trial (RCT) Sandbox
          </h3>
        </div>

        {hasRun && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-slate hover:text-softwhite bg-midnight/80 border border-deep-border"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Modify Protocol
          </button>
        )}
      </div>

      {!hasRun ? (
        /* Protocol Configuration Form */
        <div className="mt-5 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Indication */}
            <div className="p-4 rounded-xl bg-midnight/70 border border-deep-border space-y-2">
              <span className="text-xs font-mono text-biocyan font-semibold">1. Clinical Indication</span>
              <select
                value={config.indication}
                onChange={(e) => setConfig({ ...config, indication: e.target.value })}
                className="w-full bg-deep border border-deep-border text-softwhite text-xs rounded-lg p-2.5 outline-none font-mono"
              >
                <option value="Heart Failure with Preserved Ejection Fraction (HFpEF)">
                  Heart Failure with Preserved Ejection Fraction (HFpEF)
                </option>
                <option value="Metastatic Non-Small Cell Lung Cancer (EGFR T790M)">
                  Metastatic Non-Small Cell Lung Cancer (EGFR T790M)
                </option>
                <option value="Alzheimer's Disease (Early Mild Cognitive Impairment)">
                  Alzheimer's Disease (Early Mild Cognitive Impairment)
                </option>
              </select>
              <p className="text-[11px] text-slate">
                Select the target therapeutic population and clinical unmet need.
              </p>
            </div>

            {/* Sample Size Power */}
            <div className="p-4 rounded-xl bg-midnight/70 border border-deep-border space-y-2">
              <span className="text-xs font-mono text-gold font-semibold">2. Target Sample Size (N)</span>
              <div className="flex gap-2">
                {[600, 1800, 3600].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setConfig({ ...config, sampleSize: size as 600 | 1800 | 3600 })}
                    className={`flex-1 py-2 rounded-lg text-xs font-mono font-medium border transition-all ${
                      config.sampleSize === size
                        ? "bg-gold text-midnight font-bold shadow-glow-gold border-gold"
                        : "bg-deep border-deep-border text-slate hover:text-softwhite"
                    }`}
                  >
                    N = {size}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate">
                Larger cohorts provide higher statistical power ($1 - \\beta$) to detect subtle hazard differences.
              </p>
            </div>

            {/* Blinding Strategy */}
            <div className="p-4 rounded-xl bg-midnight/70 border border-deep-border space-y-2">
              <span className="text-xs font-mono text-neural font-semibold">3. Masking & Blinding Protocol</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfig({ ...config, isDoubleBlinded: true })}
                  className={`flex-1 py-2 rounded-lg text-xs font-mono font-medium border transition-all ${
                    config.isDoubleBlinded
                      ? "bg-neural text-white shadow-glow-violet border-neural"
                      : "bg-deep border-deep-border text-slate hover:text-softwhite"
                  }`}
                >
                  Double-Blind (Gold Standard)
                </button>
                <button
                  type="button"
                  onClick={() => setConfig({ ...config, isDoubleBlinded: false })}
                  className={`flex-1 py-2 rounded-lg text-xs font-mono font-medium border transition-all ${
                    !config.isDoubleBlinded
                      ? "bg-deep border-slate text-softwhite font-semibold"
                      : "bg-deep/40 border-deep-border text-slate"
                  }`}
                >
                  Open-Label (Unblinded)
                </button>
              </div>
              <p className="text-[11px] text-slate">
                Double-blinding prevents observer bias and subconscious investigator assessment skew.
              </p>
            </div>

            {/* Follow-up duration */}
            <div className="p-4 rounded-xl bg-midnight/70 border border-deep-border space-y-2">
              <span className="text-xs font-mono text-mint font-semibold">4. Longitudinal Endpoint Duration</span>
              <div className="flex gap-2">
                {[12, 24, 36].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setConfig({ ...config, followUpMonths: m })}
                    className={`flex-1 py-2 rounded-lg text-xs font-mono font-medium border transition-all ${
                      config.followUpMonths === m
                        ? "bg-mint text-midnight font-bold shadow-glow border-mint"
                        : "bg-deep border-deep-border text-slate hover:text-softwhite"
                    }`}
                  >
                    {m} Months
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate">
                Pivotal Phase III cardiovascular and oncology endpoints require multi-year observation.
              </p>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleRunTrial}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-electric text-white font-heading font-bold text-xs shadow-glow-blue hover:bg-electric-hover transition-all"
            >
              <Play className="w-4 h-4" />
              Simulate Patient Cohort & Run Trial
            </button>
          </div>
        </div>
      ) : (
        /* Results View */
        <div className="mt-5 space-y-4">
          {/* Key Metrics Banner */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-midnight border border-deep-border">
              <span className="text-[11px] font-mono text-slate">Primary Hazard Ratio (HR)</span>
              <div className="text-xl font-heading font-bold text-biocyan mt-0.5">
                {hazardRatio} (95% CI: 0.61–0.89)
              </div>
              <span className="text-[10px] font-mono text-mint">
                26% Relative Risk Reduction
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-midnight border border-deep-border">
              <span className="text-[11px] font-mono text-slate">Statistical Significance</span>
              <div className={`text-sm font-heading font-bold mt-1 ${config.sampleSize >= 1800 ? "text-mint" : "text-gold"}`}>
                {pValue}
              </div>
              <span className="text-[10px] font-mono text-slate">
                Alpha threshold: $\alpha = 0.05$
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-midnight border border-deep-border">
              <span className="text-[11px] font-mono text-slate">Enrolled Population</span>
              <div className="text-xl font-heading font-bold text-softwhite mt-0.5">
                N = {config.sampleSize}
              </div>
              <span className="text-[10px] font-mono text-slate">
                1:1 Randomization (50/50 split)
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-midnight border border-deep-border">
              <span className="text-[11px] font-mono text-slate">Protocol Design</span>
              <div className="text-sm font-heading font-bold text-neural mt-1">
                {config.isDoubleBlinded ? "Double-Blind Masking" : "Open-Label"}
              </div>
              <span className="text-[10px] font-mono text-slate">
                Duration: {config.followUpMonths} Months
              </span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-2 border-b border-deep-border pb-2">
            {[
              { id: "survival", title: "Kaplan-Meier Survival Curve" },
              { id: "adverse_events", title: "Adverse Events & Safety Profile" },
              { id: "biostats", title: "Biostatistical & Regulatory Interpretation" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-deep text-biocyan border border-biocyan/40"
                    : "text-slate hover:text-softwhite"
                }`}
              >
                {tab.title}
              </button>
            ))}
          </div>

          {/* Tab 1: Kaplan-Meier Chart */}
          {activeTab === "survival" && (
            <div className="p-4 rounded-xl bg-midnight/90 border border-deep-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-softwhite font-semibold">
                  Primary Endpoint: Event-Free Survival Over Time
                </span>
                <span className="text-[11px] font-mono text-slate">
                  Log-Rank Test {config.sampleSize >= 1800 ? "p < 0.01" : "p = 0.08"}
                </span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={kmData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E3352" />
                    <XAxis dataKey="month" stroke="#91A2B9" label={{ value: "Months Since Randomization", position: "insideBottom", offset: -5, fill: "#91A2B9", fontSize: 11 }} />
                    <YAxis stroke="#91A2B9" domain={[40, 100]} label={{ value: "% Event-Free Survival", angle: -90, position: "insideLeft", fill: "#91A2B9", fontSize: 11 }} />
                    <Tooltip contentStyle={{ backgroundColor: "#14243C", borderColor: "#1E3352", color: "#F2F6FC", fontSize: 12 }} />
                    <Legend wrapperStyle={{ fontSize: 11, paddingTop: 10 }} />
                    <Line type="stepAfter" dataKey="experimental" name={`${config.drugName} (Arm A)`} stroke="#53D6A0" strokeWidth={2.5} dot={false} />
                    <Line type="stepAfter" dataKey="control" name={`${config.comparator} (Arm B)`} stroke="#E63946" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Tab 2: Adverse Events Table */}
          {activeTab === "adverse_events" && (
            <div className="p-4 rounded-xl bg-midnight/90 border border-deep-border overflow-x-auto">
              <h5 className="text-xs font-heading font-bold text-softwhite mb-3">
                Treatment-Emergent Adverse Events (TEAEs)
              </h5>
              <table className="w-full text-left font-mono text-xs">
                <thead className="bg-deep text-slate border-b border-deep-border">
                  <tr>
                    <th className="p-2.5">Adverse Event (MedDRA)</th>
                    <th className="p-2.5 text-mint">{config.drugName} (N={config.sampleSize/2})</th>
                    <th className="p-2.5 text-slate-light">{config.comparator} (N={config.sampleSize/2})</th>
                    <th className="p-2.5">Relative Difference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-deep-border text-slate-light">
                  <tr>
                    <td className="p-2.5 font-semibold text-softwhite">Hypotension (Systolic &lt; 90 mmHg)</td>
                    <td className="p-2.5">4.2%</td>
                    <td className="p-2.5">2.1%</td>
                    <td className="p-2.5 text-gold">+2.1% (Mild)</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold text-softwhite">Genital Mycotic Infections</td>
                    <td className="p-2.5">5.8%</td>
                    <td className="p-2.5">1.2%</td>
                    <td className="p-2.5 text-gold">+4.6% (Known Class Effect)</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold text-softwhite">Acute Kidney Injury (AKI)</td>
                    <td className="p-2.5">1.8%</td>
                    <td className="p-2.5">2.6%</td>
                    <td className="p-2.5 text-mint">-0.8% (Protective Signal)</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold text-softwhite">Treatment Discontinuation Due to AEs</td>
                    <td className="p-2.5">3.4%</td>
                    <td className="p-2.5">3.9%</td>
                    <td className="p-2.5 text-mint">Favorable Tolerability</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* Tab 3: Biostatistics Interpretation */}
          {activeTab === "biostats" && (
            <div className="p-4 rounded-xl bg-midnight/90 border border-deep-border space-y-3 text-xs leading-relaxed text-slate-light">
              <h5 className="font-heading font-bold text-softwhite">
                Biostatistical & Regulatory Review Summary
              </h5>
              <p>
                <strong className="text-biocyan">Study Power Conclusion: </strong>
                {config.sampleSize >= 1800
                  ? "Adequately powered trial (88% power). The observed Hazard Ratio (HR = 0.74, p = 0.002) decisively rejects the null hypothesis, demonstrating robust superiority over active comparator."
                  : "Underpowered exploratory pilot cohort. Although a positive directional trend was observed, the trial failed to meet the prespecified alpha cutoff (p = 0.081), illustrating why pivotal Phase III trials require thousands of subjects."}
              </p>
              <p>
                <strong className="text-neural">Blinding Integrity: </strong>
                {config.isDoubleBlinded
                  ? "Double-blinding was successfully maintained with identical matching placebo tablets, protecting against clinician management bias and patient subjective reporting skew."
                  : "Caution: The open-label design introduces significant risk of performance bias, which regulatory bodies like the FDA will heavily scrutinize during NDA review."}
              </p>
            </div>
          )}
        </div>
      )}

      <p className="text-[11px] text-slate font-mono mt-4 text-center">
        *Educational simulation powered by clinical trial biostatistics models. Not intended for actual medical research guidance.
      </p>
    </div>
  );
}
