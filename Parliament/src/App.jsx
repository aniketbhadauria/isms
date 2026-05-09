import {
  BarChart,
  Bar,
  Line,
  PieChart,
  Pie,
  ComposedChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from "recharts";
import {
  LayoutDashboard,
  UsersRound,
  PieChart as PieChartIcon,
  TrendingUp,
  Mailbox,
  Building2,
  Handshake,
  Settings,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// ─── COLOUR TOKENS ───────────────────────────────────────────────────────────
const C = {
  bg: "#060d18",
  panel: "#0b1628",
  border: "rgba(99,179,237,0.13)",
  gold: "#f6c90e",
  blue: "#3b9eff",
  teal: "#00d4aa",
  red: "#ff5c6b",
  purple: "#9f7aea",
  orange: "#ff9f43",
  green: "#26de81",
  dim: "#4a6280",
  text: "#d1e8ff",
  sub: "#7a9bbf",
};

/** Light-area shell (financial reference pattern: soft cards + gray canvas) */
const L = {
  canvas: "#eceff4",
  card: "#ffffff",
  border: "rgba(15, 23, 42, 0.08)",
  text: "#0f172a",
  sub: "#64748b",
  shadow: "0 1px 2px rgba(15, 23, 42, 0.06), 0 12px 40px rgba(15, 23, 42, 0.08)",
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const VOTER_STATS = {
  total: 87_412,
  registered: 79_204,
  unregistered: 8_208,
  turnout2023: 83.7,
  turnout2020: 76.2,
  female: 51.3,
  male: 48.7,
};

const DEMO_ETHNICITY = [
  { name: "Melayu/Bumiputera", value: 68.4, color: C.teal },
  { name: "Cina", value: 23.1, color: C.gold },
  { name: "India", value: 7.8, color: C.orange },
  { name: "Lain-lain", value: 0.7, color: C.purple },
];

const DEMO_AGE = [
  { band: "18–20", voters: 4_210, pct: 5.3, firstTime: true },
  { band: "21–29", voters: 11_840, pct: 14.9, firstTime: false },
  { band: "30–39", voters: 18_920, pct: 23.9, firstTime: false },
  { band: "40–49", voters: 17_330, pct: 21.9, firstTime: false },
  { band: "50–59", voters: 14_760, pct: 18.6, firstTime: false },
  { band: "60+", voters: 12_144, pct: 15.3, firstTime: false },
];

const SUPPORT_TREND = [
  { year: "PRU13 '13", pkr: 58.2, bn: 38.4, lain: 3.4 },
  { year: "PRU14 '18", pkr: 71.6, bn: 25.0, lain: 3.4 },
  { year: "PRU15 '22", pkr: 66.8, bn: 28.1, lain: 5.1 },
  { year: "PRK '23", pkr: 74.2, bn: 22.6, lain: 3.2 },
];

const ADUAN_DATA = [
  { bulan: "Jan", diterima: 142, selesai: 128, tertunggak: 14 },
  { bulan: "Feb", diterima: 118, selesai: 115, tertunggak: 3 },
  { bulan: "Mar", diterima: 167, selesai: 140, tertunggak: 27 },
  { bulan: "Apr", diterima: 203, selesai: 182, tertunggak: 21 },
  { bulan: "Mei", diterima: 189, selesai: 173, tertunggak: 16 },
  { bulan: "Jun", diterima: 224, selesai: 198, tertunggak: 26 },
];

const ADUAN_CATEGORIES = [
  { cat: "Infrastruktur", count: 312, pct: 28, icon: "🛣️", color: C.red },
  { cat: "Kebersihan/Sampah", count: 247, pct: 22, icon: "🗑️", color: C.orange },
  { cat: "Bantuan Kewangan", count: 198, pct: 18, icon: "💰", color: C.gold },
  { cat: "Perumahan", count: 156, pct: 14, icon: "🏠", color: C.teal },
  { cat: "Pendidikan", count: 112, pct: 10, icon: "📚", color: C.blue },
  { cat: "Lain-lain", count: 89, pct: 8, icon: "📋", color: C.purple },
];

const PUSAT_KHIDMAT = [
  { name: "PKR Permatang Pauh Utara", aduan: 312, program: 18, petugas: 8, rating: 4.6 },
  { name: "PKR Seberang Jaya", aduan: 287, program: 14, petugas: 6, rating: 4.3 },
  { name: "PKR Kubang Semang", aduan: 198, program: 11, petugas: 5, rating: 4.8 },
  { name: "PKR Penanti", aduan: 163, program: 9, petugas: 4, rating: 4.1 },
];

const PROGRAM_KOMUNITI = [
  { program: "Klinik Kesihatan Rakyat", bulan: "Jan–Jun", peserta: 1_840, status: "Aktif", cat: "Kesihatan" },
  { program: "Dialog Bersama MP", bulan: "Bulanan", peserta: 420, status: "Aktif", cat: "Engagement" },
  { program: "Skim Biasiswa Kawasan", bulan: "2024", peserta: 312, status: "Aktif", cat: "Pendidikan" },
  { program: "Kursus Keusahawanan B40", bulan: "Suku", peserta: 280, status: "Aktif", cat: "Ekonomi" },
  { program: "Gotong-Royong Komuniti", bulan: "Bulanan", peserta: 650, status: "Aktif", cat: "Komuniti" },
  { program: "Tabung Bantuan Segera", bulan: "Sepanjang masa", peserta: 2_100, status: "Aktif", cat: "Kebajikan" },
];

// ─── CHART TOKENS ───────────────────────────────────────────────────────────────
const G = {
  axis: "#64748b",
  grid: "#e2e8f0",
};

/** Poppins for interface copy; Roboto + tabular for figures */
const T = {
  body: { fontFamily: "var(--font-text)" },
  num: { fontFamily: "var(--font-num)", fontVariantNumeric: "tabular-nums" },
};

const axisTick = { fill: G.axis, fontSize: 10, fontFamily: "var(--font-text)" };
const axisTick9 = { ...axisTick, fontSize: 9 };

const easeOut = [0.22, 1, 0.36, 1];

/** Bento cell: staggered entrance + light hover zoom */
function BentoMotionBlock({ children, style, delay = 0, className }) {
  return (
    <motion.div
      data-bento-item
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay, ease: easeOut }}
      whileHover={{ scale: 1.02 }}
      className={className}
      style={{ transformOrigin: "center center", minHeight: 0, ...style }}
    >
      {children}
    </motion.div>
  );
}

function MotionShell({ children, delay = 0, className, style }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay, ease: easeOut }}
      whileHover={{ scale: 1.02 }}
      style={{ transformOrigin: "center center", ...style }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Hero KPI glass tile */
function HeroStatCardMotion({ delay, icon, label, value, delta }) {
  const valStr = typeof value === "number" ? value.toLocaleString("ms-MY") : value;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: easeOut }}
      whileHover={{ scale: 1.02, y: -3 }}
      style={{ transformOrigin: "center center" }}
    >
      <Card
        style={T.body}
        className="gap-3 rounded-[18px] border border-white/60 bg-white/40 py-4 text-[#0f172a] shadow-[0_8px_32px_-10px_rgb(15_23_42/0.35)] backdrop-blur-md"
      >
        <CardHeader className="flex flex-row items-start justify-between space-y-0 px-5 pb-0 pt-0">
          <CardTitle className="max-w-[80%] text-[10px] font-bold uppercase leading-snug tracking-widest text-slate-600">
            {label}
          </CardTitle>
          {icon && <span className="text-lg opacity-90">{icon}</span>}
        </CardHeader>
        <CardContent className="space-y-1 px-5 pb-1 pt-0">
          <p className={cn("text-[26px] font-black tracking-tight")} style={T.num}>
            {valStr}
          </p>
          {delta !== undefined && (
            <p className="text-[11px] font-semibold" style={{ ...(delta >= 0 ? { color: "#16a34a" } : { color: "#dc2626" }), ...T.num }}>
              {delta >= 0 ? "↗" : "↘"} {Math.abs(delta)}%
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── MINI COMPONENTS ─────────────────────────────────────────────────────────

const SectionTitle = ({ icon, title, sub, color = C.blue }) => (
  <div style={{ marginBottom: 16, ...T.body }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
      <span style={{ fontSize: 16 }}>{icon}</span>
      <span style={{ fontWeight: 700, color, fontSize: 15, letterSpacing: "0.03em", ...T.body }}>{title}</span>
    </div>
    {sub && <div style={{ fontSize: 11, color: L.sub, paddingLeft: 24 }}>{sub}</div>}
  </div>
);

const Pill = ({ label, color }) => (
  <span
    style={{
      background: color + "18",
      border: `1px solid ${color}40`,
      borderRadius: 20,
      padding: "2px 9px",
      fontSize: 10,
      color,
      letterSpacing: "0.06em",
      ...T.body,
      fontWeight: 600,
    }}
  >
    {label}
  </span>
);

const ProgressBar = ({ value, max, color }) => (
  <div style={{ background: "rgba(15,23,42,0.07)", borderRadius: 6, height: 6, overflow: "hidden" }}>
    <div style={{ width: `${(value / max) * 100}%`, height: "100%", background: color, borderRadius: 6, transition: "width 0.6s ease" }} />
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: L.card,
        border: `1px solid ${L.border}`,
        borderRadius: 10,
        padding: "10px 14px",
        fontSize: 12,
        boxShadow: L.shadow,
        ...T.body,
      }}
    >
      <div style={{ color: "#0f172a", fontWeight: 700, marginBottom: 6 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color ?? L.text, marginBottom: 2, ...T.body }}>
          {p.name}:{" "}
          <strong style={T.num}>{p.value}</strong>
        </div>
      ))}
    </div>
  );
};

