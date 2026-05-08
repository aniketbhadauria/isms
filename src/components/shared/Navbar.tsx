import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { getGreeting, getInitials } from "@/lib/utils";
import { Bell, Search, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const { user, role } = useAuth();
  const [showNotif, setShowNotif] = useState(false);
  const isDark = role === "minister";

  if (!user) return null;

  const notifications = [
    { id: 1, title: "System Update", desc: "ISMS 2.0 maintenance tonight at 11pm", time: "1h" },
    { id: 2, title: "New Report", desc: "Monthly attendance report ready", time: "3h" },
    { id: 3, title: "Reminder", desc: "Staff meeting tomorrow at 9am", time: "5h" },
  ];

  return (
    <header className={cn(
      "sticky top-0 z-30 flex h-[52px] items-center justify-between px-4 lg:px-5",
      isDark
        ? "bg-[rgba(28,28,30,0.85)] backdrop-blur-xl border-b border-white/[0.06]"
        : "bg-[rgba(246,246,246,0.80)] backdrop-blur-xl border-b border-black/[0.06]"
    )}>
      {/* Left — Greeting */}
      <div className="flex items-center gap-3 pl-12 lg:pl-0">
        <div>
          <p className={cn("text-[13px] font-medium", isDark ? "text-white" : "text-[var(--color-surface-900)]")}>
            {getGreeting()}, {user.name.split(" ")[0]}
          </p>
          <p className={cn("text-[11px]", isDark ? "text-white/40" : "text-[var(--color-surface-400)]")}>
            {role === "student" ? user.school : role === "teacher" ? user.school : "Kementerian Pendidikan Malaysia"}
          </p>
        </div>
      </div>

      {/* Right — Controls */}
      <div className="flex items-center gap-1.5">
        {/* Search — macOS Spotlight-like */}
        <div className={cn(
          "hidden md:flex items-center gap-2 rounded-md px-2.5 py-[5px] text-[13px] cursor-text",
          isDark
            ? "bg-white/[0.08] text-white/40 border border-white/[0.06]"
            : "bg-white/60 text-[var(--color-surface-400)] border border-black/[0.06] shadow-[inset_0_0.5px_0_rgba(255,255,255,0.5)]"
        )}>
          <Search className="h-3.5 w-3.5" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none w-32 lg:w-40 placeholder:text-inherit text-[13px]"
            aria-label="Search"
          />
          <kbd className={cn(
            "hidden lg:inline rounded px-1 py-0.5 text-[10px] font-mono leading-none",
            isDark ? "bg-white/[0.06] text-white/30" : "bg-black/[0.04] text-[var(--color-surface-300)]"
          )}>⌘K</kbd>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotif(!showNotif)}
            className={cn(
              "relative flex h-8 w-8 items-center justify-center rounded-md transition-colors",
              isDark ? "hover:bg-white/[0.08] text-white/50" : "hover:bg-black/[0.04] text-[var(--color-surface-400)]"
            )}
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-[6px] w-[6px] rounded-full bg-[#FF3B30]" />
          </button>

          <AnimatePresence>
            {showNotif && (
              <motion.div
                initial={{ opacity: 0, y: 4, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.97 }}
                transition={{ duration: 0.12 }}
                className={cn(
                  "absolute right-0 top-10 w-[300px] rounded-xl overflow-hidden",
                  isDark
                    ? "bg-[#2c2c2e] border border-white/[0.08] shadow-[var(--shadow-popover)]"
                    : "bg-white border border-black/[0.08] shadow-[var(--shadow-popover)]"
                )}
              >
                <div className={cn(
                  "flex items-center justify-between px-3.5 py-2.5",
                  isDark ? "border-b border-white/[0.06]" : "border-b border-black/[0.06]"
                )}>
                  <span className={cn("text-[13px] font-semibold", isDark ? "text-white" : "")}>Notifications</span>
                  <button onClick={() => setShowNotif(false)} className="p-0.5 rounded hover:bg-black/5" aria-label="Close notifications">
                    <X className="h-3.5 w-3.5 text-[var(--color-surface-400)]" />
                  </button>
                </div>
                {notifications.map((n) => (
                  <div key={n.id} className={cn(
                    "px-3.5 py-2.5 cursor-pointer transition-colors",
                    isDark
                      ? "hover:bg-white/[0.04] border-b border-white/[0.04] last:border-0"
                      : "hover:bg-[var(--color-surface-50)] border-b border-black/[0.04] last:border-0"
                  )}>
                    <p className={cn("text-[13px] font-medium", isDark ? "text-white" : "")}>{n.title}</p>
                    <p className={cn("text-[11px] mt-0.5", isDark ? "text-white/40" : "text-[var(--color-surface-400)]")}>{n.desc}</p>
                    <p className={cn("text-[10px] mt-0.5", isDark ? "text-white/20" : "text-[var(--color-surface-300)]")}>{n.time} ago</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar — macOS-style circle */}
        <div className={cn(
          "flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold text-white ml-1",
          role === "student" ? "bg-gradient-to-b from-[#BF5AF2] to-[#9B33D2]" :
          role === "teacher" ? "bg-gradient-to-b from-[#0A84FF] to-[#007AFF]" :
          "bg-gradient-to-b from-[#FF9F0A] to-[#e68a00]"
        )}>
          {getInitials(user.name)}
        </div>
      </div>
    </header>
  );
}
