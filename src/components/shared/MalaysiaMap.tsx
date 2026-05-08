import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface StateData {
  state: string;
  schools: number;
  students: number;
  attendance: number;
  performance: number;
}

interface MalaysiaMapProps {
  stateData: StateData[];
  metric?: "attendance" | "performance";
}

const getColor = (value: number, metric: "attendance" | "performance") => {
  if (metric === "attendance") {
    if (value >= 95) return "#22c55e"; // Excellent - green
    if (value >= 93) return "#84cc16"; // Good - lime
    if (value >= 90) return "#eab308"; // Moderate - yellow
    if (value >= 87) return "#f97316"; // Needs attention - orange
    return "#ef4444"; // Critical - red
  } else {
    if (value >= 90) return "#22c55e";
    if (value >= 85) return "#84cc16";
    if (value >= 80) return "#eab308";
    if (value >= 75) return "#f97316";
    return "#ef4444";
  }
};

const getLabel = (value: number, metric: "attendance" | "performance") => {
  const thresholds = metric === "attendance"
    ? [95, 93, 90, 87]
    : [90, 85, 80, 75];
  if (value >= thresholds[0]) return "Excellent";
  if (value >= thresholds[1]) return "Good";
  if (value >= thresholds[2]) return "Moderate";
  if (value >= thresholds[3]) return "Needs Attention";
  return "Critical";
};

