"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useInView } from "framer-motion";
import { 
  Download, Sparkles, Clock, Shield, MessageCircle, Video, Gift, 
  ChevronDown, Star, Play, Zap, CheckCircle, ArrowRight,
  Sun, Droplets, Wrench, Phone, ChevronRight
} from "lucide-react";

// ============================================
// ANIMATED TEXT COMPONENT
// ============================================
function AnimatedText({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: delay + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

// ============================================
// PREMIUM BUTTON COMPONENT
// ============================================
function PremiumButton({ 
  children, 
  variant = "primary", 
  size = "md", 
  icon, 
  onClick,
  className = "" 
}: { 
  children: React.ReactNode; 
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  const sizeClasses = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3.5 text-base",
    lg: "px-9 py-4.5 text-lg",
  };

  const variantClasses = {
    primary: "bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-xl shadow-teal-500/25 hover:shadow-teal-500/40",
    secondary: "bg-white text-gray-900 shadow-xl shadow-gray-200/50 hover:shadow-gray-300/60 border border-gray-100",
    outline: "bg-transparent border-2 border-teal-500 text-teal-600 hover:bg-teal-50",
  };

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative overflow-hidden rounded-2xl font-semibold
        transition-all duration-300 flex items-center gap-2
        ${sizeClasses[size]} ${variantClasses[variant]} ${className}
      `}
    >
      {/* Shimmer effect */}
      <motion.div
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      <span className="relative z-10">{children}</span>
      {icon && <span className="relative z-10">{icon}</span>}
    </motion.button>
  );
}

// ============================================
// FLOATING PARTICLES (LIGHT VERSION)
// ============================================
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.2, 0.5, 0.2],
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: i % 3 === 0 
              ? "linear-gradient(135deg, #14b8a6, #10b981)" 
              : i % 3 === 1 
              ? "linear-gradient(135deg, #f59e0b, #fbbf24)"
              : "linear-gradient(135deg, #3b82f6, #60a5fa)",
          }}
        />
      ))}
    </div>
  );
}

// ============================================
// HERO SECTION - LIGHT VERSION
// ============================================
function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-white via-teal-50/30 to-emerald-50/40">
      {/* Background decorations */}
      <div className="absolute inset-0">
        {/* Large gradient orbs */}
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-teal-200/40 to-emerald-200/30 blur-3xl" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-amber-200/30 to-orange-200/20 blur-3xl" />
        <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] rounded-full bg-gradient-to-br from-blue-200/20 to-cyan-200/20 blur-3xl" />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        
        <FloatingParticles />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                        bg-gradient-to-r from-teal-500/10 to-emerald-500/10 
                        border border-teal-500/20 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              <span className="text-teal-700 text-sm font-medium">India&apos;s #1 Solar Care Platform</span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] mb-6">
              <AnimatedText 
                text="Your Solar Panels" 
                className="block text-gray-900"
                delay={0.2}
              />
              <AnimatedText 
                text="Deserve the Best Care" 
                className="block bg-gradient-to-r from-teal-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent"
                delay={0.5}
              />
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Professional cleaning, inspection & maintenance. Book trusted solar experts in 3 taps with our AI-powered app.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <PremiumButton variant="primary" size="lg" icon={<Download className="w-5 h-5" />}>
                Download Free App
              </PremiumButton>
              <PremiumButton variant="secondary" size="lg" icon={<Play className="w-5 h-5" />}>
                Watch Demo
              </PremiumButton>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1.4 }}
              className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start mt-10"
            >
              {/* Avatars */}
              <div className="flex items-center">
                <div className="flex -space-x-3">
                  {["bg-teal-500", "bg-emerald-500", "bg-amber-500", "bg-blue-500"].map((bg, i) => (
                    <div key={i} className={`w-10 h-10 rounded-full ${bg} border-3 border-white flex items-center justify-center text-white text-sm font-semibold shadow-lg`}>
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <div className="ml-4">
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-gray-500 text-sm">10,000+ Happy Customers</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: -15 }}
            animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Glow behind phone */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[300px] h-[300px] bg-gradient-to-r from-teal-400/30 to-emerald-400/30 rounded-full blur-3xl animate-pulse" />
            </div>

            {/* Phone Frame */}
            <div className="relative">
              <div className="relative w-[280px] h-[580px] md:w-[300px] md:h-[620px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl shadow-gray-400/30">
                {/* Screen bezel */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-20" />
                
                {/* Screen */}
                <div className="w-full h-full bg-gradient-to-b from-teal-500 to-emerald-600 rounded-[2.5rem] overflow-hidden">
                  {/* Status bar */}
                  <div className="flex items-center justify-between px-8 py-4 pt-8">
                    <span className="text-white/90 text-sm font-medium">9:41</span>
                    <div className="flex items-center gap-1">
                      <div className="w-6 h-3 border border-white/80 rounded-sm flex items-center justify-end pr-0.5">
                        <div className="w-4 h-2 bg-white/90 rounded-sm" />
                      </div>
                    </div>
                  </div>

                  {/* App Header */}
                  <div className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg">Solcare</h3>
                        <p className="text-white/70 text-xs">Your solar companion</p>
                      </div>
                    </div>
                  </div>

                  {/* Stats Card */}
                  <div className="mx-5 bg-white/15 backdrop-blur-md rounded-2xl p-4 mb-4">
                    <p className="text-white/70 text-xs mb-1">Current Efficiency</p>
                    <div className="flex items-baseline gap-1">
                      <motion.span 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-4xl font-bold text-white"
                      >
                        94.2
                      </motion.span>
                      <span className="text-emerald-200 text-lg">%</span>
                    </div>
                    <div className="mt-3 h-2 bg-white/20 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "94%" }}
                        transition={{ delay: 1.5, duration: 1.2, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-white/80 to-emerald-200 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Service Cards */}
                  <div className="px-5 space-y-3">
                    {[
                      { icon: Droplets, label: "Panel Cleaning", time: "Today 2PM" },
                      { icon: Sun, label: "Inspection", time: "Tomorrow" },
                      { icon: Wrench, label: "Maintenance", time: "Book Now" },
                    ].map((service, i) => (
                      <motion.div
                        key={service.label}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.2 + i * 0.15 }}
                        className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-xl p-3"
                      >
                        <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                          <service.icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-white text-sm font-medium">{service.label}</p>
                          <p className="text-white/60 text-xs">{service.time}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-white/40" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 1.5, type: "spring" }}
                className="absolute -top-4 -right-4 bg-white px-4 py-2 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span className="text-gray-800 font-semibold text-sm">AI Powered</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0, x: -20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 1.7, type: "spring" }}
                className="absolute bottom-24 -left-6 bg-white px-4 py-2 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-gray-800 font-medium text-sm">Expert nearby</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-gray-400 text-sm">Scroll to explore</span>
          <ChevronDown className="w-5 h-5 text-gray-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ============================================
// SERVICES SECTION
// ============================================
function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Droplets,
      title: "Panel Cleaning",
      description: "Professional deep cleaning that restores up to 25% lost efficiency using eco-friendly solutions.",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      iconBg: "bg-blue-500",
      stats: "25% efficiency boost",
    },
    {
      icon: Sun,
      title: "Inspection & Audit",
      description: "Comprehensive health check with thermal imaging, performance analysis and detailed reports.",
      color: "from-amber-500 to-orange-500",
      bgColor: "bg-amber-50",
      iconBg: "bg-amber-500",
      stats: "100+ checkpoints",
    },
    {
      icon: Wrench,
      title: "Maintenance & Repair",
      description: "Expert repairs and preventive maintenance to extend your panel life by years.",
      color: "from-teal-500 to-emerald-500",
      bgColor: "bg-teal-50",
      iconBg: "bg-teal-500",
      stats: "Same-day service",
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-teal-100/50 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-amber-100/50 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 text-teal-700 text-sm font-medium mb-4"
          >
            <Zap className="w-4 h-4" />
            Our Services
          </motion.span>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Complete Solar Care
            <span className="block bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
              At Your Fingertips
            </span>
          </h2>

          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            From routine cleaning to complex repairs, our verified professionals handle everything your solar system needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`${service.bgColor} rounded-3xl p-8 relative group cursor-pointer border border-transparent hover:border-gray-200 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-300`}
            >
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 ${service.iconBg} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
              >
                <service.icon className="w-8 h-8 text-white" />
              </motion.div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

              {/* Stats */}
              <div className="flex items-center gap-2 text-gray-800">
                <CheckCircle className="w-5 h-5 text-teal-500" />
                <span className="font-medium">{service.stats}</span>
              </div>

              {/* Hover arrow */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileHover={{ opacity: 1, x: 0 }}
                className="absolute bottom-8 right-8"
              >
                <ArrowRight className="w-6 h-6 text-teal-500" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// HOW IT WORKS SECTION
// ============================================
function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      num: "01",
      title: "Download the App",
      description: "Get Solcare from Google Play Store. Quick setup in under a minute.",
      icon: Download,
    },
    {
      num: "02",
      title: "Select Your Service",
      description: "Choose from cleaning, inspection, maintenance or repairs.",
      icon: Sparkles,
    },
    {
      num: "03",
      title: "Pick Your Time",
      description: "See available slots and book instantly. Same-day available.",
      icon: Clock,
    },
    {
      num: "04",
      title: "Relax & Track",
      description: "Track your expert in real-time. Pay securely after service.",
      icon: Shield,
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium mb-4">
            <Clock className="w-4 h-4" />
            Simple Process
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Book in 3 Minutes
          </h2>

          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Our streamlined process makes solar maintenance effortless
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15 }}
              className="relative text-center"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-teal-300 to-transparent" />
              )}

              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-white shadow-xl shadow-gray-200/50 border border-gray-100 flex items-center justify-center relative"
              >
                <step.icon className="w-8 h-8 text-teal-500" />
                <span className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                  {step.num}
                </span>
              </motion.div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// FEATURES SECTION
// ============================================
function FeaturesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: MessageCircle,
      title: "AI Solar Assistant",
      description: "24/7 AI-powered support for troubleshooting, tips, and personalized recommendations for your solar system.",
      color: "teal",
    },
    {
      icon: Video,
      title: "Solcare Shorts",
      description: "Watch and share solar tips, maintenance hacks, and success stories from our community.",
      color: "blue",
    },
    {
      icon: Gift,
      title: "Rewards Program",
      description: "Earn points on every booking. Redeem for discounts, exclusive offers, and premium features.",
      color: "amber",
    },
    {
      icon: Shield,
      title: "Verified Experts",
      description: "All service providers are background-verified, trained, and rated by real customers.",
      color: "emerald",
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Feature List */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-700 text-sm font-medium mb-4">
                <Sparkles className="w-4 h-4" />
                Premium Features
              </span>

              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                More Than Just
                <span className="block bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
                  Service Bookings
                </span>
              </h2>
            </motion.div>

            <div className="space-y-4 mt-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setActiveFeature(index)}
                  className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 ${
                    activeFeature === index
                      ? "bg-gradient-to-r from-teal-50 to-emerald-50 border-2 border-teal-200 shadow-lg"
                      : "bg-gray-50 hover:bg-gray-100 border-2 border-transparent"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      activeFeature === index ? "bg-teal-500" : "bg-gray-200"
                    }`}>
                      <feature.icon className={`w-6 h-6 ${activeFeature === index ? "text-white" : "text-gray-600"}`} />
                    </div>
                    <div>
                      <h3 className={`text-lg font-bold mb-1 ${activeFeature === index ? "text-teal-700" : "text-gray-900"}`}>
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="relative flex justify-center"
          >
            <div className="relative w-[280px] h-[560px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
              <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
                {/* Dynamic content based on active feature */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="h-full bg-gradient-to-b from-teal-500 to-emerald-600 p-6 pt-12"
                  >
                    <div className="text-center">
                      <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                        {React.createElement(features[activeFeature].icon, { className: "w-10 h-10 text-white" })}
                      </div>
                      <h3 className="text-white text-xl font-bold mb-3">{features[activeFeature].title}</h3>
                      <p className="text-white/80 text-sm">{features[activeFeature].description}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// TESTIMONIALS SECTION
// ============================================
function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const testimonials = [
    {
      quote: "Best solar maintenance service! Very professional and efficient. My panels are performing 30% better now!",
      author: "Rajesh Kumar",
      role: "Homeowner, Indore",
      rating: 5,
    },
    {
      quote: "The app makes booking so easy. The AI assistant helped me understand my panel issues perfectly.",
      author: "Priya Sharma",
      role: "Business Owner, Mumbai",
      rating: 5,
    },
    {
      quote: "Excellent service and transparent pricing. The real-time tracking feature is amazing!",
      author: "Amit Patel",
      role: "Solar Enthusiast, Ahmedabad",
      rating: 5,
    },
    {
      quote: "Professional team with excellent results. Highly recommend Solcare to everyone!",
      author: "Sneha Reddy",
      role: "IT Professional, Bangalore",
      rating: 5,
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-700 text-sm font-medium mb-4">
            <Star className="w-4 h-4 fill-current" />
            Customer Stories
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted by 10,000+ Solar Owners
          </h2>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="flex gap-6 overflow-x-auto pb-8 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="flex-shrink-0 w-[320px] snap-center"
            >
              <div className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100 h-full">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-700 mb-6 leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center text-white font-bold">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.author}</p>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-gray-200"
        >
          {[
            { value: "4.9", label: "App Rating" },
            { value: "50K+", label: "Services Done" },
            { value: "500+", label: "Verified Experts" },
            { value: "25+", label: "Cities Covered" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================
// FINAL CTA SECTION
// ============================================
function FinalCTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="relative bg-gradient-to-br from-teal-500 via-teal-600 to-emerald-600 rounded-[2.5rem] p-10 md:p-16 text-center overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ type: "spring", delay: 0.2 }}
              className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center"
            >
              <Sparkles className="w-10 h-10 text-white" />
            </motion.div>

            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to Maximize Your
              <br />Solar Investment?
            </h2>

            <p className="text-white/80 text-lg max-w-xl mx-auto mb-10">
              Join thousands of smart solar owners who trust Solcare. Download now and get 20% off your first service!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-teal-600 rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-shadow"
              >
                <Download className="w-6 h-6" />
                Download on Play Store
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:+918818888888"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur text-white rounded-2xl font-semibold border border-white/20"
              >
                <Phone className="w-6 h-6" />
                Call Us Now
              </motion.a>
            </div>

            <p className="text-white/60 text-sm mt-8 flex items-center justify-center gap-2">
              <Shield className="w-4 h-4" />
              100% Secure • No Credit Card Required
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================
// MAIN PAGE
// ============================================
export default function HomePage() {
  return (
    <main className="bg-white">
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <FeaturesSection />
      <TestimonialsSection />
      <FinalCTASection />
    </main>
  );
}
