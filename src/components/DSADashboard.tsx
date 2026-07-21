"use client";

import { useState } from "react";
import { Award, CheckCircle, Code, Zap, Flame, Brain, Database, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

interface TopicProgress {
  name: string;
  solved: number;
  total: number;
  color: string;
  icon: React.ReactNode;
}

const TOPICS: TopicProgress[] = [
  { name: "Array & String Solutions", solved: 55, total: 60, color: "from-cyan-400 to-blue-500", icon: <Code size={15} className="text-cyan-400" /> },
  { name: "Tree & Graph Architectures", solved: 40, total: 50, color: "from-purple-400 to-indigo-500", icon: <Brain size={15} className="text-purple-400" /> },
  { name: "Dynamic Programming Optima", solved: 22, total: 30, color: "from-pink-400 to-rose-500", icon: <Zap size={15} className="text-pink-400" /> },
  { name: "System Design Blueprints", solved: 18, total: 20, color: "from-emerald-400 to-teal-500", icon: <Database size={15} className="text-emerald-400" /> },
  { name: "SQL & Relational Tuning", solved: 25, total: 25, color: "from-amber-400 to-orange-500", icon: <CheckCircle size={15} className="text-amber-400" /> },
];

const generateHeatmap = () => {
  const grid = [];
  const activityLevels = [0, 0, 1, 1, 2, 2, 3, 4, 3, 2, 1, 0, 2, 3, 4, 3, 2, 4];
  let levelIdx = 0;
  for (let w = 0; w < 24; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const lvl = activityLevels[(levelIdx + (w * 3 + d * 5)) % activityLevels.length];
      week.push(lvl);
      levelIdx++;
    }
    grid.push(week);
  }
  return grid;
};

