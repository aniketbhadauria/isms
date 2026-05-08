import React, { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { getGreeting, getInitials } from "@/lib/utils";
import {
  LayoutDashboard, BookOpen, BarChart3,
  LogOut, Bell, X, Menu, Image, Sparkles, Search, Video,
} from "lucide-react";
import AnimatedGradientBackground from "@/components/ui/animated-gradient-background";
import { BottomNav } from "@/components/shared/BottomNav";

const studentMenus = [
  { label: "Dashboard",    path: "/student",             icon: LayoutDashboard },
  { label: "Assignments",  path: "/student/assignments", icon: BookOpen },
  { label: "Study Room",   path: "/student/study-room",  icon: Video },
  { label: "SPM Readiness",path: "/student/spm",         icon: BarChart3 },
];

/* ── Tooltip ── */
function Tip({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="relative group/tip">
      {children}
      <div className="pointer-events-none absolute left-full ml-3 top-1/2 -translate-y-1/2 z-50
        whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-medium text-white shadow-xl
        opacity-0 translate-x-1 scale-95
        group-hover/tip:opacity-100 group-hover/tip:translate-x-0 group-hover/tip:scale-100
        transition-all duration-150"
        style={{ background: "rgba(10,10,18,0.95)", border: "1px solid rgba(255,255,255,0.10)" }}
      >
        {label}
        <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 border-4 border-transparent"
          style={{ borderRightColor: "rgba(10,10,18,0.95)" }} />
      </div>
    </div>
  );
}

export function StudentGlassLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => { logout(); navigate("/"); };

  const notifications = [
    { id: 1, title: "Assignment Due",   desc: "Mathematics Chapter 7 due tomorrow", time: "1h",  dot: "#FF9F0A" },
    { id: 2, title: "Grade Released",   desc: "Your BM essay has been graded: A-",  time: "3h",  dot: "#30D158" },
    { id: 3, title: "Attendance Alert", desc: "You were marked late on May 5",      time: "5h",  dot: "#FF3B30" },
  ];

  if (!user) return null;

  return (
    <div className="student-glass-root relative">
      <AnimatedGradientBackground Breathing={true} />
      <div className="student-glass-overlay relative z-[1]" />

      {/* ══════════════════ PILL SIDEBAR ══════════════════ */}
      <AnimatePresence mode="wait">
        {!expanded ? (
          /* ── COLLAPSED PILL ── */
          <motion.aside
            key="pill"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex flex-col items-center py-4 gap-2 flex-shrink-0"
            style={{
              width: 72,
              margin: "12px 0 12px 12px",
              borderRadius: 36,
              background: "rgba(10,10,18,0.82)",
              backdropFilter: "blur(32px)",
              border: "1px solid rgba(255,255,255,0.10)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.40), inset 0 0.5px 0 rgba(255,255,255,0.10)",
            }}
          >
            {/* Logo mark — click to expand */}
            <button
              onClick={() => setExpanded(true)}
              className="flex h-12 w-12 items-center justify-center rounded-full transition-all hover:scale-105 mb-2"
              style={{
                background: "linear-gradient(135deg,#BF5AF2,#9B33D2)",
                boxShadow: "0 4px 16px rgba(191,90,242,0.50)",
              }}
              aria-label="Expand sidebar"
            >
              <Sparkles className="h-5 w-5 text-white" strokeWidth={1.8} />
            </button>

            <div className="w-8 h-px bg-white/10" />

            {/* Nav icons */}
            <nav className="flex flex-col items-center gap-1.5 mt-1">
              {studentMenus.map((item) => (
                <Tip key={item.path} label={item.label}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/student"}
                    className={({ isActive }) => cn(
                      "flex h-11 w-11 items-center justify-center rounded-full transition-all duration-150",
                      isActive
                        ? "bg-white shadow-lg"
                        : "text-white/45 hover:bg-white/[0.10] hover:text-white/80"
                    )}
                  >
                    {({ isActive }) => (
                      <item.icon
                        className="h-[18px] w-[18px]"
                        strokeWidth={isActive ? 2.2 : 1.7}
                        style={{ color: isActive ? "#1a1a2e" : undefined }}
                      />
                    )}
                  </NavLink>
                </Tip>
              ))}
            </nav>

            <div className="flex-1" />
            <div className="w-8 h-px bg-white/10 mb-1" />


            {/* Logout */}
            <Tip label="Sign Out">
              <button
                onClick={handleLogout}
                className="flex h-10 w-10 items-center justify-center rounded-full text-white/35 hover:bg-rose-500/15 hover:text-rose-400 transition-all"
              >
                <LogOut className="h-4 w-4" strokeWidth={1.7} />
              </button>
            </Tip>
          </motion.aside>
        ) : (
          /* ── EXPANDED PANEL ── */
          <motion.aside
            key="expanded"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex flex-col flex-shrink-0"
            style={{
              width: 220,
              margin: "12px 0 12px 12px",
              borderRadius: 24,
              background: "rgba(10,10,18,0.82)",
              backdropFilter: "blur(32px)",
              border: "1px solid rgba(255,255,255,0.10)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.40), inset 0 0.5px 0 rgba(255,255,255,0.10)",
            }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 pt-4 pb-3">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full"
                style={{ background: "linear-gradient(135deg,#BF5AF2,#9B33D2)", boxShadow: "0 4px 12px rgba(191,90,242,0.4)" }}>
                <Sparkles className="h-4 w-4 text-white" strokeWidth={1.8} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-white leading-none">ISMS 2.0</p>
                <p className="text-[10px] text-white/35 mt-0.5">Student Portal</p>
              </div>
              <button onClick={() => setExpanded(false)}
                className="p-1 rounded-lg text-white/25 hover:bg-white/[0.08] hover:text-white/60 transition-all">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M9 10.5L5.5 7L9 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M13 10.5L9.5 7L13 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

            {/* User card */}
            <div className="mx-3 mb-3 flex items-center gap-2.5 rounded-2xl px-3 py-2.5"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white"
                style={{ background: "linear-gradient(135deg,#BF5AF2,#9B33D2)" }}>
                {getInitials(user.name)}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-white/85 truncate">{user.name.split(" ")[0]}</p>
                <p className="text-[9px] text-white/35 truncate">{user.school}</p>
              </div>
            </div>

            <div className="px-4 mb-1.5">
              <span className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-white/25">Menu</span>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-2 space-y-0.5">
              {studentMenus.map((item) => (
                <NavLink key={item.path} to={item.path} end={item.path === "/student"}
                  className={({ isActive }) => cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[12px] font-medium transition-all",
                    isActive
                      ? "bg-white text-[#1a1a2e] shadow-sm"
                      : "text-white/50 hover:bg-white/[0.07] hover:text-white/80"
                  )}>
                  {({ isActive }) => (
                    <>
                      <item.icon className="h-4 w-4 flex-shrink-0" strokeWidth={isActive ? 2.2 : 1.7} />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Bottom */}
            <div className="px-2 pb-4 pt-2 space-y-0.5 border-t border-white/[0.06] mt-2">
              <button onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[12px] font-medium text-white/45 hover:bg-rose-500/10 hover:text-rose-400 transition-all">
                <LogOut className="h-4 w-4 flex-shrink-0" strokeWidth={1.7} />
                <span>Sign Out</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* ══════════════════ MAIN CONTENT ══════════════════ */}
      <div className="student-glass-content flex flex-col min-w-0">

        {/* ── COMPACT HEADER ── */}
        <header className="flex items-center gap-3 px-4 h-12 flex-shrink-0"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>

          {/* Greeting */}
          <p className="text-[12px] font-semibold text-white/70 flex-1 hidden sm:block">
            {getGreeting()}, <span className="text-white/90">{user.name.split(" ")[0]}</span> 👋
          </p>

          {/* Search */}
          <div className="hidden md:flex items-center gap-2 rounded-xl px-3 py-1.5 flex-1 max-w-[200px]"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.09)" }}>
            <Search className="h-3 w-3 text-white/30 flex-shrink-0" />
            <input type="text" placeholder="Search..."
              className="bg-transparent outline-none w-full text-[11px] text-white placeholder:text-white/25" />
          </div>

          {/* Notifications */}
          <div className="relative">
            <button onClick={() => setShowNotif(!showNotif)}
              className="relative flex h-7 w-7 items-center justify-center rounded-xl bg-white/[0.07] hover:bg-white/[0.12] transition-colors"
              aria-label="Notifications">
              <Bell className="h-3.5 w-3.5 text-white/60" />
              <span className="absolute right-1 top-1 h-[5px] w-[5px] rounded-full bg-[#FF3B30]" />
            </button>
            <AnimatePresence>
              {showNotif && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-9 w-[280px] rounded-2xl overflow-hidden z-50"
                  style={{ background: "rgba(12,12,20,0.95)", backdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,0.10)" }}
                >
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08]">
                    <span className="text-[12px] font-semibold text-white">Notifications</span>
                    <button onClick={() => setShowNotif(false)} className="p-0.5 rounded hover:bg-white/10">
                      <X className="h-3 w-3 text-white/40" />
                    </button>
                  </div>
                  {notifications.map((n) => (
                    <div key={n.id} className="px-4 py-2.5 border-b border-white/[0.05] last:border-0 hover:bg-white/[0.04] cursor-pointer">
                      <div className="flex items-start gap-2.5">
                        <div className="mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: n.dot }} />
                        <div>
                          <p className="text-[11px] font-semibold text-white">{n.title}</p>
                          <p className="text-[10px] text-white/45 mt-0.5">{n.desc}</p>
                          <p className="text-[9px] text-white/25 mt-0.5">{n.time} ago</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Avatar */}
          <div className="flex h-7 w-7 items-center justify-center rounded-full text-white text-[10px] font-bold cursor-pointer"
            style={{ background: "linear-gradient(135deg,#BF5AF2,#9B33D2)", boxShadow: "0 2px 8px rgba(191,90,242,0.4)" }}>
            {getInitials(user.name)}
          </div>
        </header>

        {/* Page content */}
        <main className="student-glass-main flex-1 overflow-auto relative z-[2] pb-20 lg:pb-0">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>

      <BottomNav />
    </div>
  );
}
