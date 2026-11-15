"use client";

import React, { useState, useRef, useEffect } from "react";
import * as THREE from "three";
import { FlaskConical, Clock, DollarSign, AlertCircle, CheckCircle2, ChevronRight, Layers, Sparkles } from "lucide-react";

interface PipelineStage {
  id: string;
  name: string;
  timeline: string;
  avgCost: string;
  successRate: string;
  scientificGoal: string;
  keyAssays: string[];
  businessImplication: string;
  color: string;
}

const STAGES: PipelineStage[] = [
  {
    id: "stage-1",
    name: "1. Target Identification & Hit Discovery",
    timeline: "Years 1 – 2",
    avgCost: "$50M – $80M",
    successRate: "~50%",
    scientificGoal: "Identify biological macromolecule targets (kinases, GPCRs, nuclear receptors) causally implicated in disease pathology and screen chemical libraries (HTS).",
    keyAssays: ["CRISPR functional genomics knockout", "Surface Plasmon Resonance (SPR) binding kinetics", "High-Throughput Fluorescence Screening (1M+ compounds)"],
    businessImplication: "Patent filing begins immediately. Strong target validation lowers subsequent downstream attrition.",
    color: "#38D9E6"
  },
  {
    id: "stage-2",
    name: "2. Preclinical Development & ADMET",
    timeline: "Years 3 – 5",
    avgCost: "$120M – $180M",
    successRate: "~35%",
    scientificGoal: "Optimize lead compounds for oral bioavailability, metabolic stability, therapeutic index, and absence of mutagenicity (Ames test) and cardiotoxicity (hERG channel assay).",
    keyAssays: ["Hepatic microsome CYP450 clearance", "GLP Toxicology in rodent and non-rodent species", "Formulation solubility & crystallization"],
    businessImplication: "Filing Investigational New Drug (IND) application with FDA CDER. Critical inflection point for venture capital funding.",
    color: "#3987FF"
  },
  {
    id: "stage-3",
    name: "3. Phase I Clinical Trials (Safety)",
    timeline: "Years 5 – 7",
    avgCost: "$80M – $120M",
    successRate: "~70%",
    scientificGoal: "Evaluate safety, tolerability, pharmacokinetics (ADME), and Maximum Tolerated Dose (MTD) in 20 to 80 healthy adult volunteers.",
    keyAssays: ["Single Ascending Dose (SAD)", "Multiple Ascending Dose (MAD)", "Food-effect pharmacokinetic curves"],
    businessImplication: "First-in-human milestone. Establishes safe dosing range for therapeutic evaluation.",
    color: "#53D6A0"
  },
  {
    id: "stage-4",
    name: "4. Phase II Clinical Trials (Proof of Concept)",
    timeline: "Years 7 – 9",
    avgCost: "$200M – $300M",
    successRate: "~30% (Steepest Attrition)",
    scientificGoal: "Demonstrate clinical efficacy and dose-response in 100 to 300 patients with the target disease; monitor adverse event profile.",
    keyAssays: ["Phase IIa Proof of Mechanism", "Phase IIb Dose Ranging Study", "Surrogate biomarker endpoint validation"],
    businessImplication: "Highest risk hurdle in biopharma. Positive Phase II data triggers corporate licensing deals and IPO liquidity.",
    color: "#F4C66A"
  },
  {
    id: "stage-5",
    name: "5. Phase III Pivotal Trials (Registration)",
    timeline: "Years 9 – 12",
    avgCost: "$400M – $800M",
    successRate: "~55%",
    scientificGoal: "Multi-center, randomized, double-blind trials in 1,000 to 5,000+ patients comparing experimental drug against standard of care.",
    keyAssays: ["Pivotal primary clinical endpoint assessment", "Long-term safety & drug-drug interaction registry", "Subgroup demographic stratification"],
    businessImplication: "Single largest capital expenditure. Forms core evidentiary dossier for regulatory approval.",
    color: "#9875FF"
  },
  {
    id: "stage-6",
    name: "6. Regulatory Review & Approval",
    timeline: "Years 12 – 13",
    avgCost: "$50M – $100M",
    successRate: "~85%",
    scientificGoal: "FDA (CDER/CBER) and EMA expert panel review of New Drug Application (NDA) or Biologics License Application (BLA) dossiers.",
    keyAssays: ["FDA Advisory Committee AdCom public hearing", "Pre-Approval Inspection (PAI) of cGMP manufacturing sites", "Risk Evaluation and Mitigation Strategies (REMS)"],
    businessImplication: "Determines drug label indications, black box warnings, and exclusivity duration.",
    color: "#38D9E6"
  },
  {
    id: "stage-7",
    name: "7. Commercialization & Phase IV Surveillance",
    timeline: "Year 14+ Post-Launch",
    avgCost: "$200M+ Marketing & Access",
    successRate: "Ongoing",
    scientificGoal: "Post-marketing safety surveillance tracking real-world evidence (RWE), rare adverse drug reactions, and expanded indications.",
    keyAssays: ["FAERS spontaneous adverse event database monitoring", "Phase IV pragmatic real-world observational trials", "Comparative effectiveness research"],
    businessImplication: "Market access, formulary inclusion (Tier 1 vs Tier 3 copay), and lifecycle management before patent expiry.",
    color: "#53D6A0"
  }
];