export function MalaysiaMap({ stateData, metric = "attendance" }: MalaysiaMapProps) {
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; data: StateData } | null>(null);

  const stateMap = Object.fromEntries(stateData.map(s => [s.state, s]));

  const getStateValue = (stateName: string) => {
    const data = stateMap[stateName];
    if (!data) return 80;
    return metric === "attendance" ? data.attendance : data.performance;
  };

  const getStateColor = (stateName: string) => {
    const value = getStateValue(stateName);
    return getColor(value, metric);
  };

  const handleMouseEnter = (stateName: string, e: React.MouseEvent) => {
    setHoveredState(stateName);
    const data = stateMap[stateName];
    if (data) {
      const rect = (e.currentTarget as SVGElement).getBoundingClientRect();
      const containerRect = (e.currentTarget as SVGElement).closest("svg")?.getBoundingClientRect();
      if (containerRect) {
        setTooltip({
          x: rect.left - containerRect.left + rect.width / 2,
          y: rect.top - containerRect.top,
          data,
        });
      }
    }
  };

  const handleMouseLeave = () => {
    setHoveredState(null);
    setTooltip(null);
  };

  // Simplified but accurate Malaysia state SVG paths
  return (
    <div className="relative w-full h-full">
      <svg
        viewBox="0 0 600 340"
        className="w-full h-full"
        style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.3))" }}
      >
        {/* Peninsular Malaysia */}
        {/* Perlis */}
        <path
          d="M 165 42 L 178 35 L 188 42 L 182 55 L 168 52 Z"
          fill={getStateColor("Perlis")}
          stroke="#1a1a2e"
          strokeWidth="0.8"
          opacity={hoveredState === "Perlis" ? 1 : 0.85}
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={(e) => handleMouseEnter("Perlis", e)}
          onMouseLeave={handleMouseLeave}
          style={{ transform: hoveredState === "Perlis" ? "scale(1.03)" : "scale(1)", transformOrigin: "175px 45px" }}
        />
        {/* Kedah */}
        <path
          d="M 168 52 L 188 42 L 210 38 L 225 45 L 222 68 L 208 80 L 192 85 L 175 78 L 165 65 Z"
          fill={getStateColor("Kedah")}
          stroke="#1a1a2e"
          strokeWidth="0.8"
          opacity={hoveredState === "Kedah" ? 1 : 0.85}
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={(e) => handleMouseEnter("Kedah", e)}
          onMouseLeave={handleMouseLeave}
          style={{ transform: hoveredState === "Kedah" ? "scale(1.03)" : "scale(1)", transformOrigin: "195px 62px" }}
        />
        {/* Pulau Pinang */}
        <path
          d="M 162 70 L 172 65 L 178 72 L 170 80 Z"
          fill={getStateColor("P. Pinang")}
          stroke="#1a1a2e"
          strokeWidth="0.8"
          opacity={hoveredState === "P. Pinang" ? 1 : 0.85}
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={(e) => handleMouseEnter("P. Pinang", e)}
          onMouseLeave={handleMouseLeave}
        />
        {/* Perak */}
        <path
          d="M 175 78 L 192 85 L 208 80 L 222 68 L 235 75 L 242 95 L 238 118 L 228 135 L 215 145 L 200 148 L 185 140 L 172 125 L 168 108 L 172 90 Z"
          fill={getStateColor("Perak")}
          stroke="#1a1a2e"
          strokeWidth="0.8"
          opacity={hoveredState === "Perak" ? 1 : 0.85}
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={(e) => handleMouseEnter("Perak", e)}
          onMouseLeave={handleMouseLeave}
          style={{ transform: hoveredState === "Perak" ? "scale(1.02)" : "scale(1)", transformOrigin: "205px 113px" }}
        />
        {/* Kelantan */}
        <path
          d="M 290 45 L 320 38 L 348 48 L 355 70 L 345 95 L 325 108 L 305 110 L 285 98 L 278 78 Z"
          fill={getStateColor("Kelantan")}
          stroke="#1a1a2e"
          strokeWidth="0.8"
          opacity={hoveredState === "Kelantan" ? 1 : 0.85}
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={(e) => handleMouseEnter("Kelantan", e)}
          onMouseLeave={handleMouseLeave}
          style={{ transform: hoveredState === "Kelantan" ? "scale(1.02)" : "scale(1)", transformOrigin: "317px 73px" }}
        />
        {/* Terengganu */}
        <path
          d="M 325 108 L 345 95 L 362 105 L 372 130 L 368 158 L 350 172 L 330 168 L 315 152 L 305 130 L 305 110 Z"
          fill={getStateColor("Terengganu")}
          stroke="#1a1a2e"
          strokeWidth="0.8"
          opacity={hoveredState === "Terengganu" ? 1 : 0.85}
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={(e) => handleMouseEnter("Terengganu", e)}
          onMouseLeave={handleMouseLeave}
          style={{ transform: hoveredState === "Terengganu" ? "scale(1.02)" : "scale(1)", transformOrigin: "338px 138px" }}
        />
        {/* Pahang */}
        <path
          d="M 238 118 L 242 95 L 278 78 L 285 98 L 305 110 L 305 130 L 315 152 L 308 175 L 290 185 L 268 182 L 248 170 L 235 155 L 228 135 Z"
          fill={getStateColor("Pahang")}
          stroke="#1a1a2e"
          strokeWidth="0.8"
          opacity={hoveredState === "Pahang" ? 1 : 0.85}
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={(e) => handleMouseEnter("Pahang", e)}
          onMouseLeave={handleMouseLeave}
          style={{ transform: hoveredState === "Pahang" ? "scale(1.02)" : "scale(1)", transformOrigin: "275px 140px" }}
        />
        {/* Selangor */}
        <path
          d="M 200 148 L 215 145 L 228 135 L 235 155 L 228 172 L 215 180 L 202 175 L 195 162 Z"
          fill={getStateColor("Selangor")}
          stroke="#1a1a2e"
          strokeWidth="0.8"
          opacity={hoveredState === "Selangor" ? 1 : 0.85}
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={(e) => handleMouseEnter("Selangor", e)}
          onMouseLeave={handleMouseLeave}
          style={{ transform: hoveredState === "Selangor" ? "scale(1.02)" : "scale(1)", transformOrigin: "215px 162px" }}
        />
        {/* WP KL */}
        <circle
          cx="218"
          cy="165"
          r="7"
          fill={getStateColor("WP KL")}
          stroke="#1a1a2e"
          strokeWidth="1"
          opacity={hoveredState === "WP KL" ? 1 : 0.9}
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={(e) => handleMouseEnter("WP KL", e)}
          onMouseLeave={handleMouseLeave}
          style={{ transform: hoveredState === "WP KL" ? "scale(1.4)" : "scale(1)", transformOrigin: "218px 165px" }}
        />
        {/* N. Sembilan */}
        <path
          d="M 202 175 L 215 180 L 228 172 L 238 182 L 235 200 L 222 210 L 208 205 L 198 192 Z"
          fill={getStateColor("N. Sembilan")}
          stroke="#1a1a2e"
          strokeWidth="0.8"
          opacity={hoveredState === "N. Sembilan" ? 1 : 0.85}
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={(e) => handleMouseEnter("N. Sembilan", e)}
          onMouseLeave={handleMouseLeave}
          style={{ transform: hoveredState === "N. Sembilan" ? "scale(1.02)" : "scale(1)", transformOrigin: "218px 193px" }}
        />
        {/* Melaka */}
        <path
          d="M 208 205 L 222 210 L 225 222 L 212 228 L 202 218 Z"
          fill={getStateColor("Melaka")}
          stroke="#1a1a2e"
          strokeWidth="0.8"
          opacity={hoveredState === "Melaka" ? 1 : 0.85}
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={(e) => handleMouseEnter("Melaka", e)}
          onMouseLeave={handleMouseLeave}
        />
        {/* Johor */}
        <path
          d="M 222 210 L 235 200 L 248 170 L 268 182 L 290 185 L 308 175 L 312 195 L 302 218 L 285 235 L 265 248 L 242 250 L 222 242 L 208 230 L 210 218 L 225 222 Z"
          fill={getStateColor("Johor")}
          stroke="#1a1a2e"
          strokeWidth="0.8"
          opacity={hoveredState === "Johor" ? 1 : 0.85}
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={(e) => handleMouseEnter("Johor", e)}
          onMouseLeave={handleMouseLeave}
          style={{ transform: hoveredState === "Johor" ? "scale(1.02)" : "scale(1)", transformOrigin: "260px 210px" }}
        />

        {/* East Malaysia - Sarawak */}
        <path
          d="M 390 130 L 420 112 L 455 108 L 490 115 L 520 125 L 540 138 L 548 158 L 540 178 L 520 188 L 498 195 L 475 200 L 452 198 L 430 190 L 410 178 L 395 162 L 388 148 Z"
          fill={getStateColor("Sarawak")}
          stroke="#1a1a2e"
          strokeWidth="0.8"
          opacity={hoveredState === "Sarawak" ? 1 : 0.85}
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={(e) => handleMouseEnter("Sarawak", e)}
          onMouseLeave={handleMouseLeave}
          style={{ transform: hoveredState === "Sarawak" ? "scale(1.01)" : "scale(1)", transformOrigin: "468px 155px" }}
        />

        {/* East Malaysia - Sabah */}
        <path
          d="M 490 115 L 520 100 L 548 88 L 575 92 L 590 108 L 585 130 L 572 148 L 555 158 L 540 158 L 540 138 L 520 125 Z"
          fill={getStateColor("Sabah")}
          stroke="#1a1a2e"
          strokeWidth="0.8"
          opacity={hoveredState === "Sabah" ? 1 : 0.85}
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={(e) => handleMouseEnter("Sabah", e)}
          onMouseLeave={handleMouseLeave}
          style={{ transform: hoveredState === "Sabah" ? "scale(1.01)" : "scale(1)", transformOrigin: "540px 123px" }}
        />

        {/* State Labels */}
        <text x="174" y="47" fontSize="5" fill="white" textAnchor="middle" fontWeight="600" style={{ pointerEvents: "none" }}>Perlis</text>
        <text x="196" y="63" fontSize="5.5" fill="white" textAnchor="middle" fontWeight="600" style={{ pointerEvents: "none" }}>Kedah</text>
        <text x="165" y="74" fontSize="4" fill="white" textAnchor="middle" fontWeight="600" style={{ pointerEvents: "none" }}>PP</text>
        <text x="203" y="115" fontSize="6" fill="white" textAnchor="middle" fontWeight="600" style={{ pointerEvents: "none" }}>Perak</text>
        <text x="315" y="73" fontSize="5.5" fill="white" textAnchor="middle" fontWeight="600" style={{ pointerEvents: "none" }}>Kelantan</text>
        <text x="340" y="138" fontSize="5.5" fill="white" textAnchor="middle" fontWeight="600" style={{ pointerEvents: "none" }}>Terengganu</text>
        <text x="272" y="140" fontSize="6" fill="white" textAnchor="middle" fontWeight="600" style={{ pointerEvents: "none" }}>Pahang</text>
        <text x="215" y="162" fontSize="5" fill="white" textAnchor="middle" fontWeight="600" style={{ pointerEvents: "none" }}>Sel.</text>
        <text x="218" y="168" fontSize="4" fill="white" textAnchor="middle" fontWeight="700" style={{ pointerEvents: "none" }}>KL</text>
        <text x="217" y="194" fontSize="4.5" fill="white" textAnchor="middle" fontWeight="600" style={{ pointerEvents: "none" }}>N9</text>
        <text x="213" y="218" fontSize="4.5" fill="white" textAnchor="middle" fontWeight="600" style={{ pointerEvents: "none" }}>Melaka</text>
        <text x="262" y="215" fontSize="6" fill="white" textAnchor="middle" fontWeight="600" style={{ pointerEvents: "none" }}>Johor</text>
        <text x="468" y="162" fontSize="7" fill="white" textAnchor="middle" fontWeight="600" style={{ pointerEvents: "none" }}>Sarawak</text>
        <text x="540" y="125" fontSize="6.5" fill="white" textAnchor="middle" fontWeight="600" style={{ pointerEvents: "none" }}>Sabah</text>

        {/* Sea label */}
        <text x="390" y="280" fontSize="8" fill="rgba(100,140,200,0.5)" textAnchor="middle" fontStyle="italic">South China Sea</text>
      </svg>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="absolute z-50 pointer-events-none bg-[#1e293b] border border-white/10 rounded-lg p-2.5 shadow-xl text-xs"
          style={{
            left: Math.min(tooltip.x, 240),
            top: Math.max(tooltip.y - 90, 4),
            minWidth: 160,
          }}
        >
          <p className="font-bold text-white mb-1.5 text-[11px] border-b border-white/10 pb-1.5">
            {tooltip.data.state}
          </p>
          <div className="space-y-1">
            <div className="flex justify-between gap-4">
              <span className="text-slate-400">Schools</span>
              <span className="text-white font-medium">{tooltip.data.schools.toLocaleString()}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-400">Students</span>
              <span className="text-white font-medium">{(tooltip.data.students / 1000).toFixed(0)}K</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-400">Attendance</span>
              <span className="text-white font-medium">{tooltip.data.attendance}%</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-400">Performance</span>
              <span className="text-white font-medium">{tooltip.data.performance}%</span>
            </div>
          </div>
          <div
            className="mt-1.5 pt-1.5 border-t border-white/10 text-[10px] font-semibold"
            style={{ color: getColor(metric === "attendance" ? tooltip.data.attendance : tooltip.data.performance, metric) }}
          >
            {getLabel(metric === "attendance" ? tooltip.data.attendance : tooltip.data.performance, metric)}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-0 left-0 flex flex-col gap-1">
        {[
          { label: "Excellent", color: "#22c55e" },
          { label: "Good", color: "#84cc16" },
          { label: "Moderate", color: "#eab308" },
          { label: "Needs Attention", color: "#f97316" },
          { label: "Critical", color: "#ef4444" },
        ].map(({ label, color }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: color }} />
            <span className="text-[9px] text-slate-400">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