function BrandTile({ initials, hue }) {
  return (
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: 14,
        background: `linear-gradient(135deg, ${hue}, ${hue}cc)`,
        color: "#fff",
        fontWeight: 800,
        fontSize: 14,
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
        ...T.num,
      }}
    >
      {initials}
    </div>
  );
}

const ACCOUNT_HUES = ["#ea580c", "#2563eb", "#171717", "#7c3aed"];

function Sidebar() {
  const items = [
    { Icon: LayoutDashboard, label: "DASHBOARD" },
    { Icon: UsersRound, label: "PENGUNDI" },
    { Icon: PieChartIcon, label: "DEMOGRAFI" },
    { Icon: TrendingUp, label: "SOKONGAN" },
    { Icon: Mailbox, label: "ADUAN" },
    { Icon: Building2, label: "PUSAT" },
    { Icon: Handshake, label: "PROGRAM" },
  ];
  return (
    <aside
      style={{
        width: 228,
        flexShrink: 0,
        minHeight: "100vh",
        background: "#0a0a0a",
        color: "#e5e7eb",
        padding: "20px 0 24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        ...T.body,
      }}
    >
      <div>
        <div style={{ padding: "0 20px 28px", display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: "#fff",
              color: "#000",
              display: "grid",
              placeItems: "center",
              fontWeight: 800,
              fontSize: 18,
              ...T.num,
            }}
          >
            P
          </div>
          <span style={{ fontWeight: 700, letterSpacing: "0.08em", fontSize: 11, opacity: 0.9, ...T.body }}>
            PARLIAMENT
          </span>
        </div>
        <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {items.map(({ Icon, label }, idx) => {
            const active = idx === 0;
            return (
              <button
                key={label}
                type="button"
                style={{
                  border: "none",
                  cursor: "default",
                  padding: "10px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  color: active ? "#fff" : "rgba(255,255,255,0.5)",
                  background: active ? "rgba(255,255,255,0.04)" : "transparent",
                  boxShadow: active ? "inset 4px 0 0 #fff" : "inset 4px 0 0 transparent",
                  ...T.body,
                  letterSpacing: "0.06em",
                  fontSize: 10,
                  fontWeight: 600,
                  textAlign: "left",
                }}
              >
                <Icon size={18} strokeWidth={1.75} />
                {label}
              </button>
            );
          })}
        </nav>
      </div>
      <div style={{ padding: "0 20px" }}>
        <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg,#475569,#0f172a)", border: "2px solid rgba(255,255,255,0.12)" }} />
      </div>
    </aside>
  );
}

