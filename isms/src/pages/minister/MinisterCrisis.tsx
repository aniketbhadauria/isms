import React from "react";
import { motion } from "framer-motion";
import { crisisData } from "@/data/mockData";
import { cn } from "@/lib/utils";
import {
  AlertTriangle, Shield, Users, CloudRain, Bug, Building2,
  TrendingUp, TrendingDown, Minus, Activity
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from "recharts";

const crisisIcons = {
  "Bullying": Users,
  "Flood-Affected Schools": CloudRain,
  "Disease Outbreaks": Bug,
  "Infrastructure Issues": Building2,
};

const incidentTimeline = [
  { month: "Jun", bullying: 45, flood: 5, disease: 3, infrastructure: 38 },
  { month: "Jul", bullying: 42, flood: 8, disease: 2, infrastructure: 35 },
  { month: "Aug", bullying: 38, flood: 12, disease: 4, infrastructure: 33 },
  { month: "Sep", bullying: 35, flood: 20, disease: 2, infrastructure: 30 },
  { month: "Oct", bullying: 30, flood: 47, disease: 3, infrastructure: 28 },
];

const affectedStates = [
  { state: "Kelantan", type: "Flood", schools: 18, students: 4200, severity: "critical" },
  { state: "Terengganu", type: "Flood", schools: 12, students: 2800, severity: "high" },
  { state: "Pahang", type: "Flood", schools: 8, students: 1600, severity: "medium" },
  { state: "Sabah", type: "Infrastructure", schools: 15, students: 3500, severity: "high" },
  { state: "Sarawak", type: "Infrastructure", schools: 12, students: 2900, severity: "high" },
];

export default function MinisterCrisis() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Activity className="h-5 w-5 text-rose-400" /> Crisis Monitoring Center
        </h2>
        <p className="text-sm text-gray-500">Real-time incident tracking and response coordination</p>
      </div>

      {/* Crisis Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {crisisData.map((c, i) => {
          const Icon = crisisIcons[c.type as keyof typeof crisisIcons] || Shield;
          return (
            <motion.div key={c.type} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className={cn(
                "rounded-2xl p-5 border cursor-pointer transition-all",
                c.severity === "critical" ? "bg-gradient-to-br from-rose-950/80 to-rose-900/40 border-rose-800/50" :
                c.severity === "high" ? "bg-gradient-to-br from-amber-950/60 to-amber-900/30 border-amber-800/40" :
                "bg-gradient-to-br from-blue-950/50 to-blue-900/20 border-blue-800/30"
              )}>
              <div className="flex items-center justify-between mb-3">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl",
                  c.severity === "critical" ? "bg-rose-500/20 text-rose-400" :
                  c.severity === "high" ? "bg-amber-500/20 text-amber-400" : "bg-blue-500/20 text-blue-400"
                )}>
                  <Icon className="h-5 w-5" />
                </div>
                {c.severity === "critical" && <span className="pulse-dot h-3 w-3 rounded-full bg-rose-500" />}
              </div>
              <p className="text-sm font-medium text-white/80">{c.type}</p>
              <p className="text-3xl font-bold text-white mt-1">{c.count}</p>
              <div className="flex items-center gap-1 mt-2">
                {c.trend === "up" ? <TrendingUp className="h-3.5 w-3.5 text-rose-400" /> :
                 c.trend === "down" ? <TrendingDown className="h-3.5 w-3.5 text-emerald-400" /> :
                 <Minus className="h-3.5 w-3.5 text-gray-500" />}
                <span className={cn("text-xs font-semibold",
                  c.trend === "up" ? "text-rose-400" : c.trend === "down" ? "text-emerald-400" : "text-gray-500"
                )}>{c.change > 0 ? "+" : ""}{c.change}% from last month</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Timeline Chart */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] rounded-2xl p-5">
        <h3 className="text-sm font-semibold text-white mb-3">Incident Timeline</h3>
        <div className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={incidentTimeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 12, color: "#e2e8f0", fontSize: 12 }} />
              <Bar dataKey="bullying" fill="#f43f5e" radius={[2, 2, 0, 0]} name="Bullying" />
              <Bar dataKey="flood" fill="#3b82f6" radius={[2, 2, 0, 0]} name="Flood" />
              <Bar dataKey="disease" fill="#f59e0b" radius={[2, 2, 0, 0]} name="Disease" />
              <Bar dataKey="infrastructure" fill="#8b5cf6" radius={[2, 2, 0, 0]} name="Infrastructure" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Affected Areas */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
        className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[var(--color-dark-border)]">
          <h3 className="text-sm font-semibold text-white">Affected Areas</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--color-dark-border)]">
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">State</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Type</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Schools</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Students</th>
                <th className="px-5 py-3 text-center text-xs font-semibold text-gray-500 uppercase">Severity</th>
              </tr>
            </thead>
            <tbody>
              {affectedStates.map((a) => (
                <tr key={a.state + a.type} className="border-b border-[var(--color-dark-border)] hover:bg-white/5">
                  <td className="px-5 py-3 text-sm font-medium text-white">{a.state}</td>
                  <td className="px-5 py-3 text-sm text-gray-400">{a.type}</td>
                  <td className="px-5 py-3 text-sm text-right text-gray-400">{a.schools}</td>
                  <td className="px-5 py-3 text-sm text-right text-gray-400">{a.students.toLocaleString()}</td>
                  <td className="px-5 py-3 text-center">
                    <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold",
                      a.severity === "critical" ? "bg-rose-500/20 text-rose-400" :
                      a.severity === "high" ? "bg-amber-500/20 text-amber-400" : "bg-blue-500/20 text-blue-400"
                    )}>{a.severity.toUpperCase()}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}
