"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CommandLog {
  command: string;
  output: React.ReactNode;
}

export default function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandLog[]>([
    {
      command: "system-init",
      output: (
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
              System initialization complete
            </p>
          </div>
          <p className="text-txt-desc text-xs font-mono">
            Welcome to the terminal dashboard of <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-bold">Rajesh Jindam</span>.
          </p>
          <p className="text-txt-muted text-[11px] font-mono">
            Type <span className="text-cyan-400 font-semibold underline underline-offset-2">help</span> to list operational directives.
          </p>
        </div>
      ),
    },
  ]);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    let response: React.ReactNode = "";

    switch (trimmed) {
      case "help":
        response = (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-txt-desc font-mono pt-1">
            <div><span className="text-purple-400 font-bold">about</span> <span className="text-txt-muted">-</span> Profile details</div>
            <div><span className="text-purple-400 font-bold">skills</span> <span className="text-txt-muted">-</span> Tech stack integrations</div>
            <div><span className="text-purple-400 font-bold">projects</span> <span className="text-txt-muted">-</span> Production blueprint keys</div>
            <div><span className="text-purple-400 font-bold">experience</span> <span className="text-txt-muted">-</span> Research & milestones</div>
            <div><span className="text-purple-400 font-bold">dsa</span> <span className="text-txt-muted">-</span> Algorithmic stats</div>
            <div><span className="text-purple-400 font-bold">contact</span> <span className="text-txt-muted">-</span> Access credentials</div>
            <div><span className="text-purple-400 font-bold">system</span> <span className="text-txt-muted">-</span> Diagnostic telemetry</div>
            <div><span className="text-purple-400 font-bold">clear</span> <span className="text-txt-muted">-</span> Reset console log</div>
          </div>
        );
        break;
      case "about":
        response = (
          <div className="space-y-1 text-xs text-txt-desc leading-relaxed font-mono">
            <p>
              <span className="text-cyan-400 font-semibold">Candidate:</span> Rajesh Jindam
            </p>
            <p>
              <span className="text-cyan-400 font-semibold">Specialization:</span> High-Concurrency Architectures & Distributed inference
            </p>
            <p className="text-txt-muted">
              MCA candidate with proven abilities in async event orchestration, deep learning research, and database lookup optimizations (sub-100ms vector matches).
            </p>
          </div>
        );
        break;
      case "skills":
        response = (
          <div className="space-y-2 text-xs text-txt-desc font-mono">
            <p className="text-cyan-400 font-bold flex items-center gap-1.5">
              <Sparkles size={12} className="text-cyan-400" /> Loaded Kernels & Tech Stack:
            </p>
            <div className="space-y-1 pl-3 border-l border-void-border">
              <div><span className="text-purple-400 font-semibold">Languages:</span> Python, Java, C++, SQL, Go, JS</div>
              <div><span className="text-purple-400 font-semibold">Backend:</span> FastAPI, RabbitMQ, Redis, Node.js, Express (Saga Orchestrations)</div>
              <div><span className="text-purple-400 font-semibold">AI/ML:</span> spaCy NLP, Scikit-Learn, LLM APIs, LangChain, RAG Systems</div>
              <div><span className="text-purple-400 font-semibold">Infrastructure:</span> PostgreSQL (EXPLAIN ANALYZE), MongoDB, Docker, CI/CD Actions</div>
            </div>
          </div>
        );
        break;
      case "projects":
        response = (
          <div className="space-y-2.5 text-xs text-txt-desc font-mono">
            <p className="text-emerald-400 font-bold">⚙️ Live Production Blueprint Records:</p>
            <div className="space-y-1.5 pl-3 border-l border-emerald-500/20">
              <div>
                <p className="text-purple-300 font-semibold">1. Distributed AI Inference & Analytics</p>
                <p className="text-txt-muted text-[11px]">Async FastAPI + Redis thread pooling. P95 latency -40%.</p>
              </div>
              <div>
                <p className="text-purple-300 font-semibold">2. OrderMesh Event Pipeline</p>
                <p className="text-txt-muted text-[11px]">Saga Pattern microservices via RabbitMQ. Dead-letter queue retries.</p>
              </div>
              <div>
                <p className="text-purple-300 font-semibold">3. Scalable NLP Vector Search</p>
                <p className="text-txt-muted text-[11px]">spaCy + TF-IDF with PostgreSQL tsvector indexing. Sub-100ms lookups.</p>
              </div>
            </div>
          </div>
        );
        break;
      case "experience":
        response = (
          <div className="space-y-2 text-xs text-txt-desc font-mono">
            <p className="text-purple-400 font-bold">💼 Active Milestone Registries:</p>
            <div className="space-y-2 pl-3 border-l border-purple-500/25">
              <div>
                <span className="text-cyan-400">[2024-2025] DL Research Paper</span>
                <span className="text-txt-muted block">CNN & Transformer latency benchmarking. Published in SPPU Int Journal.</span>
              </div>
              <div>
                <span className="text-emerald-400">[2024-2025] Software Intern</span>
                <span className="text-txt-muted block">NewSoft Solutions. Frontend integration of API queries & dashboard rendering.</span>
              </div>
            </div>
          </div>
        );
        break;
      case "dsa":
        response = (
          <div className="space-y-1.5 text-xs text-txt-desc font-mono">
            <p className="text-amber-400 font-bold">📊 Algorithmic Metrics:</p>
            <p>Solved Problems: <span className="text-emerald-400 font-semibold">200+ (LeetCode)</span></p>
            <p>Curated Lists: <span className="text-cyan-400 font-semibold">Blind 75 & LinkedIn Series</span></p>
            <p className="text-txt-muted">Core competency: Graph Theory, Dynamic Programming, Multithreaded systems evaluation.</p>
          </div>
        );
        break;
      case "contact":
        response = (
          <div className="space-y-1 text-xs text-txt-desc font-mono">
            <p>📩 Email: <a href="mailto:rajeshjindam1803@gmail.com" className="text-purple-400 hover:underline">rajeshjindam1803@gmail.com</a></p>
            <p>📞 Phone: <a href="tel:+918688461228" className="text-cyan-400 hover:underline">+91 86884 61228</a></p>
            <p>🐙 GitHub: <a href="https://github.com/thor-thor" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">github.com/thor-thor</a></p>
            <p>💼 LinkedIn: <a href="https://www.linkedin.com/in/rajesh-jindam-4570a2264" target="_blank" rel="noreferrer" className="text-purple-400 hover:underline">linkedin.com/in/rajesh-jindam</a></p>
          </div>
        );
        break;
      case "system":
        response = (
          <div className="space-y-1 text-[11px] text-txt-desc font-mono">
            <p className="text-emerald-400 font-bold flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
              STATUS: NOMINAL (OPTIMAL CLOUD LOAD)
            </p>
            <div className="grid grid-cols-2 gap-2 text-txt-muted pt-1">
              <div>[+] Thread Pool: <span className="text-txt-title">Healthy</span></div>
              <div>[+] DB Match: <span className="text-cyan-400">&lt;100ms</span></div>
              <div>[+] Cache Hit: <span className="text-purple-400">94.2% (Redis)</span></div>
              <div>[+] Saga Pipeline: <span className="text-emerald-400">Idempotent</span></div>
            </div>
          </div>
        );
        break;
      case "clear":
        setHistory([]);
        return;
      default:
        response = (
          <p className="text-rose-400 text-xs font-mono">
            Directive not recognized: <span className="font-bold underline">{trimmed}</span>. Type <span className="text-cyan-400 font-bold underline cursor-pointer" onClick={() => handleCommand("help")}>help</span>.
          </p>
        );
    }

    setHistory((prev) => [...prev, { command: cmd, output: response }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
      setInput("");
    }
  };

  return (
    <div 
      onClick={focusInput}
      className="w-full max-w-xl bg-void-card/90 backdrop-blur-xl border border-void-border rounded-2xl overflow-hidden shadow-2xl shadow-purple-500/5 hover:border-void-border-hover transition-all duration-300 font-mono text-sm cursor-text"
    >
      {/* Top Windows Chrome Bar */}
      <div className="bg-void/80 px-4 py-3 flex items-center justify-between border-b border-void-border">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500/60 hover:bg-rose-500 transition-colors" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60 hover:bg-amber-500 transition-colors" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60 hover:bg-emerald-500 transition-colors" />
        </div>
        <div className="flex items-center gap-1.5 text-txt-desc text-xs font-semibold">
          <TerminalIcon size={12} className="text-purple-400" />
          <span className="tracking-wide">rajesh-jindam-shell</span>
        </div>
        <div className="w-10" />
      </div>

      {/* Terminal Content Body */}
      <div 
        ref={containerRef}
        className="p-5 h-[270px] overflow-y-auto space-y-3.5 scrollbar-thin scrollbar-thumb-purple-900/50 scrollbar-track-transparent text-left"
      >
        <AnimatePresence>
          {history.map((log, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-1"
            >
              {log.command !== "system-init" && (
                <div className="flex items-center gap-2 text-purple-400 font-semibold text-xs">
                  <span>rj@dev-shell:~$</span>
                  <span className="text-txt-title">{log.command}</span>
                </div>
              )}
              <div className="pl-1">{log.output}</div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Input line */}
        <div className="flex items-center gap-2 text-txt-desc pt-1 text-xs">
          <span className="text-purple-400 font-semibold">rj@dev-shell:~$</span>
          <div className="flex-1 flex items-center relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-transparent outline-none border-none text-txt-title focus:ring-0 p-0 m-0 font-mono"
              autoFocus
              maxLength={40}
              placeholder="type help..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

