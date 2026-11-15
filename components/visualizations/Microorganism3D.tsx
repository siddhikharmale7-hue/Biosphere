"use client";

import React, { useState, useRef, useEffect } from "react";
import * as THREE from "three";
import { Info, RotateCw, ZoomIn, ZoomOut, Shield, Zap, Sparkles, Layers } from "lucide-react";

type OrganismType = "bacteria" | "virus" | "fungi";

interface OrganelleDetail {
  name: string;
  whatIsIt: string;
  function: string;
  survivalRole: string;
  antibioticTarget: string;
  clinicalSignificance: string;
  color: string;
}

const ORGANELLE_DATA: Record<OrganismType, Record<string, OrganelleDetail>> = {
  bacteria: {
    "Cell Wall (Peptidoglycan)": {
      name: "Bacterial Cell Wall (Peptidoglycan)",
      whatIsIt: "A rigid, polymer-crosslinked sacculus made of alternating N-acetylglucosamine (NAG) and N-acetylmuramic acid (NAM) glycan strands.",
      function: "Counteracts internal osmotic turgor pressure (up to 20 atm in Gram-positives) and preserves cellular morphology.",
      survivalRole: "Without an intact peptidoglycan matrix, the bacterium experiences osmotic lysis and perishes instantly.",
      antibioticTarget: "Targeted by Beta-lactams (Penicillins, Carbapenems, Cephalosporins) and Glycopeptides (Vancomycin) by inhibiting transpeptidase cross-linking.",
      clinicalSignificance: "Primary diagnostic differentiator for Gram staining and the highest-margin target class in pharmaceutical antibiotic history.",
      color: "#38D9E6"
    },
    "Capsule (Polysaccharide)": {
      name: "Protective Capsule (Glycocalyx)",
      whatIsIt: "A hydrated, gelatinous outer envelope predominantly composed of complex polysaccharides.",
      function: "Prevents complement-mediated opsonization and phagocytosis by neutrophils and macrophages.",
      survivalRole: "Permits systemic survival in bloodstream and immune evasion during acute bacteremia.",
      antibioticTarget: "Targeted by conjugated polysaccharide vaccines (e.g., Prevnar 13, MenACWY) rather than small-molecule antibiotics.",
      clinicalSignificance: "Major virulence factor in Streptococcus pneumoniae, Neisseria meningitidis, and Haemophilus influenzae.",
      color: "#3987FF"
    },
    "Plasma Membrane": {
      name: "Bacterial Inner Membrane",
      whatIsIt: "A phospholipid bilayer without cholesterol, packed with electron transport respiratory complexes and ATP synthases.",
      function: "Generates the proton-motive force (PMF) and regulates selective solute transport into the cytoplasm.",
      survivalRole: "Essential for cellular respiration and energy production, since bacteria lack mitochondria.",
      antibioticTarget: "Targeted by Lipopeptides (Daptomycin) and Polymyxins (Colistin), which disrupt membrane integrity causing potassium leakage.",
      clinicalSignificance: "Colistin acts as an antibiotic of last resort for pan-drug-resistant Gram-negative superbugs.",
      color: "#53D6A0"
    },
    "70S Ribosomes": {
      name: "70S Translational Ribosomes",
      whatIsIt: "Catalytic ribonucleoprotein complexes consisting of a 50S large subunit and a 30S small subunit.",
      function: "Translates messenger RNA into functional structural proteins and metabolic enzymes.",
      survivalRole: "Continuous protein synthesis is vital for bacterial proliferation and survival.",
      antibioticTarget: "Targeted by Aminoglycosides, Tetracyclines (30S subunit inhibitors) and Macrolides, Chloramphenicol (50S subunit inhibitors).",
      clinicalSignificance: "Structural divergence from eukaryotic 80S ribosomes provides broad therapeutic window without host liver/kidney cell toxicity.",
      color: "#F4C66A"
    },
    "Nucleoid (Chromosomal DNA)": {
      name: "Nucleoid (Circular DNA)",
      whatIsIt: "Supercoiled, double-stranded circular DNA genome without histones, maintained by DNA topoisomerases.",
      function: "Encodes all core metabolic enzymes, structural genes, and transcriptional regulators.",
      survivalRole: "Replication of genetic instructions preceding binary fission.",
      antibioticTarget: "Targeted by Fluoroquinolones (Ciprofloxacin, Levofloxacin) which trap Topoisomerase II (DNA gyrase) complexes causing fatal DNA double-strand breaks.",
      clinicalSignificance: "Point mutations in gyrA and parC genes represent a widespread clinical fluoroquinolone resistance pathway.",
      color: "#9875FF"
    },
    "Flagella": {
      name: "Rotary Flagellum",
      whatIsIt: "A helical protein filament composed of flagellin, anchored to a reversible rotary motor in the cell envelope.",
      function: "Drives chemotaxis, allowing bacteria to swim toward glucose/nutrients or away from toxic antimicrobials.",
      survivalRole: "Facilitates tissue invasion, catheter colonization, and biofilm initiation.",
      antibioticTarget: "Investigational motor inhibitors; also triggers strong TLR5 innate immune recognition.",
      clinicalSignificance: "Key diagnostic antigen (H antigen, e.g., in E. coli O157:H7).",
      color: "#E066FF"
    }
  },
  virus: {
    "Spike Glycoproteins": {
      name: "Surface Spike Glycoproteins",
      whatIsIt: "Trimeric class I fusion proteins embedded in the viral lipid bilayer envelope.",
      function: "Recognizes and binds specific human cell receptors (e.g., ACE2 for SARS-CoV-2, CD4 for HIV-1).",
      survivalRole: "Mediates viral entry and host cell membrane fusion.",
      antibioticTarget: "Neutralizing monoclonal antibodies (e.g., Bebtelovimab) and prophylactic mRNA/protein subunit vaccines.",
      clinicalSignificance: "High mutational plasticity enables antigenic drift and immune evasion.",
      color: "#38D9E6"
    },
    "Capsid Shell": {
      name: "Icosahedral Protein Capsid",
      whatIsIt: "A symmetrical macromolecular shell made of repeating capsomer protein subunits.",
      function: "Protects the viral nucleic acid genome against environmental degradation by nucleases.",
      survivalRole: "Maintains infectious genomic stability outside host organisms.",
      antibioticTarget: "Capsid inhibitors (e.g., Lenacapavir for multidrug-resistant HIV).",
      clinicalSignificance: "Provides structural rigidity; non-enveloped capsids survive longer on hospital surfaces.",
      color: "#9875FF"
    },
    "Viral RNA/DNA Genome": {
      name: "Viral Genome (Genetic Core)",
      whatIsIt: "Single- or double-stranded RNA or DNA molecule carrying viral replication instructions.",
      function: "Hijacks host cellular ribosomes and polymerases to produce viral progeny.",
      survivalRole: "Blueprint for virus multiplication.",
      antibioticTarget: "Nucleoside reverse transcriptase inhibitors (NRTIs) and RNA-dependent RNA polymerase (RdRp) inhibitors like Remdesivir.",
      clinicalSignificance: "Targeted by diagnostic RT-PCR assays with cycle thresholds correlating to viral load.",
      color: "#F4C66A"
    }
  },
  fungi: {
    "Chitin & Glucan Cell Wall": {
      name: "Fungal Cell Wall (Glucan-Chitin Matrix)",
      whatIsIt: "A rigid polysaccharide matrix composed of beta-1,3-glucans, beta-1,6-glucans, and chitin.",
      function: "Protects against osmotic pressure and physical shear stress in eukaryotic fungal cells.",
      survivalRole: "Vital structural framework; absence leads to cell swelling and osmotic lysis.",
      antibioticTarget: "Targeted by Echinocandins (Caspofungin, Micafungin) which inhibit 1,3-beta-glucan synthase.",
      clinicalSignificance: "Glucan is absent in human cells, providing high specificity for treating invasive candidiasis.",
      color: "#53D6A0"
    },
    "Ergosterol Cell Membrane": {
      name: "Ergosterol Membrane",
      whatIsIt: "A eukaryotic lipid bilayer containing ergosterol instead of human cholesterol.",
      function: "Maintains membrane fluidity, integrity, and transport protein function.",
      survivalRole: "Essential for cellular homeostasis and survival.",
      antibioticTarget: "Targeted by Azoles (Fluconazole, Voriconazole) inhibiting 14-alpha demethylase, and Polyenes (Amphotericin B) which bind ergosterol to form pores.",
      clinicalSignificance: "First-line clinical defense against Aspergillus, Cryptococcus, and Candida infections.",
      color: "#3987FF"
    },
    "Nucleus & Vacuole": {
      name: "Eukaryotic Nucleus & Storage Vacuole",
      whatIsIt: "Membrane-bound organelle housing linear chromosomes wrapped around histone proteins.",
      function: "Transcription, cellular metabolism, and ion storage.",
      survivalRole: "Eukaryotic gene regulation and stress response.",
      antibioticTarget: "5-Fluorocytosine (antimetabolite inhibiting fungal RNA and DNA synthesis).",
      clinicalSignificance: "Eukaryotic similarity to human cells makes antifungal drug discovery more challenging regarding off-target toxicity.",
      color: "#9875FF"
    }
  }
};

