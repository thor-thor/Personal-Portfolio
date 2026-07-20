"use client";

import { Briefcase, GraduationCap, Microscope, Calendar } from "lucide-react";

interface TimelineItem {
  type: "work" | "research" | "education";
  title: string;
  subtitle: string;
  period: string;
  details: string[];
  badge?: string;
  icon: React.ReactNode;
}

const TIMELINE_ITEMS: TimelineItem[] = [
  {
    type: "research",
    title: "Deep Learning Researcher",
    subtitle: "International Journal · SPPU (Supervised by Prof. Vibha Upadhya)",
    period: "2024 - 2025",
    badge: "Under Review: IJITCS PAPER022218-1",
    icon: <Microscope className="text-purple-400" size={20} />,
    details: [
      "Designed systematic benchmarks comparing CNN, RNN, Transformer, and LLM architectures across performance, latency, and compute efficiency metrics.",
      "Analyzed scalability bottlenecks and distributed inference trade-offs across 4 industry verticals.",
      "Applied distributed data pipeline principles and systems reliability to real-world AI architecture decisions.",
      "Published findings on large-scale AI system design patterns and responsible AI practices.",
    ],
  },
  {
    type: "work",
    title: "Software Developer Intern (Frontend)",
    subtitle: "NewSoft Solutions",
    period: "Dec 2024 - May 2025",
    badge: "React & REST APIs",
    icon: <Briefcase className="text-emerald-400" size={20} />,
    details: [
      "Developed and shipped 10+ responsive React.js components and pages (dashboards, admin panels, login flows, product listings).",
      "Debugged system integration issues and REST API failures to ensure reliable frontend state rendering.",
      "Collaborated in agile sprints via Git branching, code reviews, and daily standups.",
    ],
  },
  {
    type: "education",
    title: "Master of Computer Applications (MCA)",
    subtitle: "KJEI's Trinity Academy of Engineering, Pune (SPPU)",
    period: "2024 - 2026",
    badge: "Distributed Systems & Algorithms",
    icon: <GraduationCap className="text-cyan-400" size={20} />,
    details: [
      "Core Coursework: Data Structures & Algorithms, Distributed Systems, Operating Systems, Computer Networks, DBMS, System Design, Machine Learning.",
      "Applying theoretical distributed systems structures to real-world event pipelines.",
    ],
  },
  {
    type: "education",
    title: "Bachelor of Science (B.Sc.) in Computer Science",
    subtitle: "Osmania University, Hyderabad",
    period: "2021 - 2024",
    badge: "CGPA: 8.77 | 2nd Rank in Batch",
    icon: <GraduationCap className="text-amber-400" size={20} />,
    details: [
      "Graduated with top academic standing (2nd Rank out of the entire CS cohort).",
      "Strong command over core logic, database design, OOP, and computing fundamentals.",
    ],
  },
];

export default function Experience() {
  return (
    <div className="relative max-w-4xl mx-auto pl-6 md:pl-10">
      {/* Central Line */}
      <div className="absolute left-6 md:left-10 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-cyan-500 to-zinc-800 -translate-x-1/2" />

      {/* Timeline Elements */}
      <div className="space-y-12">
        {TIMELINE_ITEMS.map((item, index) => {
          let dotBorder = "border-purple-500/30 bg-purple-950/40";
          if (item.type === "work") dotBorder = "border-emerald-500/30 bg-emerald-950/40";
          if (item.type === "education") dotBorder = "border-cyan-500/30 bg-cyan-950/40";

          return (
            <div key={index} className="relative group">
              {/* Dot Indicator */}
              <div className={`absolute left-[-26px] md:left-[-38px] top-1.5 w-8 h-8 rounded-full border-2 ${dotBorder} flex items-center justify-center -translate-x-1/2 z-10 transition-transform group-hover:scale-110 shadow-lg`}>
                {item.icon}
              </div>

              {/* Box Content */}
              <div className="bg-void-card border border-void-border hover:border-void-border-hover p-8 rounded-2xl shadow-xl transition-all duration-300 ml-2 group-hover:translate-x-1.5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-void-border pb-4 mb-5">
                  <div className="space-y-1.5 text-left">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h4 className="text-xl sm:text-2xl font-bold text-txt-title leading-snug font-display">{item.title}</h4>
                      {item.badge && (
                        <span className="text-[10px] font-bold uppercase tracking-widest bg-void border border-void-border text-txt-desc px-2.5 py-1 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-base sm:text-lg lg:text-xl font-semibold text-txt-desc">{item.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-txt-muted text-sm font-mono shrink-0">
                    <Calendar size={14} className="text-txt-muted" />
                    <span>{item.period}</span>
                  </div>
                </div>

                <ul className="space-y-3">
                  {item.details.map((detail, dIdx) => (
                    <li key={dIdx} className="text-txt-desc text-base sm:text-lg flex items-start gap-2.5 leading-relaxed text-left">
                      <span className="text-purple-400 shrink-0 select-none mt-1">↳</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
