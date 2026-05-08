import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { studentDashboard, spmReadiness, studentAssignments } from "@/data/mockData";
import {
  Sparkles, ChevronRight, ChevronDown, ChevronUp, Flame, Target, BookOpen,
  CheckCircle2, Circle, Zap, Clock, Trophy,
  TrendingUp, TrendingDown, AlertCircle, Brain,
  Star, Calendar, Play, RotateCcw, Coffee,
} from "lucide-react";
import { Leaderboard } from "@/components/dashboard/Leaderboard";
import { cn } from "@/lib/utils";


/* ── helpers ── */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055 } },
};
const pop = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } },
};



const SUBJ_COLORS: Record<string, string> = {
  "Bahasa Melayu": "#FF9F0A",
  "English":       "#5AC8FA",
  "Mathematics":   "#30D158",
  "Science":       "#0A84FF",
  "Sejarah":       "#FF6961",
  "Pendidikan Islam": "#BF5AF2",
};

const SEJ_MAP: Record<string, string> = { Sej: "Sejarah", BI: "English", BM: "Bahasa Melayu", Sci: "Science", PI: "Pendidikan Islam", Math: "Mathematics" };

const STREAK_ACTIVE = [false, true, true, true, true, true, false];
const DAYS = ["S","M","T","W","T","F","S"];

const MISSIONS = [
  { id: 1, subject: "Sejarah",   action: "Revise Bab 3-5",              duration: "25 min", xp: 50, type: "revise",   done: false, quadrant: "do" },
  { id: 2, subject: "English",   action: "Write 1 essay paragraph",     duration: "20 min", xp: 40, type: "write",    done: false, quadrant: "plan" },
  { id: 3, subject: "Mathematics", action: "Solve 5 quadratic questions", duration: "15 min", xp: 30, type: "practice", done: true,  quadrant: "do" },
];

/* ── Cell wrapper: deep navy glass card ── */
function Cell({ children, className, style, glow }: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties; glow?: string;
}) {
  return (
    <motion.div
      variants={pop}
      className={cn("relative overflow-hidden rounded-2xl p-3", className)}
      style={{
        background: "linear-gradient(160deg, rgba(8,15,35,0.92) 0%, rgba(4,8,20,0.96) 100%)",
        backdropFilter: "blur(32px)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 8px 40px rgba(0,0,0,0.45), inset 0 0.5px 0 rgba(255,255,255,0.07)",
        ...style,
      }}
    >
      {/* Bottom glow orb */}
      {glow && (
        <div className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 h-24 w-48 rounded-full blur-3xl opacity-30"
          style={{ background: glow }} />
      )}
      {children}
    </motion.div>
  );
}

/* ── Section label ── */
function Label({ color, icon: Icon, children }: { color: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-1.5 mb-2">
      <div className="flex h-5 w-5 items-center justify-center rounded-md flex-shrink-0"
        style={{ background: `${color}20`, border: `1px solid ${color}35` }}>
        <Icon className="h-3 w-3" style={{ color }} />
      </div>
      <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: `${color}99` }}>{children}</span>
    </div>
  );
}

/* ── MetricCard: big number + unit + AI insight ── */
function MetricCard({ metric, unit, insight, color, sub }: {
  metric: string | number; unit?: string; insight: string; color: string; sub?: string;
}) {
  return (
    <div className="mt-0.5">
      <div className="flex items-end gap-1.5 leading-none">
        <span className="text-[38px] font-black tracking-tight" style={{ color }}>{metric}</span>
        {unit && <span className="text-[14px] font-semibold text-white/40 pb-1.5">{unit}</span>}
      </div>
      {sub && <p className="text-[10px] text-white/35 mt-0">{sub}</p>}
      <div className="mt-1.5 flex items-start gap-1.5">
        <Sparkles className="h-3 w-3 flex-shrink-0 mt-0.5" style={{ color: `${color}cc` }} />
        <p className="text-[11px] leading-snug" style={{ color: `${color}bb` }}>{insight}</p>
      </div>
    </div>
  );
}