export default function DrugPipeline3D() {
  const [selectedStageIndex, setSelectedStageIndex] = useState<number>(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // 3D Molecular Ligand-Receptor Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = canvas.parentElement?.clientWidth || 500;
    const height = 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(width, height);

    const light1 = new THREE.DirectionalLight(0xffffff, 1);
    light1.position.set(3, 4, 3);
    scene.add(light1);

    const light2 = new THREE.AmbientLight(0x9875ff, 0.5);
    scene.add(light2);

    // Group for macromolecule + drug ligand
    const group = new THREE.Group();
    scene.add(group);

    // Protein receptor cavity
    const receptorGeo = new THREE.TorusKnotGeometry(1.2, 0.35, 64, 16, 2, 3);
    const receptorMat = new THREE.MeshStandardMaterial({
      color: 0x1e3352,
      wireframe: true,
      roughness: 0.3,
    });
    const receptor = new THREE.Mesh(receptorGeo, receptorMat);
    group.add(receptor);

    // Small molecule drug ligand in pocket
    const ligandGeo = new THREE.IcosahedronGeometry(0.5, 1);
    const ligandMat = new THREE.MeshStandardMaterial({
      color: 0x38d9e6,
      emissive: 0x38d9e6,
      emissiveIntensity: 0.5,
      roughness: 0.2,
    });
    const ligand = new THREE.Mesh(ligandGeo, ligandMat);
    group.add(ligand);

    let animId: number;
    let time = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      time += 0.02;
      group.rotation.y += 0.008;
      group.rotation.x += 0.004;

      // Ligand binding oscillation
      ligand.position.x = Math.sin(time) * 0.25;
      ligand.position.y = Math.cos(time * 1.5) * 0.25;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!canvas.parentElement) return;
      const nw = canvas.parentElement.clientWidth;
      camera.aspect = nw / height;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, height);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  const currentStage = STAGES[selectedStageIndex];

  return (
    <div className="w-full rounded-2xl bg-deep/80 border border-deep-border backdrop-blur-xl p-6 shadow-card">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-4 border-b border-deep-border gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-neural/20 text-neural border border-neural/30">
              Interactive 7-Stage Pipeline
            </span>
            <span className="text-xs text-slate font-mono">12-Year Translation Cycle</span>
          </div>
          <h3 className="text-xl font-heading font-bold text-softwhite mt-1">
            Drug Discovery & Development Architecture
          </h3>
        </div>
      </div>

      {/* Interactive Horizontal Pipeline Timeline */}
      <div className="overflow-x-auto py-5">
        <div className="flex items-center gap-2 min-w-[750px]">
          {STAGES.map((stage, idx) => (
            <React.Fragment key={stage.id}>
              <button
                onClick={() => setSelectedStageIndex(idx)}
                className={`flex-1 p-3 rounded-xl border text-left transition-all ${
                  selectedStageIndex === idx
                    ? "bg-deep border-biocyan shadow-glow scale-[1.02]"
                    : "bg-midnight/70 border-deep-border hover:border-slate/50 text-slate"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono text-slate">Phase {idx + 1}</span>
                  <span className="text-[10px] font-mono text-gold">{stage.timeline}</span>
                </div>
                <h5 className="font-heading font-semibold text-softwhite text-xs line-clamp-1">
                  {stage.name.split(". ")[1]}
                </h5>
                <span className="text-[10px] font-mono text-mint mt-1 block">
                  Success: {stage.successRate}
                </span>
              </button>
              {idx < STAGES.length - 1 && (
                <ChevronRight className="w-4 h-4 text-slate shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Stage Detail Deep Dive */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2">
        {/* Left 3D Pocket Visualization */}
        <div className="lg:col-span-5 relative rounded-xl bg-midnight/90 border border-deep-border overflow-hidden flex flex-col items-center justify-center p-4">
          <canvas ref={canvasRef} className="w-full h-[280px]" />
          <div className="absolute bottom-3 text-center">
            <span className="text-xs font-mono text-softwhite font-semibold">
              3D Ligand-Receptor Docking Simulation
            </span>
            <p className="text-[11px] font-mono text-biocyan">
              Therapeutic Target Binding Pocket ($K_d = 4.2$ nM)
            </p>
          </div>
        </div>

        {/* Right Stage Metrics & Info */}
        <div className="lg:col-span-7 rounded-xl bg-midnight/60 border border-deep-border p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-heading font-bold text-softwhite">
              {currentStage.name}
            </h4>
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="flex items-center gap-1 text-gold">
                <Clock className="w-3.5 h-3.5" /> {currentStage.timeline}
              </span>
              <span className="flex items-center gap-1 text-mint">
                <DollarSign className="w-3.5 h-3.5" /> {currentStage.avgCost}
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-deep/50 border border-deep-border">
            <span className="text-xs font-semibold text-biocyan flex items-center gap-1.5">
              <FlaskConical className="w-3.5 h-3.5" />
              Scientific Objective & Experimental Focus
            </span>
            <p className="text-xs text-softwhite mt-1 leading-relaxed">
              {currentStage.scientificGoal}
            </p>
          </div>

          <div className="p-3 rounded-lg bg-deep/50 border border-deep-border">
            <span className="text-xs font-semibold text-softwhite">
              Standard Analytical Assays & Endpoints:
            </span>
            <ul className="mt-2 space-y-1">
              {currentStage.keyAssays.map((assay, i) => (
                <li key={i} className="text-xs font-mono text-slate-light flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-biocyan" />
                  {assay}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-3.5 rounded-lg bg-deep/50 border border-neural/30 shadow-glow-violet">
            <span className="text-xs font-semibold text-neural flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" />
              Healthcare Business & Commercial Impact
            </span>
            <p className="text-xs text-softwhite mt-1 leading-relaxed">
              {currentStage.businessImplication}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
