"use client";

import React from "react";
import { Award, Flame, Zap, ShieldCheck, CheckCircle2, Lock, Sparkles } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { LocalStorageManager } from "@/lib/storage";
import { formatXP } from "@/lib/utils";

export default function AchievementsPage() {
  const { user } = useAuth();
  const achievements = LocalStorageManager.getAchievements();
  const userXP = user.xp;

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-deep via-deep to-midnight border border-gold/30 p-8 shadow-glow-gold flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono">
            <Award className="w-3.5 h-3.5" />
            <span>Gamification & Academic Milestones</span>
          </div>
          <h1 className="text-3xl font-heading font-black text-softwhite">
            Honors & Achievement Badges
          </h1>
          <p className="text-xs sm:text-sm text-slate-light max-w-xl leading-relaxed">
            Earn verifiable accolades by mastering scientific concepts, running simulated clinical laboratory runs, and drafting executive healthcare product requirement documents.
          </p>
        </div>

        <div className="flex items-center gap-4 p-4 rounded-2xl bg-midnight/80 border border-deep-border shrink-0">
          <div>
            <span className="text-[10px] font-mono text-slate block uppercase">Total Acquired</span>
            <div className="text-2xl font-heading font-bold text-mint mt-0.5">
              {formatXP(userXP)}
            </div>
            <span className="text-[11px] font-mono text-gold flex items-center gap-1 mt-0.5">
              <Flame className="w-3.5 h-3.5 animate-pulse" /> {user.streakDays}-Day Streak
            </span>
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {achievements.map((ach, idx) => {
          // Unlocked based on learner experience milestones
          const isUnlocked = idx < 4 || userXP >= ach.xpReward * 3;

          return (
            <div
              key={ach.id}
              className={`p-6 rounded-2xl border transition-all flex flex-col justify-between space-y-4 ${
                isUnlocked
                  ? "bg-deep/70 border-gold/40 shadow-glow-gold"
                  : "bg-midnight/60 border-deep-border opacity-60"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold ${
                      isUnlocked
                        ? "bg-gold/20 text-gold shadow-glow-gold"
                        : "bg-deep text-slate"
                    }`}
                  >
                    <Award className="w-6 h-6" />
                  </div>
                  <span
                    className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full ${
                      isUnlocked
                        ? "bg-mint/10 text-mint border border-mint/20"
                        : "bg-deep text-slate"
                    }`}
                  >
                    {isUnlocked ? "UNLOCKED" : "LOCKED"}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-sm text-softwhite">
                  {ach.title}
                </h3>
                <p className="text-xs text-slate-light leading-relaxed">
                  {ach.description}
                </p>
              </div>

              <div className="pt-3 border-t border-deep-border flex items-center justify-between text-xs font-mono">
                <span className="text-gold font-semibold">+{ach.xpReward} XP</span>
                <span className="text-slate capitalize text-[11px]">{ach.category}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