function RoadmapStep({ label, sub, active, done, color }: { label: string; sub: string; active?: boolean; done?: boolean; color: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5 flex-1 relative z-10">
      <div className={cn(
        "h-6 w-6 rounded-full flex items-center justify-center border-2 transition-all duration-500",
        done ? "bg-[#30D158] border-[#30D158]" : active ? "bg-white border-white scale-110 shadow-[0_0_15px_rgba(255,255,255,0.5)]" : "bg-transparent border-white/20"
      )}>
        {done ? <CheckCircle2 className="h-3 w-3 text-white" /> : active ? <Play className="h-2.5 w-2.5 text-[#BF5AF2] fill-[#BF5AF2]" /> : <Circle className="h-3 w-3 text-white/20" />}
      </div>
      <div className="text-center">
        <p className={cn("text-[10px] font-bold leading-tight", active ? "text-white" : "text-white/40")}>{label}</p>
        <p className="text-[8px] text-white/25">{sub}</p>
      </div>
    </div>
  );
}

function EisenhowerMatrix({ missions, toggle }: { missions: any[]; toggle: (id: number) => void }) {
  const quadrants = [
    { id: "do", label: "Do it NOW!", sub: "Must do today", icon: "🚀", color: "#FF6961" },
    { id: "plan", label: "Pick a time!", sub: "Plan for later", icon: "🗓️", color: "#5AC8FA" },
    { id: "delegate", label: "Ask a friend!", sub: "Quick help", icon: "🤝", color: "#FFD60A" },
    { id: "later", label: "Maybe later...", sub: "Not so big", icon: "😴", color: "#999999" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
      {quadrants.map((q) => {
        const qMissions = missions.filter(m => m.quadrant === q.id);
        return (
          <div key={q.id} className="rounded-2xl p-3 border border-white/5 flex flex-col gap-3 min-h-[120px]"
            style={{ background: `${q.color}05`, border: `1px solid ${q.color}15` }}>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">{q.icon}</span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-tight" style={{ color: q.color }}>{q.label}</p>
                <p className="text-[8px] text-white/30">{q.sub}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              {qMissions.length === 0 ? (
                <p className="text-[9px] text-white/10 italic text-center py-4">No tasks here</p>
              ) : (
                qMissions.map((m) => {
                  const col = SUBJ_COLORS[m.subject] ?? "#5AC8FA";
                  return (
                    <button
                      key={m.id}
                      onClick={() => toggle(m.id)}
                      className={cn(
                        "w-full flex items-center gap-2 rounded-xl px-2 py-2 text-left transition-all",
                        m.done ? "opacity-40" : "hover:bg-white/[0.05]",
                        "border border-white/[0.05]"
                      )}
                      style={{ background: "rgba(255,255,255,0.03)" }}
                    >
                      <div className={cn(
                        "flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full transition-all",
                        m.done ? "bg-[#30D158]" : "bg-white/[0.07] border border-white/20"
                      )}>
                        {m.done ? <CheckCircle2 className="h-2.5 w-2.5 text-white" /> : <Circle className="h-2.5 w-2.5 text-white/25" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={cn("text-[10.5px] font-semibold leading-tight truncate", m.done ? "line-through text-white/30" : "text-white/85")}>
                          {m.action}
                        </p>
                        <p className="text-[8px] text-white/30 truncate">{m.subject}</p>
                      </div>
                      <span className="flex items-center gap-1 rounded-lg px-1.5 py-0.5 text-[8px] font-bold flex-shrink-0"
                        style={{ background: "rgba(255,214,10,0.1)", color: "#FFD60A" }}>
                        <Zap className="h-2 w-2" />{m.xp}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}


/* ─────────────────────────────────────────────── */
export default function StudentDashboard() {
  const d = studentDashboard;
  const [missions, setMissions] = useState(MISSIONS);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  const completedCount = missions.filter(m => m.done).length;
  const totalXP = missions.filter(m => m.done).reduce((a, m) => a + m.xp, 0);
  const pct = Math.round((completedCount / missions.length) * 100);

  const toggle = (id: number) =>
    setMissions(prev => prev.map(m => m.id === id ? { ...m, done: !m.done } : m));

  const weakSubjects = spmReadiness.subjects
    .filter(s => s.score < 82)
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);

  const urgentTasks = studentAssignments
    .filter(a => a.status === "pending" || a.status === "not_started")
    .slice(0, 3);

  return (
    <div className="flex gap-0 h-[calc(100vh-64px)] -mx-6 -mt-6 overflow-hidden">
      {/* ── Left: bento grid ── */}
      <motion.div
        variants={stagger} initial="hidden" animate="show"
        className="flex-1 overflow-y-auto px-6 py-6"
        style={{ scrollbarWidth: "none" }}
      >
      <div
        className="grid gap-2 w-full"
        style={{
          gridTemplateColumns: "repeat(12, 1fr)",
          gridAutoRows: "auto",
        }}
      >

        {/* ── A: AI COPILOT  (col 1-8) ── */}
        <Cell
          glow="#BF5AF2"
          className="col-span-12 md:col-span-8"
          style={{
            background: "linear-gradient(135deg, rgba(191,90,242,0.20) 0%, rgba(90,200,250,0.10) 100%)",
            border: "1px solid rgba(191,90,242,0.30)",
          }}
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
              style={{ background: "rgba(191,90,242,0.22)", border: "1px solid rgba(191,90,242,0.45)" }}>
              <Brain className="h-5 w-5 text-[#BF5AF2]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9.5px] font-bold uppercase tracking-widest text-[#BF5AF2] mb-1">
                AI Learning Copilot
              </p>
              <p className="text-[14px] font-medium text-white/90 leading-snug">
                You have 2 hours today. Let's use them well, Ahmad 💪
              </p>
              <p className="text-[11px] text-white/40 mt-1">
                Sejarah needs attention — 2 focused sessions to level up!
              </p>
            </div>
            <button
              className="flex-shrink-0 flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-semibold text-white/90 transition-all hover:bg-white/10"
              style={{ background: "rgba(191,90,242,0.22)", border: "1px solid rgba(191,90,242,0.38)" }}
            >
              <Sparkles className="h-3 w-3" /> Ask AI
            </button>
          </div>

          {/* Roadmap UI */}
          <div className="mt-5 px-2 relative">
            {/* Connecting Lines */}
            <div className="absolute top-3 left-[15%] right-[15%] h-0.5 bg-white/10" />
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "35%" }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute top-3 left-[15%] h-0.5 bg-gradient-to-r from-[#BF5AF2] to-white" 
            />

            <div className="flex justify-between items-start">
              <RoadmapStep label="Sejarah Bab 3" sub="Revise Now" done color="#BF5AF2" />
              <RoadmapStep label="Math Quiz" sub="Next Task" active color="#BF5AF2" />
              <RoadmapStep label="80% Readiness" sub="Daily Goal" color="#BF5AF2" />
            </div>
          </div>
        </Cell>

        {/* ── B: STREAK ── */}
        <Cell glow="#FF9F0A" className="col-span-12 md:col-span-4">
          <div className="flex items-center justify-between">
            <Label color="#FF9F0A" icon={Flame}>Study Streak</Label>
            <button onClick={() => toggleExpand('streak')} className="p-1 hover:bg-white/10 rounded-full transition-colors text-white/40 hover:text-white">
              {expanded['streak'] ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
          <MetricCard
            metric={7} unit="days"
            sub="Mon – Sat active"
            color="#FF9F0A"
            insight="A 7-day streak means you've built a solid habit. To maintain this momentum, complete today's Sejarah mission before 10 PM."
          />
          <AnimatePresence>
            {expanded['streak'] && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="mt-3 flex gap-1 items-end">
                  {DAYS.map((day, i) => (
                    <div key={i} className="flex flex-col items-center gap-1 flex-1">
                      <div className={cn("rounded-full w-full transition-all", STREAK_ACTIVE[i] ? "h-5 bg-[#FF9F0A]" : "h-2 bg-white/10")} />
                      <span className="text-[7px] text-white/25">{day}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Cell>

        <Cell className="col-span-12 md:col-span-8" glow="#FFD60A">
          <div className="flex items-center justify-between mb-3">
            <Label color="#FFD60A" icon={Target}>Today's Mission</Label>
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-[10px] text-white/30">{pct}%</span>
              <div className="h-1.5 w-24 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(90deg,#FFD60A,#FF9F0A)" }}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>

          <div className="mt-4">
            <EisenhowerMatrix missions={missions} toggle={toggle} />
          </div>

          <AnimatePresence>
            {completedCount === missions.length && (
              <motion.div
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                className="mt-3 flex items-center justify-center gap-2 rounded-xl py-2"
                style={{ background: "rgba(48,209,88,0.12)", border: "1px solid rgba(48,209,88,0.22)" }}
              >
                <Trophy className="h-4 w-4 text-[#30D158]" />
                <span className="text-[11px] font-semibold text-[#30D158]">All done! Amazing work 🎉</span>
              </motion.div>
            )}
          </AnimatePresence>
        </Cell>

        {/* ── J: LEADERBOARD ── */}
        <div className="col-span-12 md:col-span-4">
          <Leaderboard />
        </div>


        {/* ── E: BOOST SUBJECTS ── */}
        <Cell className="col-span-12 md:col-span-5" glow="#5AC8FA">
          <div className="flex items-center justify-between">
            <Label color="#5AC8FA" icon={Star}>Boost These Subjects</Label>
            <button onClick={() => toggleExpand('boost')} className="p-1 hover:bg-white/10 rounded-full transition-colors text-white/40 hover:text-white">
              {expanded['boost'] ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
          <MetricCard
            metric={weakSubjects[0]?.score ?? "—"} unit="%"
            sub={`Lowest: ${weakSubjects[0]?.name ?? "—"}`}
            color="#5AC8FA"
            insight={`${weakSubjects[0]?.name} is at ${weakSubjects[0]?.score}%, which is below your target A. Master 'Bab 3' tonight to boost this score.`}
          />
          <AnimatePresence>
            {expanded['boost'] && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="mt-3 space-y-1.5">
                  {weakSubjects.map((s) => {
                    const color = SUBJ_COLORS[SEJ_MAP[s.name] ?? s.name] ?? "#5AC8FA";
                    return (
                      <div key={s.name} className="flex items-center gap-2">
                        <span className="text-[10px] w-16 text-white/50 truncate flex-shrink-0">{s.name}</span>
                        <div className="flex-1 h-1 rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full rounded-full" style={{ width:`${s.score}%`, background:color }} />
                        </div>
                        <span className="text-[10px] font-bold flex-shrink-0" style={{ color }}>{s.score}%</span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Cell>

        {/* ── F: DUE SOON ── */}
        <Cell className="col-span-12 md:col-span-4" glow="#FF9F0A">
          <div className="flex items-center justify-between">
            <Label color="#FF9F0A" icon={AlertCircle}>Due Soon</Label>
            <button onClick={() => toggleExpand('due')} className="p-1 hover:bg-white/10 rounded-full transition-colors text-white/40 hover:text-white">
              {expanded['due'] ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
          <MetricCard
            metric={urgentTasks.length} unit="tasks"
            sub="pending or not started"
            color="#FF9F0A"
            insight={urgentTasks.length > 0 ? `You have ${urgentTasks.length} pending tasks. Tackle "${urgentTasks[0].title}" first to avoid an overdue penalty tomorrow.` : "You're all clear! No urgent tasks right now."}
          />
          <AnimatePresence>
            {expanded['due'] && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="mt-3 space-y-1.5">
                  {urgentTasks.map((a) => {
                    const diff = Math.ceil((new Date(a.dueDate).getTime() - Date.now()) / 86400000);
                    const col = diff <= 1 ? "#FF6961" : "#FFD60A";
                    return (
                      <div key={a.id} className="flex items-center justify-between gap-2">
                        <p className="text-[11px] text-white/70 truncate">{a.title}</p>
                        <span className="text-[10px] font-bold flex-shrink-0" style={{ color: col }}>
                          {diff <= 0 ? "Overdue" : diff === 1 ? "Tomorrow" : `${diff}d`}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Cell>

        {/* ── G: SCHEDULE ── */}
        <Cell className="col-span-12 md:col-span-3" glow="#0A84FF">
          <div className="flex items-center justify-between">
            <Label color="#0A84FF" icon={Clock}>Schedule</Label>
            <button onClick={() => toggleExpand('schedule')} className="p-1 hover:bg-white/10 rounded-full transition-colors text-white/40 hover:text-white">
              {expanded['schedule'] ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
          <MetricCard
            metric={d.schedule.filter(s=>s.subject!=="Rehat").length} unit="classes"
            sub="today's timetable"
            color="#0A84FF"
            insight="4 classes scheduled. Your next gap is at 1 PM—use it to finish the Math quadratic questions."
          />
          <AnimatePresence>
            {expanded['schedule'] && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="mt-3 space-y-1.5">
                  {d.schedule.slice(0, 4).map((s, i) => {
                    const col = SUBJ_COLORS[s.subject];
                    return (
                      <div key={i} className={cn("flex items-center gap-2", s.subject==="Rehat"&&"opacity-35")}>
                        <div className="w-1 h-5 rounded-full flex-shrink-0" style={{ background: col ?? "rgba(255,255,255,0.15)" }} />
                        <p className="text-[10.5px] font-medium text-white/75 truncate flex-1">{s.subject}</p>
                        <p className="text-[9px] text-white/30 flex-shrink-0">{s.time}</p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Cell>

        {/* ── H: SUBJECT OVERVIEW ── */}
        <Cell className="col-span-12 md:col-span-8">
          <div className="flex items-center justify-between">
            <Label color="#BF5AF2" icon={TrendingUp}>Subject Overview</Label>
            <button onClick={() => toggleExpand('overview')} className="p-1 hover:bg-white/10 rounded-full transition-colors text-white/40 hover:text-white">
              {expanded['overview'] ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
          <MetricCard
            metric={`${Math.round(d.subjects.reduce((a,s)=>a+s.progress,0)/d.subjects.length)}%`}
            sub="average across all subjects"
            color="#BF5AF2"
            insight="Your 78% average is solid, but Sejarah (65%) is the anchor. Improving Sejarah by 10% will lift your entire average to 80%."
          />
          <AnimatePresence>
            {expanded['overview'] && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {d.subjects.map((s, i) => {
                    const col = SUBJ_COLORS[s.name] ?? "#5AC8FA";
                    return (
                      <div key={s.name} className="rounded-xl p-2.5"
                        style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.07)" }}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[9.5px] font-semibold text-white/60 truncate">{s.name}</span>
                          <span className="text-[9px] font-bold rounded px-1 py-0.5 flex-shrink-0" style={{ background:`${col}18`, color:col }}>{s.grade}</span>
                        </div>
                        <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                          <motion.div className="h-full rounded-full"
                            initial={{ width:0 }} animate={{ width:`${s.progress}%` }}
                            transition={{ duration:0.7, delay:0.3+i*0.05 }}
                            style={{ background:col }} />
                        </div>
                        <p className="text-[9px] text-white/25 mt-1">{s.progress}%</p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Cell>

        {/* ── I: SPM READINESS ── */}
        <Cell className="col-span-12 md:col-span-4" glow="#BF5AF2"
          style={{ background:"linear-gradient(160deg,rgba(8,15,35,0.95) 0%,rgba(4,8,20,0.98) 100%)", border:"1px solid rgba(191,90,242,0.20)" }}
        >
          <div className="flex items-center justify-between">
            <Label color="#BF5AF2" icon={Star}>SPM Readiness</Label>
            <button onClick={() => toggleExpand('readiness')} className="p-1 hover:bg-white/10 rounded-full transition-colors text-white/40 hover:text-white">
              {expanded['readiness'] ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
          <MetricCard
            metric={spmReadiness.overall} unit="%"
            sub="247 days to SPM 2025"
            color="#BF5AF2"
            insight="A 72% readiness score predicts a B+ average. To reach an A+, you need to master Sejarah Chapters 3-5 by next week."
          />
          <div className="mt-3 relative flex justify-center">
            <div className="relative flex h-16 w-16 items-center justify-center">
              <svg className="absolute inset-0" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="27" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                <motion.circle cx="32" cy="32" r="27" fill="none"
                  stroke="#BF5AF2" strokeWidth="6" strokeLinecap="round"
                  strokeDasharray={`${2*Math.PI*27}`}
                  initial={{ strokeDashoffset:2*Math.PI*27 }}
                  animate={{ strokeDashoffset:2*Math.PI*27*(1-spmReadiness.overall/100) }}
                  transition={{ duration:1.2, ease:"easeOut" }}
                  transform="rotate(-90 32 32)"
                />
              </svg>
              <p className="text-[13px] font-black text-white">{spmReadiness.overall}%</p>
            </div>
          </div>

          <AnimatePresence>
            {expanded['readiness'] && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mt-4 pt-4 border-t border-white/5 space-y-2.5 overflow-hidden"
              >
                {weakSubjects.map((s) => {
                  const color = SUBJ_COLORS[SEJ_MAP[s.name] ?? s.name] ?? "#BF5AF2";
                  return (
                    <div key={s.name} className="flex items-center gap-3">
                      <span className="text-[10px] w-8 text-white/40 font-bold flex-shrink-0">{s.name.slice(0,3)}</span>
                      <div className="flex-1 h-1 rounded-full bg-white/5 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${s.score}%` }}
                          className="h-full rounded-full" 
                          style={{ background: color }} 
                        />
                      </div>
                      <span className="text-[10px] font-black w-8 text-right" style={{ color }}>{s.score}%</span>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </Cell>



      </div>

      {/* footer */}
      <motion.p variants={pop} className="mt-4 text-center text-[10px] text-white/20 flex items-center justify-center gap-1.5">
        <Coffee className="h-3 w-3" />
        Every session today brings SPM success closer.
        <Coffee className="h-3 w-3" />
      </motion.p>
      </motion.div>

    </div>
  );
}
