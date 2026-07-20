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
  GraduationCap
} from "lucide-react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";

// Custom premium sub-components
import Terminal from "@/components/Terminal";
import SkillShowcase from "@/components/SkillShowcase";
import ProjectCard from "@/components/ProjectCard";
import DSADashboard from "@/components/DSADashboard";
import Experience from "@/components/Experience";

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
    icon: <BookOpen className="text-purple-400" size={24} />,
  },
  {
    title: "Batch Rank #2",
    detail: "Osmania University (CGPA 8.77)",
    desc: "Academic excellence award in B.Sc. Computer Science cohort.",
    icon: <GraduationCap className="text-cyan-400" size={24} />,
  },
  {
    title: "200+ LeetCode Solved",
    detail: "Blind 75 Completed",
    desc: "Consistent algorithmic practice, covering complex data structure challenges.",
    icon: <Flame className="text-orange-400" size={24} />,
  },
  {
    title: "SQL Advanced Certified",
    detail: "HackerRank & SkillNation",
    desc: "Verified database indexing, schema tuning, and complex query optimizations.",
    icon: <Award className="text-amber-400" size={24} />,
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
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  // Formspree state
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const typingSpeed = isDeleting ? 40 : 80;

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  }, []);

  // Cursor position tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const handleType = () => {
      const currentWord = WORDS_LIST[wordIndex];
      if (!isDeleting) {
        setTypedText(currentWord.substring(0, typedText.length + 1));
        if (typedText === currentWord) {
          setTimeout(() => setIsDeleting(true), 1500); // pause at full word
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
    <div className="min-h-screen bg-void transition-colors duration-500 overflow-x-hidden relative font-sans">
      
      {/* Background Blur Blobs */}
      <div className="glow-blob w-[600px] h-[600px] bg-purple-500/10 top-[-10%] left-[-10%] animate-float" />
      <div className="glow-blob w-[550px] h-[550px] bg-cyan-500/10 bottom-[10%] right-[-10%] animate-float" style={{ animationDelay: "-3s" }} />

      {/* Interactive Cursor glow */}
      <div 
        className="fixed pointer-events-none z-[99] w-80 h-80 rounded-full bg-purple-500/5 mix-blend-screen blur-[90px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out hidden md:block"
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
      />

      {/* Global Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-void-border">
        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
          <a href="#" className="text-2xl md:text-3xl font-black tracking-wider text-txt-title font-display">
            RJ<span className="text-txt-muted text-sm font-medium">.dev</span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm sm:text-base lg:text-lg font-bold uppercase tracking-widest">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="text-txt-desc hover:text-txt-title transition-colors duration-200 relative group">
                {link.label}
                <span className="absolute bottom-[-6px] left-0 w-0 h-0.5 bg-purple-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-3 rounded-xl bg-void-card border border-void-border text-txt-desc hover:text-txt-title transition-all cursor-pointer shadow-sm"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a 
              href="/Rajesh_Jindam_Resume(20-07-2026).pdf"
              download="Rajesh_Jindam_Resume.pdf"
              className="text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white px-6 py-3 rounded-xl shadow-lg shadow-purple-500/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              Resume 📄
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-40 pb-28 px-8 max-w-7xl mx-auto min-h-screen flex flex-col justify-center relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero details */}
          <div className="lg:col-span-7 space-y-8 text-left z-10">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-purple-500/10 border border-purple-500/25 rounded-full">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-extrabold uppercase tracking-widest text-purple-300">
                Available for Work &amp; Internships
              </span>
            </div>

            <div className="space-y-3.5">
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-txt-title tracking-tight leading-none font-display">
                Hi, I&apos;m <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">
                  Rajesh Jindam
                </span>
              </h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-mono text-txt-desc h-12">
                Software Engineer · <span className="text-cyan-400 cursor-blink font-semibold">{typedText}</span>
              </h2>
            </div>

            <p className="text-txt-desc text-lg sm:text-xl lg:text-2xl max-w-2xl leading-relaxed font-medium">
              Penultimate-year MCA candidate building high-concurrency event-driven architectures and distributed ML inference platforms. Published DL researcher with strong algorithmic fundamentals.
            </p>

            {/* Social Links & Action buttons */}
            <div className="flex flex-wrap items-center gap-5 pt-3">
              <a 
                href="#projects"
                className="flex items-center gap-2.5 text-base sm:text-lg font-bold uppercase tracking-wider bg-void-card border border-void-border text-txt-title hover:border-purple-500/30 px-8 py-4 rounded-xl transition-all shadow-sm"
              >
                <span>View Shipped Systems</span>
                <ArrowRight size={16} className="text-purple-400" />
              </a>
              <a 
                href="#contact"
                className="text-base sm:text-lg font-bold uppercase tracking-wider text-purple-300 border border-purple-500/20 bg-purple-950/10 hover:bg-purple-950/20 px-8 py-4 rounded-xl transition-all"
              >
                Let&apos;s Connect
              </a>
            </div>

            {/* Coding profile icons */}
            <div className="flex items-center gap-6 text-txt-desc text-sm pt-5 border-t border-void-border max-w-md">
              <a href="https://github.com/thor-thor" target="_blank" rel="noreferrer" className="hover:text-txt-title transition-colors" id="hero-social-github">
                <GithubIcon size={22} />
              </a>
              <a href="https://www.linkedin.com/in/rajesh-jindam-4570a2264" target="_blank" rel="noreferrer" className="hover:text-txt-title transition-colors" id="hero-social-linkedin">
                <LinkedinIcon size={22} />
              </a>
              <a href="mailto:rajeshjindam1803@gmail.com" className="hover:text-txt-title transition-colors" id="hero-social-email">
                <Mail size={22} />
              </a>
              <a href="https://leetcode.com" target="_blank" rel="noreferrer" className="hover:text-txt-title transition-colors font-bold font-mono" id="hero-social-leetcode">
                LeetCode ↗
              </a>
            </div>
          </div>

          {/* Interactive Shell Console */}
          <div className="lg:col-span-5 flex justify-center z-10 w-full">
            <Terminal />
          </div>

        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-32 px-8 border-t border-void-border bg-void-card/20 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-20">
            <span className="text-xs font-extrabold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-3.5 py-1.5 rounded-full">
              Mission
            </span>
            <h3 className="text-4xl lg:text-5xl font-extrabold text-txt-title font-display">Engineering Story</h3>
            <p className="text-txt-desc text-base sm:text-lg">
              Bridging robust system design patterns with deep learning analysis.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Statement */}
            <div className="space-y-6 text-txt-desc text-base sm:text-lg lg:text-xl leading-relaxed text-left">
              <p>
                I am a passionate software developer specializing in high-concurrency systems, microservices coordination, and machine learning infrastructure. Pursuing my Master of Computer Applications (MCA) at SPPU, Pune, I focus on solving computational logic problems.
              </p>
              <p>
                Whether it is building event-driven checkout pipelines with Saga pattern choreographies, setting up full-text search vector score matches, or benchmarking deep learning model compute latencies, I engineer solutions focusing on clean design systems, unit tests, and production reliability.
              </p>
              <p>
                With 200+ solved LeetCode problems and publications on distributed inference tradeoffs, I am eager to apply my skills to solve Google-scale backend challenges.
              </p>
            </div>

            {/* Achievements Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ACHIEVEMENTS_CARDS.map((card, index) => (
                <div 
                  key={index}
                  className="bg-void-card border border-void-border hover:border-void-border-hover p-6 rounded-2xl space-y-4 shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-void-card border border-void-border rounded-lg shadow-sm shrink-0">
                      {card.icon}
                    </div>
                    <div className="text-left">
                      <h4 className="text-sm sm:text-base font-bold text-txt-title leading-tight">{card.title}</h4>
                      <span className="text-[10px] text-txt-muted font-mono font-semibold">{card.detail}</span>
                    </div>
                  </div>
                  <p className="text-txt-desc text-left text-xs sm:text-sm lg:text-base leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Skills Section */}
      <section id="skills" className="py-32 px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-20">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-3.5 py-1.5 rounded-full">
            Toolkit
          </span>
          <h3 className="text-4xl lg:text-5xl font-extrabold text-txt-title font-display">Technical Ecosystem</h3>
          <p className="text-txt-desc text-base sm:text-lg">
            Categorized overview of engineering frameworks, database query optimizations, and AI tools.
          </p>
        </div>
        <SkillShowcase />
      </section>

      {/* Shipped Projects Showcase */}
      <section id="projects" className="py-32 px-8 border-t border-void-border bg-void-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-20">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full">
              Production Architecture
            </span>
            <h3 className="text-4xl lg:text-5xl font-extrabold text-txt-title font-display">Engineering Showroom</h3>
            <p className="text-txt-desc text-base sm:text-lg">
              Click &quot;Blueprint&quot; on any card below to reveal complete system design structures and metrics.
            </p>
          </div>
          <ProjectCard />
        </div>
      </section>

      {/* DSA Analytics Section */}
      <section id="dsa" className="py-32 px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-20">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full">
            Problem Solving
          </span>
          <h3 className="text-4xl lg:text-5xl font-extrabold text-txt-title font-display">DSA Dashboard</h3>
          <p className="text-txt-desc text-base sm:text-lg">
            Interactive view of algorithmic progress, solved problems distribution, and commit heatmap.
          </p>
        </div>
        <DSADashboard />
      </section>

      {/* Journey & Experience Section */}
      <section id="experience" className="py-32 px-8 border-t border-void-border bg-void-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-20">
            <span className="text-xs font-extrabold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-3.5 py-1.5 rounded-full">
              Milestones
            </span>
            <h3 className="text-4xl lg:text-5xl font-extrabold text-txt-title font-display">Timeline Experience</h3>
            <p className="text-txt-desc text-base sm:text-lg">
              Tracking academic milestones, published deep learning research, and developer internship.
            </p>
          </div>
          <Experience />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-8 max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-3.5 py-1.5 rounded-full inline-block">
                Connect
              </span>
              <h3 className="text-4xl lg:text-5xl font-black text-txt-title font-display">Let&apos;s Build Systems</h3>
            </div>
            
            <p className="text-txt-desc text-base sm:text-lg leading-relaxed max-w-md font-medium">
              Open to Software Engineering roles, internship opportunities, research collaborations, or system architectural reviews. Let&apos;s build something amazing together!
            </p>

            <div className="space-y-5 pt-4">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-void-card border border-void-border rounded-xl text-purple-400 shadow-sm shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-txt-muted uppercase tracking-widest">Email Address</p>
                  <a href="mailto:rajeshjindam1803@gmail.com" className="text-base sm:text-lg font-semibold text-txt-title hover:text-purple-400 transition-colors">
                    rajeshjindam1803@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-4 bg-void-card border border-void-border rounded-xl text-cyan-400 shadow-sm shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-txt-muted uppercase tracking-widest">Contact Phone</p>
                  <a href="tel:+918688461228" className="text-base sm:text-lg font-semibold text-txt-title hover:text-cyan-400 transition-colors">
                    +91 86884 61228
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-4 bg-void-card border border-void-border rounded-xl text-emerald-400 shadow-sm shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-txt-muted uppercase tracking-widest">Base Location</p>
                  <p className="text-base sm:text-lg font-semibold text-txt-title">Pune / Hyderabad, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7 w-full">
            <div className="bg-void-card border border-void-border p-8 sm:p-10 rounded-3xl shadow-xl text-left">
              <h4 className="text-xl font-bold text-txt-title mb-6">Send a message ✉️</h4>
              
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs sm:text-sm font-bold text-txt-muted uppercase tracking-widest">Full Name</label>
                    <input 
                      id="name"
                      type="text" 
                      required
                      value={formState.name}
                      onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g. John Doe"
                      className="w-full bg-void border border-void-border rounded-xl px-5 py-4 text-sm sm:text-base text-txt-title placeholder-txt-muted outline-none focus:border-purple-500/40 focus:ring-1 focus:ring-purple-500/25 transition-all shadow-inner"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs sm:text-sm font-bold text-txt-muted uppercase tracking-widest">Email Address</label>
                    <input 
                      id="email"
                      type="email" 
                      required
                      value={formState.email}
                      onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="e.g. email@company.com"
                      className="w-full bg-void border border-void-border rounded-xl px-5 py-4 text-sm sm:text-base text-txt-title placeholder-txt-muted outline-none focus:border-purple-500/40 focus:ring-1 focus:ring-purple-500/25 transition-all shadow-inner"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs sm:text-sm font-bold text-txt-muted uppercase tracking-widest">Message Details</label>
                  <textarea 
                    id="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Tell me about the engineering challenges or roles..."
                    className="w-full bg-void border border-void-border rounded-xl px-5 py-4 text-sm sm:text-base text-txt-title placeholder-txt-muted outline-none focus:border-purple-500/40 focus:ring-1 focus:ring-purple-500/25 transition-all resize-none shadow-inner"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white font-bold text-sm sm:text-base lg:text-lg uppercase tracking-wider py-4 rounded-xl transition-all shadow-lg cursor-pointer"
                >
                  {isSubmitting ? "Sending Log..." : "Transmit Message 🚀"}
                </button>
              </form>

              {/* Status Alert Overlay */}
              <AnimatePresence>
                {submitStatus !== "idle" && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`mt-4 p-4 rounded-xl border text-xs sm:text-sm text-center ${submitStatus === "success" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-red-500/10 border-red-500/20 text-red-400"}`}
                  >
                    {submitStatus === "success" 
                      ? "✓ Message transmitted successfully. Confetti fired!" 
                      : "✕ Transmission failed. Please try again or email directly."}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-void-border py-10 text-center text-xs sm:text-sm text-txt-muted font-mono tracking-widest uppercase relative z-15 bg-void-card/30">
        <div className="max-w-7xl mx-auto px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Rajesh Jindam. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Built with</span>
            <span className="text-purple-400 animate-pulse">♥</span>
            <span>using Next.js &amp; Tailwind CSS</span>
          </p>
        </div>
      </footer>

    </div>
  );
}
