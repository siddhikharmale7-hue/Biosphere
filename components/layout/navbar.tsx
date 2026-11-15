"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Moon,
  Sun,
  Sparkles,
  Flame,
  Zap,
  User,
  GraduationCap,
  Layers,
  X,
  Compass
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { formatXP } from "@/lib/utils";
import { INITIAL_LESSONS, INITIAL_MODULES } from "@/lib/seed-data";

export default function Navbar() {
  const { user, theme, toggleTheme, openAuthModal } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const searchResults = searchQuery.trim()
    ? INITIAL_LESSONS.filter(
        (l) =>
          l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          l.summary.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <>
      <header className="sticky top-0 z-30 h-16 w-full border-b border-deep-border bg-midnight/80 backdrop-blur-xl px-4 lg:px-8 flex items-center justify-between">
        {/* Left Search Bar Trigger */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-deep/60 border border-deep-border text-slate hover:text-softwhite text-xs font-mono transition-all w-48 sm:w-64"
          >
            <Search className="w-3.5 h-3.5 text-biocyan" />
            <span>Search science & business...</span>
            <kbd className="hidden sm:inline-block ml-auto text-[10px] bg-midnight/60 px-1.5 py-0.5 rounded border border-deep-border">
              Ctrl+K
            </kbd>
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Quick BioAI Pill */}
          <Link
            href="/bioai"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neural/10 border border-neural/30 text-neural text-xs font-heading font-semibold hover:bg-neural/20 transition-all shadow-glow-violet"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>BioAI Assistant</span>
          </Link>

          {/* Streak Indicator */}
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-gold/10 border border-gold/30 text-gold text-xs font-mono">
            <Flame className="w-3.5 h-3.5 animate-pulse" />
            <span className="font-semibold">{user.streakDays}d Streak</span>
          </div>

          {/* XP Badge */}
          <div className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-xl bg-mint/10 border border-mint/30 text-mint text-xs font-mono">
            <Zap className="w-3.5 h-3.5" />
            <span className="font-semibold">{formatXP(user.xp)}</span>
          </div>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate hover:text-softwhite bg-deep/60 border border-deep-border hover:bg-deep transition-all"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === "dark" ? <Sun className="w-4 h-4 text-gold" /> : <Moon className="w-4 h-4 text-biocyan" />}
          </button>

          {/* User Profile Pill */}
          <Link
            href="/dashboard"
            className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-xl bg-deep/80 border border-deep-border hover:border-electric transition-all"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-electric to-biocyan flex items-center justify-center font-bold text-xs text-midnight">
              {user.fullName.charAt(0)}
            </div>
            <span className="hidden lg:inline text-xs font-semibold text-softwhite">
              {user.fullName.split(" ")[0]}
            </span>
          </Link>
        </div>
      </header>

      {/* Global Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-midnight/80 backdrop-blur-md flex items-start justify-center pt-20 p-4">
          <div className="w-full max-w-xl bg-deep rounded-2xl border border-deep-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center px-4 py-3 border-b border-deep-border">
              <Search className="w-4 h-4 text-biocyan mr-3" />
              <input
                type="text"
                autoFocus
                placeholder="Search lessons, 3D models, PCR lab, drug pipeline..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm text-softwhite placeholder:text-slate outline-none font-mono"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="p-1 rounded-lg text-slate hover:text-softwhite"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="p-3 max-h-80 overflow-y-auto space-y-1">
              {searchResults.length > 0 ? (
                searchResults.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => {
                      setSearchOpen(false);
                      router.push(`/lesson/${l.slug}`);
                    }}
                    className="w-full text-left p-3 rounded-xl hover:bg-midnight/70 transition-all flex items-start gap-3 border border-transparent hover:border-deep-border"
                  >
                    <div className="p-2 rounded-lg bg-electric/10 text-electric mt-0.5">
                      <Compass className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-heading font-semibold text-softwhite block">
                        {l.title}
                      </span>
                      <span className="text-[11px] text-slate line-clamp-1 mt-0.5 font-mono">
                        {l.moduleSlug.toUpperCase()} • {l.estimatedMinutes} min • {l.lessonType}
                      </span>
                    </div>
                  </button>
                ))
              ) : searchQuery ? (
                <div className="p-8 text-center text-xs text-slate font-mono">
                  No matching lessons found for "{searchQuery}".
                </div>
              ) : (
                <div className="p-4 text-xs text-slate space-y-2 font-mono">
                  <span className="text-[11px] uppercase text-biocyan font-semibold block">
                    Recommended Searches
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {["Bacterial Cell Wall", "Cardiovascular Anatomy", "PCR Cycles", "Drug Discovery Pipeline", "Healthcare PM"].map((term) => (
                      <button
                        key={term}
                        onClick={() => setSearchQuery(term)}
                        className="px-2.5 py-1 rounded-lg bg-midnight/80 border border-deep-border text-slate hover:text-softwhite text-xs"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
