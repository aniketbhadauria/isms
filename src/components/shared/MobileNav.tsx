import React from "react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { LayoutDashboard, BookOpen, Calendar, BarChart3 } from "lucide-react";

const items = [
  { label: "Home", path: "/student", icon: LayoutDashboard },
  { label: "Tasks", path: "/student/assignments", icon: BookOpen },
  { label: "Attend", path: "/student/attendance", icon: Calendar },
  { label: "SPM", path: "/student/spm", icon: BarChart3 },
];

export function MobileNav() {
  const { role } = useAuth();
  if (role !== "student") return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex lg:hidden bg-[rgba(246,246,246,0.85)] backdrop-blur-xl border-t border-black/[0.06]"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
      {items.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === "/student"}
          className={({ isActive }) => cn(
            "flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-medium transition-colors",
            isActive ? "text-[#007AFF]" : "text-[var(--color-surface-400)]"
          )}
        >
          <item.icon className="h-5 w-5" strokeWidth={1.6} />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
