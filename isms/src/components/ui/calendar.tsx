"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-0", className)}
      classNames={{
        months: "flex flex-col sm:flex-row gap-2",
        month: "flex flex-col gap-4 w-full",
        caption: "flex justify-center pt-1 relative items-center w-full",
        caption_label: "text-[13px] font-semibold text-white/80",
        nav: "flex items-center gap-1",
        nav_button: cn(
          buttonVariants({ variant: "ghost" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 text-white"
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse",
        head_row: "flex w-full",
        head_cell: "text-white/30 rounded-md flex-1 font-medium text-[10px] text-center py-1",
        row: "flex w-full mt-1",
        cell: cn(
          "flex-1 text-center text-[11px] p-0 relative",
          "[&:has([aria-selected].day-outside)]:bg-white/[0.04] [&:has([aria-selected])]:bg-white/[0.07]",
          "first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md",
          "focus-within:relative focus-within:z-20"
        ),
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-8 w-full p-0 font-normal text-white/70 hover:bg-white/10 hover:text-white rounded-lg transition-all aria-selected:opacity-100"
        ),
        day_selected:
          "bg-white text-[#1a1a2e] hover:bg-white hover:text-[#1a1a2e] focus:bg-white focus:text-[#1a1a2e] font-bold rounded-lg",
        day_today: "ring-1 ring-white/40 text-white font-semibold",
        day_outside:
          "day-outside text-white/20 aria-selected:bg-white/[0.06] aria-selected:text-white/30",
        day_disabled: "text-white/15 opacity-50",
        day_range_middle:
          "aria-selected:bg-white/[0.07] aria-selected:text-white",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) => {
          const Icon = orientation === "left" ? ChevronLeft : ChevronRight;
          return <Icon className="h-4 w-4" />;
        },
      }}
      {...props}
    />
  );
}

Calendar.displayName = "Calendar";
export { Calendar };
