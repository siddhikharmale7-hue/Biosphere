# BioSphere: Immersive Healthcare & Life Sciences Learning Platform

> *"Explore Science. Understand Healthcare. Build the Future."*

**BioSphere** is an immersive, full-stack educational and simulation ecosystem designed to bridge molecular biology, clinical diagnostics, and pharmaceutical sciences with real-world healthcare product management and business execution.

---

## 🔬 Core Learning Worlds

1. **MicroWorld**: Explore bacterial morphology in 3D, peptidoglycan architecture, Gram-positive vs Gram-negative envelopes, and molecular mechanisms of antimicrobial resistance (AMR).
2. **Human Body Explorer**: 3D organ morphology with healthy vs diseased comparisons (Myocardial Infarction, COPD, Ischemic Stroke, Diabetes).
3. **PharmaLab**: 7-stage drug discovery pipeline timeline with 3D ligand-receptor binding and ADME pharmacokinetics.
4. **Diagnostic World**: Virtual real-time qPCR laboratory simulation featuring sample lysis, master mix prep, live thermal cycling curves, and Ct value clinical interpretation.
5. **Clinical Research Hub**: Randomized Controlled Trial (RCT) sandbox with power calculations, double-blinding protocol, and Kaplan-Meier event-free survival curves.
6. **Healthcare Business School**: MedTech commercial strategy simulator (RapidBio point-of-care case study), customer segmentation, reagent rental models, and CPT reimbursement codes.
7. **Future of Healthcare**: Frontiers in clinical AI Software as a Medical Device (SaMD), CRISPR base editing, and continuous wearable telemetry.

---

## 💼 Signature Feature: Career Studio

- **Healthcare Product Manager Learning Path**: 12 structured milestones covering clinical user discovery, persona mapping, EHR integration (HL7 FHIR), healthcare PRDs, and reimbursement strategy.
- **Product Management Simulator**: Realistic business challenges with interactive PRD builders, automated evaluation, and executive mentor feedback.
- **Career Readiness Passport**: Tracks competency across 8 life sciences and MedTech domains with verifiable completion records.

---

## 🤖 BioAI Tutor

Personalized AI assistant featuring three explanation modes:
- **Science Mode**: Rigorous, molecular, mechanistic explanations with biological pathways.
- **Simple Mode**: Intuitive, everyday analogies and metaphors.
- **Business Mode**: Market size (TAM), CPT reimbursement codes, hospital procurement, and MedTech product strategy.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Frontend**: React 18, TypeScript, Tailwind CSS, Framer Motion
- **3D Graphics & Data Visualization**: Three.js, Recharts, Canvas-Confetti
- **Icons**: Lucide React
- **Backend & APIs**: Next.js Server API Routes (`/api/ai`, `/api/quizzes`, `/api/modules`)
- **Database**: PostgreSQL / Supabase Schema ready (`database/schema.sql`) with client-side persistent storage engine

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure **Node.js (v18+)** and **npm** are installed.

### 2. Installation
```bash
npm install --legacy-peer-deps
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
npm run start
```

---

## 📄 License
MIT License. Created for healthcare innovators, life sciences students, and product builders.
