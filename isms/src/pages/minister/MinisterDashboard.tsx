import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  ministerKPIs, statePerformance, crisisData, nationalKPITrend,
  financialData, projectsInitiatives, studentAnalyticsSnapshot,
  sentimentData, commCentreData, aiInsights,
} from "@/data/mockData";
import { MalaysiaMap } from "@/components/shared/MalaysiaMap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { cn } from "@/lib/utils";
import {
  School, Users, GraduationCap, Percent, AlertTriangle, BarChart3,
  TrendingUp, Brain, DollarSign, MessageSquare, CheckCircle2,
  Star, UserX, UserCheck, ChevronRight, Mail, Megaphone, Bell,
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, BarChart, Bar, Cell, PieChart, Pie, RadialBarChart,
  RadialBar, Legend,
} from "recharts";


const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.35 },
});

const SEVERITY_COLOR: Record<string, string> = {
  high: "#FF9F0A", critical: "#FF3B30", medium: "#007AFF",
};

function KPI({ icon, label, value, sub, trend, color }: {
  icon: React.ReactNode; label: string; value: string; sub: string;
  trend?: string; color: string;
}) {
  return (
    <div className="flex items-start gap-3 bg-white/[0.04] border border-white/[0.07] rounded-xl p-3.5">
      <div className={cn("flex size-9 items-center justify-center rounded-lg flex-shrink-0", color)}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-white/45 text-[10px] uppercase tracking-wide">{label}</p>
        <p className="text-white font-bold text-lg leading-tight">{value}</p>
        <div className="flex items-center gap-1 mt-0.5">
          {trend && (
            <span className={cn("text-[10px] font-semibold",
              trend.startsWith("▼") ? "text-red-400" : "text-emerald-400"
            )}>{trend}</span>
          )}
          <span className="text-white/30 text-[10px]">{sub}</span>
        </div>
      </div>
    </div>
  );
}

function SectionCard({ title, icon, children, className }: {
  title: string; icon: React.ReactNode; children: React.ReactNode; className?: string;
}) {
  return (
    <Card className={cn("bg-[#16161f] border-white/[0.07] overflow-hidden", className)}>
      <CardHeader className="pb-2 pt-3 px-4">
        <CardTitle className="text-[11px] text-white/50 uppercase tracking-wider font-semibold flex items-center gap-1.5">
          {icon}{title}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4 pt-0">{children}</CardContent>
    </Card>
  );
}

