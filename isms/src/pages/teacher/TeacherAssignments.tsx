import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Plus, X, Calendar, Upload, FileText, Clock, CheckCircle2, Eye } from "lucide-react";

const mockAssignments = [
  { id: 1, title: "Karangan: Kepentingan Pendidikan", class: "4 Bestari", dueDate: "2024-11-15", submissions: 28, total: 35, status: "active" },
  { id: 2, title: "Latihan Tatabahasa Bab 3", class: "5 Cemerlang", dueDate: "2024-11-12", submissions: 32, total: 32, status: "completed" },
  { id: 3, title: "Pemahaman: Cerpen Klasik", class: "3 Amanah", dueDate: "2024-11-20", submissions: 10, total: 38, status: "active" },
];

export default function TeacherAssignments() {
  const [showModal, setShowModal] = useState(false);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Assignment Management</h2>
          <p className="text-sm text-muted-foreground">{mockAssignments.length} assignments</p>
        </div>
        <motion.button whileTap={{ scale: 0.95 }} onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-xl bg-[#007AFF] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:brightness-110 transition-all">
          <Plus className="h-4 w-4" /> New Assignment
        </motion.button>
      </div>

      {/* Assignment Cards */}
      <div className="space-y-3">
        {mockAssignments.map((a, i) => (
          <motion.div key={a.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="card p-5 hover:shadow-[var(--shadow-card-hover)] transition-all">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm font-semibold text-foreground">{a.title}</h4>
                  <span className={cn("pill", a.status === "active" ? "pill-submitted" : "pill-present")}>
                    {a.status === "active" ? "Active" : "Completed"}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{a.class}</p>
                <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> Due: {a.dueDate}</span>
                  <span className="flex items-center gap-1"><FileText className="h-3 w-3" /> {a.submissions}/{a.total} submitted</span>
                </div>
                {/* Progress bar */}
                <div className="mt-3 h-1.5 rounded-full bg-accent overflow-hidden">
                  <div className={cn("h-full rounded-full transition-all",
                    a.submissions === a.total ? "bg-emerald-500" : "bg-[var(--color-primary-500)]"
                  )} style={{ width: `${(a.submissions / a.total) * 100}%` }} />
                </div>
              </div>
              <button className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground hover:bg-accent/50 transition-colors">
                <Eye className="h-3 w-3" /> Review
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Create Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)} className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-border overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                <h3 className="text-lg font-bold text-foreground">Create Assignment</h3>
                <button onClick={() => setShowModal(false)} className="p-1 rounded-lg hover:bg-accent" aria-label="Close modal">
                  <X className="h-5 w-5 text-muted-foreground" />
                </button>
              </div>
              <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-surface-700)] mb-1.5">Title</label>
                  <input type="text" placeholder="Assignment title..."
                    className="w-full rounded-xl border border-border bg-accent/50 py-2.5 px-4 text-sm outline-none focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-100)]" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-[var(--color-surface-700)] mb-1.5">Class</label>
                    <select className="w-full rounded-xl border border-border bg-accent/50 py-2.5 px-4 text-sm outline-none focus:border-[var(--color-primary-500)]">
                      <option>4 Bestari</option>
                      <option>5 Cemerlang</option>
                      <option>3 Amanah</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--color-surface-700)] mb-1.5">Due Date</label>
                    <input type="date"
                      className="w-full rounded-xl border border-border bg-accent/50 py-2.5 px-4 text-sm outline-none focus:border-[var(--color-primary-500)]" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-surface-700)] mb-1.5">Description</label>
                  <textarea rows={3} placeholder="Assignment instructions..."
                    className="w-full rounded-xl border border-border bg-accent/50 py-2.5 px-4 text-sm outline-none focus:border-[var(--color-primary-500)] resize-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-surface-700)] mb-1.5">Attachments</label>
                  <div className="flex items-center justify-center rounded-xl border-2 border-dashed border-border py-8 cursor-pointer hover:border-[var(--color-primary-400)] hover:bg-[var(--color-primary-50)]/50 transition-all">
                    <div className="text-center">
                      <Upload className="h-8 w-8 text-[var(--color-surface-300)] mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Drop files here or click to upload</p>
                      <p className="text-xs text-[var(--color-surface-300)] mt-1">PDF, DOC, images up to 10MB</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border">
                <button onClick={() => setShowModal(false)}
                  className="rounded-xl border border-border px-4 py-2 text-sm font-medium text-[var(--color-surface-600)] hover:bg-accent/50">
                  Cancel
                </button>
                <button onClick={() => setShowModal(false)}
                  className="rounded-xl bg-[#007AFF] px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:brightness-110 transition-all">
                  Create Assignment
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
