import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

// Generates particle-like visual elements based on step count/content
function Particle({ x, y, color, size, delay }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        backgroundColor: color,
        boxShadow: `0 0 ${size * 3}px ${color}`,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 0.8, 0],
        scale: [0, 1, 0.5],
        y: [0, -20, -40],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 2,
        ease: "easeInOut",
      }}
    />
  );
}

const NEON_COLORS = ["#00f0ff", "#bf00ff", "#ff00aa", "#00ff9f", "#ffd700"];

function generateParticles(count) {
  return Array.from({ length: count }, (_, i) => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    color: NEON_COLORS[i % NEON_COLORS.length],
    size: Math.random() * 4 + 2,
    delay: Math.random() * 2,
  }));
}

const ORBIT_COLORS = [
  { stroke: "#00f0ff", opacity: 0.3, r: 60, speed: 8 },
  { stroke: "#bf00ff", opacity: 0.2, r: 80, speed: 12 },
  { stroke: "#ff00aa", opacity: 0.15, r: 100, speed: 16 },
];

export default function SimulationCanvas({ steps, title }) {
  const particles = generateParticles(steps.length * 3);
  const intensity = Math.min(steps.length / 7, 1);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="glass neon-border-purple border relative overflow-hidden h-48 rounded-2xl flex items-center justify-center"
    >
      {/* Grid pattern background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Particles */}
      {particles.map((p, i) => (
        <Particle key={i} {...p} />
      ))}

      {/* Orbiting rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        {ORBIT_COLORS.map((orbit, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: orbit.r * 2,
              height: orbit.r * 2,
              border: `1px solid ${orbit.stroke}`,
              opacity: orbit.opacity * intensity,
            }}
            animate={{ rotate: 360 }}
            transition={{
              duration: orbit.speed,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}

        {/* Center core */}
        <motion.div
          className="relative z-10 flex flex-col items-center"
          animate={{
            filter: [
              "brightness(1) drop-shadow(0 0 8px #00f0ff)",
              "brightness(1.2) drop-shadow(0 0 16px #bf00ff)",
              "brightness(1) drop-shadow(0 0 8px #00f0ff)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-xl mb-2"
            style={{
              background: "linear-gradient(135deg, #00f0ff33, #bf00ff33)",
              border: "2px solid rgba(0,240,255,0.5)",
            }}
          >
            ⚛
          </div>
          <span className="font-mono text-xs text-white/50 tracking-widest">
            SIMULATION ACTIVE
          </span>
          <div className="mt-1 flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="h-1 rounded-full"
                style={{
                  width: 4 + i * 3,
                  background: NEON_COLORS[i % NEON_COLORS.length],
                }}
                animate={{ scaleY: [1, 2, 1] }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.1,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Step count badge */}
      <div className="absolute top-3 right-3 font-mono text-xs text-white/30">
        {steps.length} EVENTS
      </div>

      {/* Scanline effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 4px)",
        }}
      />
    </motion.div>
  );
}
