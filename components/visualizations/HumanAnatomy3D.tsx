"use client";

import React, { useState, useRef, useEffect } from "react";
import * as THREE from "three";
import { Heart, Activity, AlertCircle, CheckCircle2, ShieldCheck, Stethoscope, ChevronRight } from "lucide-react";

type OrganType = "heart" | "lungs" | "brain" | "pancreas";

interface OrganDetail {
  name: string;
  normalPhysiology: string;
  pathologyCondition: string;
  diseaseMechanism: string;
  keyBiomarkers: string[];
  medTechTherapeutics: string;
  colorHealthy: number;
  colorDiseased: number;
}

const ORGANS: Record<OrganType, OrganDetail> = {
  heart: {
    name: "Cardiovascular Engine: Human Heart",
    normalPhysiology: "Four-chambered muscular organ delivering cardiac output of 5 L/min. Left ventricle generates 120 mmHg systolic pressure to supply oxygenated blood through the systemic circulation, guided by SA-to-AV nodal electrical synchrony.",
    pathologyCondition: "Acute Myocardial Infarction & Ischemic Heart Disease",
    diseaseMechanism: "Rupture of an unstable atherosclerotic plaque in the Left Anterior Descending (LAD) coronary artery induces platelet aggregation, occlusive thrombosis, and cardiomyocyte ischemic necrosis within 20 minutes.",
    keyBiomarkers: ["High-Sensitivity Cardiac Troponin I (hs-cTnI > 14 ng/L)", "B-type Natriuretic Peptide (BNP)", "Creatine Kinase-MB (CK-MB)"],
    medTechTherapeutics: "Percutaneous Coronary Intervention (PCI) with Drug-Eluting Stents (DES), Dual Antiplatelet Therapy (Aspirin + P2Y12 inhibitor), and mechanical ventricular assist devices (Impella).",
    colorHealthy: 0xe63946,
    colorDiseased: 0x4a151d,
  },
  lungs: {
    name: "Respiratory Apparatus: Bilateral Lungs & Alveoli",
    normalPhysiology: "Branching bronchial tree terminating in 400 million micro-alveoli. Type II pneumocytes secrete pulmonary surfactant reducing surface tension, ensuring effortless gas diffusion across a 0.5-micron capillary barrier.",
    pathologyCondition: "Chronic Obstructive Pulmonary Disease (COPD) & Emphysema",
    diseaseMechanism: "Chronic exposure to inhaled noxious particulates triggers neutrophil elastase release, destroying alveolar elastin walls, creating bullae, and trapping air during expiration ($FEV_1/FVC < 0.70$).",
    keyBiomarkers: ["Spirometry $FEV_1$ decline", "Arterial Blood Gas ($PaO_2 < 60$ mmHg, $PaCO_2$ elevation)", "Alpha-1 Antitrypsin levels"],
    medTechTherapeutics: "Long-Acting Muscarinic Antagonists (LAMA / LAlcohol), smart connected inhalers with digital adherence sensors, and endobronchial lung volume reduction valves.",
    colorHealthy: 0x53d6a0,
    colorDiseased: 0x2d4b3c,
  },
  brain: {
    name: "Central Nervous System: Cerebrum & Cortical Networks",
    normalPhysiology: "Consumes 20% of resting human oxygen despite accounting for only 2% of body mass. Composed of 86 billion neurons communicating through synaptic electro-chemical neurotransmitter release.",
    pathologyCondition: "Acute Ischemic Stroke (Large Vessel Occlusion)",
    diseaseMechanism: "Embolic thrombo-embolism lodges in the Middle Cerebral Artery (MCA). Lack of collateral perfusion causes immediate ATP depletion, cytotoxic edema, and rapid penumbral cell death at 1.9 million neurons per minute.",
    keyBiomarkers: ["Non-contrast head CT ASPECTS score", "CT Perfusion ischemic core vs penumbra volume", "Diffusion-Weighted MRI restriction"],
    medTechTherapeutics: "Intravenous tissue plasminogen activator (IV tPA / Tenecteplase within 4.5 hours) and catheter-based Mechanical Endovascular Thrombectomy (EVT) within 24 hours.",
    colorHealthy: 0x9875ff,
    colorDiseased: 0x3e2b5e,
  },
  pancreas: {
    name: "Metabolic Homeostasis: Endocrine Pancreas",
    normalPhysiology: "Islets of Langerhans contain beta cells that sense blood glucose via GLUT2 and secrete insulin to drive systemic glucose uptake into skeletal muscle and adipose tissue.",
    pathologyCondition: "Type 2 Diabetes Mellitus & Beta-Cell Glucotoxicity",
    diseaseMechanism: "Peripheral insulin resistance combined with chronic hyperinsulinemia induces endoplasmic reticulum stress, progressive beta-cell apoptosis, and systemic microvascular end-organ damage.",
    keyBiomarkers: ["Hemoglobin A1c (HbA1c >= 6.5%)", "Fasting Plasma Glucose (>= 126 mg/dL)", "C-peptide secretion levels"],
    medTechTherapeutics: "Continuous Glucose Monitors (CGM - Dexcom G7, Abbott Libre), SGLT2 inhibitors (Empagliflozin), GLP-1/GIP receptor co-agonists (Tirzepatide), and automated insulin delivery closed-loop pumps.",
    colorHealthy: 0xf4c66a,
    colorDiseased: 0x6e5223,
  }
};

