import React from "react";
import { motion } from "framer-motion";
import { spmReadiness } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { BarChart3, Brain, Target, AlertTriangle, TrendingUp, Sparkles } from "lucide-react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid
} from "recharts";
import { GlowCard } from "@/components/ui/spotlight-card";

const priorityConfig = {
  high:   { color: "#FF6961", bg: "rgba(255,105,97,0.15)", border: "rgba(255,105,97,0.25)", label: "High" },
  medium: { color: "#FFD60A", bg: "rgba(255,214,10,0.12)", border: "rgba(255,214,10,0.22)", label: "Medium" },
  low:    { color: "#5AC8FA", bg: "rgba(90,200,250,0.15)", border: "rgba(90,200,250,0.25)", label: "Low" },
};

function AIInsight({ text, color = "#BF5AF2" }: { text: string; color?: string }) {
  return (
    <div className="mt-4 flex items-start gap-2.5 rounded-xl p-3" 
      style={{ background: `${color}08`, border: `1px solid ${color}15` }}>
      <Sparkles className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" style={{ color }} />
      <p className="text-[11px] leading-relaxed font-medium" style={{ color: `${color}cc` }}>
        {text}
      </p>
    </div>
  );
}

export default function StudentSPM() {
  const radarData = spmReadiness.subjects.map((s) => ({
    subject: s.name,
    score: s.score,
    fullMark: 100,
  }));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5 pb-6">
      {/* Header */}
      <div>
        <p className="glass-section-title">Student Portal</p>
        <h1 className="text-2xl font-bold text-white/90 tracking-tight">SPM Readiness</h1>
        <p className="text-sm text-white/40 mt-0.5">AI-powered performance analysis</p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-4">
        {/* Overall Score Hero (Span 4) */}
        <GlowCard
          glowColor="purple"
          customSize
          className="col-span-12 md:col-span-4 p-5 text-center flex flex-col justify-center"
        >

          <div className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(191,90,242,0.2)] border border-[rgba(191,90,242,0.3)] mx-auto mb-3">
              <Target className="h-7 w-7 text-[#BF5AF2]" />
            </div>
            <p className="text-5xl font-bold text-white tracking-tight">{spmReadiness.overall}%</p>
            <p className="text-[13px] text-white/40 mt-2">Overall SPM Readiness Score</p>

            <div className="mt-5 mx-auto w-full max-w-lg glass-progress-track" style={{ height: 8 }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${spmReadiness.overall}%` }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  height: "100%",
                  borderRadius: 999,
                  background: "linear-gradient(90deg, #BF5AF2, #5AC8FA)",
                  boxShadow: "0 0 12px rgba(191,90,242,0.5)",
                }}
              />
            </div>

            <div className="mt-6 w-full mx-auto">
              <AIInsight 
                color="#BF5AF2"
                text={`A ${spmReadiness.overall}% score puts you in the B+ range. To hit your 'Straight A' goal, focus on Sejarah and Science—they are your primary bottlenecks right now.`} 
              />
            </div>
          </div>
        </GlowCard>

        {/* Radar Chart (Span 8) */}
        <GlowCard
          glowColor="blue"
          customSize
          className="col-span-12 md:col-span-8 p-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-[rgba(90,200,250,0.15)] border border-[rgba(90,200,250,0.25)]">
              <BarChart3 className="h-3.5 w-3.5 text-[#5AC8FA]" />
            </div>
            <span className="text-[13px] font-semibold text-white">Subject Analytics</span>
          </div>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "rgba(255,255,255,0.45)" }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9, fill: "rgba(255,255,255,0.25)" }} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#BF5AF2"
                  fill="#BF5AF2"
                  fillOpacity={0.18}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <AIInsight 
            color="#5AC8FA"
            text="Language & Math skewed performance. Focus on Sejarah gaps." 
          />
        </GlowCard>

        {/* Bar Chart (Span 7) */}
        <GlowCard
          glowColor="green"
          customSize
          className="col-span-12 md:col-span-7 p-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-[rgba(48,209,88,0.15)] border border-[rgba(48,209,88,0.25)]">
              <TrendingUp className="h-3.5 w-3.5 text-[#30D158]" />
            </div>
            <span className="text-[13px] font-semibold text-white">Score Breakdown</span>
          </div>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={spmReadiness.subjects} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tick={{ fontSize: 10, fill: "rgba(255,255,255,0.35)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={42}
                  tick={{ fontSize: 10, fill: "rgba(255,255,255,0.45)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "rgba(18,18,24,0.90)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 14,
                    color: "rgba(255,255,255,0.85)",
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="score" radius={[0, 8, 8, 0]} fill="rgba(90,200,250,0.6)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <AIInsight 
            color="#30D158"
            text="BM is your strongest suit. Focusing on Sejarah for just 2 hours/week could raise your overall readiness by 4% due to its high weightage." 
          />
        </GlowCard>

        {/* Weakness Areas (Span 5) */}
        <GlowCard
          glowColor="orange"
          customSize
          className="col-span-12 md:col-span-5 p-4"
        >
        <div className="flex items-center gap-2 mb-4">
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-[rgba(255,214,10,0.12)] border border-[rgba(255,214,10,0.22)]">
            <AlertTriangle className="h-3.5 w-3.5 text-[#FFD60A]" />
          </div>
          <span className="text-[13px] font-semibold text-white">Weakness Areas</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {spmReadiness.subjects.filter((s) => s.weakness !== "None").map((s, i) => {
            const c = s.score < 70 ? priorityConfig.high : s.score < 80 ? priorityConfig.medium : priorityConfig.low;
            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35 + i * 0.05 }}
                className="rounded-xl p-3"
                style={{ background: c.bg, border: `1px solid ${c.border}` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[12px] font-semibold text-white/85">{s.name}</p>
                  <span
                    className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full"
                    style={{ background: `${c.color}22`, color: c.color, border: `1px solid ${c.color}44` }}
                  >
                    {c.label}
                  </span>
                </div>
                <p className="text-[11px] leading-snug" style={{ color: c.color }}>{s.weakness}</p>
                <p className="text-[10px] text-white/30 mt-1.5">Predicted: {s.predicted}</p>
              </motion.div>
            );
          })}
        </div>
        <AIInsight 
          color="#FFD60A"
          text="Sejarah 'Bab 3-5' is marked as a critical weakness. Master these specific chapters to move from a C+ to a B+ predicted grade." 
        />
        </GlowCard>

        {/* AI Recommendations (Span 12) */}
        <GlowCard
          glowColor="purple"
          customSize
          className="col-span-12 p-4"
        >
        <div className="flex items-center gap-2 mb-4">
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-[rgba(191,90,242,0.15)] border border-[rgba(191,90,242,0.25)]">
            <Sparkles className="h-3.5 w-3.5 text-[#BF5AF2]" />
          </div>
          <span className="text-[13px] font-semibold text-white">AI Recommendations</span>
        </div>
        <div className="space-y-3">
          {spmReadiness.aiRecommendations.map((r, i) => {
            const c = priorityConfig[r.priority as keyof typeof priorityConfig] ?? priorityConfig.low;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.06 }}
                className="flex items-start gap-3 rounded-xl p-3"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl flex-shrink-0"
                  style={{ background: c.bg, border: `1px solid ${c.border}` }}
                >
                  <Brain className="h-4 w-4" style={{ color: c.color }} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[12px] font-semibold text-white/90">{r.subject}</span>
                    <span
                      className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full"
                      style={{ background: `${c.color}22`, color: c.color, border: `1px solid ${c.color}44` }}
                    >
                      {c.label}
                    </span>
                  </div>
                  <p className="text-[12px] text-white/45 leading-relaxed">{r.recommendation}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </GlowCard>
      </div>
    </motion.div>
  );
}
