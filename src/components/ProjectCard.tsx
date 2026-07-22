"use client";

import { useState } from "react";
import { 
  ChevronDown, 
  ChevronUp, 
  Cpu, 
  Server, 
  Search, 
  Layers, 
  Zap, 
  Briefcase, 
  ShoppingCart, 
  ExternalLink,
  Code,
  CheckCircle,
  HelpCircle,
  Play
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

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
  imagePath: string;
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
    title: "Distributed AI Inference Platform",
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
    icon: <Cpu className="text-purple-400" size={24} />,
    accent: "purple",
    imagePath: "/images/project_ai_inference.png",
    renderArchitecture: () => (
      <div className="w-full bg-void-card/90 border border-void-border rounded-2xl p-6 font-mono text-xs text-txt-desc space-y-4 shadow-inner">
        <p className="text-sm text-purple-400 font-bold border-b border-void-border pb-2.5 flex items-center gap-2">
          <Layers size={14} /> System Topology
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
          <div className="border border-void-border bg-void/50 px-4 py-2.5 rounded-xl text-center w-full sm:w-32 text-txt-title font-semibold shadow-sm">
            React Frontend
          </div>
          <span className="text-txt-muted text-sm animate-pulse">➔</span>
          <div className="border border-purple-500 bg-purple-950/20 px-4 py-2.5 rounded-xl text-center w-full sm:w-36 text-purple-300 font-semibold shadow-md shadow-purple-500/5">
            FastAPI Router
          </div>
          <span className="text-txt-muted text-sm animate-pulse">➔</span>
          <div className="flex flex-col gap-2 w-full sm:w-44">
            <div className="border border-void-border bg-void/50 p-2 rounded-xl text-center text-[10px] hover:border-purple-400 transition-colors">Logistic Reg. (Classify)</div>
            <div className="border border-void-border bg-void/50 p-2 rounded-xl text-center text-[10px] hover:border-purple-400 transition-colors">K-Means (Clustering)</div>
            <div className="border border-void-border bg-void/50 p-2 rounded-xl text-center text-[10px] hover:border-purple-400 transition-colors">Isolation Forest (Anomaly)</div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-void-border pt-3 text-[10px] text-txt-muted">
          <div className="flex items-center gap-1.5">📁 <span className="font-semibold text-txt-title">Database:</span> PostgreSQL + Index (EXPLAIN ANALYZE)</div>
          <div className="flex items-center gap-1.5">⚡ <span className="font-semibold text-txt-title">Caching:</span> Redis key-value cache layer</div>
        </div>
      </div>
    ),
  },
  {
    id: "ordermesh",
    title: "OrderMesh Event Pipeline",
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
    icon: <Server className="text-emerald-400" size={24} />,
    accent: "emerald",
    imagePath: "/images/project_ordermesh.png",
    renderArchitecture: () => (
      <div className="w-full bg-void-card/90 border border-void-border rounded-2xl p-6 font-mono text-xs text-txt-desc space-y-4 shadow-inner">
        <p className="text-sm text-emerald-400 font-bold border-b border-void-border pb-2.5 flex items-center gap-2">
          <Layers size={14} /> Choreographed Saga Flow
        </p>
        <div className="space-y-3 py-1">
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <span className="w-24 text-left sm:text-right text-[10px] text-txt-muted">Order Create:</span>
            <div className="border border-void-border bg-void/50 px-3 py-1.5 rounded-xl text-txt-title text-[10px]">Order Service</div>
            <span className="text-emerald-400 text-sm font-bold animate-pulse">➔</span>
            <div className="border border-emerald-500 bg-emerald-950/20 px-3 py-1.5 rounded-xl text-emerald-300 text-[10px]">RabbitMQ Exchange</div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <span className="w-24 text-left sm:text-right text-[10px] text-txt-muted">Validation:</span>
            <div className="border border-void-border bg-void/50 px-3 py-1.5 rounded-xl text-txt-title text-[10px]">Inventory Service</div>
            <span className="text-txt-muted text-sm">➔</span>
            <div className="border border-void-border bg-void/50 px-3 py-1.5 rounded-xl text-txt-title text-[10px]">Payment Service</div>
            <span className="text-rose-400 text-sm font-bold">➔</span>
            <div className="border border-rose-500/20 bg-rose-950/10 text-rose-400 px-3 py-1.5 rounded-xl text-[10px] font-semibold border-dashed border">Compensating Rollback</div>
          </div>
        </div>
        <div className="border-t border-void-border pt-3 text-[10px] text-txt-muted">
          * Consumers feature exponential-backoff with dead-letter queue (DLQ) replay routing.
        </div>
      </div>
    ),
  },
  {
    id: "nlp-search",
    title: "Scalable NLP Vector Search",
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
    icon: <Search className="text-cyan-400" size={24} />,
    accent: "cyan",
    imagePath: "/images/project_nlp_search.png",
    renderArchitecture: () => (
      <div className="w-full bg-void-card/90 border border-void-border rounded-2xl p-6 font-mono text-xs text-txt-desc space-y-4 shadow-inner">
        <p className="text-sm text-cyan-400 font-bold border-b border-void-border pb-2.5 flex items-center gap-2">
          <Layers size={14} /> NLP Mining Pipeline
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-4 items-center gap-2 py-1">
          <div className="border border-void-border bg-void/50 p-2.5 rounded-xl text-center text-[10px]">
            Raw CV / Job Data
          </div>
          <div className="border border-cyan-500 bg-cyan-950/10 p-2.5 rounded-xl text-center text-[10px] text-cyan-300">
            spaCy Entity Extractor
          </div>
          <div className="border border-void-border bg-void/50 p-2.5 rounded-xl text-center text-[10px]">
            TF-IDF Vector Cosine
          </div>
          <div className="border border-void-border bg-void/30 p-2.5 rounded-xl text-center text-[10px]">
            LLM API Ranker
          </div>
        </div>
        <div className="border-t border-void-border pt-3 text-[10px] text-txt-muted">
          ⚙️ PostgreSQL: B-tree indexes, `tsvector` queries, rate-limited REST controllers.
        </div>
      </div>
    ),
  },
  {
    id: "talentsphere",
    title: "TalentSphere AI Job Portal",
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
    icon: <Briefcase className="text-emerald-400" size={24} />,
    accent: "emerald",
    imagePath: "/images/project_talentsphere.png",
    renderArchitecture: () => (
      <div className="w-full bg-void-card/90 border border-void-border rounded-2xl p-6 font-mono text-xs text-txt-desc space-y-4 shadow-inner">
        <p className="text-sm text-emerald-400 font-bold border-b border-void-border pb-2.5 flex items-center gap-2">
          <Layers size={14} /> TalentSphere Component Flow
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
          <div className="border border-void-border bg-void/50 px-3 py-2 rounded-xl text-center w-full sm:w-32 text-[10px] text-txt-title">
            Dashboard UI (React)
          </div>
          <span className="text-txt-muted text-sm">➔</span>
          <div className="border border-emerald-500 bg-emerald-950/20 px-3 py-2 rounded-xl text-center w-full sm:w-36 text-emerald-300 text-[10px] font-semibold">
            Express API (JWT)
          </div>
          <span className="text-txt-muted text-sm">➔</span>
          <div className="border border-void-border bg-void/50 px-3 py-2 rounded-xl text-center w-full sm:w-32 text-[10px]">
            NLP Matcher & Postgres
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-void-border pt-3 text-[10px] text-txt-muted">
          <div>🎛️ Dashboards: Candidate, Recruiter, Admin views</div>
          <div>📁 Storage: Relational schema using PostgreSQL</div>
        </div>
      </div>
    ),
  },
  {
    id: "luxemart",
    title: "LuxeMart E-Commerce Platform",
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
    icon: <ShoppingCart className="text-cyan-400" size={24} />,
    accent: "cyan",
    imagePath: "/images/project_luxemart.png",
    renderArchitecture: () => (
      <div className="w-full bg-void-card/90 border border-void-border rounded-2xl p-6 font-mono text-xs text-txt-desc space-y-4 shadow-inner">
        <p className="text-sm text-cyan-400 font-bold border-b border-void-border pb-2.5 flex items-center gap-2">
          <Layers size={14} /> LuxeMart Routing Architecture
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
          <div className="border border-void-border bg-void/50 px-3 py-2 rounded-xl text-center w-full sm:w-32 text-[10px] text-txt-title">
            React App (Catalog/Cart)
          </div>
          <span className="text-txt-muted text-sm">➔</span>
          <div className="border border-cyan-500 bg-cyan-950/20 px-3 py-2 rounded-xl text-center w-full sm:w-36 text-cyan-300 text-[10px] font-semibold">
            FastAPI Auth / Order Routes
          </div>
          <span className="text-txt-muted text-sm">➔</span>
          <div className="border border-void-border bg-void/50 px-3 py-2 rounded-xl text-center w-full sm:w-32 text-[10px]">
            PostgreSQL DB Schema
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-void-border pt-3 text-[10px] text-txt-muted">
          <div>🛍️ Features: Cart, Wishlist, Product Catalog, Filters</div>
          <div>🛡️ Security: Password hashing, sanitized inputs, JWT auth</div>
        </div>
      </div>
    ),
  },
];

