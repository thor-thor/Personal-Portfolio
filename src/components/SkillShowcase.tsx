"use client";

import { Terminal, Code, Cpu, Database, Binary, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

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
    icon: <Code size={20} className="text-cyan-400" />,
    accent: "from-cyan-400 via-blue-500 to-indigo-600",
    tags: ["Python", "Java", "JavaScript (ES6+)", "C++", "SQL", "Go (basics)"],
    description: "Core scripting, object-oriented, and system level languages used for API development, scripting pipelines, and query designs.",
  },
  {
    title: "CS Fundamentals & Logic",
    icon: <Binary size={20} className="text-purple-400" />,
    accent: "from-purple-400 via-pink-500 to-red-500",
    tags: [
      "Data Structures & Algorithms",
      "System Design Architecture",
      "Distributed Orchestrations",
      "Concurrency & Multithreading",
      "OOP Design Principles",
      "DBMS Core Structures",
      "Operating Systems Logic",
      "Computer Networks",
      "Performance Profiling",
    ],
    description: "Strong structural foundations for writing highly efficient, scalable, and thread-safe distributed modules.",
  },
  {
    title: "Systems & Backend Engine",
    icon: <Terminal size={20} className="text-emerald-400" />,
    accent: "from-emerald-400 via-teal-500 to-cyan-500",
    tags: [
      "FastAPI (Async)",
      "Node.js",
      "Express.js",
      "RabbitMQ (Pub/Sub)",
      "Redis Distributed Cache",
      "Microservices (Saga)",
      "REST API Design Standards",
      "Idempotency Controls",
    ],
    description: "Designing event-driven message architectures, optimizing route performance, and coordinating microservice networks.",
  },
  {
    title: "AI / ML & Pipeline Ops",
    icon: <Cpu size={20} className="text-pink-400" />,
    accent: "from-pink-400 via-rose-500 to-amber-500",
    tags: [
      "Scikit-learn",
      "spaCy NLP Model Engine",
      "TF-IDF Vector Alignments",
      "LLM / GenAI integrations",
      "LangChain Modules",
      "RAG Implementations",
      "Model Inference Testing",
      "Logistic Regression",
      "K-Means",
      "Isolation Forest",
    ],
    description: "Building natural language processing data pipelines, anomaly detection filters, and semantic search vector weights.",
  },
  {
    title: "Data & Storage Topologies",
    icon: <Database size={20} className="text-amber-400" />,
    accent: "from-amber-400 via-orange-500 to-rose-600",
    tags: [
      "PostgreSQL (Query Optimization)",
      "Explain Analyze Indexing",
      "tsvector Full-Text Search",
      "Redis Cache Layers",
      "MongoDB Collections",
      "Data Mining",
      "Pandas & NumPy Stack",
    ],
    description: "Database normalization schemas, complex full-text search indexing, cache invalidation systems, and query bottleneck diagnostics.",
  },
];

export default function SkillShowcase() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
      {SKILL_CATEGORIES.map((category, idx) => {
        // Wide visual balance
        const isWide = idx === 1 || idx === 3;
        
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`group relative bg-void-card/60 backdrop-blur-md border border-void-border hover:border-void-border-hover transition-all duration-300 p-8 rounded-3xl flex flex-col justify-between shadow-xl overflow-hidden ${isWide ? "lg:col-span-2" : ""}`}
          >
            {/* Background decorative glow on hover */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
            
            <div className="space-y-6 relative z-10">
              {/* Header */}
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-void border border-void-border text-txt-desc flex items-center justify-center shadow-md">
                  {category.icon}
                </div>
                <h4 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-txt-title tracking-tight font-display">
                  {category.title}
                </h4>
              </div>

              <p className="text-txt-desc text-sm sm:text-base leading-relaxed text-left">
                {category.description}
              </p>

              {/* Node Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {category.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-sm sm:text-base font-semibold font-mono text-txt-desc bg-void/65 border border-void-border px-3 py-2 rounded-xl transition-all duration-200 hover:text-txt-title hover:border-void-border-hover hover:bg-void-card flex items-center gap-1.5"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/60 group-hover:bg-cyan-400 group-hover:animate-pulse" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Glow Accent Progress bar */}
            <div className="w-full h-1 bg-void border border-void-border rounded-full overflow-hidden mt-8">
              <div className={`h-full w-0 group-hover:w-full transition-all duration-700 bg-gradient-to-r ${category.accent}`} />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
