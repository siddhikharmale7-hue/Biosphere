import { AIMode, BioAIMessage } from "@/types";

interface KnowledgeTopic {
  keywords: string[];
  science: string;
  simple: string;
  business: string;
  citations: string[];
  followUps: string[];
}

const KNOWLEDGE_BASE: Record<string, KnowledgeTopic> = {
  amr: {
    keywords: ["amr", "resistance", "antibiotic", "superbug", "beta-lactamase", "efflux", "mecA", "penicillin"],
    science: "Antimicrobial resistance (AMR) occurs through four primary biochemical pathways: (1) Enzymatic inactivation (e.g., TEM, KPC, NDM beta-lactamases hydrolyzing the cyclic amide bond of beta-lactams); (2) Target site alteration (e.g., mecA encoding PBP2a with diminished affinity for beta-lactams in MRSA, or DNA gyrase gyrA mutations conferring fluoroquinolone resistance); (3) Active efflux pumps (e.g., RND-family AcrAB-TolC proton antiporters); and (4) Decreased membrane permeability via outer membrane porin downregulation (OmpF/OmpC).",
    simple: "Think of an antibiotic like a specific key designed to stop a lock inside a bacterial factory. Bacteria develop resistance in a few clever ways: they make molecular scissors that cut up the key before it enters, they swap the lock so the key doesn't fit anymore, they build sump-pumps to spit the key right back out, or they brick up the doorway so the key can't even get inside the house.",
    business: "AMR represents a major market failure and clinical crisis. The traditional 'volume-based' antibiotic business model is broken because new reserve antibiotics are intentionally kept on hospital shelves for emergencies. This has led governments and health systems to pilot 'subscription reimbursement models' (the 'Netflix model' in the UK and US PASTEUR Act), where pharma companies receive guaranteed annual revenue regardless of sales volume. For diagnostic startups, rapid point-of-care antimicrobial susceptibility testing (AST) that delivers results in under 30 minutes represents a $4.8B market opportunity.",
    citations: ["WHO Global AMR Surveillance Report (GLASS)", "Lancet AMR Collaborative Study", "CDC Antibiotic Resistance Threats"],
    followUps: [
      "How do beta-lactamase inhibitors like clavulanic acid overcome enzymatic resistance?",
      "What is the commercial TAM for rapid point-of-care AST diagnostic cartridges?",
      "Can CRISPR-Cas bacteriophages selectively destroy antibiotic-resistant strains?"
    ]
  },
  pcr: {
    keywords: ["pcr", "polymerase", "amplification", "rt-pcr", "cycle", "ct value", "taq", "primer"],
    science: "The Polymerase Chain Reaction (PCR) exponentially replicates target DNA sequences ($2^n$) through repeating thermal cycles: (1) Thermal Denaturation (95°C) to break inter-strand hydrogen bonds; (2) Primer Annealing (55–65°C) where synthetic oligonucleotides hybridize to flanking sequence motifs; (3) Enzymatic Extension (72°C) via thermostable Taq DNA polymerase synthesizing complementary daughter strands. In quantitative real-time PCR (qPCR), fluorophores monitor amplification in real time; the Cycle Threshold (Ct) is inversely proportional to log-initial target copy concentration.",
    simple: "PCR is like a molecular photocopier for DNA. If a patient sample only has 5 tiny copies of a virus—way too small to see—PCR doubles that DNA every 2 minutes. After 30 cycles, you have over 1 billion identical copies, making the virus easily detectable with fluorescent light detectors.",
    business: "Molecular diagnostics constitutes a $14B global market. Commercial success revolves around the 'razor-and-blade' business model: diagnostic instrument hardware (e.g., Cepheid GeneXpert, BioFire FilmArray) is placed in hospital laboratories or clinics at moderate cost, while high-margin proprietary single-use consumable test cartridges generate 65%–75% recurring gross margins. Regulatory clearance (FDA 510k and CLIA waiver) combined with specific CPT reimbursement codes (e.g., 87635) is the primary determinant of commercial adoption.",
    citations: ["Mullis et al., Cold Spring Harbor Symp. Quant. Biol.", "FDA Molecular Diagnostic Guidance for Industry"],
    followUps: [
      "What is the difference between analytical sensitivity and clinical sensitivity in PCR?",
      "How does isothermal amplification (LAMP) eliminate the need for expensive thermal cyclers?",
      "Why is a low Ct value clinically associated with high infectiousness?"
    ]
  },
  cardiovascular: {
    keywords: ["heart", "cardio", "troponin", "infarction", "atherosclerosis", "coronary", "valve", "hemodynamics"],
    science: "The cardiovascular system functions as a closed hydrodynamic circuit. Myocardial contraction is coordinated by electrical conduction from the SA node through the AV node, creating a 100 ms ventricular filling delay. In atherosclerosis, subendothelial accumulation and oxidation of LDL particles trigger chronic inflammation, macrophage foam cell formation, and fibrous plaque growth. Fibrous cap rupture exposes thrombogenic subendothelial matrix to platelets, resulting in acute coronary occlusion, myocardial ischemia, and cellular necrosis evidenced by serum cardiac troponin release.",
    simple: "The heart is an engine pumping blood through a network of pipes. Over years, fatty build-up can form crusty speedbumps (plaques) on the pipe walls. If one of these bumps tears open, a blood clot instantly clogs the pipe. Starved of oxygen, that section of heart muscle begins to suffer damage—a heart attack.",
    business: "Cardiovascular disease remains the #1 cause of mortality globally, making cardiovascular therapeutics and medtech devices a $60B+ annual commercial market. Key product management opportunities span drug-eluting stents (DES), transcatheter aortic valve replacement (TAVR), wearable ECG monitors (e.g., Apple Watch, AliveCor KardiaMobile), and heart failure remote patient monitoring (RPM) platforms reimbursed under Medicare CPT codes 99453 and 99454.",
    citations: ["Braunwald's Heart Disease: A Textbook of Cardiovascular Medicine", "American Heart Association Guidelines"],
    followUps: [
      "How do high-sensitivity cardiac troponin assays change emergency department triage protocols?",
      "What is the economic hospital case for implementing outpatient Remote Patient Monitoring for heart failure?",
      "How does SGLT2 inhibitor pharmacology improve cardiac ejection fraction?"
    ]
  },
  clinical_trials: {
    keywords: ["trial", "rct", "phase", "placebo", "double-blind", "randomization", "fda", "endpoint", "irb"],
    science: "Randomized Controlled Trials (RCTs) minimize selection bias and confounders through strict methodological controls. Phase I evaluates pharmacokinetics and maximum tolerated dose (MTD) in 20-80 healthy subjects. Phase II examines therapeutic efficacy and dose response in 100-300 patients. Phase III executes multi-center, double-blinded, pivotal randomized trials in 1,000-5,000+ patients against active standard-of-care or placebo to determine primary clinical endpoints (e.g., Overall Survival, Hazard Ratio $p < 0.05$).",
    simple: "To scientifically prove a new medicine works, doctors run a clinical trial. They split patients into two identical groups at random: one receives the real new medicine, and the other receives the current standard treatment or a harmless dummy pill (placebo). Neither the patient nor the doctor knows who got what until the end, ensuring that pure wishful thinking or bias doesn't alter the medical findings.",
    business: "Executing clinical trials is the single largest cost driver in biotech, consuming up to 60% of an R&D budget ($100M+ per pivotal Phase III). Clinical trial technology is a massive SaaS opportunity: Electronic Data Capture (EDC), Decentralized Clinical Trial (DCT) platforms, and AI-driven patient recruitment software (e.g., Medidata, Veeva Systems) create value by accelerating patient enrollment and shortening trial duration by even a few months, which can mean hundreds of millions in additional patent-protected market exclusivity.",
    citations: ["ICH-GCP Guidelines for Clinical Practice", "FDA Center for Drug Evaluation and Research (CDER) Handbook"],
    followUps: [
      "What are adaptive trial designs and how do they reduce pharmaceutical development costs?",
      "How do real-world evidence (RWE) studies complement Phase IV post-market surveillance?",
      "Why do 60% of drug candidates fail specifically during Phase II clinical trials?"
    ]
  },
  pm_healthcare: {
    keywords: ["product", "prd", "reimbursement", "cpt", "cogs", "fda 510k", "ehr", "epic", "saas", "gtm"],
    science: "Healthcare Product Management requires harmonizing physiological mechanism of action with clinical diagnostic utility, ISO 13485 quality systems, Software as a Medical Device (SaMD) IEC 62304 standards, and clinical evidence endpoints acceptable to both regulatory authorities and evidence-based clinical guideline committees (e.g., NCCN, ACC).",
    simple: "In regular tech (like an e-commerce app), the user is the buyer. In healthcare, the patient uses the product, the doctor decides whether to prescribe it, and an insurance company or hospital accountant pays for it. If any of those three says 'no', your product fails. A healthcare product manager's job is making sure the product is clinically effective, easy for a busy doctor to use in 3 clicks, and legally reimbursable by insurance.",
    business: "To achieve commercial viability in MedTech/HealthTech, a PM must align the 'Healthcare Holy Trinity': (1) Regulatory Clearance (FDA 510k, De Novo, or PMA); (2) Reimbursement Strategy (establishing CPT billing codes and commercial payer coverage policies); and (3) Workflow Integration (embedded into Epic/Cerner EHRs via FHIR APIs). Without established CPT codes, a product is dead on arrival regardless of clinical efficacy.",
    citations: ["Biodesign: The Process of Innovating Medical Technologies (Stanford Biodesign)", "FDA Medical Device Regulations"],
    followUps: [
      "How do you calculate Customer Acquisition Cost (CAC) vs Lifetime Value (LTV) for hospital enterprise software?",
      "What is the difference between FDA 510(k) substantial equivalence and PMA (Premarket Approval)?",
      "How do you conduct clinician user interviews without violating hospital compliance policies?"
    ]
  }
};

