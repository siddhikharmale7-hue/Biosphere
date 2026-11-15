"use client";

import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import {
  Sparkles,
  ArrowRight,
  Compass,
  Binary,
  Activity,
  FlaskConical,
  Microscope,
  FileSpreadsheet,
  Briefcase,
  Cpu,
  GraduationCap,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  Layers,
  Zap,
  Globe,
  Award,
  Users
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { INITIAL_MODULES } from "@/lib/seed-data";
import Microorganism3D from "@/components/visualizations/Microorganism3D";

export default function LandingPage() {
  const { openAuthModal } = useAuth();
  const heroCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // 3D DNA Helix & Molecular particles in hero background
  useEffect(() => {
    const canvas = heroCanvasRef.current;
    if (!canvas) return;

    const width = canvas.parentElement?.clientWidth || window.innerWidth;
    const height = 550;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 12;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const dnaGroup = new THREE.Group();
    scene.add(dnaGroup);

    // Create double helix points
    const strandCount = 70;
    const sphereGeo = new THREE.SphereGeometry(0.08, 12, 12);
    const strand1Mat = new THREE.MeshStandardMaterial({
      color: 0x38d9e6,
      emissive: 0x38d9e6,
      emissiveIntensity: 0.6,
    });
    const strand2Mat = new THREE.MeshStandardMaterial({
      color: 0x9875ff,
      emissive: 0x9875ff,
      emissiveIntensity: 0.6,
    });
    const rungsMat = new THREE.LineBasicMaterial({
      color: 0x3987ff,
      transparent: true,
      opacity: 0.4,
    });

    for (let i = 0; i < strandCount; i++) {
      const angle = (i * 0.2);
      const y = (i - strandCount / 2) * 0.15;
      const radius = 1.8;

      const x1 = Math.cos(angle) * radius;
      const z1 = Math.sin(angle) * radius;

      const x2 = Math.cos(angle + Math.PI) * radius;
      const z2 = Math.sin(angle + Math.PI) * radius;

      const p1 = new THREE.Mesh(sphereGeo, strand1Mat);
      p1.position.set(x1, y, z1);
      dnaGroup.add(p1);

      const p2 = new THREE.Mesh(sphereGeo, strand2Mat);
      p2.position.set(x2, y, z2);
      dnaGroup.add(p2);

      // Connecting base pair rung
      if (i % 2 === 0) {
        const lineGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(x1, y, z1),
          new THREE.Vector3(x2, y, z2),
        ]);
        const line = new THREE.Line(lineGeo, rungsMat);
        dnaGroup.add(line);
      }
    }

    dnaGroup.rotation.z = Math.PI / 6;

    // Ambient light
    const light = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(light);

    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      dnaGroup.rotation.y += 0.006;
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

  return (
    <div className="min-h-screen bg-midnight text-softwhite">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-40 border-b border-deep-border bg-midnight/85 backdrop-blur-xl px-6 lg:px-16 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-biocyan via-electric to-neural flex items-center justify-center shadow-glow">
            <span className="font-heading font-black text-midnight text-xl">B</span>
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-softwhite text-xl tracking-tight">
              Bio<span className="text-biocyan">Sphere</span>
            </span>
            <span className="text-[10px] font-mono text-slate tracking-widest uppercase">
              Immersive Health Sciences
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-xs font-mono text-slate">
          <a href="#worlds" className="hover:text-softwhite transition-colors">
            Learning Worlds
          </a>
          <a href="#features" className="hover:text-softwhite transition-colors">
            Why BioSphere
          </a>
          <a href="#preview" className="hover:text-softwhite transition-colors">
            3D Preview
          </a>
          <Link href="/career-studio" className="hover:text-biocyan transition-colors flex items-center gap-1">
            <GraduationCap className="w-3.5 h-3.5 text-gold" />
            Career Studio
          </Link>
          <a href="#pricing" className="hover:text-softwhite transition-colors">
            Pricing
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => openAuthModal("signin")}
            className="px-4 py-2 rounded-xl text-xs font-mono text-slate hover:text-softwhite bg-deep/60 border border-deep-border hover:bg-deep transition-all"
          >
            Sign In
          </button>
          <button
            onClick={() => openAuthModal("signup")}
            className="px-5 py-2 rounded-xl text-xs font-heading font-semibold text-white bg-electric shadow-glow-blue hover:bg-electric-hover transition-all"
          >
            Get Started Free
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[640px] px-6 lg:px-16 pt-12 pb-20 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Three.js DNA Background */}
        <div className="absolute inset-0 pointer-events-none opacity-30 flex items-center justify-center">
          <canvas ref={heroCanvasRef} className="w-full h-full max-w-5xl" />
        </div>

        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-deep/80 border border-biocyan/30 text-biocyan text-xs font-mono shadow-glow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next-Generation Immersive Healthcare & Life Sciences Learning</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-heading font-black tracking-tight text-softwhite leading-tight">
            The science of life is <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-biocyan via-electric to-neural">
              waiting to be explored.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-light max-w-2xl mx-auto leading-relaxed">
            Discover microorganisms. Understand the human body. Explore medicine.
            Build the future of healthcare through 3D simulations, virtual diagnostic laboratories, and healthcare product management challenges.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-electric text-white font-heading font-bold text-sm shadow-glow-blue hover:bg-electric-hover transition-all flex items-center justify-center gap-2"
            >
              Explore BioSphere
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#worlds"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-deep/80 border border-deep-border text-softwhite font-heading font-semibold text-sm hover:border-biocyan transition-all flex items-center justify-center gap-2"
            >
              Discover 7 Learning Worlds
            </a>
          </div>

          {/* Quick Stat Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 max-w-3xl mx-auto">
            {[
              { val: "7", label: "Immersive Worlds" },
              { val: "80+", label: "Interactive Lessons" },
              { val: "100%", label: "Real 3D & Simulators" },
              { val: "$3.5M+", label: "Fictional Case Sim" },
            ].map((s, i) => (
              <div key={i} className="p-3 rounded-xl bg-deep/40 border border-deep-border backdrop-blur-sm">
                <span className="text-2xl font-heading font-bold text-biocyan block">{s.val}</span>
                <span className="text-xs font-mono text-slate">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes BioSphere Different */}
      <section id="features" className="px-6 lg:px-16 py-20 border-t border-deep-border bg-deep/30">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase text-biocyan tracking-widest font-semibold">
              The Science-To-Business Paradigm
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-softwhite">
              Why BioSphere Outperforms Traditional LMS
            </h2>
            <p className="text-sm text-slate max-w-xl mx-auto">
              Conventional education segregates biology from business. BioSphere connects both in an unbroken translational arc.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border space-y-4 hover:border-biocyan transition-all shadow-card">
              <div className="w-12 h-12 rounded-xl bg-biocyan/10 text-biocyan flex items-center justify-center shadow-glow">
                <Binary className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-heading font-bold text-softwhite">
                A. Explore Science
              </h3>
              <p className="text-xs text-slate-light leading-relaxed">
                Study cellular physiology, bacteriology, viral capsids, cardiovascular hemodynamics, and pharmacokinetics through peer-reviewed, molecularly accurate 3D interactive models.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border space-y-4 hover:border-mint transition-all shadow-card">
              <div className="w-12 h-12 rounded-xl bg-mint/10 text-mint flex items-center justify-center shadow-glow">
                <Microscope className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-heading font-bold text-softwhite">
                B. Experience Learning
              </h3>
              <p className="text-xs text-slate-light leading-relaxed">
                Step inside simulated virtual diagnostic laboratories. Perform DNA extraction, run real-time PCR thermal cyclers, calculate clinical sensitivity/specificity, and design RCT clinical trials.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border space-y-4 hover:border-neural transition-all shadow-card">
              <div className="w-12 h-12 rounded-xl bg-neural/10 text-neural flex items-center justify-center shadow-glow-violet">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-heading font-bold text-softwhite">
                C. Build Healthcare Skills
              </h3>
              <p className="text-xs text-slate-light leading-relaxed">
                Bridge scientific mastery with commercial reality. Solve healthcare product management challenges, draft real PRDs, model reimbursement CPT codes, and build Go-To-Market strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Seven Learning Worlds */}
      <section id="worlds" className="px-6 lg:px-16 py-20 border-t border-deep-border">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase text-biocyan tracking-widest font-semibold">
                Curriculum Architecture
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-softwhite mt-1">
                Explore Seven Core Learning Worlds
              </h2>
            </div>
            <Link
              href="/explore"
              className="text-xs font-mono text-biocyan hover:text-white flex items-center gap-1.5 transition-colors"
            >
              View Full Syllabus & Lessons <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INITIAL_MODULES.map((mod) => (
              <div
                key={mod.id}
                className="rounded-2xl bg-deep/60 border border-deep-border overflow-hidden hover:border-slate/60 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="h-44 w-full relative overflow-hidden">
                    <img
                      src={mod.imageUrl}
                      alt={mod.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/40 to-transparent" />
                    <span
                      className="absolute top-3 right-3 px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold"
                      style={{ backgroundColor: `${mod.accentColor}20`, color: mod.accentColor }}
                    >
                      {mod.totalLessons} Lessons • {mod.estimatedHours}h
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <h3 className="text-lg font-heading font-bold text-softwhite group-hover:text-biocyan transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-slate-light line-clamp-2 leading-relaxed">
                      {mod.description}
                    </p>

                    <div className="pt-2 border-t border-deep-border">
                      <span className="text-[10px] font-mono text-slate block mb-1">
                        Key Exploration Topics:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {mod.topics.slice(0, 3).map((topic, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-midnight text-slate-light border border-deep-border"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <Link
                    href={`/${mod.slug}`}
                    className="w-full py-2.5 rounded-xl bg-midnight border border-deep-border hover:bg-deep text-softwhite font-heading font-semibold text-xs flex items-center justify-center gap-2 transition-all"
                  >
                    Enter {mod.title}
                    <ArrowRight className="w-3.5 h-3.5 text-biocyan" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Interactive Preview Section */}
      <section id="preview" className="px-6 lg:px-16 py-20 border-t border-deep-border bg-deep/20">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase text-biocyan tracking-widest font-semibold">
              Live Visual Experience
            </span>
            <h2 className="text-3xl font-heading font-bold text-softwhite">
              Interact with Life Sciences in Real-Time 3D
            </h2>
            <p className="text-xs text-slate max-w-xl mx-auto">
              Test drive the 3D Microorganism Explorer right here. Rotate, zoom, and inspect organelles to discover how antibiotics target bacterial architecture.
            </p>
          </div>

          <Microorganism3D />
        </div>
      </section>

      {/* BioAI Tutor Introduction */}
      <section className="px-6 lg:px-16 py-20 border-t border-deep-border">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neural/20 text-neural border border-neural/30 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>BioAI Intelligent Assistant</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-softwhite">
              Three Explanation Modes for Deep Understanding
            </h2>
            <p className="text-xs sm:text-sm text-slate-light leading-relaxed">
              BioAI is tailored specifically for life sciences and healthcare innovators. Switch modes on the fly to understand any concept at any altitude:
            </p>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-deep/60 border border-biocyan/30">
                <span className="text-xs font-mono text-biocyan font-semibold block">
                  1. Science Mode
                </span>
                <p className="text-xs text-slate-light mt-1">
                  Rigorous, molecular, mechanistic explanation featuring biochemical pathways and kinetic equations.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-deep/60 border border-mint/30">
                <span className="text-xs font-mono text-mint font-semibold block">
                  2. Simple Mode
                </span>
                <p className="text-xs text-slate-light mt-1">
                  Beginner-friendly intuitive language using real-world analogies and everyday metaphors.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-deep/60 border border-neural/30">
                <span className="text-xs font-mono text-neural font-semibold block">
                  3. Business Mode
                </span>
                <p className="text-xs text-slate-light mt-1">
                  Commercial market potential, CPT reimbursement codes, hospital procurement, and MedTech product strategy.
                </p>
              </div>
            </div>

            <Link
              href="/bioai"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neural text-white font-heading font-semibold text-xs shadow-glow-violet hover:bg-neural/90 transition-all"
            >
              Open BioAI Workspace
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-6 p-6 rounded-2xl bg-deep/80 border border-deep-border shadow-card space-y-4">
            <div className="flex items-center justify-between border-b border-deep-border pb-3">
              <span className="text-xs font-mono text-slate">Simulated BioAI Query</span>
              <span className="text-[11px] font-mono text-neural bg-neural/10 px-2 py-0.5 rounded border border-neural/20">
                Business Mode Active
              </span>
            </div>

            <div className="p-3 rounded-lg bg-midnight text-xs font-mono text-softwhite">
              Prompt: "What is the commercial significance of antimicrobial resistance (AMR) for diagnostic companies?"
            </div>

            <div className="p-4 rounded-xl bg-midnight/90 border border-neural/20 space-y-2 text-xs text-slate-light leading-relaxed">
              <span className="font-heading font-semibold text-biocyan block">
                BioAI Business Response:
              </span>
              <p>
                "AMR creates a $4.8B market for rapid point-of-care antimicrobial susceptibility testing (AST). Traditional hospital lab cultures take 48-72 hours, forcing physicians to prescribe empiric broad-spectrum antibiotics. Startups that compress sample-to-susceptibility readout to under 30 minutes can eliminate unnecessary carbapenem usage, qualify for CMS NTAP add-on reimbursement, and secure direct placement in urgent care chains."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="px-6 lg:px-16 py-20 border-t border-deep-border bg-deep/20">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase text-biocyan tracking-widest font-semibold">
              Transparent Membership
            </span>
            <h2 className="text-3xl font-heading font-bold text-softwhite">
              Invest in Your Healthcare Future
            </h2>
            <p className="text-xs text-slate max-w-xl mx-auto">
              Empowering students, researchers, and aspiring healthcare product managers with world-class interactive education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Free */}
            <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-mono text-slate uppercase">Free Explorer</span>
                <div className="text-3xl font-heading font-bold text-softwhite">$0</div>
                <p className="text-xs text-slate-light leading-relaxed">
                  Ideal for introductory science students wanting interactive 3D visual exploration.
                </p>
                <ul className="space-y-2 text-xs font-mono text-slate-light">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-mint" /> Access to MicroWorld & Anatomy 3D</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-mint" /> 15 Core Scientific Lessons</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-mint" /> Basic BioAI Tutor (10 queries/day)</li>
                </ul>
              </div>
              <button
                onClick={() => openAuthModal("signup")}
                className="w-full py-2.5 rounded-xl bg-midnight border border-deep-border text-xs font-heading font-semibold hover:border-slate"
              >
                Start Free
              </button>
            </div>

            {/* Pro */}
            <div className="p-6 rounded-2xl bg-deep border border-biocyan shadow-glow flex flex-col justify-between space-y-6 relative">
              <span className="absolute -top-3 right-6 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-biocyan text-midnight uppercase tracking-wider">
                Most Popular
              </span>
              <div className="space-y-4">
                <span className="text-xs font-mono text-biocyan uppercase">BioSphere Pro</span>
                <div className="text-3xl font-heading font-bold text-softwhite">
                  $19<span className="text-xs text-slate font-mono"> / month</span>
                </div>
                <p className="text-xs text-slate-light leading-relaxed">
                  Full suite for life science graduates, MBA students, and aspiring MedTech PMs.
                </p>
                <ul className="space-y-2 text-xs font-mono text-slate-light">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-biocyan" /> All 7 Immersive Learning Worlds</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-biocyan" /> Virtual PCR Laboratory & Trial Simulator</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-biocyan" /> Career Studio PM Challenges & PRD Builder</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-biocyan" /> Unlimited BioAI Tutor Access</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-biocyan" /> Career Readiness Passport Certification</li>
                </ul>
              </div>
              <button
                onClick={() => openAuthModal("signup")}
                className="w-full py-2.5 rounded-xl bg-electric text-white font-heading font-semibold text-xs shadow-glow-blue hover:bg-electric-hover"
              >
                Join BioSphere Pro
              </button>
            </div>

            {/* University */}
            <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-mono text-gold uppercase">University & Institutional</span>
                <div className="text-3xl font-heading font-bold text-softwhite">Custom</div>
                <p className="text-xs text-slate-light leading-relaxed">
                  Campus-wide licensing for BSc, MSc, Pharmacy, and Healthcare MBA programs.
                </p>
                <ul className="space-y-2 text-xs font-mono text-slate-light">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold" /> LMS Canvas / Blackboard Integration</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold" /> Professor Analytics Dashboard</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-gold" /> Custom Curriculum Challenge Builder</li>
                </ul>
              </div>
              <button
                onClick={() => openAuthModal("signup")}
                className="w-full py-2.5 rounded-xl bg-midnight border border-deep-border text-xs font-heading font-semibold hover:border-slate"
              >
                Contact Academic Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 lg:px-16 py-20 border-t border-deep-border">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase text-biocyan tracking-widest font-semibold">
              Common Inquiries
            </span>
            <h2 className="text-3xl font-heading font-bold text-softwhite">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: "What is the science-to-business methodology?",
                a: "Instead of teaching biology in isolation and business in a vacuum, BioSphere pairs every scientific concept with its practical clinical testing technique and commercial healthcare business application. For instance, you learn bacterial cell wall biology, run a simulated PCR test, and then draft a product launch PRD for a diagnostic company."
              },
              {
                q: "Are the virtual laboratory simulations clinically accurate?",
                a: "Yes, the workflows reflect real molecular diagnostic physics (thermal cycling temperatures 95°C/55°C/72°C, sigmoidal qPCR amplification curves, and Ct interpretation). However, they are simulated educational sandboxes and are not intended for clinical patient diagnosis."
              },
              {
                q: "What is the Career Readiness Passport?",
                a: "The Passport tracks your competency across 8 distinct life sciences and healthtech domains (e.g. Microbiology, Pharmacokinetics, Diagnostic Engineering, Healthcare PM, Reimbursement). Upon completing lessons and challenges, you receive verifiable completion records."
              },
              {
                q: "Can I use BioSphere on mobile and tablet?",
                a: "Yes, BioSphere is fully responsive with optimized touch controls for 3D orbiting and virtual simulation steps."
              }
            ].map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-deep/50 border border-deep-border overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between text-xs font-heading font-semibold text-softwhite"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate transition-transform ${
                      activeFaq === idx ? "rotate-180 text-biocyan" : ""
                    }`}
                  />
                </button>
                {activeFaq === idx && (
                  <div className="p-4 pt-0 text-xs text-slate-light leading-relaxed border-t border-deep-border/50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-deep-border bg-midnight px-6 lg:px-16 py-12 text-xs font-mono text-slate">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-biocyan to-electric flex items-center justify-center font-heading font-black text-midnight text-sm">
              B
            </div>
            <div>
              <span className="font-heading font-bold text-softwhite text-sm block">BioSphere</span>
              <span className="text-[10px] text-slate-muted">Explore Science. Understand Healthcare. Build the Future.</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/explore" className="hover:text-softwhite">Curriculum</Link>
            <Link href="/career-studio" className="hover:text-softwhite">Career Studio</Link>
            <Link href="/bioai" className="hover:text-softwhite">BioAI</Link>
            <Link href="/dashboard" className="hover:text-softwhite">Dashboard</Link>
          </div>

          <div className="text-[11px] text-slate-muted">
            © {new Date().getFullYear()} BioSphere HealthTech. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
