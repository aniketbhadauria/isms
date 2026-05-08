import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import {
  LayoutDashboard, BookOpen, Calendar, BarChart3, ClipboardList,
  GraduationCap, TrendingUp, AlertTriangle,
  DollarSign, MessageSquare, Brain, LogOut, School, Sparkles,
} from "lucide-react";

const roleMenus = {
  student: [
    { label: "Dashboard",    path: "/student",             icon: LayoutDashboard },
    { label: "Assignments",  path: "/student/assignments", icon: BookOpen },
    { label: "Attendance",   path: "/student/attendance",  icon: Calendar },
    { label: "SPM Readiness",path: "/student/spm",         icon: BarChart3 },
  ],
  teacher: [
    { label: "Dashboard",   path: "/teacher",             icon: LayoutDashboard },
    { label: "Attendance",  path: "/teacher/attendance",  icon: ClipboardList },
    { label: "Assignments", path: "/teacher/assignments", icon: BookOpen },
    { label: "Grading",     path: "/teacher/grading",     icon: GraduationCap },
    { label: "Analytics",   path: "/teacher/analytics",   icon: TrendingUp },
  ],
  minister: [
    { label: "Dashboard",      path: "/minister",                icon: LayoutDashboard },
    { label: "Crisis Center",  path: "/minister/crisis",         icon: AlertTriangle },
    { label: "AI Insights",    path: "/minister/ai",             icon: Brain },
    { label: "Financial",      path: "/minister/financial",      icon: DollarSign },
    { label: "Communications", path: "/minister/communications", icon: MessageSquare },
  ],
};

