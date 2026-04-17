"use client";

// components/animations/SlideUp.tsx - OPTIMIZED VERSION

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface SlideUpProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
}

export const SlideUp: React.FC<SlideUpProps> = ({
  children,
  delay = 0,
  duration = 0.6,
  distance = 30,
  className = "",
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const handleIntersection = useCallback((entries: IntersectionObserverEntry[]) => {
    const [entry] = entries;
    if (entry.isIntersecting) {
      setIsVisible(true);
      // Disconnect after first intersection for better performance
      observerRef.current?.disconnect();
    }
  }, []);

  useEffect(() => {
    if (!ref.current) return;

    observerRef.current = new IntersectionObserver(
      handleIntersection,
      { 
        threshold: 0.1,
        rootMargin: '50px', // Start animation slightly before element is visible
      }
    );

    observerRef.current.observe(ref.current);

    return () => observerRef.current?.disconnect();
  }, [handleIntersection]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: distance }}
      animate={
        isVisible
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: distance }
      }
      transition={{ 
        duration, 
        delay, 
        ease: "easeOut",
      }}
      style={{ 
        willChange: isVisible ? 'auto' : 'transform, opacity',
        // GPU acceleration
        transform: 'translateZ(0)',
      }}
      className={className}
      onAnimationComplete={() => {
        // Remove will-change after animation completes
        if (ref.current) {
          ref.current.style.willChange = 'auto';
        }
      }}
    >
      {children}
    </motion.div>
  );
};