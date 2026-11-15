"use client";

import React, { useState } from "react";
import { Settings, User, Mail, Database, Moon, Sun, CheckCircle2, ShieldCheck, Sparkles, Save } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { EducationalBackground, CareerInterest } from "@/types";
import { getSupabaseConfig } from "@/lib/supabaseClient";

export default function SettingsPage() {
  const { user, updateProfile, theme, toggleTheme } = useAuth();
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [background, setBackground] = useState<EducationalBackground>(user.educationalBackground);
  const [interest, setInterest] = useState<CareerInterest>(user.careerInterest);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const supabaseConfig = getSupabaseConfig();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName,
      email,
      educationalBackground: background,
      careerInterest: interest,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="pb-4 border-b border-deep-border">
        <h1 className="text-2xl font-heading font-bold text-softwhite">
          Platform Settings & Profile
        </h1>
        <p className="text-xs text-slate font-mono mt-1">
          Manage your personal learner credentials, career orientation, and system configuration.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Card */}
        <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border space-y-4 shadow-card">
          <h3 className="text-base font-heading font-bold text-softwhite flex items-center gap-2">
            <User className="w-4 h-4 text-biocyan" /> Learner Identity
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-slate mb-1">Full Legal Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-midnight border border-deep-border text-softwhite rounded-xl p-2.5 text-xs outline-none focus:border-biocyan font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-midnight border border-deep-border text-softwhite rounded-xl p-2.5 text-xs outline-none focus:border-biocyan font-mono"
              />
            </div>
          </div>
        </div>

        {/* Academic & Career Alignment Card */}
        <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border space-y-4 shadow-card">
          <h3 className="text-base font-heading font-bold text-softwhite flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-gold" /> Academic & Career Focus
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-slate mb-1">Educational Background</label>
              <select
                value={background}
                onChange={(e) => setBackground(e.target.value as EducationalBackground)}
                className="w-full bg-midnight border border-deep-border text-softwhite rounded-xl p-2.5 text-xs outline-none focus:border-biocyan font-mono"
              >
                <option value="BSc / MSc Biology">BSc / MSc Biology</option>
                <option value="Microbiology">Microbiology</option>
                <option value="Biotechnology">Biotechnology</option>
                <option value="Pharmacy / PharmD">Pharmacy / PharmD</option>
                <option value="MBA Healthcare Management">MBA Healthcare Management</option>
                <option value="MBA Product Management">MBA Product Management</option>
                <option value="Medicine / MBBS">Medicine / MBBS</option>
                <option value="Bioengineering / Tech">Bioengineering / Tech</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate mb-1">Target Healthcare Track</label>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value as CareerInterest)}
                className="w-full bg-midnight border border-deep-border text-softwhite rounded-xl p-2.5 text-xs outline-none focus:border-biocyan font-mono"
              >
                <option value="Healthcare Product Management">Healthcare Product Management</option>
                <option value="Biotech & Pharma Discovery">Biotech & Pharma Discovery</option>
                <option value="Clinical Diagnostics & Laboratory">Clinical Diagnostics & Laboratory</option>
                <option value="Clinical Research & Trials">Clinical Research & Trials</option>
                <option value="Digital Health & AI Innovation">Digital Health & AI Innovation</option>
                <option value="Hospital Operations & Strategy">Hospital Operations & Strategy</option>
              </select>
            </div>
          </div>
        </div>

        {/* Appearance Toggle */}
        <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border flex items-center justify-between shadow-card">
          <div>
            <h4 className="text-sm font-heading font-bold text-softwhite">
              Interface Theme Mode
            </h4>
            <p className="text-xs text-slate mt-0.5">
              Default is Dark Mode (Midnight Navy #0B1220). Switch between dark and light themes.
            </p>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-midnight border border-deep-border text-xs font-mono text-softwhite hover:border-slate"
          >
            {theme === "dark" ? <Sun className="w-4 h-4 text-gold" /> : <Moon className="w-4 h-4 text-biocyan" />}
            <span>{theme === "dark" ? "Dark Mode Active" : "Light Mode Active"}</span>
          </button>
        </div>

        {/* Database & Cloud Integration Status */}
        <div className="p-6 rounded-2xl bg-deep/60 border border-deep-border space-y-3 shadow-card">
          <h3 className="text-base font-heading font-bold text-softwhite flex items-center gap-2">
            <Database className="w-4 h-4 text-biocyan" /> Supabase / PostgreSQL Status
          </h3>
          <p className="text-xs text-slate-light leading-relaxed">
            BioSphere features persistent client-side database storage with zero-config out of the box, and full Supabase cloud integration ready via environment variables.
          </p>

          <div className="p-4 rounded-xl bg-midnight/80 border border-deep-border flex items-center justify-between text-xs font-mono">
            <div>
              <span className="text-slate">Connection Mode: </span>
              <span className="text-mint font-semibold">
                {supabaseConfig.isReady ? "Cloud Supabase Live" : "High-Performance Persistent Local Engine"}
              </span>
            </div>
            <span className="text-[11px] text-biocyan bg-biocyan/10 px-2 py-0.5 rounded border border-biocyan/20">
              Active & Synced
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          {savedSuccess && (
            <span className="text-xs font-mono text-mint flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Profile credentials successfully updated!
            </span>
          )}
          <button
            type="submit"
            className="ml-auto flex items-center gap-2 px-6 py-2.5 rounded-xl bg-electric text-white font-heading font-semibold text-xs shadow-glow-blue hover:bg-electric-hover transition-all"
          >
            <Save className="w-4 h-4" /> Save Profile Preferences
          </button>
        </div>
      </form>
    </div>
  );
}
