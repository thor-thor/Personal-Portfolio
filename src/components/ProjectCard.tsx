"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Cpu, Server, Search, Layers, Zap, Briefcase, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  id: string;
  title: string;
  category: string;
  period: string;
  tags: string[];
  description: string;
  problem: string;
  solution: string;
  challenges: string;
  contributions: string;
  metrics: { label: string; value: string; detail: string }[];
  github: string;
  demo?: string;
  icon: React.ReactNode;
  accent: string;
  renderArchitecture: () => React.ReactNode;
}

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const PROJECTS_DATA: Project[] = [
  {
    id: "ai-inference",
    title: "Distributed AI Inference & Real-Time Analytics Platform",
    category: "Distributed Systems & Machine Learning",
    period: "Oct 2025 - Apr 2026",
    tags: ["Python", "FastAPI", "React.js", "PostgreSQL", "Redis", "Docker", "GitHub Actions", "Scikit-learn"],
    description: "Architected a distributed, multi-service machine learning system running 3 concurrent inference models (Logistic Regression, K-Means clustering, Isolation Forest anomaly detection). Deployed via Docker with factory and repository design patterns.",
    problem: "ML inference servers often face scaling bottlenecks, blocking main request thread pools and increasing latency under concurrent requests.",
    solution: "Built a stateless, distributed microservice setup using FastAPI async endpoints and multi-threaded processing. Optimized the PostgreSQL database layer using indexes based on EXPLAIN ANALYZE and implemented distributed Redis caching.",
    challenges: "Handling thread safety for multiple ML model loads in async scopes, which threatened memory stability during peak traffic spikes.",
    contributions: "Authored async routes, set up Docker modules, engineered Redis caching parameters, and implemented factory pattern structures.",
    metrics: [
      { label: "P95 Latency", value: "-40%", detail: "Reduced via async endpoints and thread pools" },
      { label: "Query Speed", value: "-60%", detail: "Cut down through index optimization & caching" },
      { label: "Precision", value: "89%", detail: "Achieved on concurrent ML inferences" },
    ],
    github: "https://github.com/thor-thor",
    icon: <Cpu className="text-purple-400" size={28} />,
    accent: "purple",
    renderArchitecture: () => (
      <div className="w-full bg-void-card/90 border border-void-border rounded-xl p-6 font-mono text-xs text-txt-desc space-y-4">
        <p className="text-sm text-purple-400 font-bold border-b border-void-border pb-1.5 flex items-center gap-1.5">
          <Layers size={14} /> System Topology
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
          <div className="border border-void-border bg-void-card px-4 py-2 rounded text-center w-full sm:w-32 text-txt-title">
            React Frontend
          </div>
          <span className="text-txt-muted text-sm">➔</span>
          <div className="border border-purple-500 bg-purple-950/20 px-4 py-2 rounded text-center w-full sm:w-36 text-purple-300">
            FastAPI Router
          </div>
          <span className="text-txt-muted text-sm">➔</span>
          <div className="flex flex-col gap-1.5 w-full sm:w-44">
            <div className="border border-void-border bg-void-card p-1.5 rounded text-center text-[10px]">Logistic Reg. (Classify)</div>
            <div className="border border-void-border bg-void-card p-1.5 rounded text-center text-[10px]">K-Means (Clustering)</div>
            <div className="border border-void-border bg-void-card p-1.5 rounded text-center text-[10px]">Isolation Forest (Anomaly)</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 border-t border-void-border pt-2 text-[10px] text-txt-muted">
          <div>📁 Database: PostgreSQL + Index (EXPLAIN ANALYZE)</div>
          <div>⚡ Caching: Redis key-value cache layer</div>
        </div>
      </div>
    ),
  },
  {
    id: "ordermesh",
    title: "OrderMesh - Event-Driven Order Processing Pipeline",
    category: "System Architecture & Message Queues",
    period: "May 2026 - Jul 2026",
    tags: ["Python", "FastAPI", "RabbitMQ", "PostgreSQL", "Redis", "Docker", "Saga Pattern", "Microservices"],
    description: "Engineered a database-per-service microservices system (Order, Inventory, Payment, Notification) coordinated via RabbitMQ pub/sub exchanges following a choreography-based Saga pattern to guarantee transactional consistency.",
    problem: "Maintaining database consistency across multiple microservices without locking resources or introducing single-point-of-failure coordinators.",
    solution: "Designed independent message consumers utilizing RabbitMQ pub/sub routing. Managed microservice workflows using compensating transactions (Saga Pattern) to rollback state, combined with idempotent consumers and exponential-backoff retries.",
    challenges: "Resolving racing states between the Inventory check and Payment completion tasks under high message counts.",
    contributions: "Architected choreographed Saga patterns, configured RabbitMQ topic exchanges, and coded exponential-backoff retry policies.",
    metrics: [
      { label: "Microservices", value: "4 Services", detail: "Order, Inventory, Payment, Notification" },
      { label: "Data Safety", value: "Compensating", detail: "Choreographed rollbacks on transaction failure" },
      { label: "Reliability", value: "Idempotent", detail: "Deduplication keys & DLQ retry channels" },
    ],
    github: "https://github.com/thor-thor",
    icon: <Server className="text-emerald-400" size={28} />,
    accent: "emerald",
    renderArchitecture: () => (
      <div className="w-full bg-void-card/90 border border-void-border rounded-xl p-6 font-mono text-xs text-txt-desc space-y-4">
        <p className="text-sm text-emerald-400 font-bold border-b border-void-border pb-1.5 flex items-center gap-1.5">
          <Layers size={14} /> Choreographed Saga Flow
        </p>
        <div className="space-y-2 py-2">
          <div className="flex items-center gap-2">
            <span className="w-20 text-right text-[10px] text-txt-muted">Order Create</span>
            <div className="border border-void-border bg-void-card px-2.5 py-1.5 rounded text-txt-title text-[10px]">Order Service</div>
            <span className="text-emerald-400 text-sm font-bold">➔</span>
            <div className="border border-emerald-500 bg-emerald-950/20 px-2.5 py-1.5 rounded text-emerald-300 text-[10px]">RabbitMQ Exchange</div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-20 text-right text-[10px] text-txt-muted">Validation</span>
            <div className="border border-void-border bg-void-card px-2.5 py-1.5 rounded text-txt-title text-[10px]">Inventory Service</div>
            <span className="text-txt-muted text-sm">➔</span>
            <div className="border border-void-border bg-void-card px-2.5 py-1.5 rounded text-txt-title text-[10px]">Payment Service</div>
            <span className="text-red-400 text-sm font-bold">➔</span>
            <div className="border border-red-950 bg-red-950/10 text-red-400 px-2.5 py-1.5 rounded text-[10px] font-semibold">Compensating Rollback</div>
          </div>
        </div>
        <div className="border-t border-void-border pt-2 text-[10px] text-txt-muted">
          * Consumers feature exponential-backoff with dead-letter queue (DLQ) replay routing.
        </div>
      </div>
    ),
  },
  {
    id: "nlp-search",
    title: "Scalable NLP Search & Intelligent Matching System",
    category: "Natural Language Processing & Data Mining",
    period: "Feb 2026 - May 2026",
    tags: ["Python", "Node.js", "PostgreSQL", "spaCy", "TF-IDF", "LLM API", "Full-Text Search", "Vector Score"],
    description: "Designed and implemented a scalable NLP data mining pipeline incorporating spaCy entity recognition, TF-IDF cosine similarity matches, and PostgreSQL tsvector indexes for low-latency matches.",
    problem: "Basic keyword searching in recruitment systems struggles with synonyms and misses context, leading to poor candidate-to-role matching.",
    solution: "Constructed an entity extraction and vector scoring pipeline. Integrated spaCy for named entities, TF-IDF for cosine similarity metrics, and B-tree / full-text indexing in PostgreSQL. Added LLM API re-ranking as an analytics enhancer.",
    challenges: "Optimizing regex parsing delays and managing API rate limits on LLM re-ranking queries for bulk imports.",
    contributions: "Built PostgreSQL database schemas, optimized tsvector search queries, and configured secure API keys/controllers.",
    metrics: [
      { label: "Accuracy", value: "+35%", detail: "Match precision improvement over baseline query" },
      { label: "Query Speed", value: "<100ms", detail: "Across 1000+ data nodes via tsvector indexes" },
      { label: "Entities Types", value: "10+", detail: "Tracked with rate-limited API security" },
    ],
    github: "https://github.com/thor-thor",
    icon: <Search className="text-cyan-400" size={28} />,
    accent: "cyan",
    renderArchitecture: () => (
      <div className="w-full bg-void-card/90 border border-void-border rounded-xl p-6 font-mono text-xs text-txt-desc space-y-4">
        <p className="text-sm text-cyan-400 font-bold border-b border-void-border pb-1.5 flex items-center gap-1.5">
          <Layers size={14} /> NLP Mining Pipeline
        </p>
        <div className="flex flex-col sm:flex-row items-stretch gap-2 py-1">
          <div className="border border-void-border bg-void-card p-2.5 rounded text-center text-[10px] flex-1">
            Raw CV / Job Data
          </div>
          <div className="flex items-center justify-center text-cyan-400 text-xs font-bold">➔</div>
          <div className="border border-cyan-500 bg-cyan-950/10 p-2.5 rounded text-center text-[10px] flex-1 text-cyan-300">
            spaCy Entity Extractor
          </div>
          <div className="flex items-center justify-center text-cyan-400 text-xs font-bold">➔</div>
          <div className="border border-void-border bg-void-card p-2.5 rounded text-center text-[10px] flex-1">
            TF-IDF Vector Scorer (Cosine)
          </div>
          <div className="flex items-center justify-center text-cyan-400 text-xs font-bold">➔</div>
          <div className="border border-void-border bg-void-card/60 p-2.5 rounded text-center text-[10px] flex-1">
            LLM API Ranker
          </div>
        </div>
        <div className="border-t border-void-border pt-2 text-[10px] text-txt-muted">
          ⚙️ PostgreSQL: B-tree indexes, `tsvector` queries, rate-limited REST controllers.
        </div>
      </div>
    ),
  },
  {
    id: "talentsphere",
    title: "TalentSphere - AI-Powered Job Portal",
    category: "Full-Stack AI Platform",
    period: "Jun 2024 - Nov 2024",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "NLP Models", "REST APIs", "JWT", "Multer"],
    description: "An AI-enhanced recruitment portal featuring secure role-based access for job seekers, recruiters, and administrators. Integrates resume parsing algorithms and database-driven candidates recommendation.",
    problem: "Recruiters suffer manual review fatigue sorting resume PDFs, while job seekers face poor alignment with listed descriptions.",
    solution: "Designed normal database schemas using PostgreSQL for fast lookup joins. Built dynamic Dashboards for profiles, application listings, and resume parser interfaces. Coded REST APIs using Node.js/Express, JWT auth, and Multer file handlers.",
    challenges: "Extracting semantic structural details from diverse PDF formats without losing format markers or breaking character encodings.",
    contributions: "Programmed Express controller routes, modeled candidates and jobs database relations, and built responsive React user dashboard components.",
    metrics: [
      { label: "Matches Accuracy", value: "85%", detail: "Alignment score using profile data & resume matching" },
      { label: "Query Speed", value: "<150ms", detail: "Optimized candidate dashboard listings lookup" },
      { label: "Access Security", value: "RBAC", detail: "Role-based control (Seeker, Recruiter, Admin)" },
    ],
    github: "https://github.com/thor-thor/TalentSphere--AI-based-Job-Portal.git",
    icon: <Briefcase className="text-emerald-400" size={28} />,
    accent: "emerald",
    renderArchitecture: () => (
      <div className="w-full bg-void-card/90 border border-void-border rounded-xl p-6 font-mono text-xs text-txt-desc space-y-4">
        <p className="text-sm text-emerald-400 font-bold border-b border-void-border pb-1.5 flex items-center gap-1.5">
          <Layers size={14} /> TalentSphere Component Flow
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
          <div className="border border-void-border bg-void-card px-3 py-1.5 rounded text-center w-full sm:w-32 text-[10px] text-txt-title">
            Dashboard UI (React)
          </div>
          <span className="text-txt-muted">➔</span>
          <div className="border border-emerald-500 bg-emerald-950/20 px-3 py-1.5 rounded text-center w-full sm:w-36 text-emerald-300 text-[10px]">
            Express API (JWT)
          </div>
          <span className="text-txt-muted">➔</span>
          <div className="border border-void-border bg-void-card px-3 py-1.5 rounded text-center w-full sm:w-32 text-[10px]">
            NLP Matcher & Postgres
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 border-t border-void-border pt-2 text-[10px] text-txt-muted">
          <div>🎛️ Dashboards: Candidate, Recruiter, Admin views</div>
          <div>📁 Storage: Relational schema using PostgreSQL</div>
        </div>
      </div>
    ),
  },
  {
    id: "luxemart",
    title: "LuxeMart - Full-Stack E-Commerce Platform",
    category: "Full-Stack Web Application",
    period: "Jan 2025 - Apr 2025",
    tags: ["React", "FastAPI", "PostgreSQL", "JWT Sessions", "REST APIs", "AI Product Feeds", "Tailwind CSS"],
    description: "A premium full-stack retail portal incorporating structured catalog filters, interactive item wishlists, secure JWT tokens auth, cart coordination, and product recommendations.",
    problem: "Real-time updates to stock counts and shopping cart states often run into database lock issues and slow load speeds during seasonal checkouts.",
    solution: "Designed FastAPI backends with async query managers. Structured optimized indexing on item tables to allow sorting by tags, price ranges, and search keywords. Developed an attractive UI with responsive animations.",
    challenges: "Merging offline local storage guest carts into secure registered account records during user login flows.",
    contributions: "Programmed FastAPI endpoints, implemented authentication filters, coded catalog indexers, and designed payment status simulated steps.",
    metrics: [
      { label: "Load Speed", value: "Sub-180ms", detail: "Fast catalog query return using indexed lookups" },
      { label: "Theme Integrity", value: "100%", detail: "Fully synchronized light and dark mode stylesheets" },
      { label: "Data Pipeline", value: "Async", detail: "FastAPI non-blocking worker queries" },
    ],
    github: "https://github.com/thor-thor/LuxeMart-AI-Ecommerce.git",
    icon: <ShoppingCart className="text-cyan-400" size={28} />,
    accent: "cyan",
    renderArchitecture: () => (
      <div className="w-full bg-void-card/90 border border-void-border rounded-xl p-6 font-mono text-xs text-txt-desc space-y-4">
        <p className="text-sm text-cyan-400 font-bold border-b border-void-border pb-1.5 flex items-center gap-1.5">
          <Layers size={14} /> LuxeMart Routing Architecture
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
          <div className="border border-void-border bg-void-card px-3 py-1.5 rounded text-center w-full sm:w-32 text-[10px] text-txt-title">
            React App (Catalog/Cart)
          </div>
          <span className="text-txt-muted">➔</span>
          <div className="border border-cyan-500 bg-cyan-950/20 px-3 py-1.5 rounded text-center w-full sm:w-36 text-cyan-300 text-[10px]">
            FastAPI Auth / Order Routes
          </div>
          <span className="text-txt-muted">➔</span>
          <div className="border border-void-border bg-void-card px-3 py-1.5 rounded text-center w-full sm:w-32 text-[10px]">
            PostgreSQL DB Schema
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 border-t border-void-border pt-2 text-[10px] text-txt-muted">
          <div>🛍️ Features: Cart, Wishlist, Product Catalog, Filters</div>
          <div>🛡️ Security: Password hashing, sanitized inputs, JWT auth</div>
        </div>
      </div>
    ),
  },
];