export default function Microorganism3D() {
  const [organism, setOrganism] = useState<OrganismType>("bacteria");
  const [selectedOrganelle, setSelectedOrganelle] = useState<string>("Cell Wall (Peptidoglycan)");
  const [isRotating, setIsRotating] = useState(true);
  const [activeTab, setActiveTab] = useState<"inspector" | "comparison">("inspector");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);

  // Initialize and update Three.js scene
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = canvas.parentElement?.clientWidth || 600;
    const height = 450;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;

    // Ambient and Directional Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x38d9e6, 1.2);
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x9875ff, 0.8);
    dirLight2.position.set(-5, -5, -2);
    scene.add(dirLight2);

    // Build Organism 3D Geometry Group
    const group = new THREE.Group();
    groupRef.current = group;
    scene.add(group);

    buildOrganismGeometry(group, organism);

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (groupRef.current && isRotating) {
        groupRef.current.rotation.y += 0.008;
        groupRef.current.rotation.x += 0.003;
      }
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!canvas.parentElement || !rendererRef.current) return;
      const newWidth = canvas.parentElement.clientWidth;
      camera.aspect = newWidth / height;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(newWidth, height);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [organism]);

  // Build Procedural 3D Scientific Geometry
  const buildOrganismGeometry = (parent: THREE.Group, type: OrganismType) => {
    while (parent.children.length > 0) {
      parent.remove(parent.children[0]);
    }

    if (type === "bacteria") {
      // 1. Bacterial Capsule (Outer translucent capsule)
      const capsuleGeo = new THREE.CapsuleGeometry(1.2, 2.0, 16, 32);
      const capsuleMat = new THREE.MeshStandardMaterial({
        color: 0x3987ff,
        transparent: true,
        opacity: 0.25,
        wireframe: false,
        roughness: 0.3,
      });
      const capsuleMesh = new THREE.Mesh(capsuleGeo, capsuleMat);
      parent.add(capsuleMesh);

      // 2. Cell Wall (Peptidoglycan lattice layer)
      const wallGeo = new THREE.CapsuleGeometry(1.05, 1.9, 16, 32);
      const wallMat = new THREE.MeshStandardMaterial({
        color: 0x38d9e6,
        wireframe: true,
        transparent: true,
        opacity: 0.6,
      });
      const wallMesh = new THREE.Mesh(wallGeo, wallMat);
      parent.add(wallMesh);

      // 3. Plasma Membrane (Inner membrane)
      const memGeo = new THREE.CapsuleGeometry(0.95, 1.8, 16, 32);
      const memMat = new THREE.MeshStandardMaterial({
        color: 0x53d6a0,
        transparent: true,
        opacity: 0.45,
        roughness: 0.5,
      });
      const memMesh = new THREE.Mesh(memGeo, memMat);
      parent.add(memMesh);

      // 4. Nucleoid (Supercoiled DNA inside)
      const dnaCurve = new THREE.TorusKnotGeometry(0.4, 0.12, 64, 16, 2, 3);
      const dnaMat = new THREE.MeshStandardMaterial({
        color: 0x9875ff,
        emissive: 0x673ab7,
        emissiveIntensity: 0.4,
        roughness: 0.2,
      });
      const dnaMesh = new THREE.Mesh(dnaCurve, dnaMat);
      parent.add(dnaMesh);

      // 5. Ribosomes (Scattered small spheres)
      const riboGeo = new THREE.SphereGeometry(0.05, 8, 8);
      const riboMat = new THREE.MeshStandardMaterial({ color: 0xf4c66a, roughness: 0.4 });
      for (let i = 0; i < 40; i++) {
        const ribo = new THREE.Mesh(riboGeo, riboMat);
        ribo.position.set(
          (Math.random() - 0.5) * 1.2,
          (Math.random() - 0.5) * 2.2,
          (Math.random() - 0.5) * 1.2
        );
        parent.add(ribo);
      }

      // 6. Flagella (Wavy tails at one pole)
      const flagellaCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -1.8, 0),
        new THREE.Vector3(0.3, -2.4, 0.2),
        new THREE.Vector3(-0.3, -3.0, -0.2),
        new THREE.Vector3(0.2, -3.6, 0.1),
      ]);
      const flagellaGeo = new THREE.TubeGeometry(flagellaCurve, 32, 0.04, 8, false);
      const flagellaMat = new THREE.MeshStandardMaterial({ color: 0xe066ff });
      const flagellaMesh = new THREE.Mesh(flagellaGeo, flagellaMat);
      parent.add(flagellaMesh);
    } else if (type === "virus") {
      // 1. Icosahedral Viral Capsid
      const capsidGeo = new THREE.IcosahedronGeometry(1.4, 2);
      const capsidMat = new THREE.MeshStandardMaterial({
        color: 0x9875ff,
        wireframe: false,
        roughness: 0.4,
        metalness: 0.2,
      });
      const capsidMesh = new THREE.Mesh(capsidGeo, capsidMat);
      parent.add(capsidMesh);

      // 2. Spike Glycoproteins radiating outwards
      const spikeGeo = new THREE.CylinderGeometry(0.04, 0.08, 0.7, 8);
      const spikeHeadGeo = new THREE.SphereGeometry(0.12, 8, 8);
      const spikeMat = new THREE.MeshStandardMaterial({
        color: 0x38d9e6,
        emissive: 0x20b2be,
        emissiveIntensity: 0.3,
      });

      for (let i = 0; i < 35; i++) {
        const spikeGroup = new THREE.Group();
        const cylinder = new THREE.Mesh(spikeGeo, spikeMat);
        cylinder.position.y = 0.35;
        const head = new THREE.Mesh(spikeHeadGeo, spikeMat);
        head.position.y = 0.7;
        spikeGroup.add(cylinder);
        spikeGroup.add(head);

        const phi = Math.acos(-1 + (2 * i) / 35);
        const theta = Math.sqrt(35 * Math.PI) * phi;
        const radius = 1.35;

        spikeGroup.position.set(
          radius * Math.cos(theta) * Math.sin(phi),
          radius * Math.sin(theta) * Math.sin(phi),
          radius * Math.cos(phi)
        );
        spikeGroup.lookAt(0, 0, 0);
        spikeGroup.rotateX(Math.PI / 2);
        parent.add(spikeGroup);
      }

      // 3. Viral RNA core
      const rnaGeo = new THREE.TorusGeometry(0.6, 0.15, 16, 50);
      const rnaMat = new THREE.MeshStandardMaterial({
        color: 0xf4c66a,
        wireframe: true,
        emissive: 0xf4c66a,
        emissiveIntensity: 0.3,
      });
      const rnaMesh = new THREE.Mesh(rnaGeo, rnaMat);
      parent.add(rnaMesh);
    } else {
      // Fungi (Yeast cell with budding scar)
      // 1. Main spherical eukaryotic body
      const cellGeo = new THREE.SphereGeometry(1.6, 32, 32);
      const cellMat = new THREE.MeshStandardMaterial({
        color: 0x53d6a0,
        transparent: true,
        opacity: 0.5,
        roughness: 0.4,
      });
      const cellMesh = new THREE.Mesh(cellGeo, cellMat);
      parent.add(cellMesh);

      // 2. Chitin Outer Cell Wall
      const wallGeo = new THREE.SphereGeometry(1.7, 24, 24);
      const wallMat = new THREE.MeshStandardMaterial({
        color: 0x3987ff,
        wireframe: true,
        transparent: true,
        opacity: 0.4,
      });
      const wallMesh = new THREE.Mesh(wallGeo, wallMat);
      parent.add(wallMesh);

      // 3. Budding Daughter Scar
      const budGeo = new THREE.SphereGeometry(0.7, 16, 16);
      const budMat = new THREE.MeshStandardMaterial({
        color: 0x53d6a0,
        transparent: true,
        opacity: 0.6,
      });
      const budMesh = new THREE.Mesh(budGeo, budMat);
      budMesh.position.set(1.4, 0.8, 0);
      parent.add(budMesh);

      // 4. Large Nucleus
      const nucGeo = new THREE.SphereGeometry(0.6, 16, 16);
      const nucMat = new THREE.MeshStandardMaterial({
        color: 0x9875ff,
        emissive: 0x7c4dff,
        emissiveIntensity: 0.4,
      });
      const nucMesh = new THREE.Mesh(nucGeo, nucMat);
      nucMesh.position.set(-0.3, 0.2, 0);
      parent.add(nucMesh);

      // 5. Central Storage Vacuole
      const vacGeo = new THREE.SphereGeometry(0.5, 16, 16);
      const vacMat = new THREE.MeshStandardMaterial({
        color: 0x38d9e6,
        transparent: true,
        opacity: 0.7,
      });
      const vacMesh = new THREE.Mesh(vacGeo, vacMat);
      vacMesh.position.set(0.4, -0.4, 0.2);
      parent.add(vacMesh);
    }
  };

  const currentDetails = ORGANELLE_DATA[organism];
  const selectedDetail = currentDetails[selectedOrganelle] || Object.values(currentDetails)[0];

  const handleOrganismChange = (newType: OrganismType) => {
    setOrganism(newType);
    const firstOrganelle = Object.keys(ORGANELLE_DATA[newType])[0];
    setSelectedOrganelle(firstOrganelle);
  };

  return (
    <div className="w-full rounded-2xl bg-deep/80 border border-deep-border backdrop-blur-xl p-6 shadow-card">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-4 border-b border-deep-border gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-biocyan/20 text-biocyan border border-biocyan/30">
              Interactive 3D Visualizer
            </span>
            <span className="text-xs text-slate font-mono">Real-time WebGL Engine</span>
          </div>
          <h3 className="text-xl font-heading font-bold text-softwhite mt-1">
            Microorganism Cellular Explorer
          </h3>
        </div>

        {/* Organism Selector Buttons */}
        <div className="flex items-center gap-1.5 p-1 bg-midnight/80 rounded-xl border border-deep-border">
          {(["bacteria", "virus", "fungi"] as OrganismType[]).map((type) => (
            <button
              key={type}
              onClick={() => handleOrganismChange(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                organism === type
                  ? "bg-electric text-white shadow-glow-blue"
                  : "text-slate hover:text-softwhite hover:bg-deep"
              }`}
            >
              {type === "bacteria" && "Bacteria (Prokaryote)"}
              {type === "virus" && "Virus (SARS-CoV-2)"}
              {type === "fungi" && "Fungi (Yeast)"}
            </button>
          ))}
        </div>
      </div>

      {/* Main 3D Canvas & Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-4">
        {/* Left: 3D Canvas Box */}
        <div className="lg:col-span-7 relative rounded-xl bg-midnight/90 border border-deep-border overflow-hidden flex flex-col items-center justify-center min-h-[460px]">
          <canvas ref={canvasRef} className="w-full h-[450px] cursor-grab active:cursor-grabbing" />

          {/* Floating Canvas Controls */}
          <div className="absolute top-3 left-3 flex items-center gap-2 bg-deep/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-deep-border text-xs text-slate font-mono">
            <Sparkles className="w-3.5 h-3.5 text-biocyan" />
            <span>Click & Drag to Orbit | Scroll to Zoom</span>
          </div>

          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-deep/90 backdrop-blur-md p-1.5 rounded-lg border border-deep-border">
            <button
              onClick={() => setIsRotating(!isRotating)}
              className={`p-1.5 rounded-md text-xs transition-colors ${
                isRotating ? "text-biocyan bg-biocyan/10" : "text-slate hover:text-softwhite"
              }`}
              title="Toggle Auto Rotation"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          {/* Organelle Click Pills */}
          <div className="absolute bottom-3 left-3 right-16 flex flex-wrap gap-1.5">
            {Object.keys(currentDetails).map((name) => (
              <button
                key={name}
                onClick={() => setSelectedOrganelle(name)}
                className={`px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
                  selectedOrganelle === name
                    ? "bg-biocyan text-midnight font-semibold shadow-glow"
                    : "bg-deep/80 text-slate hover:text-softwhite border border-deep-border"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Scientific Inspector Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl bg-midnight/60 border border-deep-border p-5">
          {/* Tab buttons */}
          <div className="flex items-center gap-2 border-b border-deep-border pb-3 mb-4">
            <button
              onClick={() => setActiveTab("inspector")}
              className={`flex items-center gap-1.5 text-xs font-heading font-semibold pb-1 border-b-2 transition-all ${
                activeTab === "inspector"
                  ? "border-biocyan text-biocyan"
                  : "border-transparent text-slate hover:text-softwhite"
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              Organelle Inspector
            </button>
            <button
              onClick={() => setActiveTab("comparison")}
              className={`flex items-center gap-1.5 text-xs font-heading font-semibold pb-1 border-b-2 transition-all ${
                activeTab === "comparison"
                  ? "border-neural text-neural"
                  : "border-transparent text-slate hover:text-softwhite"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Taxonomic Comparison
            </button>
          </div>

          {activeTab === "inspector" ? (
            <div className="space-y-4 overflow-y-auto max-h-[380px] pr-1">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-biocyan">
                  Active Structure
                </span>
                <h4 className="text-lg font-heading font-bold text-softwhite">
                  {selectedDetail.name}
                </h4>
              </div>

              {/* What is it */}
              <div className="p-3 rounded-lg bg-deep/50 border border-deep-border">
                <span className="text-xs font-semibold text-slate flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-biocyan" />
                  What Is It?
                </span>
                <p className="text-xs text-softwhite mt-1 leading-relaxed">
                  {selectedDetail.whatIsIt}
                </p>
              </div>

              {/* Biological Function & Survival */}
              <div className="p-3 rounded-lg bg-deep/50 border border-deep-border">
                <span className="text-xs font-semibold text-slate flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-mint" />
                  Biological Function & Survival Role
                </span>
                <p className="text-xs text-softwhite mt-1 leading-relaxed">
                  {selectedDetail.function}
                </p>
                <p className="text-xs text-slate-light mt-1.5 border-t border-deep-border/50 pt-1.5">
                  <strong className="text-mint">Survival: </strong>
                  {selectedDetail.survivalRole}
                </p>
              </div>

              {/* Antibiotic Targeting & Clinical */}
              <div className="p-3 rounded-lg bg-deep/50 border border-neural/30 shadow-glow-violet">
                <span className="text-xs font-semibold text-neural flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-neural" />
                  Therapeutic Targeting & Pharmacological Significance
                </span>
                <p className="text-xs text-softwhite mt-1 leading-relaxed">
                  {selectedDetail.antibioticTarget}
                </p>
                <div className="mt-2 pt-2 border-t border-deep-border text-[11px] text-slate font-mono">
                  <span className="text-gold font-semibold">Clinical Impact: </span>
                  {selectedDetail.clinicalSignificance}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3 overflow-y-auto max-h-[380px] text-xs">
              <h5 className="font-heading font-bold text-softwhite">
                Microorganism Kingdom Comparison Matrix
              </h5>
              <div className="rounded-lg border border-deep-border overflow-hidden">
                <table className="w-full text-left font-mono text-[11px]">
                  <thead className="bg-midnight text-slate border-b border-deep-border">
                    <tr>
                      <th className="p-2">Feature</th>
                      <th className="p-2 text-biocyan">Bacteria</th>
                      <th className="p-2 text-neural">Virus</th>
                      <th className="p-2 text-mint">Fungi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-deep-border text-slate-light">
                    <tr>
                      <td className="p-2 font-semibold text-softwhite">Cell Type</td>
                      <td className="p-2">Prokaryotic</td>
                      <td className="p-2">Acellular</td>
                      <td className="p-2">Eukaryotic</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-semibold text-softwhite">Size</td>
                      <td className="p-2">0.5 – 5 μm</td>
                      <td className="p-2">20 – 400 nm</td>
                      <td className="p-2">3 – 10 μm</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-semibold text-softwhite">Cell Wall</td>
                      <td className="p-2">Peptidoglycan</td>
                      <td className="p-2">None (Protein shell)</td>
                      <td className="p-2">Chitin & Glucan</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-semibold text-softwhite">Genome</td>
                      <td className="p-2">Circular dsDNA</td>
                      <td className="p-2">ss/ds RNA or DNA</td>
                      <td className="p-2">Linear dsDNA + Histones</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-semibold text-softwhite">Ribosomes</td>
                      <td className="p-2">70S (50S + 30S)</td>
                      <td className="p-2">None (Hijacks host)</td>
                      <td className="p-2">80S (60S + 40S)</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-semibold text-softwhite">Primary Therapy</td>
                      <td className="p-2">Antibiotics</td>
                      <td className="p-2">Antivirals / Vaccines</td>
                      <td className="p-2">Antifungals (Azoles)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-slate italic">
                *Notice how structural differences dictate selective antimicrobial drug development without host human toxicity.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
