"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

interface MagneticProps {
  children: React.ReactElement;
  range?: number; // Distance threshold to attract
  strength?: number; // Attraction multiplier (0 to 1)
}

export default function Magnetic({ children, range = 50, strength = 0.35 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    // If mouse is within range, attract element
    if (distance < range) {
      // Calculate attraction based on proximity
      const factor = (range - distance) / range; // 1 at center, 0 at edge
      const pull = factor * strength;
      setPosition({
        x: distanceX * pull,
        y: distanceY * pull,
      });
    } else {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [range, strength]);

  // Clone child to apply standard data-magnetic tag so CustomCursor knows it is magnetic
  const child = React.Children.only(children) as React.ReactElement<{ className?: string }>;
  
  return (
    <motion.div
      ref={ref}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 120, damping: 14, mass: 0.1 }}
      className="inline-block"
      data-magnetic="true"
    >
      {React.cloneElement(child, {
        className: `${child.props.className || ""} select-none`,
      })}
    </motion.div>
  );
}
