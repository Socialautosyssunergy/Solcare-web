"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface GradientButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "solar" | "glass" | "outline";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  magnetic?: boolean;
  glow?: boolean;
  shimmer?: boolean;
  fullWidth?: boolean;
}

export default function GradientButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  disabled = false,
  icon,
  iconPosition = "right",
  magnetic = true,
  glow = true,
  shimmer = true,
  fullWidth = false,
}: GradientButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Magnetic effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { damping: 15, stiffness: 150 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!magnetic || !buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = (e.clientX - centerX) * 0.2;
    const deltaY = (e.clientY - centerY) * 0.2;
    
    x.set(deltaX);
    y.set(deltaY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  // Size classes
  const sizeClasses = {
    sm: "px-4 py-2 text-sm rounded-lg",
    md: "px-6 py-3 text-base rounded-xl",
    lg: "px-8 py-4 text-lg rounded-2xl",
    xl: "px-10 py-5 text-xl rounded-2xl",
  };

  // Variant classes
  const variantClasses = {
    primary: "bg-gradient-to-r from-teal-500 via-teal-400 to-emerald-500 text-white",
    secondary: "bg-gradient-to-r from-midnight-700 to-midnight-800 text-white border border-white/10",
    solar: "bg-gradient-to-r from-solar-500 via-solar-400 to-solar-300 text-midnight-900",
    glass: "glass-card text-white",
    outline: "bg-transparent border-2 border-teal-500 text-teal-400 hover:bg-teal-500/10",
  };

  // Glow colors per variant
  const glowColors = {
    primary: "rgba(20, 184, 166, 0.5)",
    secondary: "rgba(100, 116, 139, 0.3)",
    solar: "rgba(245, 158, 11, 0.5)",
    glass: "rgba(255, 255, 255, 0.2)",
    outline: "rgba(20, 184, 166, 0.3)",
  };

  return (
    <motion.button
      ref={buttonRef}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        x: xSpring,
        y: ySpring,
      }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative overflow-hidden font-semibold
        transition-all duration-300 ease-out
        disabled:opacity-50 disabled:cursor-not-allowed
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {/* Glow effect */}
      {glow && (
        <motion.div
          className="absolute inset-0 rounded-inherit pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: isHovered ? 1 : 0,
            boxShadow: isHovered 
              ? `0 0 30px ${glowColors[variant]}, 0 0 60px ${glowColors[variant]}` 
              : "none"
          }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Shimmer effect */}
      {shimmer && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ x: "-100%" }}
          animate={{ x: isHovered ? "100%" : "-100%" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
          }}
        />
      )}

      {/* Animated border gradient for outline variant */}
      {variant === "outline" && (
        <motion.div
          className="absolute inset-0 rounded-inherit pointer-events-none"
          style={{
            background: "linear-gradient(135deg, #14b8a6, #f59e0b, #14b8a6)",
            backgroundSize: "200% 200%",
            opacity: isHovered ? 0.3 : 0,
          }}
          animate={{
            backgroundPosition: isHovered ? ["0% 50%", "100% 50%", "0% 50%"] : "0% 50%",
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      )}

      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {icon && iconPosition === "left" && (
          <motion.span
            animate={{ x: isHovered ? -3 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {icon}
          </motion.span>
        )}
        
        {children}
        
        {icon && iconPosition === "right" && (
          <motion.span
            animate={{ x: isHovered ? 3 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {icon}
          </motion.span>
        )}
      </span>

      {/* Ripple effect on click */}
      <span className="absolute inset-0 overflow-hidden rounded-inherit">
        <motion.span
          className="absolute rounded-full bg-white/20"
          initial={{ scale: 0, opacity: 1 }}
          whileTap={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            width: "100px",
            height: "100px",
            left: "50%",
            top: "50%",
            marginLeft: "-50px",
            marginTop: "-50px",
          }}
        />
      </span>
    </motion.button>
  );
}

// Icon Button variant
export function IconButton({
  children,
  variant = "glass",
  size = "md",
  className = "",
  onClick,
  tooltip,
}: {
  children: React.ReactNode;
  variant?: "primary" | "glass" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  tooltip?: string;
}) {
  const [showTooltip, setShowTooltip] = useState(false);

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  const variantClasses = {
    primary: "bg-gradient-to-r from-teal-500 to-emerald-500 text-white",
    glass: "glass-card text-white hover:bg-white/10",
    outline: "border border-white/20 text-white hover:border-teal-500 hover:text-teal-400",
  };

  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative flex items-center justify-center rounded-full
        transition-all duration-300
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {children}

      {/* Tooltip */}
      {tooltip && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: showTooltip ? 1 : 0, y: showTooltip ? 0 : 10 }}
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-3 py-1 
                     bg-midnight-800 text-white text-xs rounded-lg whitespace-nowrap
                     border border-white/10 pointer-events-none"
        >
          {tooltip}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 
                         bg-midnight-800 border-l border-t border-white/10 
                         rotate-45" />
        </motion.div>
      )}
    </motion.button>
  );
}

// Floating Action Button
export function FloatingButton({
  children,
  onClick,
  position = "bottom-right",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  position?: "bottom-right" | "bottom-left" | "bottom-center";
  className?: string;
}) {
  const positionClasses = {
    "bottom-right": "bottom-6 right-6",
    "bottom-left": "bottom-6 left-6",
    "bottom-center": "bottom-6 left-1/2 -translate-x-1/2",
  };

  return (
    <motion.button
      onClick={onClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className={`
        fixed z-50 w-14 h-14 rounded-full
        bg-gradient-to-r from-teal-500 to-emerald-500
        text-white shadow-lg shadow-teal-500/30
        flex items-center justify-center
        ${positionClasses[position]}
        ${className}
      `}
    >
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-teal-500 animate-ping opacity-20" />
      
      {/* Content */}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}