import React from "react";
import { motion } from "framer-motion";
import { budgetData } from "@/data/mockData";
import { cn, formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { DollarSign, TrendingUp, PieChart as PieIcon } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

const pieColors = ["#007AFF", "#30D158", "#FF9F0A", "#BF5AF2", "#FF3B30", "#5AC8FA"];
const totalAllocated = budgetData.reduce((s, b) => s + b.allocated, 0);
const totalSpent = budgetData.reduce((s, b) => s + b.spent, 0);

export default function MinisterFinancial() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-white">Financial Dashboard</h2>
        <p className="text-sm text-gray-500">Budget allocation and spending analysis — FY 2024</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 p-4 text-white">
          <DollarSign className="size-4 text-blue-200 mb-1.5" />
          <p className="text-xs text-blue-200">Total Allocated</p>
          <p className="text-xl font-bold">{formatCurrency(totalAllocated)}M</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 p-4 text-white">
          <TrendingUp className="size-4 text-emerald-200 mb-1.5" />
          <p className="text-xs text-emerald-200">Total Spent</p>
          <p className="text-xl font-bold">{formatCurrency(totalSpent)}M</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="rounded-xl bg-gradient-to-br from-amber-600 to-amber-800 p-4 text-white">
          <PieIcon className="size-4 text-amber-200 mb-1.5" />
          <p className="text-xs text-amber-200">Utilization</p>
          <p className="text-xl font-bold">{((totalSpent / totalAllocated) * 100).toFixed(1)}%</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Donut Chart */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card className="bg-[var(--color-dark-card)] border-white/[0.06]">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-white">Budget Allocation</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={budgetData} dataKey="allocated" nameKey="category" cx="50%" cy="50%"
                      innerRadius={55} outerRadius={90} paddingAngle={3} strokeWidth={0}>
                      {budgetData.map((_, i) => (
                        <Cell key={i} fill={pieColors[i % pieColors.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, color: "#e2e8f0", fontSize: 12 }}
                      formatter={(value: number) => [`RM ${value}M`, ""]} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-1.5 mt-2">
                {budgetData.map((b, i) => (
                  <div key={b.category} className="flex items-center gap-1.5 text-xs text-gray-400">
                    <span className="size-2.5 rounded-sm flex-shrink-0" style={{ background: pieColors[i % pieColors.length] }} />
                    <span className="truncate">{b.category}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Spending Comparison */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="bg-[var(--color-dark-card)] border-white/[0.06]">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-white">Allocated vs Spent</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={budgetData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
                    <YAxis dataKey="category" type="category" width={80} tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, color: "#e2e8f0", fontSize: 12 }} />
                    <Bar dataKey="allocated" fill="#007AFF" radius={[0, 4, 4, 0]} name="Allocated (RM M)" />
                    <Bar dataKey="spent" fill="#30D158" radius={[0, 4, 4, 0]} name="Spent (RM M)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Detail Table */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <Card className="bg-[var(--color-dark-card)] border-white/[0.06] overflow-hidden">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-white">Allocation Tracking</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 px-0">
            <Table>
              <TableHeader>
                <TableRow className="border-white/[0.06] hover:bg-transparent">
                  <TableHead className="text-gray-500 text-xs">Category</TableHead>
                  <TableHead className="text-gray-500 text-xs text-right">Allocated</TableHead>
                  <TableHead className="text-gray-500 text-xs text-right">Spent</TableHead>
                  <TableHead className="text-gray-500 text-xs text-right">Utilization</TableHead>
                  <TableHead className="text-gray-500 text-xs">Progress</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {budgetData.map((b) => (
                  <TableRow key={b.category} className="border-white/[0.04] hover:bg-white/[0.03]">
                    <TableCell className="text-sm font-medium text-white py-2.5">{b.category}</TableCell>
                    <TableCell className="text-sm text-right text-gray-400 py-2.5">{formatCurrency(b.allocated)}M</TableCell>
                    <TableCell className="text-sm text-right text-gray-400 py-2.5">{formatCurrency(b.spent)}M</TableCell>
                    <TableCell className="text-sm text-right py-2.5">
                      <span className={cn("font-medium", b.percentage >= 90 ? "text-[#30D158]" : b.percentage >= 80 ? "text-[#FF9F0A]" : "text-[#007AFF]")}>
                        {b.percentage}%
                      </span>
                    </TableCell>
                    <TableCell className="py-2.5">
                      <div className="h-1.5 w-20 rounded-full bg-white/[0.06] overflow-hidden">
                        <div className={cn("h-full rounded-full", b.percentage >= 90 ? "bg-[#30D158]" : b.percentage >= 80 ? "bg-[#FF9F0A]" : "bg-[#007AFF]")}
                          style={{ width: `${b.percentage}%` }} />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