export default function ProjectCard() {
  const [activeTab, setActiveTab] = useState<{ [key: string]: "blueprint" | "challenges" | "process" }>({
    "ai-inference": "blueprint",
    "ordermesh": "blueprint",
    "nlp-search": "blueprint",
    "talentsphere": "blueprint",
    "luxemart": "blueprint"
  });

  const setTab = (projectId: string, tab: "blueprint" | "challenges" | "process") => {
    setActiveTab(prev => ({ ...prev, [projectId]: tab }));
  };

  return (
    <div className="space-y-32">
      {PROJECTS_DATA.map((project, idx) => {
        const isAlternate = idx % 2 === 1;
        const currentTab = activeTab[project.id];
        
        const textAccentClass = 
          project.accent === "purple" ? "text-purple-400" :
          project.accent === "emerald" ? "text-emerald-400" :
          "text-cyan-400";

        const bgGlowClass = 
          project.accent === "purple" ? "group-hover:shadow-purple-500/5 border-purple-500/10" :
          project.accent === "emerald" ? "group-hover:shadow-emerald-500/5 border-emerald-500/10" :
          "group-hover:shadow-cyan-500/5 border-cyan-500/10";

        const accentBorder = 
          project.accent === "purple" ? "border-purple-500/30" :
          project.accent === "emerald" ? "border-emerald-500/30" :
          "border-cyan-500/30";

        const accentBg = 
          project.accent === "purple" ? "bg-purple-500/10 text-purple-300" :
          project.accent === "emerald" ? "bg-emerald-500/10 text-emerald-300" :
          "bg-cyan-500/10 text-cyan-300";

        return (
          <section 
            key={project.id} 
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
          >
            {/* Left/Right Text Content (Col-5 or Col-6 depending on layout) */}
            <div className={`lg:col-span-6 space-y-6 text-left flex flex-col justify-center ${isAlternate ? "lg:order-2" : ""}`}>
              <div className="space-y-3">
                <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-mono font-bold uppercase tracking-wider ${accentBg}`}>
                  {project.icon}
                  {project.category}
                </span>
                <h3 className="text-[22px] sm:text-2xl font-extrabold text-txt-title tracking-tight font-display leading-tight">
                  {project.title}
                </h3>
                <p className="text-txt-muted text-xs font-mono font-semibold">{project.period}</p>
              </div>

              <p className="text-txt-desc text-base leading-relaxed font-medium">
                {project.description}
              </p>

              {/* Technologies list */}
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="text-[13px] font-semibold font-mono text-txt-desc bg-void/50 border border-void-border px-3 py-1.5 rounded-xl"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-3 border border-void-border hover:border-void-border-hover bg-void-card/50 text-txt-desc hover:text-txt-title rounded-xl text-sm font-bold font-mono transition-all"
                >
                  <GithubIcon size={14} />
                  <span>Repository Link</span>
                </a>
                
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 text-txt-title hover:text-white rounded-xl text-sm font-bold font-mono transition-all hover:bg-gradient-to-r hover:from-purple-500/30 hover:to-cyan-500/30"
                  >
                    <ExternalLink size={14} className="text-cyan-400" />
                    <span>Launch Systems Demo</span>
                  </a>
                )}
              </div>

              {/* Performance Metrics badging */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-void-border">
                {project.metrics.map((metric, index) => (
                  <div key={index} className="space-y-1">
                    <p className="text-[10px] font-bold font-mono text-txt-muted uppercase tracking-wider">{metric.label}</p>
                    <p className={`text-base font-black tracking-tight ${textAccentClass}`}>{metric.value}</p>
                    <p className="text-[9px] text-txt-desc leading-tight font-medium">{metric.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right/Left Image Showcase Mockup & Diagnostic Tabs (Col-6) */}
            <div className={`lg:col-span-6 space-y-6 w-full ${isAlternate ? "lg:order-1" : ""}`}>
              {/* Premium Simulated Device/Browser frame containing generated visual */}
              <motion.div 
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className={`relative rounded-3xl overflow-hidden border border-void-border bg-void shadow-2xl group transition-all duration-300 ${bgGlowClass}`}
                data-cursor-text="Explore"
              >
                {/* Browser top chrome */}
                <div className="bg-void-card/90 px-4 py-3 flex items-center gap-2 border-b border-void-border/80 relative z-10">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
                  </div>
                  <div className="mx-auto bg-void/50 text-[10px] text-txt-muted font-mono px-6 py-1 rounded-lg border border-void-border max-w-[200px] sm:max-w-[300px] truncate select-none">
                    https://dev.rajeshjindam/{project.id}
                  </div>
                </div>

                {/* Display mockup picture */}
                <div className="relative aspect-[16/10] w-full bg-zinc-950 overflow-hidden">
                  <Image 
                    src={project.imagePath} 
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-700 select-none opacity-85 hover:opacity-100"
                    priority
                  />
                  
                  {/* Decorative glowing overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent opacity-20 pointer-events-none" />
                </div>
              </motion.div>

              {/* Sub-tab analytics decks for system blueprint flows, engineering challenges, results */}
              <div className="bg-void-card/60 backdrop-blur-md border border-void-border rounded-3xl p-5 shadow-xl space-y-4">
                {/* Tab Switch Headers */}
                <div className="flex items-center gap-2 border-b border-void-border pb-3 text-xs sm:text-sm font-mono font-bold">
                  <button 
                    onClick={() => setTab(project.id, "blueprint")}
                    className={`px-4 py-2 rounded-xl transition-all ${currentTab === "blueprint" ? "bg-void border border-void-border text-txt-title shadow-sm" : "text-txt-desc hover:text-txt-title"}`}
                  >
                    System Flowchart
                  </button>
                  <button 
                    onClick={() => setTab(project.id, "challenges")}
                    className={`px-4 py-2 rounded-xl transition-all ${currentTab === "challenges" ? "bg-void border border-void-border text-txt-title shadow-sm" : "text-txt-desc hover:text-txt-title"}`}
                  >
                    System Bottlenecks
                  </button>
                  <button 
                    onClick={() => setTab(project.id, "process")}
                    className={`px-4 py-2 rounded-xl transition-all ${currentTab === "process" ? "bg-void border border-void-border text-txt-title shadow-sm" : "text-txt-desc hover:text-txt-title"}`}
                  >
                    Implementation Path
                  </button>
                </div>

                {/* Tab content areas */}
                <div className="text-left font-mono">
                  <AnimatePresence mode="wait">
                    {currentTab === "blueprint" && (
                      <motion.div
                        key="blueprint"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        {project.renderArchitecture()}
                      </motion.div>
                    )}

                    {currentTab === "challenges" && (
                      <motion.div
                        key="challenges"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4 text-xs leading-relaxed text-txt-desc"
                      >
                        <div className="space-y-1.5">
                          <p className="font-bold text-rose-400 uppercase tracking-widest flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                            The Scalability Obstacle
                          </p>
                          <p className="pl-3 border-l border-rose-500/20">{project.problem}</p>
                        </div>

                        <div className="space-y-1.5 pt-2">
                          <p className="font-bold text-yellow-400 uppercase tracking-widest flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                            Technical Bottleneck Solved
                          </p>
                          <p className="pl-3 border-l border-yellow-500/20">{project.challenges}</p>
                        </div>
                      </motion.div>
                    )}

                    {currentTab === "process" && (
                      <motion.div
                        key="process"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4 text-xs leading-relaxed text-txt-desc"
                      >
                        <div className="space-y-1.5">
                          <p className="font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Solution Framework
                          </p>
                          <p className="pl-3 border-l border-emerald-500/20">{project.solution}</p>
                        </div>

                        <div className="space-y-1.5 pt-2">
                          <p className="font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                            Engineering Operations Shipped
                          </p>
                          <p className="pl-3 border-l border-cyan-500/20">{project.contributions}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

