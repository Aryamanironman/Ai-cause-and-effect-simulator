import { motion } from "framer-motion";

const STEP_COLORS = [
  { dot: "#00f0ff", glow: "rgba(0,240,255,0.15)", label: "text-[#00f0ff]" },
  { dot: "#7b2fff", glow: "rgba(123,47,255,0.15)", label: "text-[#7b2fff]" },
  { dot: "#bf00ff", glow: "rgba(191,0,255,0.15)", label: "text-[#bf00ff]" },
  { dot: "#ff00aa", glow: "rgba(255,0,170,0.15)", label: "text-[#ff00aa]" },
  { dot: "#ff6b35", glow: "rgba(255,107,53,0.15)", label: "text-[#ff6b35]" },
  { dot: "#ffd700", glow: "rgba(255,215,0,0.15)", label: "text-[#ffd700]" },
  { dot: "#00ff9f", glow: "rgba(0,255,159,0.15)", label: "text-[#00ff9f]" },
];

const IMPACT_ICONS = {
  critical: "⚠️",
  high: "🔴",
  medium: "🟡",
  low: "🟢",
  default: "◈",
};

export default function Timeline({ steps, title }) {
  if (!steps || steps.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="w-full space-y-3"
    >
      {/* Timeline title */}
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#00f0ff30] to-transparent" />
        <span className="font-mono text-xs text-white/40 tracking-widest uppercase">TIMELINE</span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#bf00ff30] to-transparent" />
      </div>

      {/* Steps */}
      <div className="relative pl-8">
        {/* Vertical line */}
        <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-[#00f0ff] via-[#bf00ff] to-[#ff00aa] opacity-30" />

        <div className="space-y-4">
          {steps.map((step, i) => {
            const color = STEP_COLORS[i % STEP_COLORS.length];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.12,
                  ease: "easeOut",
                }}
              >
                {/* Dot */}
                <div
                  className="absolute left-[5px] w-4 h-4 rounded-full border-2 flex items-center justify-center"
                  style={{
                    borderColor: color.dot,
                    boxShadow: `0 0 12px ${color.dot}`,
                    backgroundColor: color.glow,
                    marginTop: "1.1rem",
                  }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: color.dot }}
                  />
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ scale: 1.01, x: 4 }}
                  transition={{ duration: 0.2 }}
                  className="glass-dark border rounded-xl p-4 cursor-default"
                  style={{
                    borderColor: `${color.dot}30`,
                    background: `linear-gradient(135deg, ${color.glow}, transparent)`,
                  }}
                >
                  {/* Time badge */}
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span
                      className={`font-mono text-xs font-bold tracking-wider px-2 py-0.5 rounded-full border`}
                      style={{
                        color: color.dot,
                        borderColor: `${color.dot}50`,
                        backgroundColor: `${color.glow}`,
                      }}
                    >
                      {step.time}
                    </span>
                    <span className="text-lg opacity-70">{IMPACT_ICONS.default}</span>
                  </div>

                  {/* Event */}
                  <p className="text-white font-medium text-sm leading-relaxed mb-2">
                    {step.event}
                  </p>

                  {/* Impact */}
                  <div className="flex items-start gap-2 mt-2 pt-2 border-t border-white/5">
                    <span className="text-xs text-white/30 font-mono flex-shrink-0 mt-0.5">IMPACT →</span>
                    <p className="text-white/60 text-xs leading-relaxed">
                      {step.impact}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
