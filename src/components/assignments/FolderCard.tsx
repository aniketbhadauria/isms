import React from "react";
import { motion } from "framer-motion";
import { MoreHorizontal, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface FolderCardProps {
  title: string;
  count: number | string;
  color: "pink" | "purple" | "orange" | "white";
  className?: string;
  insight?: string;
}

const COLOR_MAP = {
  pink: {
    back: "bg-[#FF4D80]",
    front: "bg-gradient-to-br from-[#FF3B6B] to-[#FF0055]",
    text: "text-white",
    subText: "text-white/70",
  },
  purple: {
    back: "bg-[#B366E1]",
    front: "bg-gradient-to-br from-[#9F44D3] to-[#7B1FA2]",
    text: "text-white",
    subText: "text-white/70",
  },
  orange: {
    back: "bg-[#FFB74D]",
    front: "bg-gradient-to-br from-[#FFA726] to-[#FB8C00]",
    text: "text-white",
    subText: "text-white/70",
  },
  white: {
    back: "bg-[#F5F5F5]",
    front: "bg-white",
    text: "text-[#1A1A1A]",
    subText: "text-[#999]",
  },
};

export function FolderCard({ title, count, color, className, insight }: FolderCardProps) {
  const colors = COLOR_MAP[color];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={cn("relative w-full aspect-[1.5/1] group cursor-pointer", className)}
    >
      {/* Folder Back Tab */}
      <div className={cn(
        "absolute top-0 left-0 w-[40%] h-[15%] rounded-t-xl",
        colors.back
      )} />
      
      {/* Folder Main Body (Back) */}
      <div className={cn(
        "absolute inset-0 top-[8%] rounded-xl",
        colors.back
      )} />

      {/* Papers inside */}
      <motion.div 
        initial={{ y: 0 }}
        whileHover={{ y: -10 }}
        className="absolute inset-x-4 top-[-2%] h-[40%] bg-white rounded-lg shadow-sm flex flex-col p-1.5 gap-1 overflow-hidden"
      >
        <div className="w-full h-0.5 bg-gray-100 rounded" />
        <div className="w-3/4 h-0.5 bg-gray-100 rounded" />
        <div className="w-1/2 h-0.5 bg-gray-100 rounded" />
      </motion.div>
      <motion.div 
        initial={{ y: 0 }}
        whileHover={{ y: -18 }}
        transition={{ delay: 0.05 }}
        className="absolute inset-x-8 top-[-8%] h-[40%] bg-white/90 rounded-lg shadow-sm flex flex-col p-1.5 gap-1 overflow-hidden"
      >
        <div className="w-full h-0.5 bg-gray-100 rounded" />
        <div className="w-3/4 h-0.5 bg-gray-100 rounded" />
      </motion.div>

      {/* Folder Front Flap */}
      <div className={cn(
        "absolute inset-0 top-[20%] rounded-xl shadow-xl flex flex-col justify-end p-2.5 border-t border-white/20",
        colors.front
      )}>
        <div className="flex items-center justify-between">
          <div className="min-w-0">
            <h3 className={cn("font-bold text-sm truncate leading-tight", colors.text)}>{title}</h3>
            <p className={cn("text-[9px] font-medium opacity-80", colors.subText)}>{count}</p>
          </div>
          <button className={cn("p-1 rounded-full hover:bg-white/10 transition-colors", colors.text)}>
            <MoreHorizontal className="size-4" />
          </button>
        </div>
        {insight && (
          <div className="mt-2 flex items-start gap-1.5 pt-2 border-t border-white/10 group-hover:block transition-all">
            <Sparkles className={cn("h-2.5 w-2.5 flex-shrink-0 mt-0.5", colors.subText)} />
            <p className={cn("text-[9px] leading-tight font-medium opacity-90", colors.subText)}>{insight}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function NoteCard({ title, content, date, className, insight }: { title: string, content?: string, date: string, className?: string, insight?: string }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={cn("bg-white rounded-2xl p-4 shadow-sm flex flex-col h-full min-h-[160px]", className)}
    >
      <h3 className="text-[#1A1A1A] font-bold text-base mb-1.5">{title}</h3>
      <div className="flex-1 text-[#666] text-xs leading-relaxed overflow-hidden">
        {content || "No content provided."}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100">
        {insight && (
          <div className="mb-3 flex items-start gap-2 bg-[#BF5AF2]/05 p-2 rounded-lg border border-[#BF5AF2]/10">
            <Sparkles className="h-3 w-3 text-[#BF5AF2] flex-shrink-0 mt-0.5" />
            <p className="text-[10px] text-[#BF5AF2] font-medium leading-tight">{insight}</p>
          </div>
        )}
        <div className="flex items-center justify-between">
          <p className="text-[#999] font-bold text-[10px] uppercase tracking-wider">{date}</p>
          <button className="text-[#999] hover:text-[#1A1A1A] transition-colors">
            <MoreHorizontal className="size-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
