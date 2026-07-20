"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon } from "lucide-react";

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
        <div className="space-y-1">
          <p className="text-purple-400 font-bold">🚀 Rajesh Jindam Terminal Shell v1.0.2 initialized...</p>
          <p className="text-zinc-400 text-xs">Type <span className="text-cyan-400 font-semibold">help</span> to list available commands and navigate the system.</p>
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
          <div className="grid grid-cols-2 gap-2 text-xs text-zinc-300">
            <div><span className="text-purple-400 font-semibold">about</span> - Who is Rajesh?</div>
            <div><span className="text-purple-400 font-semibold">skills</span> - Professional toolkit</div>
            <div><span className="text-purple-400 font-semibold">projects</span> - Production-grade systems</div>
            <div><span className="text-purple-400 font-semibold">experience</span> - Internship & Research</div>
            <div><span className="text-purple-400 font-semibold">dsa</span> - DSA & Problem Solving stats</div>
            <div><span className="text-purple-400 font-semibold">contact</span> - Let&apos;s connect</div>
            <div><span className="text-purple-400 font-semibold">system</span> - Latency & threadpool diagnostics</div>
            <div><span className="text-purple-400 font-semibold">clear</span> - Clear output logs</div>
          </div>
        );
        break;
      case "about":
        response = (
          <p className="text-zinc-300 leading-relaxed text-xs">
            Rajesh Jindam is a penultimate-year MCA student at KJEI&apos;s Trinity Academy of Engineering with a B.Sc. in Computer Science (2nd Rank). He specializes in Distributed Systems, AI/ML engineering, and low-latency REST APIs. Passionate about solving complex structural and concurrency challenges at scale.
          </p>
        );
        break;
      case "skills":
        response = (
          <div className="space-y-2 text-xs">
            <p className="text-cyan-400 font-semibold">🔧 Technical Arsenal:</p>
            <div>
              <span className="text-zinc-400 font-medium">Languages:</span> Python, Java, C++, SQL, Go (basic), JS
            </div>
            <div>
              <span className="text-zinc-400 font-medium">Backend & Distributed:</span> FastAPI, RabbitMQ, Redis, Node.js, Express, Microservices (Saga Pattern)
            </div>
            <div>
              <span className="text-zinc-400 font-medium">AI & ML:</span> Scikit-Learn, spaCy NLP, LLM APIs, LangChain, RAG architectures
            </div>
            <div>
              <span className="text-zinc-400 font-medium">Storage & Tools:</span> PostgreSQL (Query tuning), MongoDB, Docker, Git, GH Actions
            </div>
          </div>
        );
        break;
      case "projects":
        response = (
          <div className="space-y-2 text-xs">
            <p className="text-green-400 font-semibold">📁 Core Engineering Projects:</p>
            <div>
              <p className="text-purple-400 font-medium">1. Distributed AI Inference & Analytics Platform</p>
              <p className="text-zinc-400">Multi-service ML server. Latency reduced by 40% (Redis/Explain Analyze). 89% Precision.</p>
            </div>
            <div>
              <p className="text-purple-400 font-medium">2. OrderMesh - Choreographed Saga Microservices</p>
              <p className="text-zinc-400">RabbitMQ event pipeline across 4 services. Exponential retry & dead-letter replay logs.</p>
            </div>
            <div>
              <p className="text-purple-400 font-medium">3. NLP Search & Intelligent Match Pipeline</p>
              <p className="text-zinc-400">spaCy + TF-IDF match with full-text tsvector indexes (sub-100ms matches).</p>
            </div>
          </div>
        );
        break;
      case "experience":
        response = (
          <div className="space-y-2 text-xs text-zinc-300">
            <p className="text-cyan-400 font-semibold">💼 Work & Research Timeline:</p>
            <div>
              <span className="text-emerald-400">[2024 - 2025]</span> <span className="font-semibold text-purple-400">Deep Learning Researcher</span> (Under Review: IJITCS) - CNN & Transformer performance benchmarking.
            </div>
            <div>
              <span className="text-emerald-400">[2024 - 2025]</span> <span className="font-semibold text-purple-400">Software Developer Intern</span> (NewSoft Solutions) - Built 10+ dashboard components, API debugging.
            </div>
          </div>
        );
        break;
      case "dsa":
        response = (
          <div className="space-y-1 text-xs">
            <p className="text-amber-400 font-semibold">🏆 Problem Solving Metrics:</p>
            <p className="text-zinc-300">- LeetCode problems solved: <span className="text-green-400 font-bold">200+</span></p>
            <p className="text-zinc-300">- Core Lists Completed: <span className="text-green-400 font-bold">Blind 75</span> & LinkedIn Series</p>
            <p className="text-zinc-300">- CS Foundations: Data Structures & Algorithms, Distributed Systems, Concurrency, Performance Profiling</p>
          </div>
        );
        break;
      case "contact":
        response = (
          <div className="space-y-1 text-xs text-zinc-300">
            <p>📧 Email: <a href="mailto:rajeshjindam1803@gmail.com" className="text-purple-400 underline">rajeshjindam1803@gmail.com</a></p>
            <p>📱 Phone: <a href="tel:+918688461228" className="text-purple-400 underline">+91 86884 61228</a></p>
            <p>🐙 GitHub: <a href="https://github.com/thor-thor" target="_blank" rel="noreferrer" className="text-purple-400 underline">github.com/thor-thor</a></p>
            <p>💼 LinkedIn: <a href="https://www.linkedin.com/in/rajesh-jindam-4570a2264" target="_blank" rel="noreferrer" className="text-purple-400 underline">linkedin.com/in/rajesh-jindam</a></p>
          </div>
        );
        break;
      case "system":
        response = (
          <div className="space-y-1 font-mono text-[10px] text-zinc-400">
            <p className="text-green-400 font-bold">SYSTEM STATUS: OPTIMAL</p>
            <p>[+] Microservice pool size: 3 nodes (active)</p>
            <p>[+] Redis cache hit ratio: 94.2%</p>
            <p>[+] OrderMesh RabbitMQ channel load: 0.12 msgs/sec</p>
            <p>[+] Distributed AI Inference P95 latency: 48ms</p>
            <p>[+] spaCy NLP parsing delay: 12ms</p>
          </div>
        );
        break;
      case "clear":
        setHistory([]);
        return;
      default:
        response = (
          <p className="text-red-400 text-xs">
            Command not found: <span className="font-semibold">{trimmed}</span>. Type <span className="text-cyan-400 underline">help</span> for options.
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
      className="w-full max-w-2xl bg-zinc-950/80 backdrop-blur-xl border border-purple-500/25 rounded-2xl overflow-hidden shadow-2xl shadow-purple-500/10 font-mono text-sm cursor-text"
    >
      {/* Top Bar */}
      <div className="bg-zinc-900/90 px-4 py-3 flex items-center justify-between border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-semibold">
          <TerminalIcon size={12} className="text-purple-400" />
          <span>rajesh-jindam-shell</span>
        </div>
        <div className="w-12" /> {/* spacer */}
      </div>

      {/* Terminal Content Body */}
      <div 
        ref={containerRef}
        className="p-5 h-[260px] overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-purple-900 scrollbar-track-transparent text-left"
      >
        {history.map((log, index) => (
          <div key={index} className="space-y-1">
            {log.command !== "system-init" && (
              <div className="flex items-center gap-2 text-purple-400">
                <span>$</span>
                <span className="text-white font-semibold">{log.command}</span>
              </div>
            )}
            <div>{log.output}</div>
          </div>
        ))}

        {/* Input line */}
        <div className="flex items-center gap-2 text-zinc-300 pt-1">
          <span className="text-purple-400 font-bold">$</span>
          <div className="flex-1 flex items-center relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-transparent outline-none border-none text-white focus:ring-0 p-0 m-0"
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
