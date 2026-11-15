"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Send,
  Binary,
  GraduationCap,
  Briefcase,
  Layers,
  HelpCircle,
  RotateCcw,
  Bot,
  User,
  ShieldAlert,
  ArrowRight
} from "lucide-react";
import { AIMode, BioAIMessage } from "@/types";
import { BioAIEngine } from "@/lib/ai-engine";
import { useAuth } from "@/lib/auth-context";

export default function BioAIPage() {
  const { user } = useAuth();
  const [mode, setMode] = useState<AIMode>("science");
  const [messages, setMessages] = useState<BioAIMessage[]>([
    {
      id: "initial-msg",
      role: "assistant",
      content: `Hello ${user.fullName.split(" ")[0]}! I am BioAI, your personal life sciences and healthcare product management tutor. Ask me about microbiological pathways, diagnostic qPCR kinetics, drug discovery phases, or MedTech Go-To-Market strategies. Switch between Science, Simple, and Business modes anytime!`,
      mode: "science",
      timestamp: new Date().toISOString(),
      citations: ["BioSphere Curated Medical & Life Sciences Knowledge Base"],
      suggestedFollowUps: [
        "What are the four molecular mechanisms of antimicrobial resistance (AMR)?",
        "How does a PCR thermal cycler work and what is a Ct value?",
        "Explain how an FDA 510(k) clearance differs from obtaining CPT reimbursement codes."
      ]
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: BioAIMessage = {
      id: `usr-${Date.now()}`,
      role: "user",
      content: textToSend,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!messageText) setInput("");
    setLoading(true);

    try {
      const response = await BioAIEngine.query(textToSend, mode);
      setMessages((prev) => [...prev, response]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: "I encountered a network hiccup while querying the clinical knowledge model. Please try asking again.",
          timestamp: new Date().toISOString(),
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleModeChange = (newMode: AIMode) => {
    setMode(newMode);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: "initial-msg-reset",
        role: "assistant",
        content: `Conversation restarted in ${mode.toUpperCase()} mode. How can I help you explore life sciences and healthcare innovation today?`,
        mode,
        timestamp: new Date().toISOString(),
        citations: ["BioSphere Curated Knowledge Base"],
        suggestedFollowUps: [
          "Explain bacterial cell wall peptidoglycan cross-linking.",
          "How does cardiac troponin confirm acute myocardial infarction?",
          "What is the business model of rapid point-of-care diagnostics?"
        ]
      }
    ]);
  };

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-140px)] flex flex-col justify-between space-y-4">
      {/* Header & Mode Selector */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-deep-border gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-neural/20 text-neural border border-neural/30 flex items-center justify-center shadow-glow-violet">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-heading font-bold text-softwhite flex items-center gap-2">
              BioAI Tutor & Reasoning Assistant
            </h1>
            <p className="text-xs text-slate font-mono">
              Life Sciences & Healthcare Product Knowledge Engine
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* 3 Modes */}
          <div className="flex items-center p-1 bg-deep rounded-xl border border-deep-border">
            {[
              { id: "science", label: "Science Mode", color: "bg-biocyan text-midnight shadow-glow" },
              { id: "simple", label: "Simple Mode", color: "bg-mint text-midnight shadow-glow" },
              { id: "business", label: "Business Mode", color: "bg-neural text-white shadow-glow-violet" },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => handleModeChange(m.id as AIMode)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  mode === m.id ? m.color : "text-slate hover:text-softwhite"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleResetChat}
            className="p-2 rounded-xl bg-deep/60 border border-deep-border text-slate hover:text-softwhite"
            title="Reset Chat"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {msg.role === "assistant" && (
              <div className="w-8 h-8 rounded-xl bg-neural/20 text-neural border border-neural/30 flex items-center justify-center shrink-0 mt-1 shadow-glow-violet">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-2xl rounded-2xl p-4 text-xs leading-relaxed space-y-2 ${
                msg.role === "user"
                  ? "bg-electric text-white shadow-glow-blue"
                  : "bg-deep/80 border border-deep-border text-slate-light"
              }`}
            >
              {msg.role === "assistant" && msg.mode && (
                <div className="flex items-center justify-between pb-1.5 border-b border-deep-border/50 text-[10px] font-mono">
                  <span className="uppercase font-semibold text-biocyan">
                    Mode: {msg.mode}
                  </span>
                  <span className="text-slate">BioSphere Certified Reference</span>
                </div>
              )}

              <p className="whitespace-pre-wrap text-softwhite font-sans text-xs sm:text-sm">
                {msg.content}
              </p>

              {/* Citations */}
              {msg.citations && msg.citations.length > 0 && (
                <div className="pt-2 border-t border-deep-border/50 text-[10px] font-mono text-slate">
                  <span className="text-biocyan font-semibold">Sources: </span>
                  {msg.citations.join(" • ")}
                </div>
              )}

              {/* Follow-up question chips */}
              {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                <div className="pt-2 border-t border-deep-border/50 space-y-1">
                  <span className="text-[10px] font-mono text-gold block">
                    Suggested Exploration:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.suggestedFollowUps.map((fu, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(fu)}
                        className="text-[11px] font-mono p-1.5 px-2.5 rounded-lg bg-midnight/80 border border-deep-border text-slate-light hover:text-softwhite hover:border-biocyan text-left transition-all"
                      >
                        {fu} →
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {msg.role === "user" && (
              <div className="w-8 h-8 rounded-xl bg-electric/20 text-electric border border-electric/30 flex items-center justify-center shrink-0 mt-1">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-neural/20 text-neural border border-neural/30 flex items-center justify-center shrink-0 animate-pulse">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-3.5 rounded-2xl bg-deep/80 border border-deep-border text-xs font-mono text-slate flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-neural animate-spin-slow" />
              <span>BioAI reasoning in {mode.toUpperCase()} mode...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form & Medical Safety Disclaimer */}
      <div className="space-y-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="relative flex items-center"
        >
          <input
            type="text"
            placeholder={`Ask BioAI anything in ${mode} mode (e.g. PCR kinetics, AMR mechanisms, hospital CPT codes)...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            className="w-full bg-deep border border-deep-border text-softwhite placeholder:text-slate rounded-2xl pl-4 pr-14 py-3.5 text-xs outline-none focus:border-neural font-mono shadow-card"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="absolute right-2 p-2.5 rounded-xl bg-neural text-white shadow-glow-violet hover:bg-neural/90 disabled:opacity-30 transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <p className="text-[10px] text-slate-muted font-mono text-center flex items-center justify-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-slate" />
          BioAI is an educational tutor for life sciences and healthtech product training. It does not provide medical diagnostic or clinical treatment recommendations.
        </p>
      </div>
    </div>
  );
}
