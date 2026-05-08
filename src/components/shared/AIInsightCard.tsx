import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Brain, TrendingUp, TrendingDown, AlertTriangle, Sparkles } from "lucide-react";

interface AIInsightCardProps {
  title: string;
  description: string;
  type: "prediction" | "alert" | "forecast" | "anomaly";
  confidence: number;
  impact: "positive" | "negative" | "warning";
  dark?: boolean;
  delay?: number;
}

const typeConfig = {
  prediction: { icon: TrendingUp, color: "from-[#BF5AF2] to-[#9B33D2]" },
  alert: { icon: AlertTriangle, color: "from-[#FF3B30] to-[#D92D20]" },
  forecast: { icon: Sparkles, color: "from-[#FF9F0A] to-[#e68a00]" },
  anomaly: { icon: Brain, color: "from-[#5AC8FA] to-[#007AFF]" },
};

export function AIInsightCard({ title, description, type, confidence, impact, dark, delay = 0 }: AIInsightCardProps) {
  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      whileHover={{ y: -1, transition: { duration: 0.15 } }}
      className={cn(
        "relative overflow-hidden rounded-xl p-4",
        dark
          ? "bg-[var(--color-dark-card)] border border-white/[0.06]"
          : "bg-white border-[0.5px] border-black/[0.06] shadow-[var(--shadow-card)]"
      )}
    >
      {/* Subtle glow */}
      <div className={cn("absolute -top-10 -right-10 h-24 w-24 rounded-full bg-gradient-to-br opacity-[0.08] blur-2xl", config.color)} />

      <div className="relative">
        <div className="flex items-start gap-3">
          <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-b shadow-sm", config.color)}>
            <Icon className="h-4 w-4 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h4 className={cn("text-[13px] font-semibold", dark ? "text-white" : "text-[var(--color-surface-900)]")}>{title}</h4>
              <span className={cn("pulse-dot inline-block h-[6px] w-[6px] rounded-full",
                impact === "positive" ? "bg-[#30D158]" : impact === "negative" ? "bg-[#FF3B30]" : "bg-[#FF9F0A]"
              )} />
            </div>
            <p className={cn("mt-1 text-[11px] leading-relaxed", dark ? "text-white/50" : "text-[var(--color-surface-400)]")}>
              {description}
            </p>
            <div className="mt-2.5 flex items-center gap-2">
              <div className={cn("flex items-center gap-1 text-[10px] font-medium", dark ? "text-white/35" : "text-[var(--color-surface-400)]")}>
                <Brain className="h-3 w-3" />
                <span>{confidence}%</span>
              </div>
              <div className="flex-1 h-[3px] rounded-full bg-black/[0.04] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${confidence}%` }}
                  transition={{ duration: 0.8, delay: delay + 0.2 }}
                  className={cn("h-full rounded-full bg-gradient-to-r", config.color)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
