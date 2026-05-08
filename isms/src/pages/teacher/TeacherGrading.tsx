import React, { useState } from "react";
import { motion } from "framer-motion";
import { gradeDistribution } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Star, Upload, BarChart3 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from "recharts";

const rubricCriteria = [
  { name: "Content & Ideas", maxScore: 30, description: "Depth of analysis and originality" },
  { name: "Language & Grammar", maxScore: 25, description: "Accuracy and fluency" },
  { name: "Organization", maxScore: 20, description: "Structure and coherence" },
  { name: "Vocabulary", maxScore: 15, description: "Range and appropriateness" },
  { name: "Presentation", maxScore: 10, description: "Neatness and formatting" },
];

const barColors = ["#007AFF", "#30D158", "#FF9F0A", "#BF5AF2", "#FF3B30", "#5AC8FA", "#FF2D55", "#64D2FF", "#FF6961"];

export default function TeacherGrading() {
  const [activeTab, setActiveTab] = useState("SBA");
  const [scores, setScores] = useState<Record<string, number>>(
    Object.fromEntries(rubricCriteria.map((c) => [c.name, 0]))
  );

  const total = Object.values(scores).reduce((a, b) => a + b, 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Grading & Assessment</h2>
        <p className="text-sm text-muted-foreground">SBA, CA & PAJSK rubrics</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="SBA">SBA</TabsTrigger>
          <TabsTrigger value="CA">CA</TabsTrigger>
          <TabsTrigger value="PAJSK">PAJSK</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Rubric Grading */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Star className="size-4 text-[#FF9F0A]" /> Rubric Assessment — {activeTab}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              {rubricCriteria.map((c) => (
                <div key={c.name}>
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <p className="text-sm font-medium">{c.name}</p>
                      <p className="text-xs text-muted-foreground">{c.description}</p>
                    </div>
                    <span className="text-sm font-semibold text-[#007AFF]">{scores[c.name]}/{c.maxScore}</span>
                  </div>
                  <input type="range" min="0" max={c.maxScore} value={scores[c.name]}
                    onChange={(e) => setScores({ ...scores, [c.name]: Number(e.target.value) })}
                    className="w-full h-1.5 rounded-full bg-muted appearance-none cursor-pointer accent-[#007AFF]"
                    aria-label={`${c.name} score`} />
                </div>
              ))}
              <div className="p-3 rounded-lg bg-[#007AFF]/[0.06] border border-[#007AFF]/[0.1]">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#007AFF]">Total Score</span>
                  <span className="text-xl font-bold text-[#007AFF]">{total}/100</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Grade Distribution Chart */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <BarChart3 className="size-4 text-[#007AFF]" /> Grade Distribution
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={gradeDistribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="grade" tick={{ fontSize: 11, fill: "#86868b" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#86868b" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 }} />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                      {gradeDistribution.map((_, i) => (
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

      {/* CSV Upload */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Upload className="size-4 text-[#007AFF]" /> Bulk Grade Upload
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-border py-10 cursor-pointer hover:border-[#007AFF]/40 hover:bg-[#007AFF]/[0.02] transition-all">
              <div className="text-center">
                <Upload className="size-8 text-muted-foreground/40 mx-auto mb-2" />
                <p className="text-sm font-medium text-muted-foreground">Upload CSV or Excel file</p>
                <p className="text-xs text-muted-foreground/60 mt-1">Download template first, then upload completed grades</p>
                <Button variant="link" size="sm" className="mt-2 text-[#007AFF]">Download Template</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