export class BioAIEngine {
  static async query(
    userMessage: string,
    mode: AIMode = "science",
    context?: { moduleId?: string; lessonTitle?: string }
  ): Promise<BioAIMessage> {
    const lower = userMessage.toLowerCase();

    // Check if live API endpoint is configured and reachable
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, mode, context }),
      });
      if (response.ok) {
        const data = await response.json();
        if (data.reply) {
          return {
            id: `msg-${Date.now()}`,
            role: "assistant",
            content: data.reply,
            mode,
            timestamp: new Date().toISOString(),
            citations: data.citations || ["BioSphere Curated Life Sciences Knowledge Base"],
            suggestedFollowUps: data.followUps || [
              "Could you break down the clinical evidence for this?",
              "What are the commercial and product management implications?",
              "How does this relate to upcoming diagnostic technologies?"
            ]
          };
        }
      }
    } catch {
      // Fallback seamlessly to client domain knowledge engine
    }

    // Match with clinical & scientific knowledge base
    let matchedTopic: KnowledgeTopic | null = null;
    for (const key of Object.keys(KNOWLEDGE_BASE)) {
      const topic = KNOWLEDGE_BASE[key];
      if (topic.keywords.some((kw) => lower.includes(kw))) {
        matchedTopic = topic;
        break;
      }
    }

    if (!matchedTopic) {
      // Intelligent general healthcare synthesis fallback
      const responsesByMode: Record<AIMode, string> = {
        science: `From a life sciences standpoint, "${userMessage}" touches upon complex molecular and cellular physiology. Biological systems maintain dynamic homeostasis through receptor-ligand interactions, enzymatic feedback inhibition, and gene expression networks. In diagnostic and therapeutic contexts, target specificity, binding affinity ($K_d$), and pharmacokinetic distribution are key determinants of clinical outcomes.`,
        simple: `To put "${userMessage}" in everyday terms: imagine the body as a bustling, high-tech city. Every cell has a specialized job, specialized delivery trucks, and security guards. When you understand the basic rules of how this microscopic city communicates and fixes problems, even complex medical topics become very clear!`,
        business: `Looking at "${userMessage}" through a healthcare product and business lens: the opportunity lies at the intersection of clinical unmet need, provider workflow efficiency, and payer reimbursement. Any commercial solution in this domain must validate its Total Addressable Market (TAM), navigate regulatory clearance (FDA 510(k) or PMA), and prove measurable ROI (such as reduced hospital readmission rates or lowered cost of care).`
      };

      return {
        id: `msg-${Date.now()}`,
        role: "assistant",
        content: responsesByMode[mode],
        mode,
        timestamp: new Date().toISOString(),
        citations: ["BioSphere Curated Medical & Life Sciences Knowledge Base"],
        suggestedFollowUps: [
          "Can you explain the molecular mechanism behind this?",
          "How would a healthcare product manager build a product around this?",
          "What is the simplest real-world analogy to explain this?"
        ]
      };
    }

    const content = matchedTopic[mode];

    return {
      id: `msg-${Date.now()}`,
      role: "assistant",
      content,
      mode,
      timestamp: new Date().toISOString(),
      citations: matchedTopic.citations,
      suggestedFollowUps: matchedTopic.followUps,
    };
  }

  static getSuggestedQuestions(moduleSlug?: string): string[] {
    switch (moduleSlug) {
      case "microworld":
        return [
          "What is the difference between Gram-positive and Gram-negative cell walls?",
          "How does penicillin chemically inhibit bacterial peptidoglycan cross-linking?",
          "What are the primary molecular mechanisms of antimicrobial resistance (AMR)?"
        ];
      case "human-body":
        return [
          "How does electrical conduction propagate through the SA and AV nodes?",
          "Why is cardiac troponin the gold standard biomarker for acute myocardial infarction?",
          "How does pulmonary surfactant prevent alveolar collapse during expiration?"
        ];
      case "pharmalab":
        return [
          "What does Lipinski's Rule of 5 predict in medicinal chemistry?",
          "Explain the difference between Pharmacokinetics (ADME) and Pharmacodynamics.",
          "Why do 60% of drug candidates fail during Phase II clinical trials?"
        ];
      case "diagnostics":
        return [
          "How does PCR cycle threshold (Ct value) correlate with viral load?",
          "What is the mathematical difference between diagnostic sensitivity and specificity?",
          "Why does positive predictive value (PPV) drop in low-prevalence screening?"
        ];
      case "clinical-research":
        return [
          "Why is double-blinding essential to eliminate investigator and patient bias?",
          "What is the ethical requirement of an Institutional Review Board (IRB)?",
          "How do Kaplan-Meier curves depict survival outcomes in oncology trials?"
        ];
      case "healthcare-business":
        return [
          "Explain the healthcare buyer-user-payer triangle.",
          "Why does an FDA 510(k) clearance not guarantee commercial reimbursement?",
          "How do you calculate hospital ROI for a new medical device?"
        ];
      default:
        return [
          "What are the four molecular mechanisms of antimicrobial resistance?",
          "How does a PCR thermal cycler work and what is a Ct value?",
          "How does a healthcare product manager bring an AI diagnostic tool to market?"
        ];
    }
  }
}
