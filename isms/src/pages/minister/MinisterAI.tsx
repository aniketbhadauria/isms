import React from "react";
import { motion } from "framer-motion";
import { aiInsights } from "@/data/mockData";
import { AIInsightCard } from "@/components/shared/AIInsightCard";
import { Brain, Sparkles } from "lucide-react";

export default function MinisterAI() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600">
          <Brain className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            AI Insights Engine <Sparkles className="h-4 w-4 text-amber-400" />
          </h2>
          <p className="text-sm text-gray-500">Machine learning-powered education analytics</p>
        </div>
      </div>

      {/* Status Bar */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="flex items-center gap-4 rounded-xl bg-gradient-to-r from-violet-950/50 to-purple-950/30 border border-violet-800/30 px-5 py-3">
        <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-emerald-500" />
        <span className="text-xs text-gray-400">AI Engine Active — Last updated 5 minutes ago</span>
        <div className="flex-1" />
        <span className="text-xs text-violet-400 font-medium">4 insights generated</span>
      </motion.div>

      {/* AI Insight Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {aiInsights.map((insight, i) => (
          <AIInsightCard
            key={insight.id}
            title={insight.title}
            description={insight.description}
            type={insight.type}
            confidence={insight.confidence}
            impact={insight.impact}
            dark={true}
            delay={0.15 + i * 0.08}
          />
        ))}
      </div>

      {/* AI Summary */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] border border-[var(--color-dark-border)] rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="h-5 w-5 text-amber-400" />
          <h3 className="text-sm font-semibold text-white">AI Executive Summary</h3>
        </div>
        <div className="space-y-3 text-sm text-gray-400 leading-relaxed">
          <p>
            <span className="text-white font-medium">Overall Assessment:</span> The Malaysian education system shows positive trends
            with SPM pass rates projected to improve by 0.9% year-over-year. However, 5 districts in East Malaysia require immediate
            attention due to declining attendance patterns correlated with seasonal flooding.
          </p>
          <p>
            <span className="text-white font-medium">Key Action Items:</span> (1) Deploy 450 STEM teachers to rural areas by Q2 2025.
            (2) Implement flood-resistant infrastructure in 47 affected schools. (3) Strengthen anti-bullying programs in urban schools
            where incidents remain elevated despite a 12% national decline.
          </p>
          <p>
            <span className="text-white font-medium">Budget Impact:</span> Recommended reallocation of RM 120M from surplus administrative
            budget to infrastructure rehabilitation and teacher recruitment. Current budget utilization at 87.5% is within optimal range.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
