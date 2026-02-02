"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { Download, Play, Sparkles, ArrowRight, Star } from "lucide-react";
import Background3D from "./Background3D";
import GradientButton from "../ui/GradientButton";

// Animated text reveal component
function AnimatedText({ 
  text, 
  className = "",
  delay = 0 
}: { 
  text: string; 
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.5,
            delay: delay + i * 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

// Floating phone mockup with parallax
function PhoneMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [5, -5]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);

  const springY = useSpring(y, { stiffness: 100, damping: 30 });
  const springRotate = useSpring(rotate, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      ref={ref}
      style={{ y: springY, rotateY: springRotate, scale }}
      initial={{ opacity: 0, x: 100 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* Glow behind phone */}
      <div className="absolute inset-0 bg-gradient-to-r from-teal-500/30 to-solar-500/30 blur-3xl scale-150 animate-pulse-glow" />

      {/* Phone frame */}
      <div className="relative phone-mockup w-[280px] h-[580px] md:w-[320px] md:h-[660px] p-3">
        {/* Screen content */}
        <div className="phone-screen w-full h-full flex flex-col">
          {/* Status bar mockup */}
          <div className="flex items-center justify-between px-6 py-3 bg-black/20">
            <span className="text-white/80 text-xs">9:41</span>
            <div className="flex items-center gap-1">
              <div className="w-4 h-2 bg-white/80 rounded-sm" />
            </div>
          </div>

          {/* App header mockup */}
          <div className="px-4 py-4 bg-gradient-to-r from-teal-600 to-teal-500">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-semibold">Solcare</p>
                <p className="text-white/70 text-xs">Your solar companion</p>
              </div>
            </div>
          </div>

          {/* App content mockup */}
          <div className="flex-1 p-4 space-y-4 overflow-hidden">
            {/* Stats card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-4"
            >
              <p className="text-white/60 text-xs mb-1">Panel Efficiency</p>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-white">94.2</span>
                <span className="text-teal-300 text-sm mb-1">%</span>
              </div>
              <div className="mt-2 h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: "94%" } : {}}
                  transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full"
                />
              </div>
            </motion.div>

            {/* Service cards */}
            {["Panel Cleaning", "Inspection", "Maintenance"].map((service, i) => (
              <motion.div
                key={service}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="flex items-center gap-3 bg-white/5 rounded-xl p-3"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-solar-500/30 to-solar-600/30 flex items-center justify-center">
                  <Star className="w-5 h-5 text-solar-400" />
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">{service}</p>
                  <p className="text-white/40 text-xs">Book now →</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Floating notification badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.2, type: "spring" }}
          className="absolute -top-4 -right-4 bg-gradient-to-r from-solar-500 to-solar-400 
                     text-midnight-900 px-3 py-1 rounded-full text-xs font-semibold
                     shadow-lg shadow-solar-500/30"
        >
          AI Powered ✨
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.4, type: "spring" }}
          className="absolute bottom-20 -left-8 bg-white/10 backdrop-blur-md 
                     border border-white/20 px-4 py-2 rounded-xl text-white text-sm
                     shadow-xl"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span>Expert nearby</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// Scroll indicator
function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.5 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    >
      <span className="text-white/40 text-sm">Scroll to explore</span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2"
      >
        <motion.div
          animate={{ opacity: [1, 0.3, 1], y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-1.5 h-1.5 bg-teal-400 rounded-full"
        />
      </motion.div>
    </motion.div>
  );
}

// Stats counter
function StatCounter({ 
  value, 
  suffix, 
  label 
}: { 
  value: number; 
  suffix: string; 
  label: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      className="text-center"
    >
      <div className="text-3xl md:text-4xl font-bold text-white">
        {count}
        <span className="text-teal-400">{suffix}</span>
      </div>
      <p className="text-white/50 text-sm mt-1">{label}</p>
    </motion.div>
  );
}

// Main Hero Section
export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <motion.section
      ref={containerRef}
      style={{ opacity, scale }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-midnight-950"
    >
      {/* 3D Background */}
      <Background3D />

      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Vignette */}
      <div className="vignette" />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                         bg-white/5 border border-white/10 backdrop-blur-sm mb-6"
            >
              <Sparkles className="w-4 h-4 text-solar-400" />
              <span className="text-white/80 text-sm">India&apos;s #1 Solar Care Platform</span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
              <AnimatedText 
                text="Protect Your" 
                className="block text-white"
                delay={0.2}
              />
              <AnimatedText 
                text="Solar Investment" 
                className="block text-gradient-premium"
                delay={0.5}
              />
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="text-lg md:text-xl text-white/60 max-w-xl mx-auto lg:mx-0 mb-8"
            >
              Professional cleaning, inspection & maintenance for your solar panels. 
              Book trusted experts in seconds with our AI-powered app.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <GradientButton
                variant="primary"
                size="lg"
                icon={<Download className="w-5 h-5" />}
                glow
                shimmer
              >
                Download App
              </GradientButton>

              <GradientButton
                variant="glass"
                size="lg"
                icon={<Play className="w-5 h-5" />}
              >
                Watch Demo
              </GradientButton>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.5 }}
              className="flex items-center gap-6 justify-center lg:justify-start mt-8"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 
                               border-2 border-midnight-950 flex items-center justify-center
                               text-xs text-white font-medium"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-solar-400 text-solar-400" />
                  ))}
                </div>
                <p className="text-white/50 text-sm">10,000+ Happy Customers</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Phone mockup */}
          <div className="flex justify-center lg:justify-end">
            <PhoneMockup />
          </div>
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="grid grid-cols-3 gap-8 mt-20 pt-10 border-t border-white/10"
        >
          <StatCounter value={10} suffix="K+" label="Active Users" />
          <StatCounter value={50} suffix="K+" label="Services Done" />
          <StatCounter value={98} suffix="%" label="Satisfaction" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <ScrollIndicator />
    </motion.section>
  );
}