import React from "react";
import { motion } from "framer-motion";
import { teacherDashboard } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { cn, getGreeting } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import {
  CalendarDays, TrendingUp, ClipboardList, Mail, Eye,
  CheckCircle2, XCircle, Clock, FileText, BookOpen,
  Megaphone, Brain, Bot, Zap, BarChart3, Leaf, Wifi,
  ArrowUpRight, ChevronRight, AlertCircle, MessageSquare
} from "lucide-react";
import {
  PieChart, Pie, Cell, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid
} from "recharts";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

// Donut chart data
const donutData = [
  { name: "Present", value: 368, color: "#30D158" },
  { name: "Absent", value: 24, color: "#FF3B30" },
  { name: "Late", value: 8, color: "#FF9F0A" },
];

// Performance bar colors
const barColors = ["#007AFF", "#30D158", "#FF9F0A", "#BF5AF2", "#5AC8FA"];

export default function TeacherDashboard() {
  const d = teacherDashboard;
  const { user } = useAuth();
  const firstName = user?.name?.split(" ").pop() || "Teacher";

  const today = new Date();
  const dateStr = today.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-4">
      {/* ═══ Header ═══ */}
      <motion.div variants={item} className="flex items-start justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            {getGreeting()}, Pn. Siti Aisyah 👋
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Here's what's happening in your classes today.
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium">{dateStr}</p>
          <p className="text-xs text-muted-foreground">Week 21, Term 2</p>
        </div>
      </motion.div>

      {/* ═══ KPI Cards ═══ */}
      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Today's Classes */}
        <Card className="relative overflow-hidden border-l-4 border-l-[#007AFF]">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Today's Classes</p>
                <p className="text-2xl font-bold mt-1">{d.stats.totalClasses}</p>
                <button className="text-[11px] text-[#007AFF] font-medium mt-1.5 hover:underline">View Timetable</button>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-[#007AFF]/10">
                <CalendarDays className="size-5 text-[#007AFF]" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Attendance */}
        <Card className="relative overflow-hidden border-l-4 border-l-[#30D158]">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Attendance (Today)</p>
                <p className="text-2xl font-bold mt-1">{d.stats.attendanceToday}%</p>
                <p className="text-[11px] text-muted-foreground mt-1.5">Class Average</p>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-[#30D158]/10">
                <TrendingUp className="size-5 text-[#30D158]" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card className="relative overflow-hidden border-l-4 border-l-[#FF9F0A]">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Pending Tasks</p>
                <p className="text-2xl font-bold mt-1">{d.stats.pendingTasks}</p>
                <button className="text-[11px] text-[#007AFF] font-medium mt-1.5 hover:underline">View Tasks</button>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-[#FF9F0A]/10">
                <ClipboardList className="size-5 text-[#FF9F0A]" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Unread Messages */}
        <Card className="relative overflow-hidden border-l-4 border-l-[#BF5AF2]">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Unread Messages</p>
                <p className="text-2xl font-bold mt-1">{d.stats.unreadMessages}</p>
                <button className="text-[11px] text-[#007AFF] font-medium mt-1.5 hover:underline">View Messages</button>
              </div>
              <div className="flex size-10 items-center justify-center rounded-lg bg-[#BF5AF2]/10">
                <Mail className="size-5 text-[#BF5AF2]" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* ═══ Row 2: Timetable | Attendance Donut | Class Performance ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Today's Timetable */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-semibold">Today's Timetable</CardTitle>
                <button className="text-[11px] text-[#007AFF] font-medium hover:underline">View Full Timetable</button>
              </div>
            </CardHeader>
            <CardContent className="pt-0 space-y-0">
              {d.todayClasses.map((c, i) => (
                <div key={i} className={cn(
                  "flex items-center gap-3 py-2.5",
                  i < d.todayClasses.length - 1 && "border-b border-border"
                )}>
                  <div className="w-[72px] flex-shrink-0">
                    <p className="text-xs font-semibold">{c.time}</p>
                    <p className="text-[10px] text-muted-foreground">{c.endTime}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{c.class}</p>
                    <p className="text-xs text-muted-foreground">{c.subject}</p>
                  </div>
                  <Badge variant="secondary" className="text-[10px] flex-shrink-0 bg-muted font-normal">{c.room}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Attendance Overview — Donut */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">Attendance Overview (This Week)</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center justify-center">
                <div className="relative w-[160px] h-[160px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={donutData} dataKey="value" cx="50%" cy="50%"
                        innerRadius={50} outerRadius={72} paddingAngle={3} strokeWidth={0}>
                        {donutData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Center label */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold">92%</span>
                    <span className="text-[10px] text-muted-foreground">Average</span>
                  </div>
                </div>
              </div>
              {/* Legend */}
              <div className="space-y-1.5 mt-3">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-[#30D158]" />
                    <span>Present</span>
                  </div>
                  <span className="text-muted-foreground">368 (92%)</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-[#FF3B30]" />
                    <span>Absent</span>
                  </div>
                  <span className="text-muted-foreground">24 (6%)</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-[#FF9F0A]" />
                    <span>Late</span>
                  </div>
                  <span className="text-muted-foreground">8 (2%)</span>
                </div>
              </div>
              <button className="w-full text-center text-[11px] text-[#007AFF] font-medium mt-3 hover:underline">
                View Attendance Report
              </button>
            </CardContent>
          </Card>
        </motion.div>

        {/* My Class Performance — Bar Chart */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-semibold">My Class Performance</CardTitle>
                <Badge variant="secondary" className="text-[10px] font-normal">Term 1</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="mb-3">
                <p className="text-[11px] text-muted-foreground">Average Score</p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-bold">{d.averageScore}%</span>
                  <span className="text-xs font-medium text-[#30D158] flex items-center gap-0.5">
                    <TrendingUp className="size-3" /> {d.scoreTrend}%
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground">vs Term 1</p>
              </div>
              <div className="h-[140px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={d.classPerformance} barSize={28}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="class" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} interval={0} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 11 }} />
                    <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                      {d.classPerformance.map((_, i) => (
                        <Cell key={i} fill={barColors[i % barColors.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* ═══ Row 3: Pending Tasks | Homework Submissions | Announcements ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Pending Tasks */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">Pending Tasks</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-0">
              {d.pendingTasks.map((t, i) => (
                <div key={t.id} className={cn(
                  "flex items-start gap-2.5 py-2.5",
                  i < d.pendingTasks.length - 1 && "border-b border-border"
                )}>
                  <div className="mt-0.5">
                    <AlertCircle className="size-4 text-[#FF3B30]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{t.title}</p>
                    <p className="text-[11px] text-muted-foreground">{t.due}</p>
                  </div>
                  {t.progress ? (
                    <Badge variant="secondary" className="text-[10px] font-semibold bg-[#007AFF]/10 text-[#007AFF] flex-shrink-0">
                      {t.progress}
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="text-[10px] font-medium bg-[#30D158]/10 text-[#30D158] flex-shrink-0">
                      In Progress
                    </Badge>
                  )}
                </div>
              ))}
              <button className="w-full text-center text-[11px] text-[#007AFF] font-medium pt-2 hover:underline">
                View All Tasks
              </button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Homework Submissions */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-semibold">Recent Homework Submissions</CardTitle>
                <button className="text-[11px] text-[#007AFF] font-medium hover:underline">View All</button>
              </div>
            </CardHeader>
            <CardContent className="pt-0 space-y-0">
              {d.recentSubmissions.map((s, i) => (
                <div key={s.id} className={cn(
                  "flex items-start gap-2.5 py-2.5",
                  i < d.recentSubmissions.length - 1 && "border-b border-border"
                )}>
                  <div className="mt-0.5">
                    <BookOpen className="size-4 text-[#007AFF]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{s.title}</p>
                    <p className="text-[11px] text-muted-foreground">{s.class}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs font-semibold">
                      <span className="text-[#007AFF]">{s.score.split("/")[0]}</span>
                      <span className="text-muted-foreground">/{s.score.split("/")[1]}</span>
                    </p>
                    <p className="text-[10px] text-muted-foreground">{s.status}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Announcements */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-semibold">Announcements</CardTitle>
                <button className="text-[11px] text-[#007AFF] font-medium hover:underline">View All</button>
              </div>
            </CardHeader>
            <CardContent className="pt-0 space-y-0">
              {d.announcements.map((a, i) => (
                <div key={a.id} className={cn(
                  "flex items-start gap-2.5 py-2.5",
                  i < d.announcements.length - 1 && "border-b border-border"
                )}>
                  <div className="mt-0.5">
                    <span className="size-2 rounded-full bg-[#007AFF] block" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm leading-snug">{a.text}</p>
                    <p className="text-[11px] text-muted-foreground mt-1">{a.date}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* ═══ Row 4: Student Alerts Table | AI Teaching Assistant ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Student Alerts Table */}
        <motion.div variants={item} className="lg:col-span-2">
          <Card className="overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">Student Alerts</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 px-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs pl-6">Student Name</TableHead>
                    <TableHead className="text-xs">Class</TableHead>
                    <TableHead className="text-xs">Alert Type</TableHead>
                    <TableHead className="text-xs">Description</TableHead>
                    <TableHead className="text-xs">Date</TableHead>
                    <TableHead className="text-xs text-right pr-6"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {d.studentAlerts.map((a) => (
                    <TableRow key={a.id}>
                      <TableCell className="text-sm py-2.5 pl-6">{a.student}</TableCell>
                      <TableCell className="text-sm text-muted-foreground py-2.5">{a.class}</TableCell>
                      <TableCell className="py-2.5">
                        <Badge variant="secondary" className={cn("text-[10px] font-medium",
                          a.type === "Attendance" ? "bg-[#FF9F0A]/10 text-[#e68a00]" :
                          a.type === "Academic" ? "bg-[#007AFF]/10 text-[#007AFF]" :
                          "bg-[#FF3B30]/10 text-[#FF3B30]"
                        )}>{a.type}</Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground py-2.5">{a.description}</TableCell>
                      <TableCell className="text-sm text-muted-foreground py-2.5">{a.date}</TableCell>
                      <TableCell className="text-right py-2.5 pr-6">
                        <button className="text-[11px] text-[#007AFF] font-medium hover:underline">View</button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Teaching Assistant */}
        <motion.div variants={item}>
          <Card className="h-full bg-gradient-to-br from-[#f8f9ff] to-[#eef2ff] border-[#007AFF]/10">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-1.5">
                <CardTitle className="text-sm font-semibold">AI Teaching Assistant</CardTitle>
                <Badge variant="secondary" className="text-[9px] font-semibold bg-[#007AFF]/10 text-[#007AFF]">Beta</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground mb-4">
                Need help creating quiz or lesson content?
              </p>
              <div className="flex items-center gap-3">
                <Button className="bg-gradient-to-b from-[#0A84FF] to-[#007AFF] text-white hover:from-[#1A8FFF] hover:to-[#0A84FF] shadow-sm" size="sm">
                  <Bot className="size-4" /> Ask AI Assistant
                </Button>
                <div className="flex size-10 items-center justify-center rounded-full bg-[#007AFF]/10">
                  <MessageSquare className="size-5 text-[#007AFF]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* ═══ Footer Feature Bar ═══ */}
      <motion.div variants={item}>
        <Card>
          <CardContent className="p-0">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-x divide-border">
              {[
                { icon: CheckCircle2, label: "Smart Attendance", desc: "Quick & Accurate" },
                { icon: Brain, label: "AI Assistant", desc: "Teaching Made Easy" },
                { icon: Wifi, label: "Real-time Updates", desc: "Instant Notifications" },
                { icon: Leaf, label: "Paperless System", desc: "Save Time & Environment" },
                { icon: BarChart3, label: "Data Analytics", desc: "Better Insights" },
              ].map((f, i) => (
                <div key={i} className="flex items-center gap-2.5 px-4 py-3 justify-center">
                  <f.icon className="size-5 text-[#007AFF] flex-shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs font-semibold">{f.label}</p>
                    <p className="text-[10px] text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