/* ─── Tooltip on collapsed icons ─────────────────────────────────────────── */
function IconTooltip({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="relative group/tip flex items-center">
      {children}
      <div className="
        pointer-events-none absolute left-full ml-3 z-50
        whitespace-nowrap rounded-lg px-2.5 py-1
        bg-[#18181b] text-white text-[11px] font-medium shadow-xl
        opacity-0 translate-x-1 scale-95
        group-hover/tip:opacity-100 group-hover/tip:translate-x-0 group-hover/tip:scale-100
        transition-all duration-150
      ">
        {label}
        {/* arrow */}
        <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 border-4 border-transparent border-r-[#18181b]" />
      </div>
    </div>
  );
}

/* ─── Main Sidebar ────────────────────────────────────────────────────────── */
export function Sidebar() {
  const { role, user, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!role) return null;

  const menus   = roleMenus[role];
  const isDark  = role === "minister";

  const handleLogout = () => { logout(); navigate("/"); };

  /* ── colour tokens (light vs dark role) ── */
  const bg          = isDark ? "bg-[#111113]"        : "bg-white";
  const border      = isDark ? "border-white/[0.07]" : "border-black/[0.06]";
  const textMuted   = isDark ? "text-white/40"       : "text-neutral-400";
  const iconColor   = isDark ? "text-white/55"       : "text-neutral-500";
  const hoverBg     = isDark ? "hover:bg-white/[0.06]" : "hover:bg-black/[0.04]";
  const hoverText   = isDark ? "hover:text-white/85"   : "hover:text-neutral-800";
  const activeBg    = isDark ? "bg-white text-[#111113]" : "bg-[#111113] text-white";
  const activePill  = "font-semibold";
  const dividerClr  = isDark ? "bg-white/[0.08]"    : "bg-black/[0.07]";

  /* ── Avatar initials ── */
  const initials = user?.name
    ? user.name.split(" ").map((w: string) => w[0]).slice(0, 2).join("").toUpperCase()
    : "U";

  /* ── collapsed icon-strip ── */
  const CollapsedSidebar = (
    <motion.div
      key="collapsed"
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.18 }}
      className={cn(
        "flex flex-col items-center py-4 gap-1 h-full",
        bg, "border-r", border,
      )}
    >
      {/* Logo mark */}
      <button
        onClick={() => setCollapsed(false)}
        className="mb-3 flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-b from-[#0A84FF] to-[#006FD6] shadow-md hover:scale-105 transition-transform"
        aria-label="Expand sidebar"
      >
        <Sparkles className="h-4 w-4 text-white" strokeWidth={1.8} />
      </button>

      {/* Divider */}
      <div className={cn("w-6 h-px mb-2", dividerClr)} />

      {/* Nav icons */}
      {menus.map((item) => (
        <IconTooltip key={item.path} label={item.label}>
          <NavLink
            to={item.path}
            end={item.path === `/${role}`}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => cn(
              "flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-150",
              isActive
                ? cn(activeBg, activePill)
                : cn(iconColor, hoverBg, hoverText),
            )}
          >
            <item.icon className="h-[17px] w-[17px]" strokeWidth={1.7} />
          </NavLink>
        </IconTooltip>
      ))}

      {/* Spacer + divider */}
      <div className="flex-1" />
      <div className={cn("w-6 h-px mb-2", dividerClr)} />

      {/* Logout */}
      <IconTooltip label="Sign Out">
        <button
          onClick={handleLogout}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-150",
            iconColor, hoverBg, "hover:text-red-500",
          )}
          aria-label="Sign out"
        >
          <LogOut className="h-[17px] w-[17px]" strokeWidth={1.7} />
        </button>
      </IconTooltip>
    </motion.div>
  );

  /* ── expanded full sidebar ── */
  const ExpandedSidebar = (
    <motion.div
      key="expanded"
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.18 }}
      className={cn("flex flex-col h-full", bg, "border-r", border)}
    >
      {/* ── Header ── */}
      <div className="flex items-center justify-between px-4 pt-5 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-b from-[#0A84FF] to-[#006FD6] shadow-md flex-shrink-0">
            <Sparkles className="h-4 w-4 text-white" strokeWidth={1.8} />
          </div>
          <div className="min-w-0">
            <p className={cn("text-[13.5px] font-semibold tracking-tight", isDark ? "text-white" : "text-neutral-900")}>
              ISMS 2.0
            </p>
            <p className={cn("text-[10px] leading-tight", textMuted)}>KPM Malaysia</p>
          </div>
        </div>

        {/* Collapse button */}
        <button
          onClick={() => setCollapsed(true)}
          className={cn(
            "flex h-6 w-6 items-center justify-center rounded-lg transition-all",
            isDark
              ? "text-white/30 hover:bg-white/[0.07] hover:text-white/60"
              : "text-neutral-400 hover:bg-black/[0.05] hover:text-neutral-600",
          )}
          aria-label="Collapse sidebar"
        >
          {/* Double left chevron */}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9 10.5L5.5 7L9 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13 10.5L9.5 7L13 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* ── Section label ── */}
      <div className="px-4 pb-1">
        <span className={cn("text-[10px] font-semibold uppercase tracking-wider", textMuted)}>
          Menu
        </span>
      </div>

      {/* ── Nav Items ── */}
      <nav className="flex-1 overflow-y-auto px-3 py-1.5 space-y-0.5">
        {menus.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === `/${role}`}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition-all duration-150",
              isActive
                ? cn(activeBg, activePill)
                : cn(
                    isDark ? "text-white/65" : "text-neutral-600",
                    hoverBg, hoverText,
                  ),
            )}
          >
            {({ isActive }) => (
              <>
                <item.icon
                  className={cn("h-[17px] w-[17px] flex-shrink-0", isActive ? "" : iconColor)}
                  strokeWidth={isActive ? 2 : 1.7}
                />
                <span className="truncate">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* ── Footer: user + logout ── */}
      <div className={cn("px-3 pb-4 pt-3 border-t", border)}>
        {user && (
          <div className="flex items-center gap-2.5 px-1 mb-3">
            {/* Avatar */}
            <div className={cn(
              "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
              isDark ? "bg-white/10 text-white/70" : "bg-neutral-100 text-neutral-600",
            )}>
              {initials}
            </div>
            <div className="min-w-0">
              <p className={cn("text-[12px] font-medium truncate", isDark ? "text-white/85" : "text-neutral-800")}>
                {user.name}
              </p>
              <p className={cn("text-[10px] truncate", textMuted)}>{user.email}</p>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className={cn(
            "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] transition-all duration-150",
            isDark
              ? "text-white/45 hover:bg-white/[0.06] hover:text-red-400"
              : "text-neutral-400 hover:bg-red-50 hover:text-red-500",
          )}
          aria-label="Sign out"
        >
          <LogOut className="h-[16px] w-[16px] flex-shrink-0" strokeWidth={1.7} />
          <span>Sign Out</span>
        </button>
      </div>
    </motion.div>
  );

  /* ── Desktop wrapper ── */
  const desktopSidebar = (
    <aside
      className={cn(
        "relative hidden lg:block h-screen flex-shrink-0 transition-all duration-250",
        collapsed ? "w-[68px]" : "w-[230px]",
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {collapsed ? CollapsedSidebar : ExpandedSidebar}
      </AnimatePresence>
    </aside>
  );

  /* ── Mobile ── */
  return (
    <>
      {/* Desktop */}
      {desktopSidebar}
    </>
  );
}
