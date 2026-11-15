"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Flame,
  Zap,
  Clock,
  BookOpen,
  Award,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Compass,
  ArrowUpRight,
  GraduationCap,
  Microscope,
  CheckCircle2,
  Calendar
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";
import { useAuth } from "@/lib/auth-context";
import { LocalStorageManager } from "@/lib/storage";
import { formatXP, formatDuration } from "@/lib/utils";
import { INITIAL_MODULES, INITIAL_LESSONS } from "@/lib/seed-data";

export default function DashboardPage() {
  const { user } = useAuth();
  const [progressList, setProgressList] = useState(LocalStorageManager.getProgress());
  const [achievements, setAchievements] = useState(LocalStorageManager.getAchievements());
  const [quizAttempts, setQuizAttempts] = useState(LocalStorageManager.getQuizAttempts());

  useEffect(() => {
    setProgressList(LocalStorageManager.getProgress(user.id));
    setQuizAttempts(LocalStorageManager.getQuizAttempts(user.id));
  }, [user.id]);

  // Dynamic Weekly Activity Data
  const weeklyData = [
    { day: "Mon", minutes: 35 },
    { day: "Tue", minutes: 50 },
    { day: "Wed", minutes: 20 },
    { day: "Thu", minutes: 65 },
    { day: "Fri", minutes: 45 },
    { day: "Sat", minutes: 80 },
    { day: "Sun", minutes: 40 },
  ];

  // Dynamic Radar Chart across 6 life science & healthcare domains
  const radarData = [
    { subject: "Microbiology", value: 85, fullMark: 100 },
    { subject: "Anatomy", value: 70, fullMark: 100 },
    { subject: "Pharma", value: 65, fullMark: 100 },
    { subject: "Diagnostics", value: 90, fullMark: 100 },
    { subject: "Clinical Trials", value: 60, fullMark: 100 },
    { subject: "Healthcare PM", value: 80, fullMark: 100 },
  ];

  const completedCount = progressList.filter((p) => p.status === "completed").length;
  const inProgress = progressList.find((p) => p.status === "in_progress") || progressList[0];
  const continueLesson = INITIAL_LESSONS.find((l) => l.id === inProgress?.lessonId) || INITIAL_LESSONS[0];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Personalized Welcome Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-deep via-deep to-midnight border border-deep-border p-6 lg:p-8 overflow-hidden shadow-card">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-biocyan/10 border border-biocyan/30 text-biocyan text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personalized Learning Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-heading font-black text-softwhite">
              Welcome back, {user.fullName}!
            </h1>
            <p className="text-xs sm:text-sm text-slate-light max-w-xl leading-relaxed">
              Tracking your track in <strong className="text-biocyan">{user.educationalBackground}</strong> toward{" "}
              <strong className="text-electric">{user.careerInterest}</strong>.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/lesson/${continueLesson.slug}`}
              className="px-6 py-3 rounded-xl bg-electric text-white font-heading font-semibold text-xs shadow-glow-blue hover:bg-electric-hover transition-all flex items-center gap-2"
            >
              Resume: {continueLesson.title.split(":")[0]}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Core Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Streak */}
        <div className="p-5 rounded-2xl bg-deep/60 border border-deep-border shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs font-mono text-slate">Learning Streak</span>
            <div className="text-2xl font-heading font-bold text-gold mt-1 flex items-center gap-1.5">
              <Flame className="w-6 h-6 text-gold animate-pulse" />
              {user.streakDays} Days
            </div>
            <span className="text-[11px] font-mono text-slate-muted">Personal Best: {user.longestStreak}d</span>
          </div>
        </div>

        {/* Total XP */}
        <div className="p-5 rounded-2xl bg-deep/60 border border-deep-border shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs font-mono text-slate">Total Experience</span>
            <div className="text-2xl font-heading font-bold text-mint mt-1 flex items-center gap-1.5">
              <Zap className="w-6 h-6 text-mint" />
              {formatXP(user.xp)}
            </div>
            <span className="text-[11px] font-mono text-slate-muted">Level 4 Innovator</span>
          </div>
        </div>

        {/* Learning Hours */}
        <div className="p-5 rounded-2xl bg-deep/60 border border-deep-border shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs font-mono text-slate">Learning Time</span>
            <div className="text-2xl font-heading font-bold text-biocyan mt-1 flex items-center gap-1.5">
              <Clock className="w-6 h-6 text-biocyan" />
              {user.learningHours} hrs
            </div>
            <span className="text-[11px] font-mono text-slate-muted">12.5 hrs this month</span>
          </div>
        </div>

        {/* Completed Lessons */}
        <div className="p-5 rounded-2xl bg-deep/60 border border-deep-border shadow-card flex items-center justify-between">
          <div>
            <span className="text-xs font-mono text-slate">Lessons Mastered</span>
            <div className="text-2xl font-heading font-bold text-neural mt-1 flex items-center gap-1.5">
              <BookOpen className="w-6 h-6 text-neural" />
              {completedCount} Completed
            </div>
            <span className="text-[11px] font-mono text-slate-muted">Across 7 Worlds</span>
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Activity Bar Chart */}
        <div className="lg:col-span-7 rounded-2xl bg-deep/60 border border-deep-border p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-slate">Learning Habit</span>
              <h3 className="text-base font-heading font-bold text-softwhite">
                Weekly Engagement Activity
              </h3>
            </div>
            <span className="text-xs font-mono text-biocyan bg-biocyan/10 px-2.5 py-1 rounded-md border border-biocyan/20">
              Avg: 48 min/day
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" stroke="#91A2B9" fontSize={11} />
                <YAxis stroke="#91A2B9" fontSize={11} label={{ value: "Minutes", angle: -90, position: "insideLeft", fill: "#91A2B9", fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: "#14243C", borderColor: "#1E3352", color: "#F2F6FC", fontSize: 12 }} />
                <Bar dataKey="minutes" fill="#3987FF" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Proficiency Radar Chart */}
        <div className="lg:col-span-5 rounded-2xl bg-deep/60 border border-deep-border p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-slate">Competency Radar</span>
              <h3 className="text-base font-heading font-bold text-softwhite">
                Domain Mastery
              </h3>
            </div>
            <span className="text-xs font-mono text-neural bg-neural/10 px-2.5 py-1 rounded-md border border-neural/20">
              Balanced Profile
            </span>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#1E3352" />
                <PolarAngleAxis dataKey="subject" stroke="#91A2B9" fontSize={10} />
                <PolarRadiusAxis stroke="#1E3352" domain={[0, 100]} />
                <Radar name="Mastery" dataKey="value" stroke="#38D9E6" fill="#38D9E6" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Daily Science Discovery & Career Mission of the Day */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Daily Science Discovery */}
        <div className="rounded-2xl bg-deep/50 border border-biocyan/30 p-6 shadow-glow space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase text-biocyan font-semibold flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" /> Daily Science Discovery
            </span>
            <span className="text-[10px] font-mono text-slate">Today</span>
          </div>
          <h4 className="text-base font-heading font-bold text-softwhite">
            How Bacteria Build Peptidoglycan Cross-Links Under High Osmotic Turgor
          </h4>
          <p className="text-xs text-slate-light leading-relaxed">
            The bacterial cell wall withstands internal osmotic turgor pressure equivalent to 20 atmospheres—roughly the pressure inside a deep-sea submarine. Transpeptidase enzymes lock D-Ala-D-Ala stems together in a rigid, macromolecular chain mail.
          </p>
          <Link
            href="/lesson/bacterial-cell-architecture"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-biocyan hover:text-white pt-2 font-semibold"
          >
            Launch 3D Cell Wall Dissection <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Career Mission of the Day */}
        <div className="rounded-2xl bg-deep/50 border border-gold/30 p-6 shadow-glow-gold space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase text-gold font-semibold flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" /> Career Mission of the Day
            </span>
            <span className="text-[10px] font-mono text-slate">+650 XP Reward</span>
          </div>
          <h4 className="text-base font-heading font-bold text-softwhite">
            MedTech Challenge: Launch a Point-of-Care Sepsis Diagnostic Device
          </h4>
          <p className="text-xs text-slate-light leading-relaxed">
            Draft a beachhead customer segmentation analysis and select between capital equipment sales vs reagent rental placement models for a 15-minute CLIA-waived diagnostic analyzer.
          </p>
          <Link
            href="/career-studio/launch-diagnostic-test"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-gold hover:text-white pt-2 font-semibold"
          >
            Open Challenge Simulator <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Recommended Lessons */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-heading font-bold text-softwhite">
            Recommended Next Lessons
          </h3>
          <Link href="/explore" className="text-xs font-mono text-biocyan hover:text-white">
            Explore All 80+ Lessons →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {INITIAL_LESSONS.slice(0, 3).map((lesson) => (
            <Link
              key={lesson.id}
              href={`/lesson/${lesson.slug}`}
              className="p-5 rounded-2xl bg-deep/60 border border-deep-border hover:border-biocyan transition-all space-y-3 group"
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-midnight text-biocyan border border-deep-border">
                  {lesson.moduleSlug.toUpperCase()}
                </span>
                <span className="text-[11px] font-mono text-slate">
                  {lesson.estimatedMinutes} min
                </span>
              </div>
              <h4 className="text-sm font-heading font-bold text-softwhite group-hover:text-biocyan transition-colors line-clamp-1">
                {lesson.title}
              </h4>
              <p className="text-xs text-slate line-clamp-2 leading-relaxed">
                {lesson.summary}
              </p>
              <div className="pt-2 flex items-center justify-between text-xs font-mono text-biocyan">
                <span>Start Lesson</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Achievements Showcase */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-heading font-bold text-softwhite flex items-center gap-2">
            <Award className="w-5 h-5 text-gold" />
            Recent Badges & Milestones
          </h3>
          <Link href="/achievements" className="text-xs font-mono text-gold hover:text-white">
            View All Badges →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {achievements.slice(0, 4).map((ach) => (
            <div
              key={ach.id}
              className="p-4 rounded-xl bg-deep/50 border border-deep-border flex flex-col items-center text-center space-y-2 hover:border-gold transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 text-gold flex items-center justify-center shadow-glow-gold">
                <Award className="w-6 h-6" />
              </div>
              <h5 className="font-heading font-bold text-xs text-softwhite">
                {ach.title}
              </h5>
              <p className="text-[11px] text-slate line-clamp-2">
                {ach.description}
              </p>
              <span className="text-[10px] font-mono text-gold">
                +{ach.xpReward} XP
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