export default function ProjectCard() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="grid grid-cols-1 gap-12">
      {PROJECTS_DATA.map((project) => {
        const isExpanded = expandedId === project.id;
        const colorBorderClass = 
          project.accent === "purple" ? "hover:border-purple-500/40" :
          project.accent === "emerald" ? "hover:border-emerald-500/40" :
          "hover:border-cyan-500/40";

        const textAccentClass = 
          project.accent === "purple" ? "text-purple-400" :
          project.accent === "emerald" ? "text-emerald-400" :
          "text-cyan-400";

        const accentGlow = 
          project.accent === "purple" ? "shadow-purple-500/5 border-purple-500/10" :
          project.accent === "emerald" ? "shadow-emerald-500/5 border-emerald-500/10" :
          "shadow-cyan-500/5 border-cyan-500/10";

        return (
          <div
            key={project.id}
            className={`w-full bg-void-card border border-void-border rounded-3xl overflow-hidden shadow-xl transition-all duration-300 ${colorBorderClass} ${isExpanded ? "ring-1 ring-purple-500/20" : ""}`}
          >
            {/* Header Content */}
            <div className="p-8 md:p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex gap-5 items-start">
                <div className={`p-4.5 rounded-2xl bg-void-card border ${accentGlow} flex items-center justify-center shrink-0`}>
                  {project.icon}
                </div>
                <div className="space-y-1.5 text-left">
                  <span className={`text-xs md:text-sm font-extrabold uppercase tracking-widest ${textAccentClass}`}>
                    {project.category}
                  </span>
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-txt-title leading-tight font-display">
                    {project.title}
                  </h4>
                  <p className="text-txt-muted text-sm font-mono">{project.period}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 w-full md:w-auto">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-3 border border-void-border hover:border-void-border-hover bg-void-card rounded-xl text-txt-desc hover:text-txt-title text-sm font-semibold transition-all"
                >
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                </a>
                <button
                  onClick={() => toggleExpand(project.id)}
                  className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold border ${isExpanded ? "bg-purple-500 border-purple-500 text-white" : "border-void-border text-txt-desc bg-void-card hover:bg-void-card/65"} transition-all duration-300`}
                >
                  <span>{isExpanded ? "Collapse" : "Blueprint"}</span>
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
              </div>
            </div>

            {/* Quick description & tech list */}
            <div className="px-8 md:px-10 pb-8 border-b border-void-border">
              <p className="text-txt-desc text-lg leading-relaxed max-w-5xl text-left">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2.5 mt-5">
                {project.tags.map((t) => (
                  <span key={t} className="text-sm font-semibold font-mono text-txt-muted bg-void border border-void-border px-3 py-1 rounded-md">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Expandable Technical Sheets */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="p-8 md:p-10 bg-void-card border-t border-void-border space-y-8">
                    {/* Grid showing metrics & Details */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {/* Problem / Solution Column */}
                      <div className="md:col-span-2 space-y-5 text-left leading-relaxed">
                        <div className="space-y-2">
                          <h5 className="text-sm font-bold text-txt-muted uppercase tracking-wider flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                            Engineering Challenge
                          </h5>
                          <p className="text-txt-desc text-base sm:text-lg pl-4 border-l border-red-500/20 leading-relaxed">
                            {project.problem}
                          </p>
                        </div>
                        <div className="space-y-2 pt-2">
                          <h5 className="text-sm font-bold text-txt-muted uppercase tracking-wider flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Solution &amp; Implementation
                          </h5>
                          <p className="text-txt-desc text-base sm:text-lg pl-4 border-l border-emerald-500/20 leading-relaxed">
                            {project.solution}
                          </p>
                        </div>
                        <div className="space-y-2 pt-2">
                          <h5 className="text-sm font-bold text-txt-muted uppercase tracking-wider flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                            Technical Bottleneck Solved
                          </h5>
                          <p className="text-txt-desc text-base sm:text-lg pl-4 border-l border-purple-500/20 leading-relaxed">
                            {project.challenges}
                          </p>
                        </div>
                        <div className="space-y-2 pt-2">
                          <h5 className="text-sm font-bold text-txt-muted uppercase tracking-wider flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                            My Contributions
                          </h5>
                          <p className="text-txt-desc text-base sm:text-lg pl-4 border-l border-cyan-500/20 leading-relaxed">
                            {project.contributions}
                          </p>
                        </div>
                      </div>

                      {/* Performance Metrics Column */}
                      <div className="bg-void-card border border-void-border p-6 rounded-2xl space-y-4">
                        <h5 className="text-sm font-bold text-txt-muted uppercase tracking-wider flex items-center gap-1.5 border-b border-void-border pb-2.5 text-left">
                          <Zap size={14} className="text-amber-400" />
                          System Metrics
                        </h5>
                        <div className="space-y-5 text-left">
                          {project.metrics.map((metric, mIdx) => (
                            <div key={mIdx} className="flex justify-between items-start gap-4">
                              <div>
                                <p className="text-txt-title font-bold text-sm leading-snug">{metric.label}</p>
                                <p className="text-xs text-txt-muted mt-0.5 leading-snug">{metric.detail}</p>
                              </div>
                              <span className={`font-mono text-sm font-bold bg-void-card px-2.5 py-1 rounded border border-void-border shrink-0 ${textAccentClass}`}>
                                {metric.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Architecture diagram section */}
                    <div className="space-y-3.5">
                      <h5 className="text-sm font-bold text-txt-muted uppercase tracking-wider text-left">
                        Architecture Blueprint Flowchart
                      </h5>
                      {project.renderArchitecture()}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
