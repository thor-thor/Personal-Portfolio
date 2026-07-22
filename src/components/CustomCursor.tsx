"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useCursor, CursorType } from "@/hooks/useCursor";

export default function CustomCursor() {
  const { cursorType, cursorText, setCursorType, setCursorText, resetCursor } = useCursor();
  const [mounted, setMounted] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Position trackers
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring animations for outer ring lag
  const springConfig = { damping: 28, stiffness: 220, mass: 0.6 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  // Instant trackers for inner dot
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  // Scroll stretch values (scaleX, scaleY)
  const scaleX = useSpring(1, { damping: 15, stiffness: 180 });
  const scaleY = useSpring(1, { damping: 15, stiffness: 180 });

  // Keep track of last mouse position and speed for particle trail & stretch
  const lastMousePos = useRef({ x: 0, y: 0, time: 0 });
  const mouseSpeed = useRef(0);

  // Canvas and magnetic attraction refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentMagneticTarget = useRef<HTMLElement | null>(null);

  // Touch device and prefers-reduced-motion checks
  useEffect(() => {
    setMounted(true);

    const touchQuery = window.matchMedia("(pointer: coarse)");
    setIsTouchDevice(touchQuery.matches);
    const handleTouchChange = (e: MediaQueryListEvent) => setIsTouchDevice(e.matches);
    touchQuery.addEventListener("change", handleTouchChange);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      touchQuery.removeEventListener("change", handleTouchChange);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  // Set cursor: none class on HTML element when cursor is mounted & active
  useEffect(() => {
    if (!mounted || isTouchDevice || prefersReducedMotion) return;

    document.documentElement.classList.add("custom-cursor-enabled");
    return () => {
      document.documentElement.classList.remove("custom-cursor-enabled");
    };
  }, [mounted, isTouchDevice, prefersReducedMotion]);

  // Track mouse coordinates
  useEffect(() => {
    if (!mounted || isTouchDevice || prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      
      // Calculate speed (velocity)
      const now = performance.now();
      const dt = now - lastMousePos.current.time;
      const dx = clientX - lastMousePos.current.x;
      const dy = clientY - lastMousePos.current.y;
      
      if (dt > 0) {
        const dist = Math.sqrt(dx * dx + dy * dy);
        mouseSpeed.current = dist / dt; // pixels per millisecond
      }

      lastMousePos.current = { x: clientX, y: clientY, time: now };

      // Magnetic snap behavior: attract the cursor towards the center of target
      if (currentMagneticTarget.current) {
        const rect = currentMagneticTarget.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Snapping interpolation: blend mouse position and element center
        // Allows the user to wiggle inside but pulls cursor towards center
        const snapStrength = 0.45; // 45% pull to center
        const targetX = centerX + (clientX - centerX) * (1 - snapStrength);
        const targetY = centerY + (clientY - centerY) * (1 - snapStrength);

        mouseX.set(targetX);
        mouseY.set(targetY);
        dotX.set(targetX);
        dotY.set(targetY);
      } else {
        mouseX.set(clientX);
        mouseY.set(clientY);
        dotX.set(clientX);
        dotY.set(clientY);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mounted, isTouchDevice, prefersReducedMotion, mouseX, mouseY, dotX, dotY]);

  // Handle click animations & state recovery
  useEffect(() => {
    if (!mounted || isTouchDevice || prefersReducedMotion) return;

    const handleMouseDown = () => {
      setCursorType("click");
    };

    const handleMouseUp = () => {
      // Find element currently under cursor to set appropriate state
      const underCursor = document.elementFromPoint(lastMousePos.current.x, lastMousePos.current.y);
      const interactive = underCursor?.closest("a, button, [role='button'], input, textarea, select, [data-cursor], [data-cursor-text]");
      
      if (interactive) {
        const text = interactive.getAttribute("data-cursor-text");
        if (text) {
          setCursorType("project");
          setCursorText(text);
        } else {
          setCursorType("hover");
        }
      } else {
        setCursorType("default");
      }
    };

    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [mounted, isTouchDevice, prefersReducedMotion, setCursorType, setCursorText]);

  // Event delegation for general hover, magnetic target detection, and preview texts
  useEffect(() => {
    if (!mounted || isTouchDevice || prefersReducedMotion) return;

    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a, button, [role='button'], input, textarea, select, [data-cursor], [data-cursor-text], [data-magnetic]");
      
      if (target) {
        // Magnetic element check
        if (target.hasAttribute("data-magnetic") || target.closest("[data-magnetic]")) {
          currentMagneticTarget.current = (target.hasAttribute("data-magnetic") ? target : target.closest("[data-magnetic]")) as HTMLElement;
        }

        // Action detection
        const cursorStateAttr = target.getAttribute("data-cursor") as CursorType | null;
        const text = target.getAttribute("data-cursor-text");
        
        if (cursorStateAttr) {
          setCursorType(cursorStateAttr);
        } else if (text) {
          setCursorType("project");
          setCursorText(text);
        } else {
          setCursorType("hover");
        }
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a, button, [role='button'], input, textarea, select, [data-cursor], [data-cursor-text], [data-magnetic]");
      
      if (target) {
        currentMagneticTarget.current = null;
        resetCursor();
      }
    };

    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
    };
  }, [mounted, isTouchDevice, prefersReducedMotion, setCursorType, setCursorText, resetCursor]);

  // Scroll stretch detection
  useEffect(() => {
    if (!mounted || isTouchDevice || prefersReducedMotion) return;

    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      const speed = Math.abs(deltaY);
      if (speed > 1) {
        // Calculate stretch ratio proportional to scroll velocity
        const targetScaleY = Math.min(1 + speed * 0.015, 1.45);
        const targetScaleX = Math.max(1 - speed * 0.008, 0.65);
        
        scaleY.set(targetScaleY);
        scaleX.set(targetScaleX);

        // Instantly reset target back to 1, Framer Motion will spring back smoothly
        scaleY.set(1);
        scaleX.set(1);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mounted, isTouchDevice, prefersReducedMotion, scaleX, scaleY]);

  // Canvas particle trail system (high performance vector updates inside requestAnimationFrame)
  useEffect(() => {
    if (!mounted || isTouchDevice || prefersReducedMotion || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      color: string;
      life: number;
      maxLife: number;
    }

    interface Ripple {
      x: number;
      y: number;
      radius: number;
      maxRadius: number;
      alpha: number;
      color: string;
    }

    const particles: Particle[] = [];
    const ripples: Ripple[] = [];

    // Resize canvas to cover screen
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Track mouse speed to emit particles on fast movements
    let lastX = lastMousePos.current.x;
    let lastY = lastMousePos.current.y;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const currentX = lastMousePos.current.x;
      const currentY = lastMousePos.current.y;

      // Detect current theme to draw matching particles
      const isLightTheme = document.documentElement.getAttribute("data-theme") === "light";
      const particleColor = isLightTheme ? "99, 102, 241" : "139, 92, 246"; // Indigo (light) / Purple (dark)
      const rippleColor = isLightTheme ? "99, 102, 241" : "34, 211, 238"; // Indigo (light) / Cyan (dark)

      // Emit particles on fast mouse swipes
      const dx = currentX - lastX;
      const dy = currentY - lastY;
      const speed = Math.sqrt(dx * dx + dy * dy);

      if (speed > 8) {
        // Emit count based on speed
        const count = Math.min(Math.floor(speed / 4), 2);
        for (let i = 0; i < count; i++) {
          particles.push({
            x: currentX,
            y: currentY,
            // Small offset opposite to velocity
            vx: -dx * 0.15 + (Math.random() - 0.5) * 1.5,
            vy: -dy * 0.15 + (Math.random() - 0.5) * 1.5,
            size: Math.random() * 3 + 2.5,
            alpha: 0.75,
            color: particleColor,
            life: 0,
            maxLife: Math.random() * 20 + 20,
          });
        }
      }

      lastX = currentX;
      lastY = currentY;

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;
        
        // Quadratic fade out
        p.alpha = 1 - (p.life / p.maxLife);

        if (p.life >= p.maxLife || p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        
        // Add glowing shadow
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(${p.color}, ${p.alpha * 0.6})`;
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
        ctx.restore();
      }

      // Update and draw click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.5;
        r.alpha = 1 - (r.radius / r.maxRadius);

        if (r.alpha <= 0 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = `rgba(${r.color}, ${r.alpha})`;
        
        // Soft glow shadow
        ctx.shadowBlur = 6;
        ctx.shadowColor = `rgba(${r.color}, ${r.alpha * 0.4})`;
        ctx.stroke();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    // Global click listener to emit ripple
    const handleGlobalClick = (e: MouseEvent) => {
      const isLightTheme = document.documentElement.getAttribute("data-theme") === "light";
      const rippleColor = isLightTheme ? "99, 102, 241" : "34, 211, 238"; // Indigo (light) / Cyan (dark)
      
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 4,
        maxRadius: 50,
        alpha: 1,
        color: rippleColor,
      });
    };

    window.addEventListener("click", handleGlobalClick);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("click", handleGlobalClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mounted, isTouchDevice, prefersReducedMotion]);

  // Prevent server-side rendering mismatch or mounting on touch/reduced-motion devices
  if (!mounted || isTouchDevice || prefersReducedMotion) {
    return null;
  }

  // Determine size & scale of outer ring based on state
  let outerScale = 1; // Base is 40px
  let cursorClass = "cursor-state-default";

  switch (cursorType) {
    case "hover":
      outerScale = 1.6; // 64px
      cursorClass = "cursor-state-hover";
      break;
    case "click":
      outerScale = 0.7; // 28px
      cursorClass = "cursor-state-click";
      break;
    case "project":
      outerScale = 3.0; // 120px
      cursorClass = "cursor-state-project";
      break;
    case "drag":
      outerScale = 1.5; // 60px
      cursorClass = "cursor-state-drag";
      break;
    case "loading":
      outerScale = 1.2; // 48px
      cursorClass = "cursor-state-loading";
      break;
    case "disabled":
      outerScale = 0.6; // 24px
      cursorClass = "cursor-state-disabled";
      break;
  }

  return (
    <>
      {/* Large background spotlight glow following mouse (optimized via Framer Motion) */}
      <motion.div
        className="fixed pointer-events-none z-[1] w-80 h-80 rounded-full bg-purple-500/5 mix-blend-screen blur-[100px] -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{
          x: ringX,
          y: ringY,
        }}
      />

      {/* High-Performance Canvas for Particle Trails and Click Ripples */}
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[99998]"
        style={{ mixBlendMode: "screen" }}
      />

      {/* Inner Dot: Follows mouse instantly */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full pointer-events-none z-[100000] custom-cursor-dot"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        variants={{
          default: { scale: 1 },
          hover: { scale: 0.5 },
          click: { scale: 0.3 },
          project: { scale: 0 },
          drag: { scale: 0 },
          loading: { scale: 0.8 },
          disabled: { scale: 0.8 },
        }}
        animate={cursorType}
        transition={{ type: "spring", stiffness: 250, damping: 20 }}
      />

      {/* Outer Ring: Springs with lag and transforms */}
      <motion.div
        className={`fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-[99999] flex items-center justify-center overflow-hidden custom-cursor-ring ${cursorClass}`}
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          scaleX,
          scaleY,
        }}
        animate={{
          scale: outerScale,
          rotate: cursorType === "loading" ? 360 : 0,
        }}
        transition={{
          scale: { type: "spring", stiffness: 180, damping: 20, mass: 0.5 },
          rotate: cursorType === "loading"
            ? { repeat: Infinity, duration: 1.5, ease: "linear" }
            : { duration: 0.2 },
          // Allow custom classes (color/border changes) to transition smoothly
          default: { duration: 0.2 },
        }}
      >
        <AnimatePresence>
          {cursorType === "project" && (
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.25 }}
              className="text-[9px] font-sans font-extrabold uppercase tracking-widest text-center px-2 leading-none text-txt-title"
            >
              {cursorText || "View"}
            </motion.span>
          )}
          
          {cursorType === "drag" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-1.5 text-xs text-txt-title font-bold"
            >
              <span>←</span>
              <span>→</span>
            </motion.div>
          )}

          {cursorType === "disabled" && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs text-rose-500 font-bold"
            >
              ✕
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
