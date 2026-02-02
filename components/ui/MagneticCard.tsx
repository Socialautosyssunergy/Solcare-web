"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface MagneticCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  tiltIntensity?: number;
  glowIntensity?: number;
}

export default function MagneticCard({
  children,
  className = "",
  glowColor = "rgba(20, 184, 166, 0.4)",
  tiltIntensity = 10,
  glowIntensity = 0.5,
}: MagneticCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring configs for smooth movement
  const springConfig = { damping: 25, stiffness: 200 };

  // Transform mouse position to rotation
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [tiltIntensity, -tiltIntensity]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-tiltIntensity, tiltIntensity]),
    springConfig
  );

  // Glow position
  const glowX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), springConfig);
  const glowY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className={`relative ${className}`}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-inherit pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${glowX}% ${glowY}%, ${glowColor}, transparent 60%)`,
          opacity: isHovered ? glowIntensity : 0,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Border glow */}
      <motion.div
        className="absolute inset-0 rounded-inherit pointer-events-none"
        animate={{
          boxShadow: isHovered
            ? `0 0 30px ${glowColor}, inset 0 0 30px ${glowColor.replace("0.4", "0.1")}`
            : "0 0 0 transparent",
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Content with slight 3D lift */}
      <div
        style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}
        className="relative z-10"
      >
        {children}
      </div>
    </motion.div>
  );
}

// Premium Feature Card
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient?: string;
  delay?: number;
}

export function FeatureCard({
  icon,
  title,
  description,
  gradient = "from-teal-500 to-emerald-500",
  delay = 0,
}: FeatureCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <MagneticCard
        className="glass-card p-6 rounded-2xl cursor-pointer group"
        glowColor="rgba(20, 184, 166, 0.3)"
      >
        {/* Icon container */}
        <motion.div
          animate={{ rotate: isHovered ? 360 : 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} 
                      flex items-center justify-center mb-4 shadow-lg`}
        >
          {icon}
        </motion.div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-teal-300 transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-white/60 text-sm leading-relaxed">
          {description}
        </p>

        {/* Arrow indicator */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
          className="flex items-center gap-2 mt-4 text-teal-400 text-sm font-medium"
        >
          Learn more
          <motion.span
            animate={{ x: isHovered ? 5 : 0 }}
            transition={{ duration: 0.2 }}
          >
            →
          </motion.span>
        </motion.div>
      </MagneticCard>
    </motion.div>
  );
}

// App Screenshot Card with parallax
interface ScreenshotCardProps {
  image?: string;
  title: string;
  description: string;
  badge?: string;
  reverse?: boolean;
}

export function ScreenshotCard({
  title,
  description,
  badge,
  reverse = false,
}: ScreenshotCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: reverse ? 50 : -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`flex flex-col ${reverse ? "md:flex-row-reverse" : "md:flex-row"} 
                  items-center gap-8 md:gap-12`}
    >
      {/* Phone mockup */}
      <div className="relative flex-shrink-0">
        <motion.div
          animate={{ 
            y: isHovered ? -10 : 0,
            rotateY: isHovered ? (reverse ? -5 : 5) : 0,
          }}
          transition={{ duration: 0.4 }}
          className="phone-mockup w-[240px] h-[500px] p-2"
        >
          <div className="phone-screen w-full h-full">
            {/* Placeholder app screen */}
            <div className="w-full h-full bg-gradient-to-b from-teal-500/20 to-midnight-900 
                          flex items-center justify-center">
              <div className="text-center text-white/30">
                <div className="w-16 h-16 mx-auto mb-2 rounded-2xl bg-white/10" />
                <p className="text-xs">App Screenshot</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Floating badge */}
        {badge && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="absolute -top-4 -right-4 px-4 py-2 rounded-full
                       bg-gradient-to-r from-solar-500 to-solar-400
                       text-midnight-900 text-sm font-semibold shadow-lg"
          >
            {badge}
          </motion.div>
        )}
      </div>

      {/* Content */}
      <div className={`text-center ${reverse ? "md:text-right" : "md:text-left"}`}>
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-2xl md:text-3xl font-bold text-white mb-4"
        >
          {title}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-white/60 max-w-md leading-relaxed"
        >
          {description}
        </motion.p>
      </div>
    </motion.div>
  );
}

// Testimonial Card
interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  rating?: number;
}

export function TestimonialCard({
  quote,
  author,
  role,
  rating = 5,
}: TestimonialCardProps) {
  return (
    <MagneticCard
      className="glass-card p-6 rounded-2xl min-w-[300px] md:min-w-[350px]"
      glowColor="rgba(245, 158, 11, 0.3)"
      tiltIntensity={5}
    >
      {/* Rating stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <motion.svg
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="w-5 h-5 fill-solar-400 text-solar-400"
            viewBox="0 0 24 24"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </motion.svg>
        ))}
      </div>

      {/* Quote */}
      <p className="text-white/80 text-sm leading-relaxed mb-4 italic">
        &ldquo;{quote}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 
                       flex items-center justify-center text-white font-semibold">
          {author.charAt(0)}
        </div>
        <div>
          <p className="text-white font-medium text-sm">{author}</p>
          <p className="text-white/50 text-xs">{role}</p>
        </div>
      </div>
    </MagneticCard>
  );
}