// ─── SECTION COMPONENTS ───────────────────────────────────────────────────────

function SecVoterChartsOnly() {
  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", ...T.body }}>
      <div style={{ flexShrink: 0 }}>
        <SectionTitle icon="🗳️" title="Statistik Pengundi Kawasan" sub="Data SPR terkini — Permatang Pauh (P044)" color={C.teal} />
      </div>
      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
        <Card style={T.body} className="flex h-full min-h-0 flex-col justify-between gap-2 rounded-2xl pb-4">
          <CardHeader className="space-y-0 px-4 pb-0 pt-4">
            <CardTitle className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">GENDER SPLIT</CardTitle>
          </CardHeader>
          <CardContent className="flex min-h-0 flex-1 flex-col justify-center space-y-0 px-4 pb-4 pt-2">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 12, color: C.blue }}>👨 Lelaki</span>
              <span style={{ fontSize: 12, color: C.blue, fontWeight: 700, ...T.num }}>{VOTER_STATS.male}%</span>
            </div>
            <ProgressBar value={VOTER_STATS.male} max={100} color={C.blue} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, marginBottom: 4 }}>
              <span style={{ fontSize: 12, color: C.purple }}>👩 Wanita</span>
              <span style={{ fontSize: 12, color: C.purple, fontWeight: 700, ...T.num }}>{VOTER_STATS.female}%</span>
            </div>
            <ProgressBar value={VOTER_STATS.female} max={100} color={C.purple} />
          </CardContent>
        </Card>
        <Card style={T.body} className="flex h-full min-h-0 flex-col gap-2 rounded-2xl pb-2">
          <CardHeader className="space-y-0 px-4 pb-0 pt-4">
            <CardTitle className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">KADAR KELUAR UNDI</CardTitle>
          </CardHeader>
          <CardContent className="flex min-h-[90px] flex-1 flex-col px-4 pb-3 pt-0">
            <div style={{ flex: 1, minHeight: 80 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[{ y: "PRU14", v: 76.2 }, { y: "PRU15", v: 83.7 }]} layout="vertical">
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis type="category" dataKey="y" tick={{ ...axisTick }} width={42} />
                  <Bar dataKey="v" fill={C.teal} radius={[0, 4, 4, 0]} label={{ position: "insideRight", fill: "#0f172a", fontSize: 11, ...T.num }} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function SecDemografi() {
  return (
    <div style={T.body}>
      <SectionTitle icon="🧬" title="Pecahan Demografi" sub="Komposisi etnik, umur & jantina pengundi" color={C.gold} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card className="gap-2 rounded-2xl">
          <CardHeader className="space-y-0 px-5 pb-1 pt-5">
            <CardTitle className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">KOMPOSISI ETNIK</CardTitle>
          </CardHeader>
          <CardContent className="px-5 pb-5 pt-2">
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <ResponsiveContainer width={110} height={110}>
                <PieChart>
                  <Pie data={DEMO_ETHNICITY} dataKey="value" cx="50%" cy="50%" innerRadius={28} outerRadius={46}>
                    {DEMO_ETHNICITY.map((e, i) => (
                      <Cell key={i} fill={e.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div style={{ flex: 1, minWidth: 0 }}>
                {DEMO_ETHNICITY.map((e) => (
                  <div key={e.name} style={{ marginBottom: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                      <span style={{ fontSize: 11, color: L.text }}>{e.name}</span>
                      <span style={{ fontSize: 11, color: e.color, fontWeight: 700, ...T.num }}>{e.value}%</span>
                    </div>
                    <ProgressBar value={e.value} max={100} color={e.color} />
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="gap-2 rounded-2xl">
          <CardHeader className="space-y-0 px-5 pb-1 pt-5">
            <CardTitle className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">TABURAN USIA PENGUNDI</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 pt-0">
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={DEMO_AGE} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <XAxis dataKey="band" tick={{ ...axisTick9 }} />
                <YAxis tick={{ ...axisTick9 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="voters" name="Pengundi" radius={[3, 3, 0, 0]}>
                  {DEMO_AGE.map((e, i) => (
                    <Cell key={i} fill={e.firstTime ? C.gold : C.blue} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div style={{ fontSize: 10, color: L.sub, marginTop: 8 }}>
              <span style={{ color: C.gold }}>■</span> Pengundi Pertama (18–20) &nbsp;
              <span style={{ color: C.blue }}>■</span> Lain-lain
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function SecSokongan() {
  return (
    <div style={T.body}>
      <SectionTitle icon="📈" title="Trend Sokongan Kawasan" sub="Keputusan pilihan raya historik P044 Permatang Pauh" color={C.blue} />
      <Card className="gap-3 rounded-2xl pb-3">
        <CardContent className="px-4 pb-0 pt-4">
          <ResponsiveContainer width="100%" height={180}>
          <ComposedChart data={SUPPORT_TREND} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="gPKR" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={C.teal} stopOpacity={0.28} />
                <stop offset="95%" stopColor={C.teal} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gBN" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={C.red} stopOpacity={0.22} />
                <stop offset="95%" stopColor={C.red} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={G.grid} />
            <XAxis dataKey="year" tick={{ ...axisTick }} />
            <YAxis domain={[0, 100]} tick={{ ...axisTick }} unit="%" />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11, fontFamily: "var(--font-text)" }} />
            <Area dataKey="pkr" name="PKR/PH" stroke={C.teal} fill="url(#gPKR)" strokeWidth={2} dot={{ fill: C.teal, r: 3 }} />
            <Area dataKey="bn" name="BN/UMNO" stroke={C.red} fill="url(#gBN)" strokeWidth={2} dot={{ fill: C.red, r: 3 }} />
            <Line dataKey="lain" name="Lain-lain" stroke={C.purple} strokeWidth={1.5} dot={{ fill: C.purple, r: 2 }} strokeDasharray="4 2" />
          </ComposedChart>
        </ResponsiveContainer>
        </CardContent>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, paddingInline: "1rem", paddingBottom: "0.875rem", marginTop: 4 }}>
          {SUPPORT_TREND.map((r) => (
            <div
              key={r.year}
              style={{
                background: "rgba(59,158,255,0.06)",
                borderRadius: 10,
                padding: "8px 10px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 10, color: L.sub, marginBottom: 4 }}>{r.year}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.teal, ...T.num }}>{r.pkr}%</div>
              <div style={{ fontSize: 9, color: C.teal }}>PKR/PH</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function SecAduan() {
  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0, width: "100%", ...T.body }}>
      <div style={{ flexShrink: 0 }}>
        <SectionTitle icon="📮" title="Aduan Rakyat" sub="Status aduan Jan–Jun 2024 (kumulatif)" color={C.orange} />
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-5 lg:items-stretch">
        <Card className="flex h-full min-h-0 flex-col gap-0 rounded-2xl lg:col-span-3">
          <CardHeader className="flex-shrink-0 px-5 pb-1 pt-5">
            <CardTitle className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">VOLUM ADUAN BULANAN</CardTitle>
          </CardHeader>
          <CardContent className="flex min-h-[210px] flex-1 flex-col px-3 pb-4 pt-0">
            <div style={{ flex: 1, minHeight: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ADUAN_DATA} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                  <CartesianGrid stroke={G.grid} />
                  <XAxis dataKey="bulan" tick={{ ...axisTick }} />
                  <YAxis tick={{ ...axisTick }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="selesai" name="Selesai" fill={C.green} radius={[3, 3, 0, 0]} stackId="a" />
                  <Bar dataKey="tertunggak" name="Tertunggak" fill={C.red} radius={[3, 3, 0, 0]} stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        <Card className="flex h-full min-h-0 flex-col gap-2 rounded-2xl lg:col-span-2">
          <CardHeader className="flex-shrink-0 px-5 pb-2 pt-5">
            <CardTitle className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">KATEGORI ADUAN</CardTitle>
          </CardHeader>
          <CardContent className="flex min-h-0 flex-1 flex-col justify-between gap-1 px-5 pb-5 pt-1">
            {ADUAN_CATEGORIES.map((a) => (
              <div key={a.cat}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: L.text }}>
                    {a.icon} {a.cat}
                  </span>
                  <span style={{ fontSize: 11, color: a.color, fontWeight: 700, ...T.num }}>{a.count}</span>
                </div>
                <ProgressBar value={a.pct} max={100} color={a.color} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function SecPusatAccounts() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", flex: 1, minHeight: 0 }}>
      <div style={{ marginBottom: 14, flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <span style={{ fontSize: 16 }}>🏢</span>
          <span style={{ fontWeight: 700, color: C.purple, fontSize: 15, letterSpacing: "0.03em", ...T.body }}>Aktiviti Pusat Khidmat</span>
        </div>
        <div style={{ fontSize: 11, color: L.sub, paddingLeft: 24 }}>Prestasi 4 pusat khidmat ahli parlimen</div>
      </div>
      <Card style={T.body} className="flex min-h-0 flex-1 flex-col gap-0 overflow-hidden rounded-2xl border-[rgba(15,23,42,0.08)] p-0">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", flexShrink: 0 }}>
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: L.sub,
              background: "rgba(15,23,42,0.06)",
              padding: "4px 10px",
              borderRadius: 8,
              ...T.num,
            }}
          >
            4
          </span>
          <button
            type="button"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              border: "none",
              background: "transparent",
              fontSize: 12,
              fontWeight: 600,
              color: L.sub,
              cursor: "default",
            }}
          >
            <Settings size={15} strokeWidth={1.6} />
          </button>
        </div>
        <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          {PUSAT_KHIDMAT.map((pk, i) => (
            <div
              key={pk.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "16px 14px",
                borderTop: `1px solid ${L.border}`,
                flex: "1 1 0",
                minHeight: 0,
              }}
            >
              <BrandTile initials={pk.name.slice(0, 2).toUpperCase()} hue={ACCOUNT_HUES[i % ACCOUNT_HUES.length]} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: L.text }}>{pk.name}</div>
                <div style={{ fontSize: 11, color: L.sub, marginTop: 2 }}>
                  Program {pk.program} · Petugas {pk.petugas}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: L.text, ...T.num }}>{pk.aduan}</div>
                <div style={{ fontSize: 10, color: L.sub, marginTop: 2, ...T.num }}>{pk.rating}★</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function SecProgram() {
  const catColor = { Kesihatan: C.teal, Engagement: C.blue, Pendidikan: C.gold, Ekonomi: C.green, Komuniti: C.orange, Kebajikan: C.purple };
  return (
    <div style={T.body}>
      <SectionTitle icon="🤝" title="Program Komuniti" sub="Senarai program aktif kawasan 2024" color={C.teal} />
      <Card style={T.body} className="overflow-hidden rounded-2xl pb-6 pt-0">
        <CardContent className="overflow-x-auto px-6 pb-0 pt-4">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["Program", "Kekerapan", "Peserta", "Kategori", "Status"].map((h) => (
                <th
                  key={h}
                  style={{
                    fontSize: 10,
                    color: L.sub,
                    fontWeight: 600,
                    textAlign: "left",
                    padding: "0 8px 10px 0",
                    borderBottom: `1px solid ${L.border}`,
                    letterSpacing: "0.05em",
                    ...T.body,
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PROGRAM_KOMUNITI.map((p, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${L.border}` }}>
                <td style={{ fontSize: 12, color: L.text, padding: "10px 8px 10px 0" }}>{p.program}</td>
                <td style={{ fontSize: 11, color: L.sub, padding: "10px 8px 10px 0" }}>{p.bulan}</td>
                <td style={{ fontSize: 12, color: L.text, padding: "10px 8px 10px 0", fontWeight: 700, ...T.num }}>{p.peserta.toLocaleString()}</td>
                <td style={{ padding: "10px 8px 10px 0" }}>
                  <Pill label={p.cat} color={catColor[p.cat] || C.blue} />
                </td>
                <td style={{ padding: "10px 0 10px 0" }}>
                  <Pill label={p.status} color={C.green} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </CardContent>
      </Card>
    </div>
  );
}

function RunwayStrip() {
  return (
    <Card
      style={T.body}
      className="flex h-full w-full min-h-[160px] flex-col justify-center gap-2 self-stretch rounded-2xl border-[rgba(15,23,42,0.08)] px-5 py-6"
    >
      <div style={{ fontSize: 10, letterSpacing: "0.12em", fontWeight: 700, color: L.sub, ...T.body }}>KADAR KELUAR UNDI</div>
      <div style={{ fontSize: 22, fontWeight: 800, color: L.text, marginTop: 6, ...T.num }}>{VOTER_STATS.turnout2020}% → {VOTER_STATS.turnout2023}%</div>
      <div style={{ fontSize: 11, color: L.sub, marginTop: 8, ...T.body }}>PRU14 &nbsp;·&nbsp; PRU15</div>
    </Card>
  );
}

function RightShortcuts() {
  const p0 = PROGRAM_KOMUNITI[0];
  const p1 = PROGRAM_KOMUNITI[1];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, height: "100%", flex: 1, minHeight: 0 }}>
      <MotionShell delay={0.02}>
        <button
          type="button"
          style={{
            width: "100%",
            border: "none",
            borderRadius: 18,
            background: "#0a0a0a",
            color: "#fff",
            padding: "22px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            cursor: "default",
            fontSize: 15,
            fontWeight: 700,
            ...T.body,
          }}
        >
          Program Komuniti
          <ArrowRight size={22} strokeWidth={1.8} />
        </button>
      </MotionShell>
      <MotionShell delay={0.06}>
        <Card style={T.body} className="gap-2 rounded-[18px] py-6">
          <CardHeader className="space-y-1 px-5 pb-0 pt-6">
            <CardTitle className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">SHORTCUT</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 px-5 pb-6 pt-0">
            <div style={{ fontSize: 14, fontWeight: 600, color: L.text, lineHeight: 1.45 }}>{p0.program}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: L.text, ...T.num }}>{p0.peserta.toLocaleString("ms-MY")}</div>
            <div style={{ fontSize: 11, color: L.sub }}>peserta ({p0.bulan})</div>
            <div style={{ marginTop: 12, display: "flex", justifyContent: "flex-end" }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#0a0a0a", display: "grid", placeItems: "center", color: "#fff" }}>
                <ArrowRight size={20} />
              </div>
            </div>
          </CardContent>
        </Card>
      </MotionShell>
      <MotionShell delay={0.1}>
        <Card style={T.body} className="gap-2 rounded-[18px] py-6">
          <CardHeader className="space-y-1 px-5 pb-0 pt-6">
            <CardTitle className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">SHORTCUT</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 px-5 pb-6 pt-0">
            <div style={{ fontSize: 14, fontWeight: 600, color: L.text, lineHeight: 1.45 }}>{p1.program}</div>
            <div
              style={{
                padding: "12px 14px",
                borderRadius: 12,
                border: `1px solid ${L.border}`,
                background: "rgba(15,23,42,0.04)",
                fontSize: 12,
                color: L.sub,
                ...T.body,
              }}
            >
              <span style={T.num}>{String(p1.peserta)}</span> peserta ({p1.bulan})
            </div>
            <div style={{ marginTop: 8, display: "flex", justifyContent: "flex-end" }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#0a0a0a", display: "grid", placeItems: "center", color: "#fff" }}>
                <ArrowRight size={20} />
              </div>
            </div>
          </CardContent>
        </Card>
      </MotionShell>
      <MotionShell delay={0.12} style={{ flex: "1 1 0", minHeight: 0, display: "flex" }}>
        <Card style={T.body} className="flex h-full w-full min-h-[120px] flex-col gap-3 rounded-[18px] py-6">
          <CardHeader className="flex-shrink-0 space-y-0 px-6 pb-2 pt-6">
            <CardTitle className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">WORKFLOW</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col px-6 pb-6 pt-0">
            <p style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.5, color: L.text, margin: 0, ...T.body }}>Senarai program aktif kawasan 2024</p>
          </CardContent>
        </Card>
      </MotionShell>
    </div>
  );
}

function HeroHeader() {
  const tabs = ["N22", "N23", "N24"];
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        color: "#fff",
        padding: "28px 32px 32px",
        ...T.body,
        backgroundColor: "#0f172a",
        backgroundImage: `
          linear-gradient(118deg, rgba(225,29,72,0.92) 0%, rgba(225,29,72,0) 46%),
          linear-gradient(-32deg, rgba(37,99,235,0.92) 0%, rgba(37,99,235,0) 52%),
          radial-gradient(ellipse 120% 100% at 90% -10%, rgba(255,255,255,0.35) 0%, transparent 55%),
          linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(15,23,42,0) 40%)
        `,
      }}
    >
      <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20 }}>
        <div style={{ flex: "1", minWidth: 0 }}>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: "#fff",
              margin: 0,
              letterSpacing: "0.02em",
              ...T.body,
            }}
          >
            Dashboard Parlimen P044
          </h1>
          <p style={{ color: "rgba(255,255,255,0.88)", margin: "10px 0 0", fontSize: 14, ...T.body }}>Pusat Analisis & Strategi N22/N23/N24</p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "flex-end" }}>
          <button
            type="button"
            style={{
              border: "1px solid rgba(255,255,255,0.35)",
              background: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(10px)",
              color: "#fff",
              padding: "8px 12px",
              borderRadius: 12,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              cursor: "default",
              fontWeight: 600,
              fontSize: 13,
            }}
          >
            <Settings size={16} />
          </button>
          <div
            style={{
              fontSize: 12,
              color: C.teal,
              background: "rgba(0,212,170,0.15)",
              padding: "8px 14px",
              borderRadius: 999,
              border: "1px solid rgba(0,212,170,0.35)",
              fontWeight: 500,
              whiteSpace: "nowrap",
            }}
          >
            ● Kemas kini terakhir: Hari ini, 08:30 AM
          </div>
        </div>
      </div>
      <div style={{ position: "relative", zIndex: 1, marginTop: 22, display: "flex", alignItems: "center", gap: 26, flexWrap: "wrap" }}>
        {tabs.map((t, idx) => (
          <button
            key={t}
            type="button"
            style={{
              padding: "0 0 10px",
              border: "none",
              borderBottom: idx === 0 ? "3px solid #fff" : "3px solid transparent",
              background: "transparent",
              color: idx === 0 ? "#fff" : "rgba(255,255,255,0.65)",
              fontWeight: idx === 0 ? 700 : 500,
              fontSize: 13,
              letterSpacing: "0.06em",
              cursor: "default",
              marginBottom: -1,
            }}
          >
            {t}
          </button>
        ))}
        <button
          type="button"
          style={{
            width: 32,
            height: 32,
            borderRadius: 10,
            border: "1px solid rgba(255,255,255,0.35)",
            background: "rgba(255,255,255,0.12)",
            color: "#fff",
            fontWeight: 700,
            cursor: "default",
          }}
        >
          +
        </button>
      </div>
      <div className="bento-kpi-row" style={{ position: "relative", zIndex: 1, marginTop: 22 }}>
        <HeroStatCardMotion delay={0} icon="👥" label="Jumlah Penduduk Mengundi" value={VOTER_STATS.total} />
        <HeroStatCardMotion delay={0.05} icon="✅" label="Pengundi Berdaftar" value={VOTER_STATS.registered} />
        <HeroStatCardMotion delay={0.1} icon="⚠️" label="Belum Berdaftar (Est.)" value={VOTER_STATS.unregistered} />
        <HeroStatCardMotion delay={0.15} icon="📊" label="Kadar Keluar PRU15" value={`${VOTER_STATS.turnout2023}%`} delta={7.5} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: L.canvas, ...T.body }}>
      <Sidebar />
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <HeroHeader />
        <main style={{ flex: 1, padding: 24 }}>
          <div className="bento-main">
            <BentoMotionBlock delay={0} className="bento-col">
              <SecPusatAccounts />
            </BentoMotionBlock>

            <div className="bento-col">
              <BentoMotionBlock delay={0.06}>
                <SecSokongan />
              </BentoMotionBlock>

              <BentoMotionBlock delay={0.08}>
                <SecDemografi />
              </BentoMotionBlock>

              <BentoMotionBlock delay={0.1} className="bento-row">
                <div style={{ flex: "2 1 0", minWidth: 0, display: "flex" }}>
                  <SecVoterChartsOnly />
                </div>
                <div style={{ flex: "1 1 200px", minWidth: 0, display: "flex" }}>
                  <RunwayStrip />
                </div>
              </BentoMotionBlock>

              <BentoMotionBlock delay={0.12} style={{ flex: "1 1 0", minHeight: 0, display: "flex" }}>
                <SecAduan />
              </BentoMotionBlock>
            </div>

            <BentoMotionBlock delay={0.04} className="bento-col">
              <RightShortcuts />
            </BentoMotionBlock>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: easeOut }}
            whileHover={{ scale: 1.008 }}
            style={{ marginTop: 22, transformOrigin: "top center", ...T.body }}
          >
            <SecProgram />
          </motion.div>
        </main>
      </div>
    </div>
  );
}
