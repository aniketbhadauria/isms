import React from "react";
import { motion } from "framer-motion";
import { gradeDistribution, attendanceData, teacherStudents } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { BarChart3, TrendingUp, AlertTriangle, Users } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell
} from "recharts";

const riskStudents = teacherStudents.filter((s) => s.gpa < 3.0 || s.attendance < 85);
const pieColors = ["#3b82f6", "#10b981", "#f59e0b", "#f43f5e", "#8b5cf6"];

const classPerformance = [
  { name: "4 Bestari", avgGPA: 3.45, attendance: 93.2, students: 35 },
  { name: "5 Cemerlang", avgGPA: 3.72, attendance: 95.1, students: 32 },
  { name: "3 Amanah", avgGPA: 3.18, attendance: 90.8, students: 38 },
  { name: "4 Dedikasi", avgGPA: 3.55, attendance: 92.5, students: 28 },
];

export default function TeacherAnalytics() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Analytics</h2>
        <p className="text-sm text-muted-foreground">Performance overview across all classes</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grade Distribution */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card p-4">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
            <BarChart3 className="h-4 w-4 text-[#007AFF]" /> Grade Distribution
          </h3>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gradeDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="grade" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Attendance Trend */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-4">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
            <TrendingUp className="h-4 w-4 text-emerald-500" /> Attendance Trends
          </h3>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceData}>
                <defs>
                  <linearGradient id="tAttGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }} />
                <Area type="monotone" dataKey="present" stroke="#10b981" fill="url(#tAttGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* At-Risk Students */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-4">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
          <AlertTriangle className="h-4 w-4 text-amber-500" /> At-Risk Students
        </h3>
        {riskStudents.length > 0 ? (
          <div className="space-y-2">
            {riskStudents.map((s) => (
              <div key={s.id} className="flex items-center justify-between rounded-xl bg-rose-50 border border-rose-100 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-100 text-xs font-bold text-rose-700">
                    {s.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.class}</p>
                  </div>
                </div>
                <div className="flex gap-4 text-xs">
                  <span className={cn("font-semibold", s.gpa < 3.0 ? "text-rose-600" : "text-muted-foreground")}>GPA: {s.gpa.toFixed(2)}</span>
                  <span className={cn("font-semibold", s.attendance < 85 ? "text-rose-600" : "text-muted-foreground")}>Att: {s.attendance}%</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-8">No at-risk students identified</p>
        )}
      </motion.div>

      {/* Class Performance Comparison */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card p-4">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
          <Users className="h-4 w-4 text-[#007AFF]" /> Class Performance
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {classPerformance.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35 + i * 0.05 }}
              className="rounded-xl border border-border p-4 text-center hover:shadow-[var(--shadow-card)] transition-all">
              <p className="text-sm font-semibold text-foreground">{c.name}</p>
              <p className="text-2xl font-bold text-[#007AFF] mt-1">{c.avgGPA.toFixed(2)}</p>
              <p className="text-xs text-muted-foreground">Avg GPA</p>
              <div className="mt-2 text-xs text-muted-foreground">
                <span>{c.attendance}% att</span> · <span>{c.students} students</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
