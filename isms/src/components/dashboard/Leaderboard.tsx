import React from "react";
import { motion } from "framer-motion";
import { Trophy, ArrowUp, ArrowDown, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface LeaderboardEntry {
  rank: number;
  name: string;
  pts: number;
  trend: "up" | "down" | "stable";
  avatar?: string;
}

const WEEKLY_DATA: LeaderboardEntry[] = [
  { rank: 1, name: "Lydia Price", pts: 413, trend: "up" },
  { rank: 2, name: "Lois Parker", pts: 311, trend: "up" },
  { rank: 3, name: "Mary Clark", pts: 227, trend: "down" },
  { rank: 4, name: "Yvonne Brown", pts: 174, trend: "up" },
  { rank: 5, name: "Paul King", pts: 172, trend: "up" },
  { rank: 6, name: "Robert Hernandez", pts: 141, trend: "down" },
  { rank: 7, name: "Shirley Morgan", pts: 136, trend: "up" },
];

const ALL_TIME_DATA: LeaderboardEntry[] = [
  { rank: 1, name: "Ahmad Danial", pts: 2450, trend: "stable" },
  { rank: 2, name: "Siti Nurhaliza", pts: 2100, trend: "up" },
  { rank: 3, name: "Lee Wei Ming", pts: 1980, trend: "down" },
  { rank: 4, name: "Priya Krishnan", pts: 1850, trend: "up" },
  { rank: 5, name: "Yvonne Brown", pts: 1740, trend: "up" },
  { rank: 6, name: "Paul King", pts: 1720, trend: "up" },
  { rank: 7, name: "Robert Hernandez", pts: 1410, trend: "down" },
];

export function Leaderboard() {
  return (
    <div className="flex flex-col bg-[#FF6B35] rounded-3xl overflow-hidden shadow-2xl border border-white/20">
      {/* Header with Back button and Title */}
      <div className="flex items-center px-4 pt-3 pb-1">
        <h2 className="flex-1 text-center text-white font-bold text-[14px]">Leaderboard</h2>
      </div>

      <Tabs defaultValue="weekly" className="w-full">
        <div className="px-4 mb-4">
          <TabsList className="w-full bg-white/20 border-none p-1 rounded-2xl h-10">
            <TabsTrigger 
              value="weekly" 
              className="rounded-xl text-white data-[state=active]:bg-white data-[state=active]:text-[#FF6B35] transition-all duration-300"
            >
              Weekly
            </TabsTrigger>
            <TabsTrigger 
              value="all-time" 
              className="rounded-xl text-white data-[state=active]:bg-white data-[state=active]:text-[#FF6B35] transition-all duration-300"
            >
              All time
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="weekly" className="mt-0 outline-none">
          <LeaderboardContent data={WEEKLY_DATA} />
        </TabsContent>
        <TabsContent value="all-time" className="mt-0 outline-none">
          <LeaderboardContent data={ALL_TIME_DATA} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function LeaderboardContent({ data }: { data: LeaderboardEntry[] }) {
  const top3 = data.slice(0, 3);
  const others = data.slice(3);

  // Reorder top 3 for the podium: [2, 1, 3]
  const podium = [top3[1], top3[0], top3[2]];

  return (
    <div className="flex flex-col h-full">
      {/* Podium Section */}
      <div className="px-4 pb-4 flex items-end justify-center gap-2">
        {podium.map((player, idx) => {
          const isWinner = player.rank === 1;
          const height = isWinner ? "h-20" : player.rank === 2 ? "h-14" : "h-12";
          const bgColor = isWinner ? "bg-[#FF8B5E]" : "bg-[#FF8B5E]/60";
          const delay = idx * 0.15;
          
          return (
            <motion.div 
              key={player.rank} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay, duration: 0.5, ease: "easeOut" }}
              className="flex flex-col items-center flex-1"
            >
              <div className="relative mb-2">
                <Avatar className={cn(
                  "border-2 border-white/50 shadow-lg transition-transform hover:scale-110 duration-300",
                  isWinner ? "size-16" : "size-12"
                )}>
                  <AvatarFallback className="bg-white text-[#FF6B35] font-bold">
                    {player.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                {isWinner && (
                  <motion.div 
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: delay + 0.3, type: "spring" }}
                    className="absolute -top-4 left-1/2 -translate-x-1/2"
                  >
                    <Trophy className="h-5 w-5 text-yellow-300 drop-shadow-[0_0_8px_rgba(253,224,71,0.8)]" />
                  </motion.div>
                )}
              </div>
              <p className="text-white font-bold text-[13px] text-center truncate w-full mb-0.5">{player.name}</p>
              <div className="bg-white/30 backdrop-blur-md px-2 py-0.5 rounded-full mb-2">
                <p className="text-white text-[11px] font-bold">{player.pts} pts</p>
              </div>
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: isWinner ? 80 : player.rank === 2 ? 56 : 48 }}
                transition={{ delay: delay + 0.2, duration: 0.8, ease: "circOut" }}
                className={cn("w-full rounded-t-2xl flex items-start justify-center pt-2 overflow-hidden", bgColor)}
              >
                <span className="text-white/40 font-black text-2xl">{player.rank}</span>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Student's Rank Section */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl mx-4 p-4 border border-white/20 mb-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center font-black text-[#FF6B35]">
              {data.findIndex(p => p.name === "Ahmad Danial") + 1 || "4"}
            </div>
            <div>
              <p className="text-white/60 text-[10px] uppercase font-bold tracking-wider">Your Position</p>
              <p className="text-white font-bold text-sm">Ahmad Danial</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-white font-black text-lg">245 pts</p>
            <p className="text-white/40 text-[9px]">+12 from yesterday</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
