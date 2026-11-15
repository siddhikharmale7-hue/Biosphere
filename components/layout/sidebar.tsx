"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Compass,
  Binary,
  Activity,
  FlaskConical,
  Microscope,
  FileSpreadsheet,
  Briefcase,
  Cpu,
  GraduationCap,
  Sparkles,
  BookOpen,
  Award,
  Settings,
  ChevronLeft,
  ChevronRight,
  Flame,
  Zap,
  LogOut
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { formatXP } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Explore Science", href: "/explore", icon: Compass },
  { name: "MicroWorld", href: "/microworld", icon: Binary, accent: "text-biocyan" },
  { name: "Human Body Explorer", href: "/human-body", icon: Activity, accent: "text-electric" },
  { name: "PharmaLab", href: "/pharmalab", icon: FlaskConical, accent: "text-neural" },
  { name: "Diagnostic World", href: "/diagnostics", icon: Microscope, accent: "text-mint" },
  { name: "Clinical Research Hub", href: "/clinical-research", icon: FileSpreadsheet, accent: "text-gold" },
  { name: "Healthcare Business School", href: "/healthcare-business", icon: Briefcase, accent: "text-electric" },
  { name: "Future of Healthcare", href: "/future-healthcare", icon: Cpu, accent: "text-biocyan" },
  { name: "Career Studio", href: "/career-studio", icon: GraduationCap, badge: "Signature" },
  { name: "BioAI Tutor", href: "/bioai", icon: Sparkles, badge: "AI" },
  { name: "My Learning", href: "/my-learning", icon: BookOpen },
  { name: "Achievements", href: "/achievements", icon: Award },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <aside
      className={`fixed top-0 left-0 z-40 h-screen transition-all duration-300 ease-in-out border-r border-deep-border bg-midnight/95 backdrop-blur-xl flex flex-col justify-between ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Brand Header */}
      <div>
        <div className="flex items-center justify-between h-16 px-4 border-b border-deep-border">
          <Link href="/" className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-biocyan via-electric to-neural flex items-center justify-center shrink-0 shadow-glow">
              <span className="font-heading font-black text-midnight text-lg">B</span>
            </div>
            {!collapsed && (
              <div className="flex flex-col">
                <span className="font-heading font-bold text-softwhite text-base tracking-wide flex items-center gap-1">
                  Bio<span className="text-biocyan">Sphere</span>
                </span>
                <span className="text-[10px] font-mono text-slate tracking-tighter">
                  Life Sciences & MedTech
                </span>
              </div>
            )}
          </Link>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg text-slate hover:text-softwhite hover:bg-deep transition-colors"
            title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* User Quick Stats Pill (when expanded) */}
        {!collapsed && (
          <div className="mx-3 my-3 p-3 rounded-xl bg-deep/60 border border-deep-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-electric/20 text-electric flex items-center justify-center font-bold text-xs">
                {user.fullName.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <span className="block text-xs font-semibold text-softwhite truncate">
                  {user.fullName}
                </span>
                <span className="block text-[10px] text-slate font-mono truncate">
                  {user.careerInterest.split(" ")[0]} Track
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono text-gold bg-gold/10 px-2 py-0.5 rounded-md border border-gold/20">
              <Flame className="w-3.5 h-3.5 text-gold animate-pulse" />
              <span>{user.streakDays}d</span>
            </div>
          </div>
        )}

        {/* 14 Navigation Links */}
        <div className="px-3 py-2 space-y-1 overflow-y-auto max-h-[calc(100vh-210px)]">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? "bg-electric text-white shadow-glow-blue font-semibold"
                    : "text-slate hover:text-softwhite hover:bg-deep/70"
                } ${collapsed ? "justify-center" : ""}`}
                title={collapsed ? item.name : undefined}
              >
                <Icon className={`w-4 h-4 shrink-0 ${!isActive && item.accent ? item.accent : ""}`} />
                {!collapsed && (
                  <span className="flex-1 truncate">{item.name}</span>
                )}
                {!collapsed && item.badge && (
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold uppercase ${
                    item.badge === "AI" ? "bg-neural/20 text-neural border border-neural/30" : "bg-gold/20 text-gold border border-gold/30"
                  }`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Footer / XP Summary */}
      <div className="p-3 border-t border-deep-border">
        {!collapsed ? (
          <div className="flex items-center justify-between text-xs font-mono text-slate">
            <span className="flex items-center gap-1 text-mint">
              <Zap className="w-3.5 h-3.5" /> {formatXP(user.xp)}
            </span>
            <span className="text-[10px] text-slate-muted">v1.0 Pro</span>
          </div>
        ) : (
          <div className="flex justify-center text-mint">
            <Zap className="w-4 h-4" />
          </div>
        )}
      </div>
    </aside>
  );
}
