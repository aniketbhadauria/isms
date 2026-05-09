import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { attendanceData } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { Calendar, CheckCircle2, XCircle, Clock, TrendingUp } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from "recharts";
import { GlowCard } from "@/components/ui/spotlight-card";

export default function StudentAttendance() {
  const totalPresent = attendanceData.reduce((s, m) => s + m.present, 0);
  const totalDays = attendanceData.reduce((s, m) => s + m.present + m.absent + m.late, 0);
  const totalAbsent = attendanceData.reduce((s, m) => s + m.absent, 0);
  const totalLate = attendanceData.reduce((s, m) => s + m.late, 0);
  const percentage = ((totalPresent / totalDays) * 100).toFixed(1);

  // Stable calendar (seeded)
  const calendarDays = useMemo(() => {
    const seed = [0, 1, 0, 0, 1, 0, 0, 2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 2, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 2];
    return Array.from({ length: 31 }, (_, i) => ({
      day: i + 1,
      status: seed[i] === 2 ? "absent" : seed[i] === 1 ? "late" : "present",
    })) as { day: number; status: "present" | "late" | "absent" }[];
  }, []);

  const stats = [
    { label: "Attendance Rate", value: `${percentage}%`, icon: CheckCircle2, color: "#30D158", bg: "rgba(48,209,88,0.15)", border: "rgba(48,209,88,0.25)" },
    { label: "Absences", value: totalAbsent, icon: XCircle, color: "#FF6961", bg: "rgba(255,105,97,0.15)", border: "rgba(255,105,97,0.25)" },
    { label: "Late Arrivals", value: totalLate, icon: Clock, color: "#FFD60A", bg: "rgba(255,214,10,0.12)", border: "rgba(255,214,10,0.22)" },
  ];

  const statusDayClass = {
    present: "glass-cal-day-present",
    late: "glass-cal-day-late",
    absent: "glass-cal-day-absent",
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5 pb-6">
      {/* Header */}
      <div>
        <p className="glass-section-title">Student Portal</p>
        <h1 className="text-2xl font-bold text-white/90 tracking-tight">Attendance</h1>
        <p className="text-sm text-white/40 mt-0.5">Academic Year 2024</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              className="h-full"
            >
              <GlowCard 
                customSize 
                glowColor={s.label.includes('Rate') ? 'green' : s.label.includes('Late') ? 'orange' : 'red'} 
                className="p-4 text-center h-full"
              >
              <div
                className="flex h-8 w-8 items-center justify-center rounded-xl mx-auto mb-2"
                style={{ background: s.bg, border: `1px solid ${s.border}` }}
              >
                <Icon className="h-4 w-4" style={{ color: s.color }} />
              </div>
              <p className="text-2xl font-bold text-white">{s.value}</p>
              <p className="text-[11px] text-white/40 mt-0.5">{s.label}</p>
              </GlowCard>
            </motion.div>
          );
        })}
      </div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <GlowCard customSize glowColor="blue" className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-[rgba(90,200,250,0.15)] border border-[rgba(90,200,250,0.25)]">
            <TrendingUp className="h-3.5 w-3.5 text-[#5AC8FA]" />
          </div>
          <span className="text-[13px] font-semibold text-white">Monthly Trend</span>
        </div>

        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={attendanceData}>
              <defs>
                <linearGradient id="glassGradPresent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5AC8FA" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#5AC8FA" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="glassGradAbsent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF6961" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#FF6961" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "rgba(255,255,255,0.35)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "rgba(255,255,255,0.35)" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: "rgba(18,18,24,0.90)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 14,
                  color: "rgba(255,255,255,0.85)",
                  fontSize: 12,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                }}
              />
              <Area type="monotone" dataKey="present" stroke="#5AC8FA" fill="url(#glassGradPresent)" strokeWidth={2} />
              <Area type="monotone" dataKey="absent" stroke="#FF6961" fill="url(#glassGradAbsent)" strokeWidth={2} strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex gap-4 mt-3 justify-end">
          <span className="flex items-center gap-1.5 text-[11px] text-white/40">
            <span className="h-2 w-5 rounded-full bg-[#5AC8FA] inline-block" />Present
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-white/40">
            <span className="h-2 w-5 rounded-full bg-[#FF6961] inline-block" />Absent
          </span>
        </div>
        </GlowCard>
      </motion.div>

      {/* Calendar heatmap */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlowCard customSize glowColor="purple" className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-[rgba(191,90,242,0.15)] border border-[rgba(191,90,242,0.25)]">
              <Calendar className="h-3.5 w-3.5 text-[#BF5AF2]" />
            </div>
            <span className="text-[13px] font-semibold text-white">October 2024</span>
          </div>
          <div className="flex gap-3 text-[10px] text-white/40">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#30D158] inline-block" />Present</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#FFD60A] inline-block" />Late</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#FF6961] inline-block" />Absent</span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
            <div key={d} className="text-center text-[10px] font-semibold text-white/25 py-1">{d}</div>
          ))}
          <div /> {/* offset */}
          {calendarDays.map((d) => (
            <motion.div
              key={d.day}
              whileHover={{ scale: 1.2 }}
              className={cn(
                "flex h-9 w-full items-center justify-center rounded-xl text-[11px] font-semibold cursor-pointer transition-all",
                statusDayClass[d.status]
              )}
            >
              {d.day}
            </motion.div>
          ))}
        </div>
        </GlowCard>
      </motion.div>
    </motion.div>
  );
}
