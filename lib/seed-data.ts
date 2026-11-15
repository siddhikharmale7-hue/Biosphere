import { LearningModule, Lesson, Quiz, Achievement, CareerChallenge } from "@/types";

export const INITIAL_MODULES: LearningModule[] = [
  {
    id: "mod-1",
    slug: "microworld",
    title: "MicroWorld",
    tagline: "Explore the invisible architecture of microorganisms",
    description: "Dive into the microscopic universe. Explore 3D bacterial morphology, viral replication machinery, fungal biology, and molecular mechanisms of antimicrobial resistance.",
    accentColor: "#38D9E6",
    glowColor: "rgba(56, 217, 230, 0.35)",
    iconName: "BinaryTree",
    imageUrl: "https://images.unsplash.com/photo-1583912267670-6575ad362e4a?auto=format&fit=crop&w=1200&q=80",
    totalLessons: 12,
    estimatedHours: 14,
    topics: [
      "Introduction to Microbiology",
      "Bacterial Cell Structure & Peptidoglycan",
      "Gram-Positive vs Gram-Negative",
      "Bacterial Growth & Binary Fission",
      "Microbial Genetics & Plasmids",
      "Viruses & Viral Lytic/Lysogenic Cycles",
      "Fungi & Pathogenic Eukaryotes",
      "Innate & Adaptive Immunology",
      "Antibiotics & Molecular Mechanisms",
      "Antimicrobial Resistance (AMR)",
      "Infection & Virulence Factors",
      "Microbial Biotechnology & Synthetic Biology"
    ],
    features: ["Interactive 3D Cell Explorer", "Antibiotic Targeting Visualizer", "Gram Stain Simulator"],
    displayOrder: 1,
    published: true,
  },
  {
    id: "mod-2",
    slug: "human-body",
    title: "Human Body Explorer",
    tagline: "High-fidelity 3D human anatomy, physiology, and pathology",
    description: "Navigate organ systems in real-time 3D. Compare healthy organs with diseased states like myocardial infarction, COPD, and diabetic neuropathy.",
    accentColor: "#3987FF",
    glowColor: "rgba(57, 135, 255, 0.35)",
    iconName: "Activity",
    imageUrl: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=1200&q=80",
    totalLessons: 13,
    estimatedHours: 16,
    topics: [
      "Human Cell Biology & Signal Transduction",
      "Cardiovascular System & Hemodynamics",
      "Nervous System & Synaptic Plasticity",
      "Respiratory System & Gas Exchange",
      "Digestive System & Gut Microbiome",
      "Endocrine System & Hormonal Feedback",
      "Lymphatic & Immune Surveillance",
      "Musculoskeletal Architecture",
      "Renal Physiology & Fluid Homeostasis",
      "Pathology of Common Human Diseases",
      "Type 1 & Type 2 Diabetes Pathogenesis",
      "Atherosclerosis & Ischemic Heart Disease",
      "Oncogenesis & Cancer Hallmarks"
    ],
    features: ["3D Organ Rotation & Dissection", "Healthy vs Diseased Comparison", "Hemodynamic Blood Flow Simulator"],
    displayOrder: 2,
    published: true,
  },
  {
    id: "mod-3",
    slug: "pharmalab",
    title: "PharmaLab",
    tagline: "From hit-to-lead target discovery to commercial drug approval",
    description: "Master medicinal chemistry, pharmacokinetics (ADME), formulation science, clinical trial phases, regulatory affairs, and post-market surveillance.",
    accentColor: "#9875FF",
    glowColor: "rgba(152, 117, 255, 0.35)",
    iconName: "FlaskConical",
    imageUrl: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80",
    totalLessons: 12,
    estimatedHours: 15,
    topics: [
      "Introduction to Pharmaceutical Sciences",
      "Target Identification & Validation",
      "High-Throughput Screening & Hit-to-Lead",
      "Pharmacodynamics & Receptor Theory",
      "Pharmacokinetics (ADME Profiling)",
      "Hepatic Cytochrome P450 Metabolism",
      "Dosage Forms & Lipid Nanoparticles",
      "Clinical Trial Phases (Phase I to IV)",
      "GMP Manufacturing & Scale-Up",
      "Analytical Quality Control (HPLC/Mass Spec)",
      "Pharmacovigilance & Adverse Event Reporting",
      "Market Access & Pharmaceutical Commercialization"
    ],
    features: ["Interactive 7-Stage Drug Pipeline", "ADME Parameter Sandbox", "Receptor Binding Simulation"],
    displayOrder: 3,
    published: true,
  },
  {
    id: "mod-4",
    slug: "diagnostics",
    title: "Diagnostic World",
    tagline: "Simulated laboratory diagnostics and medical testing technologies",
    description: "Run virtual PCR assays, interpret ELISA multi-well plates, calculate diagnostic sensitivity/specificity, and explore automated clinical analyzers.",
    accentColor: "#53D6A0",
    glowColor: "rgba(83, 214, 160, 0.35)",
    iconName: "Microscope",
    imageUrl: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80",
    totalLessons: 12,
    estimatedHours: 13,
    topics: [
      "Introduction to Clinical Laboratory Medicine",
      "Polymerase Chain Reaction (PCR & qPCR)",
      "Reverse Transcription PCR (RT-PCR)",
      "ELISA Immunoassays & Optical Density",
      "Clinical Hematology & Flow Cytometry",
      "Clinical Microbiology & Culture Media",
      "Histopathology & Biomarker Staining",
      "Next-Gen Sequencing (NGS) in Oncology",
      "Point-of-Care Testing (POCT) Engineering",
      "Analytical Sensitivity vs Specificity",
      "Positive & Negative Predictive Values (PPV/NPV)",
      "CLIA, CAP & ISO 15189 Quality Management"
    ],
    features: ["Virtual PCR Thermal Cycler Simulator", "Sample-to-Result Flow", "Sensitivity & Specificity Calculator"],
    displayOrder: 4,
    published: true,
  },
  {
    id: "mod-5",
    slug: "clinical-research",
    title: "Clinical Research Hub",
    tagline: "Rigorous trial design, biostatistics, and regulatory compliance",
    description: "Design randomized controlled clinical trials, calculate sample size power, understand double-blinding, Kaplan-Meier curves, and ICH-GCP ethical frameworks.",
    accentColor: "#F4C66A",
    glowColor: "rgba(244, 198, 106, 0.35)",
    iconName: "FileSpreadsheet",
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    totalLessons: 12,
    estimatedHours: 14,
    topics: [
      "Clinical Research Methodology",
      "Investigator-Initiated vs Sponsor Trials",
      "Clinical Trial Phases (Phase I, II, III, IV)",
      "Randomization Strategies & Stratification",
      "Control Groups & Active Comparators",
      "Placebo Effect & Double-Blinded Protocols",
      "Informed Consent & IRB / Ethics Committees",
      "Declaration of Helsinki & ICH-GCP Guidelines",
      "Electronic Data Capture (EDC) & CDISC Standards",
      "Adverse Events & Serious Adverse Events (SAEs)",
      "Evidence-Based Medicine & Meta-Analyses",
      "Survival Analysis & Hazard Ratios"
    ],
    features: ["RCT Trial Designer Sandbox", "Kaplan-Meier Curve Generator", "Protocol Deviation Solver"],
    displayOrder: 5,
    published: true,
  },
  {
    id: "mod-6",
    slug: "healthcare-business",
    title: "Healthcare Business School",
    tagline: "Bridging scientific breakthrough with commercial execution",
    description: "Master healthcare economics, reimbursement codes (CPT/HCPCS), hospital procurement, product positioning, unit economics, and healthtech Go-To-Market strategies.",
    accentColor: "#3987FF",
    glowColor: "rgba(57, 135, 255, 0.35)",
    iconName: "Briefcase",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    totalLessons: 18,
    estimatedHours: 20,
    topics: [
      "The Global Healthcare Ecosystem",
      "Biopharmaceutical Business Models",
      "Hospital Administration & P&L",
      "Reference Lab & Diagnostics Economics",
      "Healthcare Product Management Fundamentals",
      "Product Lifecycle Management (PLM)",
      "HealthTech Product Strategy & Moats",
      "Clinical User Discovery & Field Research",
      "Stakeholder Mapping: Payer, Provider, Patient",
      "Healthcare Value Proposition Design",
      "Product Positioning & Differentiation",
      "Pricing Strategies: Value-Based vs Cost-Plus",
      "Reimbursement Pathways (FDA 510k/PMA to CPT codes)",
      "Market Access & Formulary Inclusion",
      "Healthcare SaaS & MedTech KPIs (CAC, LTV, ARR)",
      "Competitive Intelligence & Landscape Analysis",
      "Enterprise Hospital Procurement Cycles",
      "Comprehensive Go-To-Market (GTM) Architecture"
    ],
    features: ["Diagnostic Product Launch Simulator", "Healthcare Business Model Canvas", "Unit Economics Calculator"],
    displayOrder: 6,
    published: true,
  },
  {
    id: "mod-7",
    slug: "future-healthcare",
    title: "Future of Healthcare",
    tagline: "AI diagnostics, CRISPR genomics, synthetic biology, and digital therapeutics",
    description: "Examine transformative technologies reshaping 21st century medicine. Study multi-modal LLMs in triage, mRNA vaccines, decentralized trials, and remote patient monitoring.",
    accentColor: "#38D9E6",
    glowColor: "rgba(56, 217, 230, 0.35)",
    iconName: "Cpu",
    imageUrl: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=80",
    totalLessons: 12,
    estimatedHours: 12,
    topics: [
      "Artificial Intelligence in Clinical Diagnostics",
      "Foundation Models & Clinical LLMs",
      "CRISPR-Cas9 & Base Editing Therapeutics",
      "Whole Genome Sequencing & Polygenic Risk Scores",
      "Personalized Medicine & Pharmacogenomics",
      "Next-Gen Medical Devices & Sensor Physics",
      "Continuous Biosensors & Wearable Telemetry",
      "Digital Health Therapeutics (DTx) & FDA Clearances",
      "Decentralized Clinical Trials & Virtual Care",
      "Hospital-at-Home Infrastructure",
      "Synthetic Biology for Biomanufacturing",
      "Future Investment Trends in HealthTech & BioTech"
    ],
    features: ["AI Diagnostic Neural Net Visualizer", "Gene Editing Interactive Tool", "Future HealthTech Radar"],
    displayOrder: 7,
    published: true,
  },
];

