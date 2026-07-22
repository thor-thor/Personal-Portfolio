"use client";

import { useState, useEffect } from "react";
import { 
  Mail, 
  MapPin, 
  Phone, 
  Sun, 
  Moon, 
  ArrowRight,
  Flame,
  Award,
  BookOpen,
  GraduationCap,
  Sparkles,
  Layers,
  ChevronRight,
  Copy,
  Check
} from "lucide-react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

// Custom premium components
import Terminal from "@/components/Terminal";
import SkillShowcase from "@/components/SkillShowcase";
import ProjectCard from "@/components/ProjectCard";
import DSADashboard from "@/components/DSADashboard";
import Experience from "@/components/Experience";
import Magnetic from "@/components/Magnetic";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#dsa", label: "DSA Stats" },
  { href: "#experience", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

const ACHIEVEMENTS_CARDS = [
  {
    title: "Published DL Researcher",
    detail: "International Journal SPPU (2024)",
    desc: "Benchmarked CNN, Transformer, and LLM latencies across distributed environments.",
    icon: <BookOpen className="text-purple-400" size={20} />,
  },
  {
    title: "Batch Rank #2",
    detail: "Osmania University (CGPA 8.77)",
    desc: "Academic excellence award in B.Sc. Computer Science cohort.",
    icon: <GraduationCap className="text-cyan-400" size={20} />,
  },
  {
    title: "200+ LeetCode Solved",
    detail: "Blind 75 Completed",
    desc: "Consistent algorithmic practice, covering complex data structure challenges.",
    icon: <Flame className="text-orange-400" size={20} />,
  },
  {
    title: "SQL Advanced Certified",
    detail: "HackerRank & SkillNation",
    desc: "Verified database indexing, schema tuning, and complex query optimizations.",
    icon: <Award className="text-amber-400" size={20} />,
  },
];

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const WORDS_LIST = ["Distributed Systems", "AI/ML Inference Pipelines", "High-Concurrency APIs", "Scale Optimization"];

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [typedText, setTypedText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Formspree state
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const typingSpeed = isDeleting ? 30 : 60;

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  }, []);

  // Cursor position tracking delegated to CustomCursor for performance

  useEffect(() => {
    const handleType = () => {
      const currentWord = WORDS_LIST[wordIndex];
      if (!isDeleting) {
        setTypedText(currentWord.substring(0, typedText.length + 1));
        if (typedText === currentWord) {
          setTimeout(() => setIsDeleting(true), 2000); // pause at full word
        }
      } else {
        setTypedText(currentWord.substring(0, typedText.length - 1));
        if (typedText === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % WORDS_LIST.length);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, wordIndex, typingSpeed]);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch("https://formspree.io/f/mnjoywvd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormState({ name: "", email: "", message: "" });
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.8 },
          colors: ["#8b5cf6", "#22d3ee", "#10b981"],
        });
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus("idle"), 4000);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-void transition-colors duration-500 overflow-x-hidden relative font-sans grid-bg">
      
      {/* Background Blur Blobs */}
      <div className="glow-blob w-[650px] h-[650px] bg-purple-500/10 top-[-5%] left-[-5%] animate-float" />
      <div className="glow-blob w-[600px] h-[600px] bg-cyan-500/10 bottom-[20%] right-[-5%] animate-float" style={{ animationDelay: "-4s" }} />

      {/* Interactive Cursor glow delegated to CustomCursor to avoid page re-renders */}

      {/* Sticky Blurred Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-void-border">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-purple-500 to-cyan-400 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-all font-display">
              R
            </div>
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-txt-title font-display">
              Rajesh Jindam
              <span className="text-txt-muted text-xs font-semibold font-mono block sm:inline sm:ml-1.5 border-t sm:border-t-0 sm:border-l border-void-border pt-0.5 sm:pt-0 sm:pl-2">
                Distributed Systems
              </span>
            </span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm sm:text-base font-bold uppercase tracking-wider">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="text-txt-desc hover:text-txt-title transition-colors duration-200 relative group">
                {link.label}
                <span className="absolute bottom-[-6px] left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-cyan-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3.5">
            <Magnetic strength={0.4} range={45}>
              <button 
                onClick={toggleTheme}
                className="p-3 rounded-xl bg-void-card border border-void-border text-txt-desc hover:text-txt-title transition-all cursor-pointer shadow-sm hover:bg-void-card-hover"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            </Magnetic>
            <Magnetic strength={0.3} range={50}>
              <a 
                href="/Rajesh_Jindam_Resume(20-07-2026).pdf"
                download="Rajesh_Jindam_Resume.pdf"
                className="text-sm sm:text-base font-bold uppercase tracking-wider bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500 hover:opacity-95 text-white px-5 py-3 rounded-xl shadow-lg shadow-purple-500/10 transition-all hover:-translate-y-0.5"
              >
                Resume 📄
              </a>
            </Magnetic>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 sm:px-8 max-w-7xl mx-auto min-h-screen flex flex-col justify-center relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero details */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/25 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-300 font-mono">
                Available for Work &amp; Internships
              </span>
            </div>

            <div className="space-y-4">
              <p className="text-base sm:text-lg lg:text-[19px] font-bold font-mono text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 tracking-wide uppercase">
                Building Reliable Distributed Systems
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-txt-title tracking-tight leading-none font-display">
                Hi, I&apos;m <span className="text-txt-title">Rajesh Jindam</span>
              </h1>
              <h2 className="text-lg sm:text-xl lg:text-[25px] font-bold font-mono text-txt-desc h-10">
                Software Engineer · <span className="text-cyan-400 cursor-blink font-semibold">{typedText}</span>
              </h2>
            </div>

            <p className="text-txt-desc text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed font-medium">
              MCA candidate constructing high-concurrency event-driven checkouts and distributed ML inference clusters. Published deep learning researcher combining theoretical analytics with scalable system topologies.
            </p>

            {/* Social Links & Action buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Magnetic strength={0.3} range={60}>
                <a 
                  href="#projects"
                  className="flex items-center gap-2 px-6 py-4 bg-void-card border border-void-border text-txt-title hover:border-purple-500/40 rounded-xl text-sm sm:text-base font-bold uppercase tracking-wider transition-all shadow-sm hover:bg-void-card-hover"
                >
                  <span>Operational Blueprint Showroom</span>
                  <ArrowRight size={14} className="text-purple-400" />
                </a>
              </Magnetic>
              <Magnetic strength={0.3} range={60}>
                <a 
                  href="#contact"
                  className="px-6 py-4 rounded-xl text-sm sm:text-base font-bold uppercase tracking-wider text-purple-300 border border-purple-500/25 bg-purple-950/10 hover:bg-purple-950/20 transition-all font-mono"
                >
                  Establish Connection
                </a>
              </Magnetic>
            </div>

            {/* Coding profile icons */}
            <div className="flex items-center gap-6 text-txt-desc text-sm pt-6 border-t border-void-border max-w-md font-mono">
              <Magnetic strength={0.5} range={35}>
                <a href="https://github.com/thor-thor" target="_blank" rel="noreferrer" className="hover:text-txt-title transition-colors" aria-label="GitHub profile link">
                  <GithubIcon size={20} />
                </a>
              </Magnetic>
              <Magnetic strength={0.5} range={35}>
                <a href="https://www.linkedin.com/in/rajesh-jindam-4570a2264" target="_blank" rel="noreferrer" className="hover:text-txt-title transition-colors" aria-label="LinkedIn profile link">
                  <LinkedinIcon size={20} />
                </a>
              </Magnetic>
              <Magnetic strength={0.5} range={35}>
                <a href="mailto:rajeshjindam1803@gmail.com" className="hover:text-txt-title transition-colors" aria-label="Send direct email">
                  <Mail size={20} />
                </a>
              </Magnetic>
              <Magnetic strength={0.4} range={40}>
                <a href="https://leetcode.com" target="_blank" rel="noreferrer" className="hover:text-txt-title transition-colors font-bold text-xs flex items-center gap-1">
                  LeetCode ↗
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Interactive Shell Console and Visual background container */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative w-full gap-6">
            {/* Visual background container matching Stripe-style graphics */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 to-cyan-500/5 blur-3xl -z-10 rounded-full" />
            <Terminal />
          </div>

        </div>
      </section>

      {/* Hero Stats Row (Apple & Stripe style) */}
      <section className="border-y border-void-border bg-void-card/20 relative z-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center md:text-left space-y-1">
            <p className="text-[10px] font-mono font-bold text-txt-muted uppercase tracking-widest">Research</p>
            <p className="text-xl sm:text-2xl font-black text-txt-title font-display">Published DL Paper</p>
            <p className="text-xs text-txt-desc">Inference Benchmarking</p>
          </div>
          <div className="text-center md:text-left space-y-1">
            <p className="text-[10px] font-mono font-bold text-txt-muted uppercase tracking-widest">Academics</p>
            <p className="text-xl sm:text-2xl font-black text-txt-title font-display">Batch Rank #2</p>
            <p className="text-xs text-txt-desc">Osmania Univ (8.77 CGPA)</p>
          </div>
          <div className="text-center md:text-left space-y-1">
            <p className="text-[10px] font-mono font-bold text-txt-muted uppercase tracking-widest">Algorithmic</p>
            <p className="text-xl sm:text-2xl font-black text-txt-title font-display">200+ Solved</p>
            <p className="text-xs text-txt-desc">LeetCode blind checklist</p>
          </div>
          <div className="text-center md:text-left space-y-1">
            <p className="text-[10px] font-mono font-bold text-txt-muted uppercase tracking-widest">Databases</p>
            <p className="text-xl sm:text-2xl font-black text-txt-title font-display">Advanced certified</p>
            <p className="text-xs text-txt-desc">Explain Analyze tuning</p>
          </div>
        </div>
      </section>

      {/* About Me Section (Alternating block layout) */}
      <section id="about" className="py-28 px-6 sm:px-8 bg-void-card/10 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-start text-left max-w-2xl space-y-3 mb-20">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-3.5 py-1.5 rounded-full inline-block">
              Operational Mandate
            </span>
            <h3 className="text-3xl lg:text-4xl font-black text-txt-title tracking-tight font-display">
              Engineering Story
            </h3>
            <p className="text-txt-desc text-base sm:text-lg">
              Bridging mathematical modeling constraints with performant computational logic.
            </p>
          </div>

          {/* Row 1: Profile Photo & Narrative */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
            {/* Profile Photo Card */}
            <div className="lg:col-span-4 flex justify-center">
              <motion.div 
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-3xl overflow-hidden border border-void-border bg-void shadow-2xl p-3.5 max-w-[280px] w-full group transition-all duration-300 hover:border-purple-500/30 shadow-purple-500/5 hover:shadow-purple-500/10"
              >
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-zinc-950">
                  <Image 
                    src="/raj3.png" 
                    alt="Rajesh Jindam Portrait" 
                    fill 
                    sizes="(max-width: 768px) 100vw, 30vw"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-505 select-none opacity-90 group-hover:opacity-100" 
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent opacity-30 pointer-events-none" />
                </div>
                <div className="pt-4 pb-1.5 px-1.5 text-left font-mono">
                  <p className="text-sm font-bold text-txt-title">Rajesh Jindam</p>
                  <p className="text-[10px] text-txt-muted mt-0.5">Software Engineer</p>
                </div>
              </motion.div>
            </div>

            {/* Narrative Text */}
            <div className="lg:col-span-8 space-y-6 text-txt-desc text-base sm:text-lg leading-relaxed text-left">
              <p>
                I am a software engineer focused on distributed systems coordination, high-throughput caching design, and machine learning deployment layers. Currently pursuing an MCA at SPPU, Pune, I specialize in resolving resource constraints in backend pipelines.
              </p>
              <p>
                Whether it is building event-driven checkout lines coordinated via RabbitMQ and Saga choreography rollbacks, profiling PostgreSQL table indexes for rapid text matching, or evaluating ML inference latency compute profiles, my target is production stability.
              </p>
              <p>
                Combining algorithmic fundamentals (200+ LeetCode exercises) with peer-reviewed research benchmarking CNN and Transformer architectures, I engineer clean codebase schemas with strict diagnostic checks.
              </p>
            </div>
          </div>

          {/* Row 2: Achievements Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full border-t border-void-border pt-16">
            {ACHIEVEMENTS_CARDS.map((card, index) => (
              <div 
                key={index}
                className="bg-void-card/65 backdrop-blur-md border border-void-border hover:border-void-border-hover p-6 rounded-3xl space-y-4 shadow-xl transition-all duration-300 hover:-translate-y-1 relative group overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-purple-500/10 to-cyan-500/10 group-hover:from-purple-500 group-hover:to-cyan-400 transition-all duration-500" />
                <div className="flex items-center gap-3.5">
                  <div className="p-3 bg-void border border-void-border rounded-xl shadow-sm shrink-0">
                    {card.icon}
                  </div>
                  <div className="text-left font-mono">
                    <h4 className="text-sm font-bold text-txt-title leading-snug">{card.title}</h4>
                    <span className="text-[9px] text-txt-muted font-bold uppercase tracking-widest">{card.detail}</span>
                  </div>
                </div>
                <p className="text-txt-desc text-left text-xs leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Skills Section */}
      <section id="skills" className="py-28 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-start text-left max-w-2xl space-y-3 mb-20">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-3.5 py-1.5 rounded-full inline-block">
            Integration Stack
          </span>
          <h3 className="text-3xl sm:text-4xl font-black text-txt-title tracking-tight font-display">
            Technical Ecosystem
          </h3>
          <p className="text-txt-desc text-base sm:text-lg">
            Categorized overview of engineering runtimes, database indexing models, and artificial intelligence interfaces.
          </p>
        </div>
        <SkillShowcase />
      </section>

      {/* Shipped Projects Showcase */}
      <section id="projects" className="py-28 px-6 sm:px-8 border-t border-void-border bg-void-card/10 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-start text-left max-w-2xl space-y-3 mb-24">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full inline-block">
              Architectural Showroom
            </span>
            <h3 className="text-3xl lg:text-4xl font-black text-txt-title tracking-tight font-display">
              Production Showcase
            </h3>
            <p className="text-txt-desc text-base sm:text-lg">
              Explore structural blueprints, data models, and system metrics for each shipped platform.
            </p>
          </div>
          <ProjectCard />
        </div>
      </section>

      {/* DSA Analytics Section */}
      <section id="dsa" className="py-28 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-start text-left max-w-2xl space-y-3 mb-20">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full inline-block">
            Problem Evaluation
          </span>
          <h3 className="text-3xl sm:text-4xl font-black text-txt-title tracking-tight font-display">
            Algorithmic Telemetry
          </h3>
          <p className="text-txt-desc text-base sm:text-lg">
            System performance logs representing active problem solving iterations and data structures benchmarks.
          </p>
        </div>
        <DSADashboard />
      </section>

      {/* Journey & Experience Section */}
      <section id="experience" className="py-28 px-6 sm:px-8 border-t border-void-border bg-void-card/10 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-start text-left max-w-2xl space-y-3 mb-20">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-3.5 py-1.5 rounded-full inline-block">
              Milestone Registries
            </span>
            <h3 className="text-3xl lg:text-4xl font-black text-txt-title tracking-tight font-display">
              Journey Timeline
            </h3>
            <p className="text-txt-desc text-base sm:text-lg">
              Academic credentials, peer-reviewed computational publications, and active industry internship records.
            </p>
          </div>
          <Experience />
        </div>
      </section>

      {/* Contact Section (Stripe style grid) */}
      <section id="contact" className="py-28 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-3.5 py-1.5 rounded-full inline-block">
                Establish Tunnel
              </span>
              <h3 className="text-3xl lg:text-4xl font-black text-txt-title tracking-tight font-display leading-tight">
                Let&apos;s Build Systems
              </h3>
            </div>
            
            <p className="text-txt-desc text-base sm:text-lg leading-relaxed max-w-md font-medium">
              Open to Software Engineering positions, internship timelines, research collaborations, or distributed system architectural audits. Let&apos;s talk telemetry.
            </p>

            <div className="space-y-4 pt-4 font-mono text-left">
              {/* Copyable detail components */}
              <div className="flex items-center gap-4 bg-void-card/40 border border-void-border p-4 rounded-2xl relative overflow-hidden group">
                <div className="p-3 bg-void border border-void-border rounded-xl text-purple-400 shrink-0">
                  <Mail size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[9px] font-bold text-txt-muted uppercase tracking-widest">Email Address</p>
                  <a href="mailto:rajeshjindam1803@gmail.com" className="text-xs sm:text-sm font-semibold text-txt-title hover:text-purple-400 transition-colors truncate block">
                    rajeshjindam1803@gmail.com
                  </a>
                </div>
                <Magnetic strength={0.4} range={35}>
                  <button 
                    onClick={() => handleCopy("rajeshjindam1803@gmail.com", "email")}
                    className="p-2 border border-void-border rounded-lg bg-void text-txt-desc hover:text-txt-title transition-all cursor-pointer"
                    aria-label="Copy email address"
                  >
                    {copiedText === "email" ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                  </button>
                </Magnetic>
              </div>

              <div className="flex items-center gap-4 bg-void-card/40 border border-void-border p-4 rounded-2xl relative overflow-hidden group">
                <div className="p-3 bg-void border border-void-border rounded-xl text-cyan-400 shrink-0">
                  <Phone size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[9px] font-bold text-txt-muted uppercase tracking-widest">Contact Phone</p>
                  <a href="tel:+918688461228" className="text-xs sm:text-sm font-semibold text-txt-title hover:text-cyan-400 transition-colors truncate block">
                    +91 86884 61228
                  </a>
                </div>
                <Magnetic strength={0.4} range={35}>
                  <button 
                    onClick={() => handleCopy("+91 86884 61228", "phone")}
                    className="p-2 border border-void-border rounded-lg bg-void text-txt-desc hover:text-txt-title transition-all cursor-pointer"
                    aria-label="Copy phone number"
                  >
                    {copiedText === "phone" ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                  </button>
                </Magnetic>
              </div>

              <div className="flex items-center gap-4 bg-void-card/40 border border-void-border p-4 rounded-2xl relative overflow-hidden group">
                <div className="p-3 bg-void border border-void-border rounded-xl text-emerald-400 shrink-0">
                  <MapPin size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[9px] font-bold text-txt-muted uppercase tracking-widest">Base Operations</p>
                  <p className="text-xs sm:text-sm font-semibold text-txt-title truncate">Pune / Hyderabad, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7 w-full">
            <div className="bg-void-card/50 backdrop-blur-md border border-void-border p-8 sm:p-10 rounded-3xl shadow-2xl text-left relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-transparent" />
              <h4 className="text-lg sm:text-xl font-extrabold text-txt-title mb-6 font-display tracking-tight">Transmit Message ✉️</h4>
              
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 font-mono">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-sm font-bold text-txt-muted uppercase tracking-widest">Full Name</label>
                    <input 
                      id="name"
                      type="text" 
                      required
                      value={formState.name}
                      onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g. John Doe"
                      className="w-full bg-void/50 border border-void-border rounded-xl px-4 py-3 text-base text-txt-title placeholder-txt-muted outline-none focus:border-purple-500/40 focus:ring-1 focus:ring-purple-500/10 transition-all font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-sm font-bold text-txt-muted uppercase tracking-widest">Email Address</label>
                    <input 
                      id="email"
                      type="email" 
                      required
                      value={formState.email}
                      onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="e.g. email@company.com"
                      className="w-full bg-void/50 border border-void-border rounded-xl px-4 py-3 text-base text-txt-title placeholder-txt-muted outline-none focus:border-purple-500/40 focus:ring-1 focus:ring-purple-500/10 transition-all font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 font-mono">
                  <label htmlFor="message" className="text-sm font-bold text-txt-muted uppercase tracking-widest">Transmission Payload</label>
                  <textarea 
                      id="message"
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="Describe engineering scope, team guidelines, or system opportunities..."
                      className="w-full bg-void/50 border border-void-border rounded-xl px-4 py-3 text-base text-txt-title placeholder-txt-muted outline-none focus:border-purple-500/40 focus:ring-1 focus:ring-purple-500/10 transition-all resize-none font-sans"
                    />
                </div>

                <Magnetic strength={0.15} range={80}>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500 hover:opacity-95 text-white font-bold text-sm sm:text-base uppercase tracking-wider py-4 rounded-xl transition-all shadow-lg cursor-pointer flex items-center justify-center gap-2 font-mono"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Transmitting logs...</span>
                      </>
                    ) : (
                      <span>Transmit Secure Message 🚀</span>
                    )}
                  </button>
                </Magnetic>
              </form>

              {/* Status Alert Overlay */}
              <AnimatePresence>
                {submitStatus !== "idle" && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`mt-4 p-4 rounded-xl border text-xs text-center font-mono ${submitStatus === "success" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-red-500/10 border-red-500/20 text-red-400"}`}
                  >
                    {submitStatus === "success" 
                      ? "✓ System connection established. Secure transmission verified." 
                      : "✕ Transmission failure. Please review routing logs or mail directly."}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-void-border py-12 text-center text-sm text-txt-muted font-mono tracking-wider uppercase bg-void-card/25 relative z-10">
        <div className="max-w-7xl mx-auto px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs sm:text-sm">© {new Date().getFullYear()} Rajesh Jindam. System status: Online.</p>
          <p className="flex items-center gap-1.5 normal-case font-sans font-medium text-xs sm:text-sm">
            <span>Built using</span>
            <span className="text-purple-400 font-bold">Next.js</span>
            <span>&amp;</span>
            <span className="text-cyan-400 font-bold">Tailwind CSS</span>
          </p>
        </div>
      </footer>

    </div>
  );
}
