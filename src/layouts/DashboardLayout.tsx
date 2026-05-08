import React from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/shared/Sidebar";
import { Navbar } from "@/components/shared/Navbar";
import { MobileNav } from "@/components/shared/MobileNav";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

export function DashboardLayout() {
  const { role } = useAuth();
  const isDark = role === "minister";

  return (
    <div className={cn(
      "h-screen flex",
      isDark && "theme-dark",
      /* macOS desktop background */
      !isDark && "bg-[#ececec]",
      isDark && "bg-[#1c1c1e]"
    )}>
      {/* macOS window container — adds window shadow + rounded corners on desktop */}
      <div className={cn(
        "flex w-full h-full overflow-hidden",
        /* On larger screens, inset the window like a macOS app */
        "lg:m-0",
        isDark ? "bg-[#1c1c1e]" : "bg-[var(--color-surface-50)]"
      )}>
        <Sidebar />
        <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
          <Navbar />
          <main className={cn(
            "flex-1 overflow-y-auto p-4 lg:p-5",
            isDark ? "bg-[#1c1c1e]" : "bg-[var(--color-surface-50)]"
          )}>
            <div className="mx-auto max-w-7xl">
              <Outlet />
            </div>
          </main>
          <MobileNav />
        </div>
      </div>
    </div>
  );
}
