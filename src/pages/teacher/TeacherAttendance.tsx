import React, { useState } from "react";
import { motion } from "framer-motion";
import { teacherStudents } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, Check, X, Clock, Save, Search, Filter } from "lucide-react";

type Status = "present" | "absent" | "late";

export default function TeacherAttendance() {
  const [students, setStudents] = useState(teacherStudents.map((s) => ({ ...s })));
  const [saved, setSaved] = useState(false);

  const toggleStatus = (id: number, status: Status) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    setSaved(false);
  };

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const counts = {
    present: students.filter((s) => s.status === "present").length,
    absent: students.filter((s) => s.status === "absent").length,
    late: students.filter((s) => s.status === "late").length,
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-lg font-semibold">Attendance Management</h2>
          <p className="text-sm text-muted-foreground">4 Bestari — Bahasa Melayu</p>
        </div>
        <Button
          onClick={handleSave}
          className={cn(saved ? "bg-[#30D158] hover:bg-[#30D158]/90 text-white" : "bg-gradient-to-b from-[#0A84FF] to-[#007AFF] text-white hover:from-[#1A8FFF] hover:to-[#0A84FF]")}
        >
          {saved ? <><Check className="size-4" /> Saved!</> : <><Save className="size-4" /> Quick Save</>}
        </Button>
      </div>

      {/* Summary Pills */}
      <div className="flex gap-2">
        <Badge variant="secondary" className="bg-[#30D158]/10 text-[#1e7e34] gap-1"><Check className="size-3" /> {counts.present} Present</Badge>
        <Badge variant="secondary" className="bg-[#FF3B30]/10 text-[#D92D20] gap-1"><X className="size-3" /> {counts.absent} Absent</Badge>
        <Badge variant="secondary" className="bg-[#FF9F0A]/10 text-[#e68a00] gap-1"><Clock className="size-3" /> {counts.late} Late</Badge>
      </div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Student</TableHead>
                  <TableHead className="text-xs hidden md:table-cell">Attendance %</TableHead>
                  <TableHead className="text-xs hidden lg:table-cell">GPA</TableHead>
                  <TableHead className="text-xs text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((s, i) => (
                  <TableRow key={s.id}>
                    <TableCell className="py-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="flex size-7 items-center justify-center rounded-md bg-[#007AFF]/10 text-[10px] font-bold text-[#007AFF]">
                          {s.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{s.name}</p>
                          <p className="text-xs text-muted-foreground">{s.class}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-2.5 hidden md:table-cell">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 rounded-full bg-muted overflow-hidden">
                          <div className={cn("h-full rounded-full", s.attendance >= 90 ? "bg-[#30D158]" : s.attendance >= 80 ? "bg-[#FF9F0A]" : "bg-[#FF3B30]")}
                            style={{ width: `${s.attendance}%` }} />
                        </div>
                        <span className="text-xs text-muted-foreground">{s.attendance}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="py-2.5 text-sm text-muted-foreground hidden lg:table-cell">{s.gpa.toFixed(2)}</TableCell>
                    <TableCell className="py-2.5">
                      <div className="flex items-center justify-center gap-1">
                        {(["present", "absent", "late"] as Status[]).map((status) => {
                          const isActive = s.status === status;
                          return (
                            <button key={status} onClick={() => toggleStatus(s.id, status)}
                              className={cn("px-2.5 py-1 rounded-md text-xs font-semibold transition-all",
                                isActive
                                  ? status === "present" ? "bg-[#30D158] text-white"
                                  : status === "absent" ? "bg-[#FF3B30] text-white"
                                  : "bg-[#FF9F0A] text-white"
                                  : "bg-muted text-muted-foreground hover:bg-accent"
                              )}
                              aria-label={`Mark ${s.name} as ${status}`}>
                              {status === "present" ? "P" : status === "absent" ? "A" : "L"}
                            </button>
                          );
                        })}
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
