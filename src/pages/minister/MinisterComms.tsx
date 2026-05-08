import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MessageSquare, Send, Eye, Check, CheckCheck, Bell, FileText, Search } from "lucide-react";

const circulars = [
  { id: 1, title: "Pelaksanaan Kurikulum KSSR Semakan 2025", date: "2024-11-01", readRate: 87, priority: "high" as const, ack: 8540 },
  { id: 2, title: "Garis Panduan Peperiksaan SPM 2024", date: "2024-10-28", readRate: 94, priority: "high" as const, ack: 9200 },
  { id: 3, title: "Program Bantuan Makanan Tambahan", date: "2024-10-20", readRate: 72, priority: "medium" as const, ack: 7100 },
  { id: 4, title: "Hari Sukan Negara — Panduan Pelaksanaan", date: "2024-10-15", readRate: 65, priority: "low" as const, ack: 6300 },
  { id: 5, title: "Latihan ICT untuk Guru — Fasa 3", date: "2024-10-10", readRate: 58, priority: "medium" as const, ack: 5600 },
];

const broadcasts = [
  { id: 1, title: "School reopening after monsoon advisory", time: "2h ago", recipients: "All Kelantan Schools", status: "sent" },
  { id: 2, title: "National exam schedule update", time: "1d ago", recipients: "All Schools Nationwide", status: "delivered" },
  { id: 3, title: "Teacher training registration deadline", time: "3d ago", recipients: "All District Education Offices", status: "read" },
];

export default function MinisterComms() {
  const [tab, setTab] = useState("circulars");

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Communication Center</h2>
          <p className="text-sm text-gray-500">Circulars, broadcasts & school acknowledgements</p>
        </div>
        <button className="flex items-center gap-2 rounded-xl bg-[#007AFF] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:brightness-110 transition-all">
          <Send className="h-4 w-4" /> New Broadcast
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white/5 p-1 rounded-xl w-fit">
        {["circulars", "broadcasts"].map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={cn("px-5 py-2 rounded-lg text-sm font-medium transition-all capitalize",
              tab === t ? "bg-[#007AFF] text-white shadow" : "text-gray-400 hover:text-white"
            )}>
            {t}
          </button>
        ))}
      </div>

      {tab === "circulars" ? (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--color-dark-border)]">
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Circular</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase hidden md:table-cell">Date</th>
                  <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Read Rate</th>
                  <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase hidden lg:table-cell">Acknowledged</th>
                  <th className="px-5 py-3 text-center text-xs font-semibold text-gray-500 uppercase">Priority</th>
                </tr>
              </thead>
              <tbody>
                {circulars.map((c, i) => (
                  <motion.tr key={c.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                    className="border-b border-[var(--color-dark-border)] hover:bg-white/5 cursor-pointer">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-gray-500 flex-shrink-0" />
                        <span className="text-sm font-medium text-white">{c.title}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-400 hidden md:table-cell">{c.date}</td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="h-1.5 w-16 rounded-full bg-white/10 overflow-hidden">
                          <div className={cn("h-full rounded-full",
                            c.readRate >= 80 ? "bg-emerald-500" : c.readRate >= 60 ? "bg-amber-500" : "bg-rose-500"
                          )} style={{ width: `${c.readRate}%` }} />
                        </div>
                        <span className="text-xs font-medium text-gray-400">{c.readRate}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-right text-gray-400 hidden lg:table-cell">{c.ack.toLocaleString()}</td>
                    <td className="px-5 py-3.5 text-center">
                      <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold",
                        c.priority === "high" ? "bg-rose-500/20 text-rose-400" :
                        c.priority === "medium" ? "bg-amber-500/20 text-amber-400" : "bg-blue-500/20 text-blue-400"
                      )}>{c.priority.toUpperCase()}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      ) : (
        <div className="space-y-3">
          {broadcasts.map((b, i) => (
            <motion.div key={b.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="bg-[var(--color-dark-card)] border border-[var(--color-dark-border)] rounded-2xl p-5 hover:bg-white/5 transition-colors cursor-pointer">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary-500)]/20 flex-shrink-0">
                    <Send className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{b.title}</p>
                    <p className="text-xs text-gray-500 mt-1">To: {b.recipients}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-xs text-gray-500">{b.time}</span>
                  <div className="flex items-center justify-end gap-1 mt-1">
                    {b.status === "read" ? <CheckCheck className="h-3.5 w-3.5 text-blue-400" /> :
                     b.status === "delivered" ? <CheckCheck className="h-3.5 w-3.5 text-gray-500" /> :
                     <Check className="h-3.5 w-3.5 text-gray-500" />}
                    <span className="text-xs text-gray-500 capitalize">{b.status}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
