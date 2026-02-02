"use client";

import React, { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, Environment, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

// Floating Solar Particle System
function SolarParticles({ count = 200 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.02;
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#14b8a6"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Animated Energy Orb
function EnergyOrb({ position, color, speed = 1 }: { 
  position: [number, number, number]; 
  color: string; 
  speed?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 * speed;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1 * speed;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <MeshDistortMaterial
          color={color}
          transparent
          opacity={0.6}
          distort={0.3}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

// Solar Ring Effect
function SolarRing({ radius, color }: { radius: number; color: string }) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.1;
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <mesh ref={ringRef} position={[0, 0, -2]}>
      <torusGeometry args={[radius, 0.02, 16, 100]} />
      <meshBasicMaterial color={color} transparent opacity={0.3} />
    </mesh>
  );
}

// Main 3D Scene Component
function Scene() {
  const { viewport } = useThree();
  const isMobile = viewport.width < 5;

  return (
    <>
      {/* Ambient Lighting */}
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#f59e0b" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#14b8a6" />

      {/* Particle Systems */}
      <SolarParticles count={isMobile ? 100 : 200} />
      
      {/* Sparkles Effect */}
      <Sparkles
        count={isMobile ? 50 : 100}
        scale={15}
        size={1.5}
        speed={0.3}
        opacity={0.4}
        color="#fbbf24"
      />

      {/* Energy Orbs - reduced on mobile */}
      <EnergyOrb position={[-3, 1, -3]} color="#14b8a6" speed={0.8} />
      <EnergyOrb position={[3, -1, -2]} color="#f59e0b" speed={1.2} />
      {!isMobile && (
        <>
          <EnergyOrb position={[0, 2, -4]} color="#2dd4bf" speed={1} />
          <EnergyOrb position={[-2, -2, -3]} color="#fbbf24" speed={0.6} />
        </>
      )}

      {/* Solar Rings */}
      <SolarRing radius={4} color="#14b8a6" />
      <SolarRing radius={5.5} color="#f59e0b" />
      {!isMobile && <SolarRing radius={7} color="#2dd4bf" />}

      {/* Environment for reflections */}
      <Environment preset="night" />
    </>
  );
}

// Mouse-following camera effect
function CameraController() {
  const { camera } = useThree();
  const mouseX = useRef(0);
  const mouseY = useRef(0);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouseX.current = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY.current = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(() => {
    camera.position.x += (mouseX.current * 0.5 - camera.position.x) * 0.02;
    camera.position.y += (-mouseY.current * 0.3 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// Performance detection hook
function useDevicePerformance() {
  const [isLowPerformance, setIsLowPerformance] = useState(false);

  useEffect(() => {
    // Check for mobile or low-end devices
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    
    // Check device memory (Chrome only)
    const deviceMemory = (navigator as unknown as { deviceMemory?: number }).deviceMemory;
    const hasLowMemory = deviceMemory !== undefined && deviceMemory < 4;
    
    // Check hardware concurrency
    const hasLowCores = navigator.hardwareConcurrency < 4;

    setIsLowPerformance(isMobile || hasLowMemory || hasLowCores);
  }, []);

  return isLowPerformance;
}

// Main Export Component
export default function Background3D() {
  const isLowPerformance = useDevicePerformance();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // SSR fallback - aurora gradient background
    return (
      <div className="absolute inset-0 z-0">
        <div className="aurora-bg">
          <div className="aurora-orb aurora-orb-1" />
          <div className="aurora-orb aurora-orb-2" />
          <div className="aurora-orb aurora-orb-3" />
        </div>
      </div>
    );
  }

  // Show simplified version for low-performance devices
  if (isLowPerformance) {
    return (
      <div className="absolute inset-0 z-0">
        <div className="aurora-bg">
          <div className="aurora-orb aurora-orb-1" />
          <div className="aurora-orb aurora-orb-2" />
          <div className="aurora-orb aurora-orb-3" />
        </div>
        {/* Add subtle CSS particles for mobile */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${8 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]} // Limit DPR for performance
        performance={{ min: 0.5 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <CameraController />
        <Scene />
      </Canvas>
      
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-midnight-950/90 pointer-events-none" />
    </div>
  );
}

// Lightweight version for sections that need subtle background
export function Background3DLight() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div className="aurora-bg">
        <div className="aurora-orb aurora-orb-1" />
        <div className="aurora-orb aurora-orb-2" />
      </div>
      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${8 + Math.random() * 4}s`,
            background: i % 2 === 0 ? "rgba(20, 184, 166, 0.6)" : "rgba(245, 158, 11, 0.4)",
          }}
        />
      ))}
    </div>
  );
}