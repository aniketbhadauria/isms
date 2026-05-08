import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: { value: number; direction: "up" | "down" | "stable" };
  gradient?: string;
  dark?: boolean;
  delay?: number;
}

export function KPICard({ title, value, subtitle, icon, trend, gradient, dark, delay = 0 }: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      whileHover={{ y: -1, transition: { duration: 0.15 } }}
      className={cn(
        "relative overflow-hidden rounded-xl p-4 transition-shadow",
        gradient
          ? `${gradient} text-white shadow-sm`
          : dark
            ? "bg-[var(--color-dark-card)] border border-white/[0.06] text-white"
            : "bg-white border-[0.5px] border-black/[0.06] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)]"
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className={cn(
            "text-[11px] font-medium tracking-wide uppercase truncate",
            gradient || dark ? "text-white/70" : "text-[var(--color-surface-400)]"
          )}>
            {title}
          </p>
          <p className="mt-1 text-[22px] font-semibold tracking-tight leading-none">{value}</p>
          {subtitle && (
            <p className={cn("mt-1.5 text-[11px]", gradient || dark ? "text-white/50" : "text-[var(--color-surface-400)]")}>{subtitle}</p>
          )}
          {trend && (
            <div className={cn("mt-2 flex items-center gap-1 text-[11px] font-medium",
              trend.direction === "up" ? (gradient || dark ? "text-emerald-300" : "text-[#30D158]") :
              trend.direction === "down" ? (gradient || dark ? "text-rose-300" : "text-[#FF3B30]") :
              (gradient || dark ? "text-white/50" : "text-[var(--color-surface-400)]")
            )}>
              {trend.direction === "up" ? <TrendingUp className="h-3 w-3" /> :
               trend.direction === "down" ? <TrendingDown className="h-3 w-3" /> :
               <Minus className="h-3 w-3" />}
              <span>{trend.direction === "up" ? "+" : ""}{trend.value}%</span>
            </div>
          )}
        </div>
        <div className={cn(
          "flex-shrink-0 rounded-lg p-2",
          gradient || dark ? "bg-white/[0.12]" : "bg-[var(--color-surface-50)]"
        )}>
          {icon}
        </div>
      </div>
      {gradient && (
        <div className="absolute -right-5 -bottom-5 h-20 w-20 rounded-full bg-white/[0.08]" />
      )}
    </motion.div>
  );
}
