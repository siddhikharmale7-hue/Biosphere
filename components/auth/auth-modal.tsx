"use client";

import React, { useState } from "react";
import { X, Sparkles, CheckCircle2, GraduationCap, Compass, Lock, Mail, User } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { EducationalBackground, CareerInterest } from "@/types";

const BACKGROUNDS: EducationalBackground[] = [
  "BSc / MSc Biology",
  "Microbiology",
  "Biotechnology",
  "Pharmacy / PharmD",
  "MBA Healthcare Management",
  "MBA Product Management",
  "Medicine / MBBS",
  "Bioengineering / Tech",
];

const INTERESTS: CareerInterest[] = [
  "Healthcare Product Management",
  "Biotech & Pharma Discovery",
  "Clinical Diagnostics & Laboratory",
  "Clinical Research & Trials",
  "Digital Health & AI Innovation",
  "Hospital Operations & Strategy",
];

export default function AuthModal() {
  const { isAuthModalOpen, authModalMode, closeAuthModal, login, register } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">(authModalMode);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [background, setBackground] = useState<EducationalBackground>(BACKGROUNDS[2]);
  const [interest, setInterest] = useState<CareerInterest>(INTERESTS[0]);
  const [isLoading, setIsLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (mode === "signin") {
        await login(email || "alex.rivera@biosphere.edu");
      } else {
        await register(
          fullName || "Healthcare Innovator",
          email || "student@biosphere.edu",
          background,
          interest
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-midnight/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-deep rounded-2xl border border-deep-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-deep-border bg-midnight/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-biocyan via-electric to-neural flex items-center justify-center shadow-glow">
              <span className="font-heading font-black text-midnight text-lg">B</span>
            </div>
            <div>
              <h3 className="text-lg font-heading font-bold text-softwhite">
                {mode === "signin" ? "Welcome Back to BioSphere" : "Create Your BioSphere Account"}
              </h3>
              <p className="text-xs text-slate font-mono">
                {mode === "signin"
                  ? "Access your learning progress and simulations"
                  : "Begin your science-to-business healthcare journey"}
              </p>
            </div>
          </div>
          <button
            onClick={closeAuthModal}
            className="p-1.5 rounded-lg text-slate hover:text-softwhite hover:bg-deep"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {mode === "signup" && (
            <div>
              <label className="block text-xs font-mono text-slate mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Maya Patel"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-midnight border border-deep-border text-softwhite rounded-xl pl-9 pr-3 py-2 text-xs outline-none focus:border-biocyan font-mono"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-mono text-slate mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate absolute left-3 top-3" />
              <input
                type="email"
                required
                placeholder="name@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-midnight border border-deep-border text-softwhite rounded-xl pl-9 pr-3 py-2 text-xs outline-none focus:border-biocyan font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate absolute left-3 top-3" />
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-midnight border border-deep-border text-softwhite rounded-xl pl-9 pr-3 py-2 text-xs outline-none focus:border-biocyan font-mono"
              />
            </div>
          </div>

          {mode === "signup" && (
            <>
              <div>
                <label className="block text-xs font-mono text-slate mb-1">
                  Educational Background
                </label>
                <select
                  value={background}
                  onChange={(e) => setBackground(e.target.value as EducationalBackground)}
                  className="w-full bg-midnight border border-deep-border text-softwhite rounded-xl p-2.5 text-xs outline-none focus:border-biocyan font-mono"
                >
                  {BACKGROUNDS.map((bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate mb-1">
                  Primary Healthcare Career Interest
                </label>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value as CareerInterest)}
                  className="w-full bg-midnight border border-deep-border text-softwhite rounded-xl p-2.5 text-xs outline-none focus:border-biocyan font-mono"
                >
                  {INTERESTS.map((ci) => (
                    <option key={ci} value={ci}>
                      {ci}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 rounded-xl bg-electric text-white font-heading font-semibold text-xs shadow-glow-blue hover:bg-electric-hover transition-all mt-4"
          >
            {isLoading
              ? "Authenticating..."
              : mode === "signin"
              ? "Sign In to Dashboard"
              : "Launch BioSphere Learning Journey (+250 XP)"}
          </button>

          {/* Toggle between Sign In / Sign Up */}
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
              className="text-xs text-slate hover:text-biocyan transition-colors font-mono"
            >
              {mode === "signin"
                ? "New to BioSphere? Create an account"
                : "Already registered? Sign in"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