export const INITIAL_LESSONS: Lesson[] = [
  // MICROWORLD
  {
    id: "les-micro-1",
    moduleId: "mod-1",
    moduleSlug: "microworld",
    title: "Introduction to Microbiology: The Invisible Kingdom",
    slug: "intro-microbiology",
    summary: "Discover the evolutionary taxonomy of microorganisms, their scale from nanometers to micrometers, and their foundational impact on human health and industry.",
    content: `
### What Is Microbiology?
Microbiology is the scientific discipline dedicated to the study of microscopic organisms, encompassing bacteria, archaea, viruses, fungi, and protozoa. These organisms represent the vast majority of biological biodiversity on Earth, outnumbering multicellular organisms by orders of magnitude.

### The Scale of Life
To understand microbiology, one must grasp physical dimensions at the microscopic tier:
- **Eukaryotic Human Cells**: ~10–100 μm in diameter (e.g., erythrocytes at 7 μm).
- **Bacteria (Prokaryotes)**: ~0.5–5 μm (e.g., *Escherichia coli* ~2 μm long).
- **Viruses**: ~20–400 nm (e.g., SARS-CoV-2 ~100 nm; Adenovirus ~90 nm).
- **Macromolecules**: ~1–10 nm (e.g., antibodies, ribosome complexes).

### Cellular Organization: Prokaryotic vs Eukaryotic
Microorganisms diverge fundamental into two structural classes:
1. **Prokaryotes** (Bacteria and Archaea): Lack a membrane-bound nucleus and membrane-bound organelles. Genetic material is organized in a circular nucleoid, accompanied by extrachromosomal plasmids.
2. **Eukaryotes** (Fungi, Protozoa, Algae): Possess distinct nuclear membranes, mitochondria, endoplasmic reticulum, and Golgi apparatus.

### The Human Microbiome
The human body is host to over 38 trillion bacterial cells—matching or exceeding the number of human cells. The gut microbiota metabolizes complex carbohydrates, synthesizes essential vitamins (such as Vitamin K and B12), and trains the host immune system to distinguish commensal microbes from virulent pathogens.
    `,
    lessonType: "text",
    estimatedMinutes: 12,
    displayOrder: 1,
    keyTakeaways: [
      "Microorganisms range from nanometer-scale viruses to micrometer-scale bacteria and eukaryotic cells.",
      "Prokaryotes lack membrane-bound organelles; eukaryotes possess organized nuclei and mitochondria.",
      "The human microbiome consists of trillions of symbiotic microbes essential for immunity and metabolism."
    ],
    scienceNote: "Van Leeuwenhoek first observed live bacteria in 1676 using handcrafted single-lens microscopes with 300x magnification.",
    businessConnection: "The global microbiome therapeutics and diagnostics market is projected to surpass $3.5B by 2030, driven by FMT (fecal microbiota transplantation) and targeted live biotherapeutic products.",
    quizId: "quiz-micro-1",
  },
  {
    id: "les-micro-2",
    moduleId: "mod-1",
    moduleSlug: "microworld",
    title: "Bacterial Cell Architecture & Peptidoglycan",
    slug: "bacterial-cell-architecture",
    summary: "Explore the structural anatomy of bacteria in 3D: cell wall, capsule, plasma membrane, ribosomes, flagella, and the peptidoglycan meshwork.",
    content: `
### Anatomy of a Bacterial Cell
Bacteria are robust, single-celled organisms engineered to survive harsh osmotic pressures and immune defenses. Let us dissect their critical anatomical components:

1. **Capsule / Glycocalyx**: A viscous polysaccharide outer layer that protects against desiccation and phagocytosis by host white blood cells.
2. **Cell Wall**: A rigid macromolecular meshwork predominantly composed of peptidoglycan (murein) that prevents osmotic lysis.
3. **Plasma Membrane**: A phospholipid bilayer embedded with transport proteins, ATP synthases, and respiratory complexes (since bacteria lack mitochondria).
4. **Nucleoid**: The region containing the circular double-stranded bacterial chromosome without histones.
5. **Plasmids**: Small, autonomous circular DNA molecules often conferring antibiotic resistance traits (R-plasmids) or virulence factors.
6. **70S Ribosomes**: Composed of 50S and 30S subunits, these translational machines are distinct from eukaryotic 80S ribosomes, making them prime antimicrobial targets.
7. **Flagella & Pili (Fimbriae)**: Flagella provide rotary motility driven by proton-motive force; pili mediate surface adherence and horizontal gene transfer via conjugation.

### Peptidoglycan Structure
Peptidoglycan consists of alternating amino sugars:
- **N-acetylglucosamine (NAG)**
- **N-acetylmuramic acid (NAM)**

These glycan chains are cross-linked by short peptide stems through the enzyme **transpeptidase** (penicillin-binding protein, PBP).
    `,
    lessonType: "interactive_3d",
    interactiveConfig: {
      type: "3d_bacteria",
      initialPart: "Cell Wall",
    },
    estimatedMinutes: 18,
    displayOrder: 2,
    keyTakeaways: [
      "Peptidoglycan provides structural integrity against turgor pressures up to 20 atmospheres.",
      "Bacterial 70S ribosomes differ from human 80S ribosomes, allowing targeted antibiotic action without host toxicity.",
      "Plasmids facilitate rapid horizontal gene transfer across bacterial species."
    ],
    scienceNote: "Beta-lactam antibiotics (e.g., Penicillin, Amoxicillin) mimic the D-Ala-D-Ala terminus of peptide chains, competitively inhibiting transpeptidase.",
    businessConnection: "Developing inhibitors for novel bacterial targets (e.g., LpxC or outer membrane proteins) attracts priority review vouchers and BARDA nondilutive funding.",
    quizId: "quiz-micro-2",
  },
  {
    id: "les-micro-3",
    moduleId: "mod-1",
    moduleSlug: "microworld",
    title: "Gram-Positive vs Gram-Negative: Clinical & Diagnostic Significance",
    slug: "gram-positive-vs-gram-negative",
    summary: "Contrast thick peptidoglycan layers with complex dual-membrane architectures containing Lipopolysaccharide (LPS) endotoxins.",
    content: `
### The Gram Stain Principle
Developed in 1884 by Danish bacteriologist Hans Christian Gram, the Gram stain classifies bacteria based on their cell wall physical properties:
- **Gram-Positive**: Stains crystal violet (deep purple/blue).
- **Gram-Negative**: Retains counterstain safranin (pink/red).

### Structural Comparison
#### Gram-Positive Bacteria
- **Thick Peptidoglycan Layer**: 20–80 nm thick, forming up to 90% of dry cell wall weight.
- **Teichoic & Lipoteichoic Acids**: Polymers embedded in the peptidoglycan providing negative charge and eliciting immune reactions.
- **No Outer Membrane**: High permeability to small molecules and hydrophilic antibiotics like standard penicillins.
- *Examples*: *Staphylococcus aureus*, *Streptococcus pneumoniae*, *Listeria monocytogenes*.

#### Gram-Negative Bacteria
- **Thin Peptidoglycan Layer**: 2–7 nm thick (only 10% of cell wall).
- **Outer Membrane**: Distinct asymmetric lipid bilayer containing Lipopolysaccharide (LPS).
- **Periplasmic Space**: Gel-like region between inner and outer membranes packed with enzymes (e.g., beta-lactamases) and chaperone proteins.
- **Porin Channels**: Regulate entry of hydrophilic solutes; mutations in porins can cause antibiotic resistance.
- *Examples*: *Escherichia coli*, *Pseudomonas aeruginosa*, *Klebsiella pneumoniae*.
    `,
    lessonType: "text",
    estimatedMinutes: 15,
    displayOrder: 3,
    keyTakeaways: [
      "Gram-positive bacteria feature a thick multi-layered peptidoglycan lattice with teichoic acids.",
      "Gram-negative bacteria possess a protective outer lipid membrane containing endotoxic LPS (Lipid A).",
      "Gram-negative outer membranes create a formidable permeability barrier against hydrophobic antibiotics."
    ],
    scienceNote: "Lipid A, the hydrophobic anchor of Lipopolysaccharide (LPS), is a potent endotoxin that triggers systemic TLR4 activation, potentially inducing septic shock.",
    businessConnection: "Gram-negative hospital-acquired infections (HAI) have created a multi-billion dollar urgent demand for novel antibiotics capable of penetrating outer membrane porins.",
    quizId: "quiz-micro-3",
  },
  {
    id: "les-micro-4",
    moduleId: "mod-1",
    moduleSlug: "microworld",
    title: "Antimicrobial Resistance (AMR): Mechanisms & Global Threat",
    slug: "antimicrobial-resistance-mechanisms",
    summary: "Understand enzymatic degradation, efflux pumps, target modification, and membrane impermeability fueling the silent pandemic.",
    content: `
### The Crisis of AMR
Antimicrobial Resistance (AMR) is declared by the WHO as one of the top 10 global public health threats facing humanity. By 2050, AMR is projected to cause 10 million deaths annually if novel therapeutics and diagnostic stewardship are not implemented.

### The Four Major Molecular Mechanisms
1. **Enzymatic Inactivation**:
   - Bacteria synthesize enzymes that hydrolyze or modify antibiotics.
   - *Example*: Beta-lactamases (such as TEM-1, KPC, NDM-1) hydrolyze the four-membered beta-lactam ring of penicillins and carbapenems.
2. **Efflux Pumps**:
   - Active transport pumps (e.g., RND family, AcrAB-TolC) extrude antibiotic molecules out of the bacterial cytoplasm using ATP or proton gradients.
3. **Target Site Modification**:
   - Mutations in target genes alter drug binding affinity while preserving physiological function.
   - *Example*: *mecA* gene encodes PBP2a in MRSA (*Methicillin-Resistant Staphylococcus aureus*), rendering all conventional beta-lactams ineffective.
4. **Altered Membrane Permeability**:
   - Downregulation or mutation of outer membrane porins (e.g., OmpF/OmpC) decreases antibiotic influx into the periplasm.
    `,
    lessonType: "interactive_3d",
    interactiveConfig: {
      type: "3d_bacteria",
      initialPart: "Ribosomes",
    },
    estimatedMinutes: 16,
    displayOrder: 4,
    keyTakeaways: [
      "AMR mechanisms include enzymatic hydrolysis, active efflux pumps, target mutations, and porin loss.",
      "Horizontal gene transfer via plasmids rapidly spreads multidrug resistance across disparate species.",
      "Antimicrobial stewardship and rapid point-of-care diagnostics are essential to prolong antibiotic efficacy."
    ],
    scienceNote: "NDM-1 (New Delhi Metallo-beta-lactamase) uses zinc ions in its active site to hydrolyze carbapenems, the historical 'antibiotics of last resort'.",
    businessConnection: "The 'broken antibiotic economic model' has led innovators to pursue subscription-based reimbursement models (the 'Netflix model') piloted in the UK and USA PASTEUR Act.",
    quizId: "quiz-micro-4",
  },

  // HUMAN BODY EXPLORER
  {
    id: "les-body-1",
    moduleId: "mod-2",
    moduleSlug: "human-body",
    title: "Cardiovascular System: Anatomy, Hemodynamics & Pathology",
    slug: "cardiovascular-anatomy-pathology",
    summary: "Examine the four-chambered cardiac pump, coronary circulation, cardiac cycle electrical conduction, and atherosclerotic plaque progression.",
    content: `
### The Human Heart: High-Performance Biomechanical Pump
The human heart beats approximately 100,000 times per day, pumping over 7,500 liters of oxygenated and deoxygenated blood through 60,000 miles of blood vessels.

### Four Chambers & Valvular Architecture
- **Right Atrium & Ventricle**: Receive systemic deoxygenated blood via the superior/inferior vena cava and pump it into the pulmonary circuit via the pulmonary artery.
- **Left Atrium & Ventricle**: Receive oxygenated blood from pulmonary veins and pump it under high systolic pressure (~120 mmHg) into the systemic aorta.
- **Heart Valves**: Tricuspid, Pulmonary, Mitral (Bicuspid), and Aortic valves maintain unidirectional laminar blood flow.

### Electrical Conduction System
1. **Sinoatrial (SA) Node**: The physiological pacemaker generating intrinsic rhythmic impulses (60–100 bpm).
2. **Atrioventricular (AV) Node**: Introduces a 0.1-second physiological delay, allowing atria to fully empty into ventricles before ventricular systole.
3. **Bundle of His & Purkinje Fibers**: Rapidly propagate action potentials down the interventricular septum to produce synchronized apical-to-basal ventricular contraction.

### Atherosclerosis & Myocardial Infarction
Coronary artery disease initiates with endothelial dysfunction, LDL-cholesterol oxidation in the tunica intima, macrophage foam cell formation, and collagen fibrous cap development. If the cap ruptures, platelet thrombus formation completely occludes coronary blood flow, leading to ischemic myocardial necrosis.
    `,
    lessonType: "interactive_3d",
    interactiveConfig: {
      type: "3d_heart",
      initialPart: "Left Ventricle",
    },
    estimatedMinutes: 20,
    displayOrder: 1,
    keyTakeaways: [
      "The left ventricle generates high pressure to perfuse the entire systemic circulation.",
      "The SA-to-AV node electrical delay ensures coordinated mechanical pumping efficiency.",
      "Atherosclerotic plaque rupture and acute thrombotic occlusion cause myocardial infarction."
    ],
    scienceNote: "High-sensitivity cardiac Troponin I (hs-cTnI) released from dying cardiomyocytes provides the definitive biochemical biomarker for diagnosing acute myocardial infarction.",
    businessConnection: "Cardiovascular medical devices (coronary drug-eluting stents, TAVR valves, and cardiac pacemakers) represent a $55B global medical device market.",
    quizId: "quiz-body-1",
  },
  {
    id: "les-body-2",
    moduleId: "mod-2",
    moduleSlug: "human-body",
    title: "The Respiratory System & Alveolar Gas Exchange",
    slug: "respiratory-system-gas-exchange",
    summary: "Explore pulmonary mechanics, bronchial tree architecture, surfactant biophysics, and the pathogenesis of COPD and ARDS.",
    content: `
### Mechanics of Breathing
Ventilation is driven by Boyle's Law ($P_1V_1 = P_2V_2$). Diaphragmatic contraction expands thoracic cavity volume, lowering intrapleural pressure below atmospheric levels (-1 to -4 mmHg relative to atmosphere), drawing ambient air into the bronchial tree.

### Alveolar Capillary Membrane
The functional unit of gas exchange is the alveolus:
- ~300–500 million alveoli provide ~70 to 100 square meters of surface area (the size of a tennis court).
- **Type I Pneumocytes**: Extremely thin squamous epithelial cells optimized for passive gas diffusion.
- **Type II Pneumocytes**: Synthesize pulmonary surfactant (dipalmitoylphosphatidylcholine), drastically reducing surface tension to prevent end-expiratory alveolar collapse.
- **Gas Diffusion**: Oxygen moves down its partial pressure gradient from alveolar gas ($PO_2 \approx 104$ mmHg) into deoxygenated capillary blood ($PO_2 \approx 40$ mmHg).

### Chronic Obstructive Pulmonary Disease (COPD)
Characterized by persistent airflow limitation resulting from chronic bronchitis (mucus hypersecretion and airway narrowing) and emphysema (elastase-mediated destruction of alveolar septa, leading to air trapping and loss of recoil).
    `,
    lessonType: "interactive_3d",
    interactiveConfig: {
      type: "3d_lungs",
      initialPart: "Alveoli",
    },
    estimatedMinutes: 16,
    displayOrder: 2,
    keyTakeaways: [
      "Surfactant produced by Type II pneumocytes prevents alveolar collapse at low lung volumes.",
      "Fick's law dictates that thin membrane thickness and vast surface area maximize oxygen transfer.",
      "COPD combines small airway inflammation with irreversible destruction of elastic alveolar parenchyma."
    ],
    scienceNote: "Pulse oximeters measure oxygen saturation ($SpO_2$) non-invasively by calculating differential optical absorption between oxygenated hemoglobin (940 nm) and deoxygenated hemoglobin (660 nm).",
    businessConnection: "Respiratory digital health solutions incorporating smart inhalers, acoustic cough sensors, and spirometry apps represent one of the fastest-growing remote patient monitoring (RPM) reimbursement categories.",
    quizId: "quiz-body-2",
  },

  // PHARMALAB
  {
    id: "les-pharma-1",
    moduleId: "mod-3",
    moduleSlug: "pharmalab",
    title: "The Drug Discovery & Development Pipeline",
    slug: "drug-discovery-pipeline",
    summary: "Trace the 10-15 year journey of a new molecular entity from target validation and high-throughput screening to FDA regulatory approval.",
    content: `
### The High-Stakes Odyssey of Drug Discovery
Bringing a single novel therapeutic from laboratory bench to patient bedside requires an average of **12 to 15 years** and costs upwards of **$1.3 to $2.6 billion**, with an overall clinical attrition rate exceeding 88%.

### The Sequential Stages
1. **Target Identification & Validation (Years 1–2)**:
   - Identify disease-causing biological targets (e.g., G-protein coupled receptors, kinases, ion channels).
   - Validate target causality using CRISPR knockouts, siRNA, and human genetic association studies.
2. **Hit Discovery & Lead Optimization (Years 2–4)**:
   - High-Throughput Screening (HTS) tests millions of compound libraries against the target.
   - Medicinal chemists modify molecular substituents to maximize target potency ($IC_{50} < 10$ nM) and minimize off-target toxicity.
3. **Preclinical Development (Years 4–6)**:
   - *In vitro* assays and *in vivo* animal disease models evaluate pharmacodynamics, toxicology, safety pharmacology, and formulation stability.
   - Filing an **Investigational New Drug (IND)** application with the FDA.
4. **Clinical Trials Phase I–III (Years 6–12)**:
   - Phase I: Safety and pharmacokinetics in healthy volunteers (20–100 subjects).
   - Phase II: Proof of concept and dose ranging in patient population (100–300 subjects).
   - Phase III: Large-scale pivotal randomized controlled trials (1,000–5,000+ patients).
5. **Regulatory Review & NDA/BLA Submission (Years 12–13)**:
   - Comprehensive dossier review by FDA/EMA expert panels.
6. **Commercialization & Phase IV Post-Market Surveillance (Post-Approval)**:
   - Real-world evidence (RWE) tracking rare adverse events in diverse populations.
    `,
    lessonType: "interactive_3d",
    interactiveConfig: {
      type: "drug_timeline",
      initialPart: "Phase 1",
    },
    estimatedMinutes: 22,
    displayOrder: 1,
    keyTakeaways: [
      "The clinical attrition rate exceeds 88%, with Phase II failure (lack of efficacy) being the steepest hurdle.",
      "Preclinical studies must characterize safety pharmacology and ADME properties before human dosing.",
      "Phase III clinical trials require large randomized sample sizes to demonstrate statistically significant efficacy."
    ],
    scienceNote: "Lipinski's Rule of 5 predicts oral bioavailability for small molecules: molecular weight < 500 Da, LogP < 5, H-bond donors < 5, H-bond acceptors < 10.",
    businessConnection: "Biotech venture capital firms look for clear target de-risking milestones (e.g., Phase IIa Proof-of-Concept) to trigger valuation inflections or pharmaceutical acquisition deals.",
    quizId: "quiz-pharma-1",
  },
  {
    id: "les-pharma-2",
    moduleId: "mod-3",
    moduleSlug: "pharmalab",
    title: "Pharmacokinetics: The ADME Paradigm",
    slug: "pharmacokinetics-adme",
    summary: "Understand how the human body impacts drugs: Absorption, Distribution, Metabolism, and Excretion.",
    content: `
### What Does the Body Do to the Drug?
While *pharmacodynamics* examines what the drug does to the body (receptor binding, biochemical signaling), *pharmacokinetics* (PK) investigates what the body does to the drug.

### The ADME Framework
- **Absorption**:
  - The process by which the drug moves from its site of administration into systemic circulation.
  - Bioavailability ($F$) is the fraction of an administered dose that reaches systemic circulation unchanged. Intravenous (IV) dosing has $F = 100\\%$; oral bioavailability is reduced by incomplete mucosal absorption and first-pass hepatic metabolism.
- **Distribution**:
  - Reversible transfer of drug between blood and peripheral tissues.
  - Governed by plasma protein binding (chiefly to albumin), tissue perfusion, and lipophilicity.
  - Apparent Volume of Distribution ($V_d = \\text{Dose} / C_0$) quantifies whether a drug remains in vascular plasma ($V_d \\approx 3–5$ L) or sequesters deeply into adipose/cellular tissues ($V_d > 100$ L).
- **Metabolism**:
  - Biotransformation of lipophilic parent compounds into hydrophilic metabolites for renal clearance.
  - Phase I: Functionalization reactions (oxidation, reduction, hydrolysis) via hepatic Cytochrome P450 enzymes (CYP3A4, CYP2D6).
  - Phase II: Conjugation reactions (glucuronidation, sulfation) to produce highly water-soluble conjugates.
- **Excretion**:
  - Irreversible elimination from the body, primarily via glomerular filtration and tubular secretion in the kidneys, or biliary elimination in feces.
  - Half-life ($t_{1/2} = 0.693 \\cdot V_d / \\text{Clearance}$) determines dosing intervals to maintain concentrations within the therapeutic window.
    `,
    lessonType: "text",
    estimatedMinutes: 18,
    displayOrder: 2,
    keyTakeaways: [
      "Bioavailability represents the percentage of intact active compound entering systemic circulation.",
      "Volume of Distribution (Vd) determines whether drugs stay intravascular or penetrate deep tissues.",
      "Cytochrome P450 enzymes (e.g., CYP3A4) are responsible for over 50% of drug-drug interactions in clinic."
    ],
    scienceNote: "Grapefruit juice contains furanocoumarins that irreversibly inhibit intestinal CYP3A4, potentially elevating oral drug concentrations to toxic levels.",
    businessConnection: "Poor PK properties used to account for 40% of drug candidate failures in the 1990s; modern computational ADMET modeling has reduced this to under 10%.",
    quizId: "quiz-pharma-2",
  },

  // DIAGNOSTIC WORLD
  {
    id: "les-diag-1",
    moduleId: "mod-4",
    moduleSlug: "diagnostics",
    title: "Polymerase Chain Reaction (PCR & RT-PCR) Principles",
    slug: "pcr-rt-pcr-principles",
    summary: "Step inside molecular diagnostic amplification: thermal cycling mechanics, primer design, Taq polymerase, and cycle threshold (Ct) values.",
    content: `
### The Molecular Revolution: Kary Mullis & PCR
Invented in 1983, the Polymerase Chain Reaction (PCR) enables exponential amplification of specific target DNA sequences, turning an undetectable trace sample of a few copies into billions of copies in under two hours.

### The Three Steps of Thermal Cycling
Each PCR cycle doubles the target sequence ($2^n$ exponential amplification):
1. **Denaturation (94°C–96°C)**:
   - High thermal energy breaks hydrogen bonds between complementary base pairs, unwinding double-stranded DNA (dsDNA) into single strands.
2. **Annealing (50°C–65°C)**:
   - Reaction temperature is lowered to allow short synthetic oligonucleotide primers (typically 18–25 base pairs) to bind specifically to flanking regions of the target sequence.
3. **Extension / Elongation (72°C)**:
   - Thermostable DNA polymerase (originally isolated from *Thermus aquaticus*, hence *Taq* polymerase) synthesizes the new complementary strand in the 5' to 3' direction using free deoxynucleotide triphosphates (dNTPs).

### Real-Time Quantitative PCR (qPCR) & Cycle Threshold (Ct)
In qPCR, fluorescent reporters (e.g., SYBR Green intercalating dye or TaqMan dual-labeled fluorogenic probes) emit light proportional to the amount of amplified product:
- **Baseline**: Initial cycles where fluorescence cannot be distinguished from background noise.
- **Threshold**: Statistically significant level of fluorescence above background.
- **Cycle Threshold (Ct)**: The exact cycle number at which fluorescence crosses the threshold.
- *Inverse Relationship*: A lower Ct value signifies a higher starting concentration of target pathogen nucleic acid.
    `,
    lessonType: "simulation",
    interactiveConfig: {
      type: "pcr_lab",
    },
    estimatedMinutes: 24,
    displayOrder: 1,
    keyTakeaways: [
      "PCR amplifies target DNA exponentially through repeating cycles of Denaturation, Annealing, and Extension.",
      "Thermostable Taq polymerase remains functional despite repeated exposure to 95°C temperatures.",
      "A lower Ct value in qPCR corresponds to a higher viral or bacterial load in the patient sample."
    ],
    scienceNote: "Reverse Transcription PCR (RT-PCR) incorporates reverse transcriptase enzyme to convert viral RNA (such as SARS-CoV-2 or Influenza) into complementary DNA (cDNA) prior to standard PCR cycling.",
    businessConnection: "During global pandemics, molecular diagnostic instruments and cartridge reagents generate billions in recurring revenue through the 'razor-and-blade' consumables business model.",
    quizId: "quiz-diag-1",
  },
  {
    id: "les-diag-2",
    moduleId: "mod-4",
    moduleSlug: "diagnostics",
    title: "Diagnostic Accuracy: Sensitivity, Specificity, and Predictive Values",
    slug: "diagnostic-accuracy-metrics",
    summary: "Master the mathematical foundations of clinical testing: True Positives, False Positives, Sensitivity, Specificity, PPV, and NPV.",
    content: `
### Evaluating Clinical Diagnostic Performance
A diagnostic test is meaningless without rigorous mathematical quantification of its accuracy against a clinical reference standard ('gold standard').

### The 2x2 Contingency Table
| | Condition Positive (Disease Present) | Condition Negative (Disease Absent) |
|---|---|---|
| **Test Positive** | True Positive (TP) | False Positive (FP) |
| **Test Negative** | False Negative (FN) | True Negative (TN) |

### Core Definitions
1. **Sensitivity (True Positive Rate)**:
   $$\\text{Sensitivity} = \\frac{\\text{TP}}{\\text{TP} + \\text{FN}}$$
   - The ability of a test to correctly identify individuals who *have* the disease.
   - High sensitivity rules OUT disease when negative (**SnNOut**). Essential for screening tests.
2. **Specificity (True Negative Rate)**:
   $$\\text{Specificity} = \\frac{\\text{TN}}{\\text{TN} + \\text{FP}}$$
   - The ability of a test to correctly identify individuals who *do not have* the disease.
   - High specificity rules IN disease when positive (**SpPIn**). Essential for confirmatory tests.
3. **Positive Predictive Value (PPV)**:
   $$\\text{PPV} = \\frac{\\text{TP}}{\\text{TP} + \\text{FP}}$$
   - The probability that a patient with a positive test result genuinely has the disease.
   - **Crucial Insight**: PPV is heavily dependent on disease *prevalence* in the population tested! In a low-prevalence setting, even a 99% specific test can have a low PPV due to false positives.
    `,
    lessonType: "text",
    estimatedMinutes: 16,
    displayOrder: 2,
    keyTakeaways: [
      "Sensitivity measures how well a test catches sick individuals; specificity measures how well it excludes healthy individuals.",
      "High sensitivity is mandatory for early screening; high specificity is mandatory before initiating invasive or toxic therapy.",
      "Positive Predictive Value (PPV) plummets when testing in low-prevalence asymptomatic populations."
    ],
    scienceNote: "ROC (Receiver Operating Characteristic) curves plot Sensitivity vs (1 - Specificity) across continuous cutoff thresholds to identify the optimal diagnostic cutoff point.",
    businessConnection: "Diagnostic product managers must balance clinical cutoff trade-offs to meet FDA 510(k) clearance requirements and secure physician adoption.",
    quizId: "quiz-diag-2",
  },

  // CLINICAL RESEARCH HUB
  {
    id: "les-clin-1",
    moduleId: "mod-5",
    moduleSlug: "clinical-research",
    title: "Randomized Controlled Trial (RCT) Architecture",
    slug: "rct-architecture-fundamentals",
    summary: "Examine gold-standard clinical trial architecture: randomization, stratification, double-blinding, placebo control, and ethical standards.",
    content: `
### The Pinnacle of Evidence-Based Medicine
The Randomized Controlled Trial (RCT) is universally recognized as the gold standard for evaluating medical interventions because it systematically minimizes confounding variables and selection bias.

### Key Pillars of Rigorous Trial Design
1. **Randomization**:
   - Every participant has a predetermined, non-zero probability of assignment to the experimental group or control group.
   - Eliminates investigator selection bias and balances both known and unknown prognostic baseline variables between arms.
2. **Control Group**:
   - Active Comparator: Testing against the current Standard of Care (SOC). Required when withholding effective therapy is unethical.
   - Placebo Control: Used when no proven intervention exists, isolating true pharmacological activity from psychological placebo effects.
3. **Blinding (Masking)**:
   - Single-Blind: Patient is unaware of assigned intervention.
   - Double-Blind: Neither the patient nor the treating clinical investigator / outcome assessor knows which arm the participant is assigned to.
   - Triple-Blind: The data safety monitoring board and biostatisticians analyzing interim data also remain blinded.
4. **Primary and Secondary Endpoints**:
   - Primary: The single prespecified clinical outcome used to size the study power (e.g., Overall Survival, Progression-Free Survival).
   - Secondary: Supportive clinical outcomes, patient-reported quality of life, and safety biomarkers.
    `,
    lessonType: "simulation",
    interactiveConfig: {
      type: "trial_simulator",
    },
    estimatedMinutes: 20,
    displayOrder: 1,
    keyTakeaways: [
      "Randomization balances both known and unknown baseline confounders across treatment arms.",
      "Double-blinding prevents conscious and unconscious performance bias and assessment bias.",
      "Primary endpoints must be prespecified in the trial protocol to avoid 'p-hacking' and false discovery."
    ],
    scienceNote: "The Declaration of Helsinki mandates that trial protocols be reviewed and approved by an independent Institutional Review Board (IRB) or Ethics Committee prior to any human subject enrollment.",
    businessConnection: "Phase III trial failure represents the largest financial loss in biotechnology (averaging $100M–$300M per trial), making phase II-to-III trial design transition the highest-value capability in clinical development.",
    quizId: "quiz-clin-1",
  },

  // HEALTHCARE BUSINESS SCHOOL
  {
    id: "les-biz-1",
    moduleId: "mod-6",
    moduleSlug: "healthcare-business",
    title: "Healthcare Product Management: Navigating Payers, Providers & Patients",
    slug: "healthcare-product-management-foundations",
    summary: "Discover why healthcare product management is uniquely complex: the tripartite stakeholder triangle, regulatory hurdles, and clinical workflows.",
    content: `
### The Unique Complexity of Healthcare Product Management
In consumer tech, the person who discovers the product, uses the product, and pays for the product is often the same individual. In healthcare, this relationship is fractured across three distinct entities:

### The Healthcare Tripartite Stakeholder Triangle
1. **The Patient (The End User)**:
   - Receives the care, therapeutic, or digital health intervention.
   - Values: Symptom relief, convenience, low out-of-pocket copays, compassionate experience, data privacy.
2. **The Provider (The Gatekeeper / Decision Maker)**:
   - Physicians, nurses, hospital health systems, and diagnostic lab directors.
   - Values: Clinical efficacy, safety profile, malpractice risk reduction, seamless EHR integration (Epic, Cerner), minimal workflow disruption.
3. **The Payer (The Economic Buyer)**:
   - Commercial health insurers (UnitedHealth, Anthem), government payers (Medicare, Medicaid), and self-insured employers.
   - Values: Actuarial cost containment, Medical Loss Ratio (MLR) impact, evidence of hospital readmission reduction, Health Technology Assessment (HTA).

### The Four Pillars of Healthcare Product Success
To launch a successful healthcare product, a Product Manager must validate:
1. **Clinical Utility & Evidence**: Does it demonstrably improve patient outcomes over standard of care?
2. **Regulatory Clearance**: 510(k), De Novo, or PMA with FDA; CE mark under MDR in Europe.
3. **Workflow Integration**: Does it fit naturally within 7-minute clinical consultations and EHR workflows?
4. **Reimbursement & Market Access**: Is there a dedicated CPT billing code, and will payers establish favorable coverage policies?
    `,
    lessonType: "case_study",
    interactiveConfig: {
      type: "business_sim",
    },
    estimatedMinutes: 25,
    displayOrder: 1,
    keyTakeaways: [
      "Healthcare products have disjointed buyers, users, and beneficiaries: Payers pay, Providers prescribe, Patients consume.",
      "Having an FDA-cleared product does not guarantee commercial revenue without reimbursement CPT codes.",
      "Workflow friction in electronic health records is the leading cause of healthcare technology adoption failure."
    ],
    scienceNote: "Health Economics and Outcomes Research (HEOR) measures outcomes in Quality-Adjusted Life Years (QALY) to calculate Incremental Cost-Effectiveness Ratios (ICER).",
    businessConnection: "Products with established reimbursement codes and verified hospital procurement pathways command 3x–5x higher commercial valuation multiples than direct-to-consumer health apps.",
    quizId: "quiz-biz-1",
  },

  // FUTURE OF HEALTHCARE
  {
    id: "les-fut-1",
    moduleId: "mod-7",
    moduleSlug: "future-healthcare",
    title: "Artificial Intelligence in Diagnostics & Clinical Decision Support",
    slug: "ai-in-diagnostics-cdss",
    summary: "Understand computer vision in radiology, deep learning pathology models, generative clinical copilots, and FDA Software as a Medical Device (SaMD) oversight.",
    content: `
### The AI Revolution in Clinical Practice
Artificial intelligence in medicine has transitioned from theoretical algorithmic research into regulated, clinical-grade Software as a Medical Device (SaMD). Today, over 700 AI-enabled medical devices are cleared by the FDA, with over 75% concentrated in radiology and cardiovascular medicine.

### Machine Learning Architectures in Healthcare
1. **Convolutional Neural Networks (CNNs) & Vision Transformers (ViTs)**:
   - Ingest high-resolution DICOM imaging (CT scans, MRIs, mammograms, chest X-rays).
   - Detect subtle radiographic patterns: intracranial hemorrhage, pulmonary embolisms, pulmonary nodules, and breast microcalcifications with sensitivity rivaling subspecialist radiologists.
2. **Digital Pathology & Whole Slide Imaging**:
   - Gigapixel histological slides are processed using deep learning to count mitotic figures, classify tumor margins, and predict genetic mutations directly from H&E stains.
3. **Clinical Natural Language Processing & Multi-Modal LLMs**:
   - Synthesize unstructured EHR clinical notes, laboratory trends, and genomic profiles to draft physician documentation, flag clinical deterioration (early sepsis warning), and summarize complex patient histories.

### Regulatory and Ethical Challenges
- **Algorithmic Bias**: Training models predominantly on urban academic medical center datasets can cause severe diagnostic performance drops in underrepresented ethnic populations.
- **Explainability ('Black Box Problem')**: Clinicians must understand *why* an algorithm made a recommendation before prescribing treatment.
- **FDA Good Machine Learning Practice (GMLP)**: Continuous learning algorithms that adapt in real time require Predetermined Change Control Plans (PCCP).
    `,
    lessonType: "text",
    estimatedMinutes: 18,
    displayOrder: 1,
    keyTakeaways: [
      "FDA classifies clinical AI as Software as a Medical Device (SaMD), requiring rigorous clinical validation.",
      "Computer vision models excel at image triage (e.g., flagging urgent brain hemorrhages to the top of the radiology worklist).",
      "Algorithmic explainability and bias mitigation across diverse patient demographics are essential for clinical safety."
    ],
    scienceNote: "Triage AI algorithms do not replace the radiologist; they re-order clinical worklists so critical cases (such as acute ischemic stroke) are reviewed in minutes instead of hours.",
    businessConnection: "Companies packaging AI models as embedded diagnostic workflow features with hospital enterprise subscriptions and CPT reimbursement codes (e.g., Viz.ai NTAP) have achieved unicorn valuations.",
    quizId: "quiz-fut-1",
  },
];