export default function MinisterDashboard() {

  const [mapMetric, setMapMetric] = useState<"attendance" | "performance">("attendance");
  const k = ministerKPIs;

  const mapData = statePerformance.map(s => ({
    state: s.state, schools: s.schools, students: s.students,
    attendance: s.attendance, performance: s.performance ?? s.spm,
  }));

  const sentimentPie = [
    { name: "Positive", value: sentimentData.positive, fill: "#22c55e" },
    { name: "Negative", value: sentimentData.negative, fill: "#ef4444" },
    { name: "Neutral", value: sentimentData.neutral, fill: "#64748b" },
  ];

  const financialPie = [
    { name: "Utilized", value: financialData.utilizationPct, fill: "#007AFF" },
    { name: "Balance", value: 100 - financialData.utilizationPct, fill: "#1e2a3a" },
  ];

  const topStates = [...statePerformance]
    .sort((a, b) => b.attendance - a.attendance)
    .slice(0, 10);

  return (
    <motion.div {...fade()} className="space-y-3">

      {/* ── Row 1: KPI Cards ── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        <KPI icon={<School className="size-4 text-blue-300" />} label="Total Schools"
          value="10,325" sub="vs last month" trend="▲ 1.2%" color="bg-blue-500/20" />
        <KPI icon={<Users className="size-4 text-emerald-300" />} label="Total Students"
          value="5.21M" sub="vs last month" trend="▲ 0.8%" color="bg-emerald-500/20" />
        <KPI icon={<GraduationCap className="size-4 text-violet-300" />} label="Total Teachers"
          value="508,789" sub="vs last month" trend="▲ 0.6%" color="bg-violet-500/20" />
        <KPI icon={<Percent className="size-4 text-cyan-300" />} label="Attendance Rate"
          value="93.1%" sub="vs last month" trend="▲ 2.3%" color="bg-cyan-500/20" />
        <KPI icon={<BarChart3 className="size-4 text-amber-300" />} label="School Performance"
          value="78.6%" sub="vs last month" trend="▼ 1.1%" color="bg-amber-500/20" />
        <KPI icon={<AlertTriangle className="size-4 text-red-400" />} label="Critical Alerts"
          value="24" sub="View all alerts" color="bg-red-500/20" />
      </div>

      {/* ── Row 2: Map | KPI Trend | Crisis ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_2fr_1.2fr] gap-2.5">

        {/* Malaysia Map */}
        <motion.div {...fade(0.05)}>
          <SectionCard title="National Overview Map" icon={<School className="size-3" />}>
            <div className="flex items-center justify-between mb-2">
              <select
                value={mapMetric}
                onChange={e => setMapMetric(e.target.value as "attendance" | "performance")}
                className="text-[10px] bg-white/[0.06] border border-white/[0.08] text-white/60 rounded px-2 py-1 outline-none"
              >
                <option value="attendance">Attendance Rate</option>
                <option value="performance">Performance</option>
              </select>
            </div>
            <div className="h-[240px]">
              <MalaysiaMap stateData={mapData} metric={mapMetric} />
            </div>
          </SectionCard>
        </motion.div>

        {/* National KPI Trend */}
        <motion.div {...fade(0.08)}>
          <SectionCard title="National KPI Trend (12 Months)" icon={<TrendingUp className="size-3" />}>
            <div className="h-[265px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={nationalKPITrend} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                  <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} domain={[70, 100]} />
                  <Tooltip
                    contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, fontSize: 11, color: "#e2e8f0" }}
                  />
                  <Legend wrapperStyle={{ fontSize: 9, color: "#64748b" }} />
                  <Line type="monotone" dataKey="attendance" stroke="#30D158" strokeWidth={1.5} dot={false} name="Attendance Rate" />
                  <Line type="monotone" dataKey="spm" stroke="#007AFF" strokeWidth={1.5} dot={false} name="SPM Pass Rate" />
                  <Line type="monotone" dataKey="literacy" stroke="#FF9F0A" strokeWidth={1.5} dot={false} name="Literacy Achievement" />
                  <Line type="monotone" dataKey="numeracy" stroke="#BF5AF2" strokeWidth={1.5} dot={false} name="Numeracy Achievement" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>
        </motion.div>

        {/* Crisis Monitoring */}
        <motion.div {...fade(0.1)}>
          <SectionCard title="Crisis Monitoring Centre" icon={<AlertTriangle className="size-3" />}>
            <div className="space-y-2">
              {crisisData.map((c) => (
                <div key={c.type} className="flex items-center justify-between gap-2 p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] transition-colors cursor-pointer">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="size-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: SEVERITY_COLOR[c.severity] }} />
                    <span className="text-white/70 text-xs truncate">{c.type}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-white font-bold text-sm">{c.count}</span>
                    <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded"
                      style={{
                        color: SEVERITY_COLOR[c.severity],
                        background: `${SEVERITY_COLOR[c.severity]}22`,
                      }}>
                      {c.severity === "critical" ? "High" : c.severity === "high" ? "High" : "Medium"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-3 text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1">
              View All Incidents <ChevronRight className="size-3" />
            </button>
          </SectionCard>
        </motion.div>
      </div>


      {/* ── Row 3: Attendance Bars | AI Insights | Financial | Comm Centre ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1.5fr_1.2fr_1.1fr] gap-2.5">

        {/* Attendance by State */}
        <motion.div {...fade(0.12)}>
          <SectionCard title="Attendance Rate by State" icon={<BarChart3 className="size-3" />}>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topStates} layout="vertical" margin={{ top: 0, right: 30, bottom: 0, left: 60 }}>
                  <XAxis type="number" tick={{ fontSize: 8, fill: "#64748b" }} axisLine={false} tickLine={false} domain={[80, 100]} />
                  <YAxis dataKey="state" type="category" tick={{ fontSize: 8.5, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={60} />
                  <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 6, fontSize: 11, color: "#e2e8f0" }} />
                  <Bar dataKey="attendance" radius={[0, 3, 3, 0]}>
                    {topStates.map((s, i) => (
                      <Cell key={i} fill={
                        s.attendance >= 95 ? "#22c55e" : s.attendance >= 93 ? "#84cc16" :
                          s.attendance >= 90 ? "#eab308" : s.attendance >= 87 ? "#f97316" : "#ef4444"
                      } />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>
        </motion.div>

        {/* AI Insights */}
        <motion.div {...fade(0.14)}>
          <SectionCard title="AI Insights" icon={<Brain className="size-3" />}>
            <div className="space-y-2.5">
              {aiInsights.slice(0, 3).map((ins) => (
                <div key={ins.id} className="flex gap-2.5 p-2.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] transition-colors">
                  <div className={cn("size-1.5 rounded-full mt-1.5 flex-shrink-0",
                    ins.impact === "positive" ? "bg-emerald-400" : ins.impact === "negative" ? "bg-red-400" : "bg-amber-400"
                  )} />
                  <p className="text-white/60 text-[11px] leading-relaxed line-clamp-3">{ins.description}</p>
                </div>
              ))}
            </div>
            <button className="mt-3 text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1">
              View All Insights <ChevronRight className="size-3" />
            </button>
          </SectionCard>
        </motion.div>

        {/* Financial Utilization */}
        <motion.div {...fade(0.16)}>
          <SectionCard title="Financial Utilization" icon={<DollarSign className="size-3" />}>
            <div className="flex flex-col items-center">
              <div className="relative h-[130px] w-[130px]">
                <PieChart width={130} height={130}>
                  <Pie data={financialPie} cx={60} cy={60} innerRadius={42} outerRadius={58}
                    dataKey="value" startAngle={90} endAngle={-270} strokeWidth={0}>
                    {financialPie.map((d, i) => <Cell key={i} fill={d.fill} />)}
                  </Pie>
                </PieChart>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-white font-bold text-xl">{financialData.utilizationPct}%</p>
                  <p className="text-white/35 text-[9px]">Utilized</p>
                </div>
              </div>
              <div className="w-full space-y-1.5 mt-2">
                {[
                  { label: "Allocated", val: `RM ${financialData.allocated.toFixed(2)}B`, color: "#64748b" },
                  { label: "Utilized", val: `RM ${financialData.utilized.toFixed(2)}B (${financialData.utilizationPct}%)`, color: "#007AFF" },
                  { label: "Balance", val: `RM ${financialData.balance.toFixed(2)}B (${100 - financialData.utilizationPct}%)`, color: "#22c55e" },
                ].map(({ label, val, color }) => (
                  <div key={label} className="flex items-center gap-2 text-[10px]">
                    <div className="size-2 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                    <span className="text-white/40">{label}</span>
                    <span className="text-white/70 ml-auto">{val}</span>
                  </div>
                ))}
              </div>
              <button className="mt-3 text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1">
                View Financial Details <ChevronRight className="size-3" />
              </button>
            </div>
          </SectionCard>
        </motion.div>

        {/* Communication Centre */}
        <motion.div {...fade(0.18)}>
          <SectionCard title="Communication Centre" icon={<MessageSquare className="size-3" />}>
            <div className="space-y-2">
              {[
                { icon: <Mail className="size-3" />, label: "Circulars Sent", val: commCentreData.circularsSent, link: "View All" },
                { icon: <CheckCircle2 className="size-3" />, label: "Acknowledgement Rate", val: `${commCentreData.acknowledgementRate}%`, link: "View Details" },
                { icon: <Bell className="size-3" />, label: "Unread by Schools", val: commCentreData.unreadBySchools, link: "View Schools" },
                { icon: <Megaphone className="size-3" />, label: "Broadcast Messages", val: commCentreData.broadcastMessages, link: "View All" },
              ].map(({ icon, label, val, link }) => (
                <div key={label} className="flex items-center justify-between gap-2 py-1.5 border-b border-white/[0.05] last:border-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-white/40">{icon}</span>
                    <span className="text-white/55 text-[10px] truncate">{label}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-white font-semibold text-xs">{val}</span>
                    <button className="text-[9px] text-blue-400">{link} →</button>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </motion.div>
      </div>

      {/* ── Row 4: Projects | Student Analytics | Sentiment ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1.8fr_1.4fr] gap-2.5">

        {/* Projects & Initiatives */}
        <motion.div {...fade(0.2)}>
          <SectionCard title="Projects & Initiatives" icon={<TrendingUp className="size-3" />}>
            <div className="space-y-3">
              {projectsInitiatives.map((p) => (
                <div key={p.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white/65 text-[11px]">{p.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white/50 text-[10px]">{p.progress}%</span>
                      <span className={cn("text-[9px] font-semibold px-1.5 py-0.5 rounded",
                        p.status === "on_track" ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                      )}>
                        {p.status === "on_track" ? "On Track" : "Delayed"}
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                    <div
                      className={cn("h-full rounded-full transition-all", p.status === "on_track" ? "bg-emerald-500" : "bg-amber-500")}
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-3 text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1">
              View All Projects <ChevronRight className="size-3" />
            </button>
          </SectionCard>
        </motion.div>

        {/* Student Analytics Snapshot */}
        <motion.div {...fade(0.22)}>
          <SectionCard title="Student Analytics Snapshot" icon={<Users className="size-3" />}>
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: <UserX className="size-5 text-red-400" />, label: "At Risk Students", val: "31,560", change: "+5.2%", up: true, color: "bg-red-500/10" },
                { icon: <UserX className="size-5 text-amber-400" />, label: "Dropout Risk", val: "8,245", change: "+3.1%", up: true, color: "bg-amber-500/10" },
                { icon: <Star className="size-5 text-emerald-400" />, label: "High Achievers", val: "152,987", change: "+4.3%", up: false, color: "bg-emerald-500/10" },
              ].map(({ icon, label, val, change, up, color }) => (
                <div key={label} className={cn("rounded-xl p-3 flex flex-col items-center text-center", color)}>
                  <div className="mb-2">{icon}</div>
                  <p className="text-white/50 text-[9px] uppercase tracking-wide mb-1">{label}</p>
                  <p className="text-white font-bold text-lg leading-tight">{val}</p>
                  <p className={cn("text-[9px] mt-1 font-semibold", up ? "text-red-400" : "text-emerald-400")}>
                    ▲ {change}
                  </p>
                  <p className="text-white/25 text-[9px]">vs last month</p>
                </div>
              ))}
            </div>
            <button className="mt-3 text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1">
              View Full Analytics <ChevronRight className="size-3" />
            </button>
          </SectionCard>
        </motion.div>

        {/* Parent & Public Sentiment */}
        <motion.div {...fade(0.24)}>
          <SectionCard title="Parent & Public Sentiment" icon={<UserCheck className="size-3" />}>
            <div className="text-center mb-2">
              <p className="text-white/35 text-[10px]">Total Feedback</p>
              <p className="text-white font-bold text-base">{sentimentData.totalFeedback.toLocaleString()}</p>
            </div>
            <div className="flex justify-center mb-3">
              <div className="relative h-[100px] w-[100px]">
                <PieChart width={100} height={100}>
                  <Pie data={sentimentPie} cx={45} cy={45} innerRadius={30} outerRadius={44}
                    dataKey="value" startAngle={90} endAngle={-270} strokeWidth={0}>
                    {sentimentPie.map((d, i) => <Cell key={i} fill={d.fill} />)}
                  </Pie>
                </PieChart>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-white font-bold text-base">{sentimentData.positive}%</p>
                  <p className="text-white/35 text-[8px]">Positive</p>
                </div>
              </div>
            </div>
            <div className="space-y-1.5">
              {sentimentPie.map(({ name, value, fill }) => (
                <div key={name} className="flex items-center gap-2 text-[10px]">
                  <div className="size-2 rounded-full flex-shrink-0" style={{ backgroundColor: fill }} />
                  <span className="text-white/40 flex-1">{name}</span>
                  <span className="font-semibold" style={{ color: fill }}>{value}%</span>
                </div>
              ))}
            </div>
            <button className="mt-3 text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1">
              View Sentiment Analytics <ChevronRight className="size-3" />
            </button>
          </SectionCard>
        </motion.div>
      </div>

      {/* ── Bottom Bar: Quick Actions ── */}
      <motion.div {...fade(0.26)}
        className="flex items-center gap-2 bg-[#16161f] border border-white/[0.07] rounded-xl p-3 flex-wrap"
      >
        <span className="text-white/40 text-[10px] uppercase tracking-wide font-semibold mr-2">Quick Actions</span>
        {[
          { label: "Send National Circular", icon: <Mail className="size-3" /> },
          { label: "Emergency Directive", icon: <AlertTriangle className="size-3" /> },
          { label: "Request Report", icon: <BarChart3 className="size-3" /> },
          { label: "Cabinet Briefing Report", icon: <GraduationCap className="size-3" /> },
          { label: "Data Export", icon: <TrendingUp className="size-3" /> },
        ].map(({ label, icon }) => (
          <button key={label}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.07] rounded-lg text-white/60 hover:text-white/90 text-[11px] transition-all"
          >
            {icon}{label}
          </button>
        ))}
        <button className="ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 rounded-lg text-black font-semibold text-[11px] transition-all">
          <Brain className="size-3" /> AI Briefing (Beta)
        </button>
      </motion.div>

      {/* Footer */}
      <div className="text-center text-white/20 text-[10px] pb-1">
        Data as of: 20 Mei 2024, 10:30 AM · Last updated: 2 min ago
      </div>
    </motion.div>
  );
}
