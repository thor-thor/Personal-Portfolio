"use client";

import { useState } from "react";
import { Award, CheckCircle, Code, Zap, Flame, Brain, Database } from "lucide-react";
import { motion } from "framer-motion";

interface TopicProgress {
  name: string;
  solved: number;
  total: number;
  color: string;
  icon: React.ReactNode;
}

const TOPICS: TopicProgress[] = [
  { name: "Array & String", solved: 55, total: 60, color: "bg-cyan-500", icon: <Code size={16} className="text-cyan-400" /> },
  { name: "Tree & Graph", solved: 40, total: 50, color: "bg-purple-500", icon: <Brain size={16} className="text-purple-400" /> },
  { name: "Dynamic Programming", solved: 22, total: 30, color: "bg-pink-500", icon: <Zap size={16} className="text-pink-400" /> },
  { name: "System Design", solved: 18, total: 20, color: "bg-emerald-500", icon: <Database size={16} className="text-emerald-400" /> },
  { name: "SQL & Advanced Database", solved: 25, total: 25, color: "bg-amber-500", icon: <CheckCircle size={16} className="text-amber-400" /> },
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
    <div className="w-full space-y-10">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Solved Card */}
        <div className="bg-void-card border border-void-border hover:border-purple-500/30 transition-all duration-300 p-8 rounded-2xl flex items-center justify-between shadow-lg">
          <div className="space-y-1.5 text-left">
            <p className="text-txt-muted text-sm font-semibold uppercase tracking-wider">LeetCode Solved</p>
            <h4 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 font-display">200+</h4>
            <p className="text-txt-desc text-sm flex items-center gap-1">
              <Flame size={14} className="text-orange-400 animate-pulse" />
              <span>Consistency over 150+ days</span>
            </p>
          </div>
          <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 shrink-0">
            <Code className="text-purple-400" size={28} />
          </div>
        </div>

        {/* List status */}
        <div className="bg-void-card border border-void-border hover:border-cyan-500/30 transition-all duration-300 p-8 rounded-2xl flex items-center justify-between shadow-lg">
          <div className="space-y-1.5 text-left">
            <p className="text-txt-muted text-sm font-semibold uppercase tracking-wider">DSA Series</p>
            <h4 className="text-3xl font-extrabold text-txt-title font-display">Blind 75 &amp; LinkedIn</h4>
            <p className="text-txt-desc text-sm">Structured interview roadmap completed</p>
          </div>
          <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 shrink-0">
            <CheckCircle className="text-cyan-400" size={28} />
          </div>
        </div>

        {/* Global Rank/Contest equivalent */}
        <div className="bg-void-card border border-void-border hover:border-amber-500/30 transition-all duration-300 p-8 rounded-2xl flex items-center justify-between shadow-lg">
          <div className="space-y-1.5 text-left">
            <p className="text-txt-muted text-sm font-semibold uppercase tracking-wider">Certifications</p>
            <h4 className="text-3xl font-extrabold text-txt-title font-display">SQL Advanced</h4>
            <p className="text-txt-desc text-sm font-medium">Verified by HackerRank / SkillNation</p>
          </div>
          <div className="w-14 h-14 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20 shrink-0">
            <Award className="text-amber-400" size={28} />
          </div>
        </div>
      </div>

      {/* Heatmap Visualizer */}
      <div className="bg-void-card border border-void-border p-8 rounded-2xl shadow-lg space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-1 text-left">
            <h5 className="text-lg font-bold text-txt-title font-display">Coding Activity Heatmap</h5>
            <p className="text-txt-desc text-sm">Visualizing problem solving consistency per week</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-txt-muted font-mono">
            <span>Less</span>
            <span className="w-3 h-3 bg-zinc-800/80 rounded-sm border border-void-border" />
            <span className="w-3 h-3 bg-purple-950 rounded-sm" />
            <span className="w-3 h-3 bg-purple-800 rounded-sm" />
            <span className="w-3 h-3 bg-purple-500 rounded-sm" />
            <span className="w-3 h-3 bg-cyan-400 rounded-sm" />
            <span>More</span>
          </div>
        </div>

        {/* Heatmap Grid */}
        <div className="relative overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
          <div className="flex gap-[4px] min-w-[550px] justify-between">
            {heatmapData.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[4px]">
                {week.map((level, dIdx) => {
                  let colorClass = "bg-zinc-800/30";
                  if (level === 1) colorClass = "bg-purple-950/80";
                  if (level === 2) colorClass = "bg-purple-800/80";
                  if (level === 3) colorClass = "bg-purple-500";
                  if (level === 4) colorClass = "bg-cyan-400";

                  return (
                    <div
                      key={dIdx}
                      onMouseEnter={() => setHoveredCell({ week: wIdx, day: dIdx, value: level })}
                      onMouseLeave={() => setHoveredCell(null)}
                      className={`w-3.5 h-3.5 rounded-[2px] cursor-pointer transition-colors duration-150 ${colorClass} hover:ring-1 hover:ring-purple-400 border border-void-border/10`}
                    />
                  );
                })}
              </div>
            ))}
          </div>

          {/* Hover tooltip */}
          {hoveredCell && (
            <div className="absolute top-[-35px] left-1/2 transform -translate-x-1/2 bg-void-card border border-void-border px-3 py-1 rounded-md text-[11px] text-txt-desc font-mono shadow-xl z-20 pointer-events-none">
              Week {hoveredCell.week + 1}, Day {hoveredCell.day + 1}: {hoveredCell.value === 0 ? "No" : hoveredCell.value * 2} problems solved
            </div>
          )}
        </div>
      </div>

      {/* Topic Mastery Tracker */}
      <div className="bg-void-card border border-void-border p-8 rounded-2xl shadow-lg space-y-6">
        <div className="space-y-1 text-left">
          <h5 className="text-lg font-bold text-txt-title font-display">DSA Topic Progress</h5>
          <p className="text-txt-desc text-sm">Interview preparation category distribution</p>
        </div>

        <div className="space-y-5 text-left">
          {TOPICS.map((topic, index) => {
            const percentage = Math.round((topic.solved / topic.total) * 100);
            return (
              <div key={index} className="space-y-2.5">
                <div className="flex items-center justify-between text-sm sm:text-base text-txt-desc">
                  <div className="flex items-center gap-2.5">
                    {topic.icon}
                    <span className="font-bold text-txt-title text-base sm:text-lg">{topic.name}</span>
                  </div>
                  <span className="font-mono text-txt-muted text-sm sm:text-base">
                    {topic.solved}/{topic.total} ({percentage}%)
                  </span>
                </div>
                <div className="w-full h-3 bg-void border border-void-border rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${percentage}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className={`h-full rounded-full ${topic.color}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
