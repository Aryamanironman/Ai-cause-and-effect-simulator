import { motion, AnimatePresence } from "framer-motion";

export default function ScenarioList({ scenarios, onRemove, activeIndex, onSetActive }) {
  if (scenarios.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs text-white/30 tracking-widest uppercase">
          Active Scenarios
        </span>
        <span className="font-mono text-xs text-[#00f0ff] bg-[#00f0ff15] border border-[#00f0ff30] rounded-full px-2 py-0.5">
          {scenarios.length}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <AnimatePresence>
          {scenarios.map((scenario, i) => (
            <motion.div
              key={scenario.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, y: -10 }}
              transition={{ duration: 0.2 }}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-medium cursor-pointer transition-all duration-200 ${
                i === activeIndex
                  ? "border-[#00f0ff50] bg-[#00f0ff15] text-[#00f0ff]"
                  : "border-white/10 bg-white/5 text-white/50 hover:border-white/20 hover:text-white/70"
              }`}
              onClick={() => onSetActive(i)}
            >
              <span className="text-xs font-mono opacity-60">{String(i + 1).padStart(2, "0")}</span>
              <span className="max-w-[150px] truncate">
                What if {scenario.input}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(i);
                }}
                className="ml-1 text-white/30 hover:text-[#ff00aa] transition-colors text-xs"
                aria-label="Remove scenario"
              >
                ×
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