export default function DSADashboard() {
  const heatmapData = generateHeatmap();
  const [hoveredCell, setHoveredCell] = useState<{ week: number; day: number; value: number } | null>(null);

  return (
    <div className="w-full space-y-8">
      {/* Overview Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* LeetCode count */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-void-card/65 backdrop-blur-md border border-void-border hover:border-purple-500/30 transition-all duration-300 p-8 rounded-3xl flex items-center justify-between shadow-xl relative overflow-hidden group"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500 opacity-30 group-hover:opacity-100 transition-opacity" />
          <div className="space-y-2 text-left relative z-10">
            <p className="text-txt-muted text-xs font-mono uppercase tracking-widest">Algorithmic Solutions</p>
            <h4 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 font-display tracking-tight">200+</h4>
            <p className="text-txt-desc text-xs flex items-center gap-1.5 font-mono">
              <Flame size={12} className="text-orange-400 animate-pulse" />
              <span>150+ Consecutive Days Active</span>
            </p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-300">
            <Code className="text-purple-400" size={24} />
          </div>
        </motion.div>

        {/* Structured maps */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-void-card/65 backdrop-blur-md border border-void-border hover:border-cyan-500/30 transition-all duration-300 p-8 rounded-3xl flex items-center justify-between shadow-xl relative overflow-hidden group"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-30 group-hover:opacity-100 transition-opacity" />
          <div className="space-y-2 text-left relative z-10">
            <p className="text-txt-muted text-xs font-mono uppercase tracking-widest">Interview Frameworks</p>
            <h4 className="text-2xl sm:text-3xl font-black text-txt-title font-display tracking-tight">Blind 75 &amp; Lists</h4>
            <p className="text-txt-desc text-xs font-mono">100% roadmap verification metrics</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-300">
            <CheckCircle className="text-cyan-400" size={24} />
          </div>
        </motion.div>

        {/* Database Cert */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-void-card/65 backdrop-blur-md border border-void-border hover:border-amber-500/30 transition-all duration-300 p-8 rounded-3xl flex items-center justify-between shadow-xl relative overflow-hidden group"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500 opacity-30 group-hover:opacity-100 transition-opacity" />
          <div className="space-y-2 text-left relative z-10">
            <p className="text-txt-muted text-xs font-mono uppercase tracking-widest">Core Credentials</p>
            <h4 className="text-2xl sm:text-3xl font-black text-txt-title font-display tracking-tight">SQL Advanced</h4>
            <p className="text-txt-desc text-xs font-mono">HackerRank &amp; SkillNation certified</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20 shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-300">
            <Award className="text-amber-400" size={24} />
          </div>
        </motion.div>
      </div>

      {/* Heatmap Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-void-card/60 backdrop-blur-md border border-void-border p-8 rounded-3xl shadow-xl space-y-6 relative"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1 text-left">
            <h5 className="text-lg sm:text-xl font-extrabold text-txt-title font-display tracking-tight flex items-center gap-2">
              Operational Heatmap
              <span className="text-[10px] font-mono bg-purple-500/15 border border-purple-500/25 px-2 py-0.5 rounded-full text-purple-300 font-normal">Active telemetry</span>
            </h5>
            <p className="text-txt-desc text-xs sm:text-sm font-mono">Visualizing problem solving consistency per week</p>
          </div>
          
          <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-txt-muted font-mono">
            <span>Less</span>
            <span className="w-3.5 h-3.5 bg-void rounded-[3px] border border-void-border" />
            <span className="w-3.5 h-3.5 bg-purple-950/70 rounded-[3px]" />
            <span className="w-3.5 h-3.5 bg-purple-800/80 rounded-[3px]" />
            <span className="w-3.5 h-3.5 bg-purple-500 rounded-[3px]" />
            <span className="w-3.5 h-3.5 bg-cyan-400 rounded-[3px]" />
            <span>More</span>
          </div>
        </div>

        {/* Heatmap Grid Container */}
        <div className="relative overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
          <div className="flex gap-[5px] min-w-[580px] justify-between">
            {heatmapData.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[5px]">
                {week.map((level, dIdx) => {
                  let colorClass = "bg-void hover:bg-zinc-800/50";
                  if (level === 1) colorClass = "bg-purple-950/60";
                  if (level === 2) colorClass = "bg-purple-800/70";
                  if (level === 3) colorClass = "bg-purple-500";
                  if (level === 4) colorClass = "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.3)]";

                  return (
                    <motion.div
                      key={dIdx}
                      whileHover={{ scale: 1.25, zIndex: 10 }}
                      onMouseEnter={() => setHoveredCell({ week: wIdx, day: dIdx, value: level })}
                      onMouseLeave={() => setHoveredCell(null)}
                      className={`w-3.5 h-3.5 rounded-[3px] cursor-pointer transition-colors duration-150 border border-void-border/10 ${colorClass}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>

          {/* Tooltip Overlay */}
          {hoveredCell && (
            <div className="absolute top-[-38px] left-1/2 transform -translate-x-1/2 bg-void-card border border-void-border px-3.5 py-1.5 rounded-xl text-[10px] text-txt-desc font-mono shadow-2xl z-20 pointer-events-none flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
              Week {hoveredCell.week + 1}, Day {hoveredCell.day + 1}: <span className="text-txt-title font-bold">{hoveredCell.value === 0 ? "0" : hoveredCell.value * 2} solved</span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Topic Mastery Tracker */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-void-card/60 backdrop-blur-md border border-void-border p-8 rounded-3xl shadow-xl space-y-6"
      >
        <div className="space-y-1 text-left">
          <h5 className="text-lg sm:text-xl font-extrabold text-txt-title font-display tracking-tight">Algorithmic Mastery</h5>
          <p className="text-txt-desc text-xs sm:text-sm font-mono">Performance metrics mapped across core computational tracks</p>
        </div>

        <div className="space-y-6 text-left">
          {TOPICS.map((topic, index) => {
            const percentage = Math.round((topic.solved / topic.total) * 100);
            return (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm text-txt-desc font-mono">
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 bg-void border border-void-border rounded-lg shadow-sm">
                      {topic.icon}
                    </div>
                    <span className="font-bold text-txt-title text-sm">{topic.name}</span>
                  </div>
                  <span className="text-txt-muted text-xs font-semibold bg-void px-2 py-0.5 rounded border border-void-border">
                    {topic.solved} / {topic.total} ({percentage}%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-void border border-void-border rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: index * 0.1, ease: "easeOut" }}
                    className={`h-full rounded-full bg-gradient-to-r ${topic.color}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

