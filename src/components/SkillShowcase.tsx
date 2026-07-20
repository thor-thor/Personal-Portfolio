"use client";

import { Terminal, Code, Cpu, Database } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  accent: string;
  tags: string[];
  description: string;
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: <Code size={24} />,
    accent: "from-cyan-400 to-blue-500",
    tags: ["Python", "Java", "JavaScript (ES6+)", "C++", "SQL", "Go (basics)"],
    description: "Core scripting, object-oriented, and system level languages used for API development and data structures.",
  },
  {
    title: "CS Fundamentals & Core",
    icon: <Cpu size={24} />,
    accent: "from-purple-400 to-indigo-500",
    tags: [
      "Data Structures & Algorithms",
      "System Design",
      "Distributed Systems",
      "Concurrency & Multi-threading",
      "Software Design Patterns",
      "OOP",
      "DBMS",
      "OS",
      "Computer Networks",
      "Performance Profiling",
    ],
    description: "Strong structural foundations for writing highly efficient, scalable, and thread-safe algorithms.",
  },
  {
    title: "Systems & Backend",
    icon: <Terminal size={24} />,
    accent: "from-emerald-400 to-teal-500",
    tags: [
      "FastAPI",
      "Flask",
      "Node.js",
      "Express.js",
      "Microservices",
      "Async I/O",
      "REST API Design",
      "Distributed Caching",
      "Fault-Tolerant Design",
    ],
    description: "Designing event-driven architectures, optimizing route performance, and coordinating microservice networks.",
  },
  {
    title: "AI / ML & MLOps",
    icon: <Cpu size={24} />,
    accent: "from-pink-400 to-rose-500",
    tags: [
      "Scikit-learn",
      "spaCy NLP",
      "TF-IDF cosine similarity",
      "LLM / GenAI APIs",
      "LangChain",
      "RAG",
      "MLOps",
      "Weights & Biases",
      "Logistic Regression",
      "K-Means",
      "Isolation Forest",
    ],
    description: "Building natural language data pipelines, anomaly detection systems, and conversational AI features.",
  },
  {
    title: "Data & Storage Systems",
    icon: <Database size={24} />,
    accent: "from-amber-400 to-orange-500",
    tags: [
      "PostgreSQL (Query Tuning)",
      "Redis Caching",
      "MongoDB",
      "Explain Analyze Indexing",
      "Full-Text Search (tsvector)",
      "Data Mining",
      "Pandas / NumPy",
      "Power BI",
    ],
    description: "Schema normalization, complex full-text search index setups, query bottleneck resolution, and caching layers.",
  },
];

export default function SkillShowcase() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {SKILL_CATEGORIES.map((category, idx) => {
        const isWide = idx === 1 || idx === 3;
        return (
          <div
            key={idx}
            className={`group bg-void-card border border-void-border hover:border-void-border-hover transition-all duration-300 p-8 rounded-2xl flex flex-col justify-between shadow-xl ${isWide ? "lg:col-span-2" : ""}`}
          >
            <div className="space-y-5">
              {/* Header */}
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-void border border-void-border text-txt-desc flex items-center justify-center shadow-sm">
                  {category.icon}
                </div>
                <h4 className="text-xl sm:text-2xl font-bold text-txt-title tracking-wide font-display">{category.title}</h4>
              </div>

              <p className="text-txt-desc text-sm sm:text-base leading-relaxed text-left">{category.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2.5 pt-3">
                {category.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs sm:text-sm lg:text-base font-semibold font-mono text-txt-desc bg-void border border-void-border px-3 py-1.5 rounded-md transition-all duration-200 hover:text-txt-title hover:border-void-border-hover"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Accent Line */}
            <div className="w-full h-1 bg-void border border-void-border rounded-full overflow-hidden mt-8">
              <div className={`h-full w-0 group-hover:w-full transition-all duration-700 bg-gradient-to-r ${category.accent}`} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