export const INITIAL_QUIZZES: Quiz[] = [
  {
    id: "quiz-micro-1",
    lessonId: "les-micro-1",
    title: "Microbiology Fundamentals Mastery",
    description: "Validate your knowledge on microbial taxonomy, prokaryotic vs eukaryotic structures, and the scale of living systems.",
    passingScore: 70,
    xpReward: 150,
    questions: [
      {
        id: "q-m1-1",
        question: "Which of the following cellular features is unique to prokaryotes such as bacteria and absent in human eukaryotic cells?",
        options: [
          "Double-stranded DNA as genetic material",
          "70S Ribosomes and lack of a membrane-bound nucleus",
          "Phospholipid bilayer cell membranes",
          "Enzymes synthesizing adenosine triphosphate (ATP)"
        ],
        correctAnswer: 1,
        explanation: "Prokaryotes possess 70S ribosomes (composed of 50S and 30S subunits) and lack a membrane-bound nuclear envelope, unlike eukaryotes which possess 80S cytosolic ribosomes and organized nuclei.",
        scientificContext: "The structural differences between 70S and 80S ribosomes enable antibiotics like macrolides and tetracyclines to selectively poison bacterial protein synthesis without harming human cells.",
        businessImplication: "Selective toxicity is the foundational prerequisite for commercial drug development."
      },
      {
        id: "q-m1-2",
        question: "Approximately what is the size order of a typical bacterium such as Escherichia coli?",
        options: [
          "10 to 50 nanometers (nm)",
          "1 to 2 micrometers (μm)",
          "100 to 200 micrometers (μm)",
          "1 to 2 millimeters (mm)"
        ],
        correctAnswer: 1,
        explanation: "Most bacteria measure approximately 0.5 to 5 micrometers (μm) in dimension. E. coli is roughly 1-2 μm long.",
        scientificContext: "This micrometer scale allows bacteria to be visualized under standard brightfield optical microscopy at 1000x magnification with oil immersion."
      },
      {
        id: "q-m1-3",
        question: "What is the primary commercial interest driving investment into the human gut microbiome?",
        options: [
          "Replacing antibiotics entirely with unpurified tap water",
          "Developing live biotherapeutic products (LBPs) for metabolic, oncological, and gastrointestinal diseases",
          "Manufacturing synthetic plastics from bacterial cellulose",
          "Eliminating all bacteria from the human body"
        ],
        correctAnswer: 1,
        explanation: "The human microbiome market focuses on engineered Live Biotherapeutic Products (LBPs) and targeted microbial metabolites that modulate host immune responses, cancer checkpoint immunotherapy response, and inflammatory bowel diseases.",
        businessImplication: "Major pharma players partner with biotech startups to evaluate microbiome therapeutics as adjuvants to immune-checkpoint inhibitors."
      }
    ]
  },
  {
    id: "quiz-micro-2",
    lessonId: "les-micro-2",
    title: "Bacterial Anatomy & Target Biology",
    description: "Demonstrate comprehension of peptidoglycan synthesis, plasmid genetics, and antibiotic targeting mechanisms.",
    passingScore: 70,
    xpReward: 180,
    questions: [
      {
        id: "q-m2-1",
        question: "Which bacterial enzyme cross-links peptidoglycan peptide stems and is the primary molecular target of penicillin?",
        options: [
          "DNA Gyrase (Topoisomerase II)",
          "Transpeptidase (Penicillin-Binding Protein, PBP)",
          "RNA Polymerase Sigma factor",
          "ATP Synthase beta subunit"
        ],
        correctAnswer: 1,
        explanation: "Transpeptidases (also termed Penicillin-Binding Proteins or PBPs) catalyze the transpeptidation cross-linking between D-alanyl-D-alanine peptide side chains. Beta-lactams bind irreversibly to the PBP active site.",
        scientificContext: "Inhibiting PBP weakens the peptidoglycan meshwork, causing bacterial cell lysis under normal osmotic turgor pressure."
      },
      {
        id: "q-m2-2",
        question: "What is the biological role of bacterial plasmids in antimicrobial resistance?",
        options: [
          "They form the structural capsule protecting against phagocytosis",
          "They carry autonomous extrachromosomal resistance genes that can be transferred horizontally across bacteria",
          "They synthesize the cell wall peptidoglycan during binary fission",
          "They convert light energy into chemical ATP"
        ],
        correctAnswer: 1,
        explanation: "Plasmids are extrachromosomal circular DNA elements capable of rapid horizontal transfer via bacterial conjugation, spreading multidrug resistance genes (R-plasmids) across bacterial communities.",
        businessImplication: "Understanding plasmid transfer dynamics informs hospital infection control protocols and antibiotic stewardship software."
      }
    ]
  },
  {
    id: "quiz-micro-3",
    lessonId: "les-micro-3",
    title: "Gram Stain & Envelope Physiology",
    description: "Test your diagnostic understanding of Gram-positive vs Gram-negative cell envelopes and endotoxins.",
    passingScore: 70,
    xpReward: 160,
    questions: [
      {
        id: "q-m3-1",
        question: "Why do Gram-negative bacteria appear pink/red following the standard Gram stain protocol?",
        options: [
          "They lack any peptidoglycan whatsoever",
          "Their thin peptidoglycan layer and outer lipid membrane allow the alcohol decolorizer to wash out crystal violet, taking up the safranin counterstain",
          "Their thick peptidoglycan permanently binds crystal violet with iodine mordant",
          "They have high concentrations of teichoic acid"
        ],
        correctAnswer: 1,
        explanation: "The alcohol wash disrupts the outer membrane and washes out crystal violet-iodine complexes from the thin (2-7 nm) peptidoglycan layer, allowing the cells to counterstain pink with safranin."
      },
      {
        id: "q-m3-2",
        question: "Lipopolysaccharide (LPS), specifically Lipid A, in the Gram-negative outer membrane is clinically known as:",
        options: [
          "Exotoxin",
          "Endotoxin",
          "Adhesin",
          "Bacteriocin"
        ],
        correctAnswer: 1,
        explanation: "Lipid A of LPS is an integral component of the Gram-negative bacterial outer membrane known as endotoxin. When bacteria lyse, large amounts of Lipid A trigger excessive TLR4 cytokine release, causing septic shock."
      }
    ]
  },
  {
    id: "quiz-micro-4",
    lessonId: "les-micro-4",
    title: "AMR & Molecular Mechanisms",
    description: "Evaluate your grasp of beta-lactamases, efflux pumps, and pharmaceutical development of antimicrobial countermeasures.",
    passingScore: 70,
    xpReward: 200,
    questions: [
      {
        id: "q-m4-1",
        question: "What is the primary mechanism of resistance in MRSA (Methicillin-Resistant Staphylococcus aureus)?",
        options: [
          "Acquisition of the mecA gene encoding PBP2a, an altered transpeptidase with low binding affinity for beta-lactams",
          "Efflux of penicillin via ATP-binding cassette pumps",
          "Loss of all outer membrane porins",
          "Enzymatic degradation of bacterial DNA"
        ],
        correctAnswer: 0,
        explanation: "MRSA acquires the mecA gene, which encodes penicillin-binding protein 2a (PBP2a). PBP2a maintains cell wall synthesis while having extremely low affinity for nearly all beta-lactam antibiotics.",
        scientificContext: "This target alteration mechanism renders traditional beta-lactamase inhibitors ineffective, necessitating alternate antibiotic classes like glycopeptides (vancomycin) or lipopeptides (daptomycin)."
      }
    ]
  },
  {
    id: "quiz-body-1",
    lessonId: "les-body-1",
    title: "Cardiovascular Anatomy & Disease Mechanisms",
    description: "Confirm your understanding of hemodynamics, cardiac conduction, and ischemic heart disease pathology.",
    passingScore: 70,
    xpReward: 180,
    questions: [
      {
        id: "q-b1-1",
        question: "Which anatomical structure introduces the essential 0.1-second physiological delay during cardiac electrical conduction?",
        options: [
          "Sinoatrial (SA) Node",
          "Atrioventricular (AV) Node",
          "Purkinje Fiber Network",
          "Left Bundle Branch"
        ],
        correctAnswer: 1,
        explanation: "The AV node delays the electrical impulse to permit atrial contraction to complete before ventricular systole begins, optimizing ventricular filling and end-diastolic volume.",
        scientificContext: "Without this AV delay, the atria and ventricles would contract simultaneously, severely reducing cardiac output."
      },
      {
        id: "q-b1-2",
        question: "What is the definitive laboratory biomarker for diagnosing acute myocardial infarction (heart attack)?",
        options: [
          "Serum Glucose",
          "High-sensitivity cardiac Troponin (hs-cTnI or hs-cTnT)",
          "Blood Urea Nitrogen (BUN)",
          "Alanine Aminotransferase (ALT)"
        ],
        correctAnswer: 1,
        explanation: "Cardiac troponins are structural regulatory proteins within myocardial sarcomeres. When cardiomyocytes suffer ischemic necrosis, troponin molecules leak into systemic blood, providing high diagnostic sensitivity and specificity.",
        businessImplication: "Point-of-care rapid troponin assays represent an essential diagnostic product category in hospital emergency departments worldwide."
      }
    ]
  },
  {
    id: "quiz-body-2",
    lessonId: "les-body-2",
    title: "Respiratory Physiology & Alveolar Dynamics",
    description: "Test your comprehension of ventilation mechanics, surfactant biophysics, and respiratory monitoring technology.",
    passingScore: 70,
    xpReward: 160,
    questions: [
      {
        id: "q-b2-1",
        question: "What is the critical physiological role of pulmonary surfactant synthesized by Type II pneumocytes?",
        options: [
          "It transports oxygen directly to pulmonary veins",
          "It lowers alveolar surface tension, preventing alveolar collapse during expiration",
          "It acts as a physical barrier against atmospheric nitrogen",
          "It neutralizes acid reflux in the trachea"
        ],
        correctAnswer: 1,
        explanation: "Surfactant reduces surface tension at the air-water interface of alveoli according to Laplace's Law ($P = 2T/r$). By lowering tension $T$, it keeps collapsing pressure low even at small alveolar radii.",
        scientificContext: "Premature neonates lacking adequate surfactant develop Infant Respiratory Distress Syndrome (IRDS), which is treated with exogenous porcine or bovine surfactant instillations."
      }
    ]
  },
  {
    id: "quiz-pharma-1",
    lessonId: "les-pharma-1",
    title: "Pharma Pipeline & Clinical Phases",
    description: "Master the regulatory stages, duration, and attrition economics of pharmaceutical drug development.",
    passingScore: 70,
    xpReward: 200,
    questions: [
      {
        id: "q-p1-1",
        question: "Which clinical trial phase historically exhibits the steepest attrition rate (highest failure rate) during drug development?",
        options: [
          "Phase I (Safety in healthy volunteers)",
          "Phase II (Proof-of-concept and efficacy in patients)",
          "Phase III (Large-scale registration trials)",
          "Phase IV (Post-marketing surveillance)"
        ],
        correctAnswer: 1,
        explanation: "Phase II trials have the highest attrition rate (approaching 60-70% failure), primarily because drug candidates fail to demonstrate clinically meaningful therapeutic efficacy or acceptable therapeutic index in actual patients.",
        businessImplication: "Achieving positive Phase II proof-of-concept data triggers the highest corporate valuation jump and pharma licensing deal size."
      }
    ]
  },
  {
    id: "quiz-pharma-2",
    lessonId: "les-pharma-2",
    title: "ADME & Pharmacokinetics",
    description: "Validate your mastery of bioavailability, volume of distribution, CYP metabolism, and half-life calculations.",
    passingScore: 70,
    xpReward: 180,
    questions: [
      {
        id: "q-p2-1",
        question: "If a novel drug has an apparent Volume of Distribution (Vd) of 350 Liters in a 70 kg human, what does this indicate?",
        options: [
          "The drug remains exclusively in systemic blood plasma",
          "The drug distributes extensively into peripheral tissues and intracellular compartments",
          "The drug is unable to be absorbed across the intestinal mucosa",
          "The drug is excreted instantly without liver metabolism"
        ],
        correctAnswer: 1,
        explanation: "Total human body water is ~42 L. A calculated Vd far exceeding total body volume (350 L) proves the drug has high tissue affinity and extensive intracellular/adipose distribution, leaving low free concentrations in plasma.",
        scientificContext: "Lipophilic molecules and basic drugs with high tissue protein binding typically exhibit large Vd values."
      }
    ]
  },
  {
    id: "quiz-diag-1",
    lessonId: "les-diag-1",
    title: "Molecular Diagnostics & PCR Mastery",
    description: "Examine your understanding of thermal cycling stages, Ct values, and qPCR interpretation.",
    passingScore: 70,
    xpReward: 190,
    questions: [
      {
        id: "q-d1-1",
        question: "In a real-time quantitative PCR (qPCR) assay, patient Sample A has a Ct of 18, and Sample B has a Ct of 32. What can be concluded?",
        options: [
          "Sample B has a much higher viral load than Sample A",
          "Sample A has a significantly higher viral load than Sample B",
          "Both samples contain identical viral copy numbers",
          "Sample A is contaminated and invalid"
        ],
        correctAnswer: 1,
        explanation: "Cycle threshold (Ct) is inversely proportional to target nucleic acid quantity. Because fluorescence crossed threshold 14 cycles earlier in Sample A, it contains approximately $2^{14} \\approx 16,384$ times more viral target DNA than Sample B.",
        scientificContext: "A Ct < 20 generally reflects high infectious pathogen burden."
      }
    ]
  },
  {
    id: "quiz-diag-2",
    lessonId: "les-diag-2",
    title: "Diagnostic Mathematics & Accuracy",
    description: "Test your calculation of Sensitivity, Specificity, and understanding of disease prevalence impact on PPV.",
    passingScore: 70,
    xpReward: 180,
    questions: [
      {
        id: "q-d2-1",
        question: "When a screening test has a Sensitivity of 99%, what clinical conclusion is correct?",
        options: [
          "A positive result guarantees 100% that the patient has the disease",
          "A negative result reliably rules out the disease because false negatives are extremely rare (SnNOut)",
          "The test will have zero false positives",
          "The test cannot be used in emergency rooms"
        ],
        correctAnswer: 1,
        explanation: "High sensitivity minimizes false negatives. Therefore, a negative test result on a highly sensitive assay effectively rules out the condition with high confidence (SnNOut).",
        businessImplication: "Screening tests prioritize sensitivity to avoid missing diseased patients; secondary confirmatory tests prioritize specificity."
      }
    ]
  },
  {
    id: "quiz-clin-1",
    lessonId: "les-clin-1",
    title: "Clinical Trial Design & Biostatistics",
    description: "Evaluate your understanding of randomized controlled trials, blinding, and ethical research protocols.",
    passingScore: 70,
    xpReward: 200,
    questions: [
      {
        id: "q-c1-1",
        question: "What is the primary scientific purpose of double-blinding in a clinical trial?",
        options: [
          "To speed up patient recruitment at investigative sites",
          "To eliminate observer bias, assessment bias, and behavioral changes in both patients and investigators",
          "To hide serious adverse drug reactions from the FDA",
          "To reduce the financial cost of clinical trial drug supply"
        ],
        correctAnswer: 1,
        explanation: "Double-blinding prevents conscious and unconscious bias from both participants (who might report subjective improvement simply because they know they are on active drug) and clinicians (who might assess outcomes more favorably).",
        scientificContext: "Unblinded trials routinely overestimate treatment effect sizes by 20% to 30%."
      }
    ]
  },
  {
    id: "quiz-biz-1",
    lessonId: "les-biz-1",
    title: "Healthcare Product Strategy & Business Models",
    description: "Test your mastery of the healthcare buyer-user-payer triangle, reimbursement pathways, and hospital sales cycles.",
    passingScore: 70,
    xpReward: 220,
    questions: [
      {
        id: "q-b1-1b",
        question: "Why do many digital health and medtech products fail commercially despite receiving FDA 510(k) regulatory clearance?",
        options: [
          "The FDA revokes clearances after 30 days automatically",
          "FDA clearance only validates safety and substantial equivalence; it does not establish reimbursement CPT coverage or clinical workflow integration",
          "Doctors are legally prohibited from prescribing cleared medical software",
          "Payers are required by law to reimburse all cleared devices automatically"
        ],
        correctAnswer: 1,
        explanation: "Regulatory clearance and reimbursement are distinct processes. Without established CPT billing codes, payer coverage decisions, and smooth EHR integration into physician workflows, a device cannot achieve commercial sales.",
        businessImplication: "Experienced healthcare PMs conduct payer and health economics research concurrently with clinical trial design."
      }
    ]
  },
  {
    id: "quiz-fut-1",
    lessonId: "les-fut-1",
    title: "AI in Healthcare & Digital Health Innovation",
    description: "Validate your knowledge of AI Software as a Medical Device (SaMD), workflow integration, and clinical ethics.",
    passingScore: 70,
    xpReward: 200,
    questions: [
      {
        id: "q-f1-1",
        question: "How does an FDA-cleared AI triage algorithm for acute stroke imaging create quantifiable hospital value?",
        options: [
          "It automatically performs neurosurgery without human intervention",
          "It analyzes non-contrast head CTs upon acquisition and re-prioritizes suspected emergent large vessel occlusions to the top of the radiologist's worklist, shortening time to thrombectomy",
          "It eliminates the need for CT scanners completely",
          "It bills the patient twice as much for diagnostic imaging"
        ],
        correctAnswer: 1,
        explanation: "Time is brain ($1.9$ million neurons die every minute during acute stroke). Triage AI shortens the 'door-to-needle' time by instantly alerting interventional teams when emergent large vessel occlusions (LVO) are detected.",
        businessImplication: "Hospitals purchase AI solutions that reduce length of stay and prevent catastrophic disability readmissions."
      }
    ]
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-1",
    title: "Microbiology Explorer",
    description: "Explore 3D bacterial morphology and inspect cellular organelles in MicroWorld.",
    category: "science",
    icon: "BinaryTree",
    xpReward: 250,
  },
  {
    id: "ach-2",
    title: "Cell Biology Specialist",
    description: "Complete lessons on bacterial cell wall synthesis and peptidoglycan cross-linking.",
    category: "science",
    icon: "ShieldAlert",
    xpReward: 300,
  },
  {
    id: "ach-3",
    title: "Diagnostic Detective",
    description: "Successfully run a simulated PCR thermal cycling run and interpret the Ct readout.",
    category: "diagnostics",
    icon: "Microscope",
    xpReward: 400,
  },
  {
    id: "ach-4",
    title: "Pharma Pioneer",
    description: "Navigate all 7 stages of the drug discovery timeline from target validation to market.",
    category: "science",
    icon: "FlaskConical",
    xpReward: 350,
  },
  {
    id: "ach-5",
    title: "Clinical Trial Architect",
    description: "Design a randomized double-blind trial and interpret Kaplan-Meier survival data.",
    category: "science",
    icon: "FileSpreadsheet",
    xpReward: 400,
  },
  {
    id: "ach-6",
    title: "Healthcare Strategist",
    description: "Master the tripartite healthcare stakeholder model and build a business case.",
    category: "business",
    icon: "Briefcase",
    xpReward: 450,
  },
  {
    id: "ach-7",
    title: "Product Visionary",
    description: "Submit a complete Healthcare Product Requirement Document (PRD) in Career Studio.",
    category: "business",
    icon: "Award",
    xpReward: 500,
  },
  {
    id: "ach-8",
    title: "7-Day Science Streak",
    description: "Maintain a continuous 7-day daily learning habit on the BioSphere platform.",
    category: "streak",
    icon: "Flame",
    xpReward: 600,
  },
];

