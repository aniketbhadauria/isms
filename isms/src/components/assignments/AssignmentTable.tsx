import React from "react";
import { motion } from "framer-motion";
import { FileText, Calendar, Upload, MessageSquare, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface Assignment {
  id: number;
  subject: string;
  title: string;
  dueDate: string;
  status: "pending" | "submitted" | "graded" | "not_started";
  progress: number;
  submissionDate: string | null;
  feedback: string | null;
  grade?: string;
}

interface AssignmentTableProps {
  assignments: Assignment[];
}

export function AssignmentTable({ assignments }: AssignmentTableProps) {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
      style={{ background: "linear-gradient(160deg,rgba(8,15,35,0.95) 0%,rgba(4,8,20,0.98) 100%)", backdropFilter: "blur(40px)" }}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5">
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-white/40">Assignment</th>
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-white/40">Due Date</th>
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-white/40">Submitted</th>
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-white/40">Status</th>
              <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-white/40">Feedback</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {assignments.map((a, i) => {
              const isOverdue = new Date(a.dueDate) < new Date() && a.status !== "submitted" && a.status !== "graded";
              
              return (
                <motion.tr 
                  key={a.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group hover:bg-white/5 transition-colors"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-white/60 group-hover:bg-[#FF3B6B]/20 group-hover:text-[#FF3B6B] transition-colors">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white/90">{a.title}</p>
                        <p className="text-[10px] text-white/40">{a.subject}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 text-white/60">
                      <Calendar className="h-3.5 w-3.5" />
                      <span className="text-[11px] font-medium">{a.dueDate}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    {a.submissionDate ? (
                      <div className="flex items-center gap-2 text-[#30D158]">
                        <Upload className="h-3.5 w-3.5" />
                        <span className="text-[11px] font-medium">{a.submissionDate}</span>
                      </div>
                    ) : (
                      <span className="text-[11px] text-white/20">—</span>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      {isOverdue ? (
                        <div className="flex items-center gap-1.5 rounded-full bg-[#FF3B30]/15 px-2 py-0.5 border border-[#FF3B30]/30">
                          <AlertCircle className="h-3 w-3 text-[#FF3B30]" />
                          <span className="text-[9px] font-black uppercase text-[#FF3B30]">Overdue</span>
                        </div>
                      ) : a.status === "graded" ? (
                        <div className="flex items-center gap-1.5 rounded-full bg-[#30D158]/15 px-2 py-0.5 border border-[#30D158]/30">
                          <CheckCircle2 className="h-3 w-3 text-[#30D158]" />
                          <span className="text-[9px] font-black uppercase text-[#30D158]">Graded: {a.grade}</span>
                        </div>
                      ) : a.status === "submitted" ? (
                        <div className="flex items-center gap-1.5 rounded-full bg-[#0A84FF]/15 px-2 py-0.5 border border-[#0A84FF]/30">
                          <Clock className="h-3 w-3 text-[#0A84FF]" />
                          <span className="text-[9px] font-black uppercase text-[#0A84FF]">Submitted</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 border border-white/10">
                          <div className="h-1.5 w-1.5 rounded-full bg-white/40" />
                          <span className="text-[9px] font-black uppercase text-white/40">Pending</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    {a.feedback ? (
                      <div className="flex items-center gap-2 max-w-[200px]">
                        <MessageSquare className="h-3.5 w-3.5 text-[#BF5AF2] flex-shrink-0" />
                        <span className="text-[11px] text-white/60 truncate italic">"{a.feedback}"</span>
                      </div>
                    ) : (
                      <button className="text-[10px] font-bold text-white/20 hover:text-white/40 transition-colors">
                        No feedback yet
                      </button>
                    )}
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
