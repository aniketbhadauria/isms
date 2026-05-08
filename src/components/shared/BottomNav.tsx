import React from "react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import {
  LayoutDashboard, BookOpen, Calendar, BarChart3, ClipboardList,
  GraduationCap, TrendingUp, AlertTriangle,
  DollarSign, MessageSquare, Brain
} from "lucide-react";

const roleMenus = {
  student: [
    { label: "Home",    path: "/student",             icon: LayoutDashboard },
    { label: "Tasks",   path: "/student/assignments", icon: BookOpen },
    { label: "SPM",     path: "/student/spm",         icon: BarChart3 },
  ],
  teacher: [
    { label: "Home",    path: "/teacher",             icon: LayoutDashboard },
    { label: "Tasks",   path: "/teacher/assignments", icon: BookOpen },
    { label: "Grade",   path: "/teacher/grading",     icon: GraduationCap },
    { label: "Data",    path: "/teacher/analytics",   icon: TrendingUp },
  ],
  minister: [
    { label: "Home",    path: "/minister",                icon: LayoutDashboard },
    { label: "Crisis",  path: "/minister/crisis",         icon: AlertTriangle },
    { label: "AI",      path: "/minister/ai",             icon: Brain },
    { label: "Money",   path: "/minister/financial",      icon: DollarSign },
    { label: "Chat",    path: "/minister/communications", icon: MessageSquare },
  ],
};

export function BottomNav() {
  const { role } = useAuth();
  if (!role) return null;

  const menus = roleMenus[role];
  const isDark = role === "minister" || role === "student"; // Student layout is also dark glass now

  return (
    <nav className={cn(
      "fixed bottom-0 left-0 right-0 z-[100] lg:hidden h-16 flex items-center justify-around px-2 pb-safe border-t",
      isDark 
        ? "bg-[#080f23]/90 backdrop-blur-2xl border-white/10" 
        : "bg-white/90 backdrop-blur-xl border-black/5 shadow-[0_-1px_10px_rgba(0,0,0,0.05)]"
    )}>
      {menus.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === `/${role}`}
          className={({ isActive }) => cn(
            "flex flex-col items-center justify-center gap-1 min-w-[64px] transition-all duration-200",
            isActive 
              ? (isDark ? "text-[#BF5AF2]" : "text-neutral-900")
              : (isDark ? "text-white/40" : "text-neutral-400")
          )}
        >
          {({ isActive }) => (
            <>
              <div className={cn(
                "p-1.5 rounded-xl transition-all duration-300",
                isActive && isDark ? "bg-[#BF5AF2]/10 scale-110" : "",
                isActive && !isDark ? "bg-black/5 scale-110" : ""
              )}>
                <item.icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="text-[10px] font-medium tracking-tight truncate">
                {item.label}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