export const INITIAL_CHALLENGES: CareerChallenge[] = [
  {
    id: "chal-1",
    slug: "launch-diagnostic-test",
    title: "Challenge 1: Launch a Point-of-Care Molecular Diagnostic Device",
    category: "Diagnostics & MedTech",
    difficulty: "Intermediate",
    estimatedMinutes: 35,
    xpReward: 650,
    companyContext: "You are the Senior Product Manager at 'RapidBio Diagnostics', a Series B biotechnology startup backed by $45M in venture funding. Your engineering team has miniaturized isothermal nucleic acid amplification (LAMP/microfluidic PCR) into a handheld, battery-powered cartridge device capable of detecting 12 respiratory pathogens in under 15 minutes with 98% clinical sensitivity.",
    problemStatement: "Traditional hospital central laboratory PCR takes 6 to 24 hours turnaround time. Community clinics and urgent care centers frequently prescribe broad-spectrum antibiotics empirically while waiting for lab results, driving antimicrobial resistance. RapidBio wants to launch its device commercially, but needs a rigorous product strategy covering target customer segmentation, pricing, regulatory clearance, and EHR integration.",
    marketInfo: {
      tam: "$8.4B Global Point-of-Care Diagnostics Market (11.2% CAGR)",
      targetSegment: "Urgent Care Clinics, Emergency Departments, and Long-Term Care Facilities",
      reimbursement: "CLIA-waived certificate required; CPT Code 87635 ($51.31) and multi-pathogen multiplex codes",
      competitors: ["BioFire FilmArray (bioMérieux)", "Cepheid GeneXpert (Danaher)", "Abbott ID NOW"]
    },
    userPersonas: [
      {
        name: "Dr. Elena Rostova",
        role: "Urgent Care Medical Director",
        painPoint: "High patient volume; cannot wait 8 hours for central lab results before discharging patients with prescriptions.",
        goal: "Rapid 15-minute definitive diagnostic confirmation to guide targeted antimicrobial prescription during the single clinical visit."
      },
      {
        name: "Marcus Vance",
        role: "Clinical Laboratory Director",
        painPoint: "Overburdened laboratory staff, complex CLIA compliance, instrument maintenance downtime.",
        goal: "Zero-maintenance, self-calibrating cartridge instruments with automated bidirectional LIS (Laboratory Information System) connectivity."
      }
    ],
    constraints: [
      "Target instrument COGS: < $1,200; Disposable cartridge COGS: < $8.50.",
      "Must achieve CLIA waiver classification to allow non-laboratory medical assistants to operate it.",
      "Workflow requirement: Sample-to-answer hands-on time must be strictly under 60 seconds."
    ],
    tasks: [
      {
        id: "task-1",
        title: "1. Problem & Customer Segmentation",
        instruction: "Define the primary beachhead customer segment and explain why urgent care clinics represent a higher immediate ROI than hospital emergency rooms.",
        placeholder: "Detail your beachhead market analysis, clinical pain points, and why urgent care centers have lower procurement friction than 500-bed hospital systems..."
      },
      {
        id: "task-2",
        title: "2. Value Proposition & Positioning",
        instruction: "Formulate a positioning statement contrasting RapidBio against the incumbent Abbott ID NOW and Cepheid GeneXpert.",
        placeholder: "For [target customer] who [need/pain], RapidBio is a [category] that [key benefit], unlike [competitors] because our product [differentiating scientific moat]..."
      },
      {
        id: "task-3",
        title: "3. Pricing & Business Model",
        instruction: "Recommend an equipment acquisition and recurring consumable pricing model (e.g., reagent rental vs capital sale) and project gross margins.",
        placeholder: "Propose instrument upfront price vs reagent rental placement model, cartridge unit price, expected annual cartridge volume per clinic, and reimbursement margin buffer..."
      },
      {
        id: "task-4",
        title: "4. Go-To-Market & Regulatory Roadmap",
        instruction: "Outline key milestones over the 18 months leading from FDA 510(k) and CLIA waiver filing to initial 100 clinic deployment.",
        placeholder: "Outline Q1-Q4 roadmap: Analytical validation, multi-center clinical trials for CLIA waiver, distribution partnerships, and key product adoption KPIs..."
      }
    ]
  },
  {
    id: "chal-2",
    slug: "ai-radiology-triage",
    title: "Challenge 2: Build an AI-Powered Emergency Radiology Triage Application",
    category: "Digital Health & Clinical AI",
    difficulty: "Advanced",
    estimatedMinutes: 40,
    xpReward: 750,
    companyContext: "You lead product at 'NeuroVision AI'. The team has trained a 3D Convolutional Neural Network on over 250,000 non-contrast head CT scans to detect intracranial hemorrhage (ICH), acute ischemic stroke large vessel occlusions (LVO), and cervical spine fractures with 96.5% sensitivity and a median inference latency of 42 seconds.",
    problemStatement: "Emergency departments experience severe imaging backlogs on nights and weekends. A patient with an intracranial bleed may wait 90 minutes before an on-call radiologist opens their scan. Brain cells die at a rate of 1.9 million neurons per minute during an evolving stroke. NeuroVision needs an enterprise software application that integrates into PACS/RIS worklists to flag and triage emergent cases without physician burnout.",
    marketInfo: {
      tam: "$2.9B Medical Imaging AI Market",
      targetSegment: "Level 1–3 Trauma Centers, Stroke Hospital Networks, Teleradiology Groups",
      reimbursement: "CMS New Technology Add-On Payment (NTAP) and Category III CPT codes",
      competitors: ["Viz.ai", "Aidoc", "RapidAI"]
    },
    userPersonas: [
      {
        name: "Dr. Arthur Pendelton",
        role: "Chief of Emergency Radiology",
        painPoint: "Worklist fatigue with 40 unread head CTs; high anxiety of missing an early subtle subdural hematoma.",
        goal: "Automatic priority bumping of confirmed bleeds to the very top of his reading queue with bounding-box heatmaps."
      },
      {
        name: "Samantha Reed",
        role: "Hospital Chief Information Officer (CIO)",
        painPoint: "Cybersecurity risks, cloud egress costs, HIPAA compliance, integration friction with legacy GE/Siemens PACS.",
        goal: "On-premise zero-footprint Docker/Kubernetes container deployment or secure HIPAA-compliant cloud pipeline with 99.99% uptime."
      }
    ],
    constraints: [
      "Inference time must be strictly under 90 seconds from scan completion at the CT scanner.",
      "False positive rate must remain under 3.5% to avoid 'alert fatigue' among emergency physicians.",
      "Must comply with FDA Software as a Medical Device (SaMD) Class II guidelines."
    ],
    tasks: [
      {
        id: "task-1",
        title: "1. Clinical Workflow & Worklist Triaging",
        instruction: "Design the end-to-end integration workflow: CT completion -> DICOM push -> AI inference -> PACS worklist re-ordering -> Mobile notification.",
        placeholder: "Map the clinical user journey step-by-step from DICOM router to radiologist desk and mobile notification..."
      },
      {
        id: "task-2",
        title: "2. Mitigating Alert Fatigue & Human-in-the-Loop UX",
        instruction: "Explain how your UI will present AI findings (confidence scores, heatmaps, non-diagnostic disclaimers) without causing clinician cognitive overload.",
        placeholder: "Describe the visual notification modal, confidence threshold gating, and clinical validation UX..."
      },
      {
        id: "task-3",
        title: "3. Regulatory & Clinical Validation Strategy",
        instruction: "Propose the pivotal retrospective and prospective clinical study design required for FDA 510(k) clearance.",
        placeholder: "Specify multi-reader multi-case (MRMC) study methodology, sensitivity/specificity endpoints, and gold standard adjudication..."
      },
      {
        id: "task-4",
        title: "4. Health System Business Case & ROI",
        instruction: "Calculate the quantitative ROI for a 400-bed hospital justifying a $150,000 annual SaaS subscription.",
        placeholder: "Calculate door-to-treatment time reduction, ICU length of stay reduction, transfer revenue, and CMS NTAP reimbursement upside..."
      }
    ]
  },
  {
    id: "chal-3",
    slug: "hospital-inpatient-experience",
    title: "Challenge 3: Streamline Hospital Inpatient Discharge & Care Continuity",
    category: "Hospital Operations & Digital Health",
    difficulty: "Beginner",
    estimatedMinutes: 30,
    xpReward: 500,
    companyContext: "You are the Lead Digital Health Product Manager at 'MetroHealth Health System' (operating 6 regional hospitals). Executive leadership has tasked your cross-functional team with reducing the average inpatient discharge delay from 4.8 hours to under 90 minutes and cutting 30-day readmissions by 18%.",
    problemStatement: "Patients ready for discharge at 10 AM often remain in inpatient beds until 4 PM due to fragmented communications between hospitalists, bedside nurses, pharmacy medication reconciliation, transportation, and family caretakers. This bottlenecks emergency department admissions (causing 'boarding' in hallways) and costs the hospital over $12M annually in lost capacity.",
    marketInfo: {
      tam: "$4.1B Care Coordination & Inpatient Capacity Optimization Software",
      targetSegment: "Acute Care Hospitals and Integrated Delivery Networks (IDNs)",
      reimbursement: "CMS Hospital Readmissions Reduction Program (HRRP) penalties and Transitional Care Management (TCM) codes (99495, 99496)",
      competitors: ["Epic Discharge Lounge & Rover", "CarePort Health", "Qventus"]
    },
    userPersonas: [
      {
        name: "Nurse Sarah Jenkins",
        role: "Charge Nurse (Floor Medical-Surgical Unit)",
        painPoint: "Constant phone tag with retail pharmacy for take-home meds and delayed transport vans; manual paper checklists.",
        goal: "Real-time transparent digital dashboard showing live readiness status of prescriptions, transport, and physician orders."
      },
      {
        name: "Robert Morales",
        role: "Discharged Cardiac Patient (Age 68)",
        painPoint: "Overwhelmed by a 14-page printed discharge packet; confused about new blood thinner dosing and follow-up appointment.",
        goal: "Clear, simplified digital mobile checklist with SMS medication reminders and direct one-touch video link to a transitional care coordinator."
      }
    ],
    constraints: [
      "Must achieve bidirectional real-time integration with Epic EHR via HL7 FHIR APIs.",
      "Zero app installation requirement for elderly patients (SMS / Mobile Web PWA).",
      "Total rollout implementation across 6 hospitals must not exceed 9 months."
    ],
    tasks: [
      {
        id: "task-1",
        title: "1. Root Cause Analysis & Milestone Decomposition",
        instruction: "Identify the top 3 structural bottlenecks in the hospital discharge journey and propose digital intervention points.",
        placeholder: "Analyze physician discharge order timing, pharmacy med-to-bed delivery, transport logistics, and patient instruction comprehension..."
      },
      {
        id: "task-2",
        title: "2. Bedside Nurse & Clinician Digital Interface",
        instruction: "Specify the core features of the 'CareBridge Inpatient Flow Board' for hospital floor staff.",
        placeholder: "Detail live status indicators (Pharmacy, Transport, Physical Therapy, Follow-up Scheduled), automated alerting, and EHR sync..."
      },
      {
        id: "task-3",
        title: "3. Patient-Facing Transitional Care Experience",
        instruction: "Design the post-discharge mobile web experience for elderly patients and their family caregivers.",
        placeholder: "Describe the interactive medication schedule, red-flag symptom checker, and automated day-2 and day-7 nurse check-ins..."
      },
      {
        id: "task-4",
        title: "4. Success Metrics & Executive Scorecard",
        instruction: "Define 4 quantitative KPIs to evaluate product success after 6 months of live deployment.",
        placeholder: "Specify discharge delay time (minutes), ED boarding hours saved, 30-day readmission rate reduction, and nurse net promoter score..."
      }
    ]
  }
];