export default function HumanAnatomy3D() {
  const [selectedOrgan, setSelectedOrgan] = useState<OrganType>("heart");
  const [isDiseased, setIsDiseased] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const organMeshRef = useRef<THREE.Mesh | null>(null);
  const pulseGroupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = canvas.parentElement?.clientWidth || 550;
    const height = 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lighting
    const amb = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(amb);

    const light1 = new THREE.DirectionalLight(0x3987ff, 1.2);
    light1.position.set(4, 5, 4);
    scene.add(light1);

    const light2 = new THREE.DirectionalLight(0x38d9e6, 0.8);
    light2.position.set(-4, -4, 2);
    scene.add(light2);

    const group = new THREE.Group();
    pulseGroupRef.current = group;
    scene.add(group);

    const organData = ORGANS[selectedOrgan];
    const organColor = isDiseased ? organData.colorDiseased : organData.colorHealthy;

    // Procedural 3D anatomical organ geometry
    let mesh: THREE.Mesh;
    if (selectedOrgan === "heart") {
      const heartShape = new THREE.SphereGeometry(1.4, 32, 32);
      heartShape.scale(1, 1.25, 0.85);
      const mat = new THREE.MeshStandardMaterial({
        color: organColor,
        roughness: 0.35,
        metalness: 0.1,
        emissive: isDiseased ? 0x220000 : 0x440011,
        emissiveIntensity: 0.25,
      });
      mesh = new THREE.Mesh(heartShape, mat);
      group.add(mesh);

      // Aorta & Pulmonary Arteries arching on top
      const aortaCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.2, 0),
        new THREE.Vector3(0.3, 1.9, 0),
        new THREE.Vector3(0.8, 2.0, -0.2),
        new THREE.Vector3(1.1, 1.3, -0.3),
      ]);
      const aortaGeo = new THREE.TubeGeometry(aortaCurve, 20, 0.25, 12, false);
      const aortaMat = new THREE.MeshStandardMaterial({ color: 0x3987ff, roughness: 0.3 });
      group.add(new THREE.Mesh(aortaGeo, aortaMat));
    } else if (selectedOrgan === "lungs") {
      // Left and right lung lobes
      const leftGeo = new THREE.SphereGeometry(1.1, 24, 24);
      leftGeo.scale(0.8, 1.6, 0.9);
      const rightGeo = new THREE.SphereGeometry(1.2, 24, 24);
      rightGeo.scale(0.85, 1.6, 0.9);

      const mat = new THREE.MeshStandardMaterial({
        color: organColor,
        roughness: 0.5,
        wireframe: isDiseased,
      });

      const left = new THREE.Mesh(leftGeo, mat);
      left.position.x = -1.1;
      const right = new THREE.Mesh(rightGeo, mat);
      right.position.x = 1.1;

      mesh = left;
      group.add(left);
      group.add(right);

      // Central trachea tube
      const tracGeo = new THREE.CylinderGeometry(0.2, 0.2, 1.8, 16);
      const tracMat = new THREE.MeshStandardMaterial({ color: 0x38d9e6, roughness: 0.4 });
      const trac = new THREE.Mesh(tracGeo, tracMat);
      trac.position.y = 1.4;
      group.add(trac);
    } else if (selectedOrgan === "brain") {
      const brainGeo = new THREE.SphereGeometry(1.5, 32, 32);
      brainGeo.scale(1.2, 1, 1.3);
      const mat = new THREE.MeshStandardMaterial({
        color: organColor,
        roughness: 0.3,
        wireframe: isDiseased,
        emissive: isDiseased ? 0x1f0f2f : 0x4a148c,
        emissiveIntensity: 0.3,
      });
      mesh = new THREE.Mesh(brainGeo, mat);
      group.add(mesh);
    } else {
      // Pancreas
      const pancGeo = new THREE.TorusGeometry(1.2, 0.35, 16, 40, Math.PI * 1.3);
      const mat = new THREE.MeshStandardMaterial({
        color: organColor,
        roughness: 0.4,
      });
      mesh = new THREE.Mesh(pancGeo, mat);
      group.add(mesh);
    }

    organMeshRef.current = mesh;

    let time = 0;
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      time += 0.03;

      if (group) {
        group.rotation.y += 0.007;

        // Realistic rhythmic anatomical pumping
        if (selectedOrgan === "heart") {
          const beat = Math.sin(time * 3) * 0.08 + (Math.sin(time * 6) > 0.8 ? 0.06 : 0);
          group.scale.set(1 + beat, 1 + beat, 1 + beat);
        } else if (selectedOrgan === "lungs") {
          const breath = Math.sin(time * 1.5) * 0.06;
          group.scale.set(1 + breath, 1 + breath, 1 + breath);
        }
      }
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
  }, [selectedOrgan, isDiseased]);

  const currentOrgan = ORGANS[selectedOrgan];

  return (
    <div className="w-full rounded-2xl bg-deep/80 border border-deep-border backdrop-blur-xl p-6 shadow-card">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-4 border-b border-deep-border gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-electric/20 text-electric border border-electric/30">
              Human Anatomy 3D
            </span>
            <span className="text-xs text-slate font-mono">Hemodynamics & Pathology</span>
          </div>
          <h3 className="text-xl font-heading font-bold text-softwhite mt-1">
            Organ Morphology & Disease Comparison
          </h3>
        </div>

        {/* Organ Switcher */}
        <div className="flex items-center gap-1.5 p-1 bg-midnight/80 rounded-xl border border-deep-border">
          {(["heart", "lungs", "brain", "pancreas"] as OrganType[]).map((type) => (
            <button
              key={type}
              onClick={() => setSelectedOrgan(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                selectedOrgan === type
                  ? "bg-electric text-white shadow-glow-blue"
                  : "text-slate hover:text-softwhite hover:bg-deep"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-4">
        {/* Left 3D Viewport */}
        <div className="lg:col-span-7 relative rounded-xl bg-midnight/90 border border-deep-border overflow-hidden flex flex-col items-center justify-center min-h-[440px]">
          <canvas ref={canvasRef} className="w-full h-[420px] cursor-grab active:cursor-grabbing" />

          {/* Pathology State Toggle Button */}
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-deep/90 backdrop-blur-md p-1.5 rounded-xl border border-deep-border shadow-card">
            <button
              onClick={() => setIsDiseased(false)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                !isDiseased
                  ? "bg-mint text-midnight shadow-glow"
                  : "text-slate hover:text-softwhite"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Healthy State
            </button>
            <button
              onClick={() => setIsDiseased(true)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                isDiseased
                  ? "bg-red-500 text-white shadow-lg shadow-red-500/30"
                  : "text-slate hover:text-softwhite"
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              Diseased State
            </button>
          </div>

          {/* Status Badge */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-deep/90 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-deep-border text-xs">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isDiseased ? "bg-red-500 animate-pulse" : "bg-mint animate-pulse"
              }`}
            />
            <span className="font-mono text-softwhite">
              {isDiseased ? `Pathology: ${currentOrgan.pathologyCondition}` : "Physiological Homeostasis"}
            </span>
          </div>
        </div>

        {/* Right Info Details */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl bg-midnight/60 border border-deep-border p-5 space-y-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-electric">
              Organ Architecture
            </span>
            <h4 className="text-lg font-heading font-bold text-softwhite">
              {currentOrgan.name}
            </h4>
          </div>

          {/* Normal Physiology */}
          <div className="p-3.5 rounded-lg bg-deep/50 border border-deep-border">
            <span className="text-xs font-semibold text-mint flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              Normal Physiology & Hemodynamics
            </span>
            <p className="text-xs text-softwhite mt-1.5 leading-relaxed">
              {currentOrgan.normalPhysiology}
            </p>
          </div>

          {/* Pathological State */}
          <div className={`p-3.5 rounded-lg transition-all ${
            isDiseased ? "bg-red-950/30 border border-red-500/40" : "bg-deep/50 border border-deep-border"
          }`}>
            <span className="text-xs font-semibold text-red-400 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" />
              {currentOrgan.pathologyCondition}
            </span>
            <p className="text-xs text-softwhite mt-1.5 leading-relaxed">
              {currentOrgan.diseaseMechanism}
            </p>
          </div>

          {/* Diagnostic Biomarkers */}
          <div className="p-3 rounded-lg bg-deep/50 border border-deep-border">
            <span className="text-xs font-semibold text-gold flex items-center gap-1.5">
              <Stethoscope className="w-3.5 h-3.5" />
              Key Clinical Diagnostic Biomarkers
            </span>
            <ul className="mt-2 space-y-1">
              {currentOrgan.keyBiomarkers.map((b, i) => (
                <li key={i} className="text-xs font-mono text-slate-light flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* MedTech & Pharma Solutions */}
          <div className="p-3 rounded-lg bg-deep/50 border border-neural/30 shadow-glow-violet">
            <span className="text-xs font-semibold text-neural flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              MedTech & Pharmaceutical Intervention
            </span>
            <p className="text-xs text-softwhite mt-1 leading-relaxed">
              {currentOrgan.medTechTherapeutics}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
