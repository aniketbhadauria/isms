import React from "react";
import { motion } from "framer-motion";
import { studentAssignments } from "@/data/mockData";
import { EventManager, type CalEvent } from "@/components/ui/event-manager";
import { FolderCard, NoteCard } from "@/components/assignments/FolderCard";
import { AssignmentTable } from "@/components/assignments/AssignmentTable";
import { GlowCard } from "@/components/ui/spotlight-card";

/* Status → calendar colour */
const STATUS_COLOR: Record<string, string> = {
  pending:     "orange",
  submitted:   "blue",
  graded:      "green",
  not_started: "red",
};

/* Legend config shown above the calendar */
const LEGEND = [
  { label: "Pending",     color: "#F97316", bg: "rgba(249,115,22,0.15)",  border: "rgba(249,115,22,0.30)"  },
  { label: "Submitted",   color: "#3B82F6", bg: "rgba(59,130,246,0.15)",  border: "rgba(59,130,246,0.30)"  },
  { label: "Approved",    color: "#22C55E", bg: "rgba(34,197,94,0.15)",   border: "rgba(34,197,94,0.30)"   },
  { label: "Not Started", color: "#EF4444", bg: "rgba(239,68,68,0.15)",   border: "rgba(239,68,68,0.30)"   },
];

function parseDue(dueDate: string): Date {
  const d = new Date(dueDate);
  if (!isNaN(d.getTime())) return d;
  return new Date();
}

const seedEvents: CalEvent[] = studentAssignments.map((a, i) => {
  const start = parseDue(a.dueDate);
  start.setHours(9 + (i % 8), 0, 0, 0);
  const end = new Date(start.getTime() + 60 * 60 * 1000);
  return {
    id: String(a.id),
    title: a.title,
    description: `${a.subject} · ${a.status === "graded" ? `Grade: ${a.grade}` : `${a.progress ?? 0}% complete`}`,
    startTime: start,
    endTime: end,
    color: STATUS_COLOR[a.status] ?? "blue",   // ← colour by STATUS
    category: "Assignment",
    tags: [a.status === "pending" ? "Urgent" : a.status === "not_started" ? "Important" : "Study"],
  };
});

export default function StudentAssignments() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="pb-6 h-[calc(100vh-80px)] overflow-y-auto px-4"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="grid grid-cols-12 gap-3 items-start">
        
        {/* ── Main Content Area ── */}
        <div className="col-span-12 space-y-4">
          <div>
            <p className="glass-section-title">Student Portal</p>
            <h1 className="text-2xl font-bold text-white/90 tracking-tight">Assignments</h1>
            <p className="text-xs text-white/40 mt-1">{studentAssignments.length} assignments active</p>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white/90">Task Tracker</h2>
              <div className="flex gap-2">
                <button className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold text-white/40 hover:text-white transition-colors">
                  Filter
                </button>
                <button className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold text-white/40 hover:text-white transition-colors">
                  Sort
                </button>
              </div>
            </div>
            <AssignmentTable assignments={studentAssignments} />
          </div>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            <FolderCard title="Shared" count="12 files" color="pink" insight="3 new notes shared by Ahmad. Review 'Bab 4' today." />
            <FolderCard title="Personal" count="123 items" color="purple" insight="You've mastered 80% of these. Archive the old ones." />
            
            <NoteCard 
              title="Build Review"
              date="WED, 26 APR 23"
              content="'Build' by Tony Fadell is an exceptional book that delves into the world of innovation, entrepreneurship, and the art of creating transformative products."
              insight="Focus on the 'Product' section—it correlates with your Business Studies project."
            />
            
            <div className="space-y-3">
              <FolderCard title="Work" count="1 active" color="orange" insight="Final draft due in 2 days. Ready to submit?" />
              <GlowCard customSize glowColor="blue" className="p-3">
                <h3 className="text-white font-bold text-xl mb-1">Untitled</h3>
                <p className="text-white/40 font-bold text-[10px] uppercase tracking-wider">TODAY</p>
              </GlowCard>
            </div>

            <NoteCard 
              className="md:col-span-2"
              title="Back Routine"
              date="FRI, 28 APR 23"
              content="1. Warm-up: Start with 5-10 minutes of light cardio, such as brisk walking or cycling, to increase your heart rate and warm up your muscles. 2. Lat Pulldowns: Sit at the lat pulldown machine and grip the bar slightly wider than shoulder-width apart."
              insight="Routine looks solid. Add 5 min of stretching to prevent soreness after Math sessions."
            />
          </div>
        </div>

      </div>
    </motion.div>
  );
}
