import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import InputBox from "./components/InputBox";
import Timeline from "./components/Timeline";
import SimulationCanvas from "./components/SimulationCanvas";
import ScenarioList from "./components/ScenarioList";

let idCounter = 0;
const nextId = () => ++idCounter;

export default function App() {
  const [scenarios, setScenarios] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const activeScenario = scenarios[activeIndex] ?? null;

  const handleSimulate = useCallback(async (input) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error: ${res.status}`);
      }

      const data = await res.json();

      const newScenario = {
        id: nextId(),
        input,
        title: data.title || `What if ${input} didn't exist?`,
        steps: data.steps || [],
        createdAt: new Date(),
      };

      setScenarios((prev) => {
        const next = [...prev, newScenario];
        setActiveIndex(next.length - 1);
        return next;
      });
    } catch (err) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleRemove = useCallback((index) => {
    setScenarios((prev) => {
      const next = prev.filter((_, i) => i !== index);
      if (activeIndex >= next.length) {
        setActiveIndex(Math.max(0, next.length - 1));
      }
      return next;
    });
  }, [activeIndex]);

  return (
    <div className="min-h-screen grid-pattern relative">
      {/* Ambient glow circles */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,240,255,0.05) 0%, transparent 70%)" }} />
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(191,0,255,0.05) 0%, transparent 70%)" }} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-10 space-y-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-3"
        >
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-white/30 tracking-widest uppercase mb-4">
            <span className="inline-block w-8 h-px bg-[#00f0ff30]" />
            GROQ-POWERED AI SIMULATOR
            <span className="inline-block w-8 h-px bg-[#00f0ff30]" />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            <span className="neon-text-blue">What If</span>{" "}
            <span className="text-white">Engine</span>
          </h1>

          <p className="text-white/40 text-sm max-w-lg mx-auto leading-relaxed">
            Explore alternate realities through AI-powered cause & effect simulations.
            Enter a scenario and watch history unravel.
          </p>

          {/* Status indicator */}
          <div className="flex items-center justify-center gap-2 mt-2">
            <motion.div
              className="w-2 h-2 rounded-full bg-[#00ff9f]"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="font-mono text-xs text-white/30">SYSTEM ONLINE</span>
          </div>
        </motion.header>

        {/* Input */}
        <InputBox onSimulate={handleSimulate} isLoading={isLoading} />

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="w-full max-w-3xl mx-auto"
            >
              <div className="glass border border-[#ff00aa30] rounded-xl p-4 flex items-start gap-3">
                <span className="text-[#ff00aa] text-lg flex-shrink-0">⚠</span>
                <div>
                  <p className="text-[#ff00aa] text-sm font-medium">Simulation Error</p>
                  <p className="text-white/50 text-xs mt-1">{error}</p>
                </div>
                <button
                  onClick={() => setError(null)}
                  className="ml-auto text-white/30 hover:text-white text-lg flex-shrink-0"
                >
                  ×
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading state */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-3xl mx-auto"
            >
              <div className="glass border border-[#00f0ff20] rounded-xl p-6 text-center space-y-3">
                <div className="flex items-center justify-center gap-3">
                  {["#00f0ff", "#bf00ff", "#ff00aa"].map((color, i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: color }}
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }}
                    />
                  ))}
                </div>
                <p className="font-mono text-xs text-white/40 tracking-widest">
                  RUNNING CAUSAL SIMULATION...
                </p>
                <p className="text-white/20 text-xs">
                  Groq AI is computing alternate timelines
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scenario tabs */}
        {scenarios.length > 0 && (
          <ScenarioList
            scenarios={scenarios}
            activeIndex={activeIndex}
            onSetActive={setActiveIndex}
            onRemove={handleRemove}
          />
        )}

        {/* Active simulation result */}
        <AnimatePresence mode="wait">
          {activeScenario && (
            <motion.div
              key={activeScenario.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Simulation title */}
              <div className="text-center space-y-1">
                <h2 className="text-2xl font-bold text-white">
                  {activeScenario.title}
                </h2>
                <p className="text-white/30 text-xs font-mono">
                  {activeScenario.steps.length} causal events computed •{" "}
                  {new Date(activeScenario.createdAt).toLocaleTimeString()}
                </p>
              </div>

              {/* Visual canvas */}
              <SimulationCanvas
                steps={activeScenario.steps}
                title={activeScenario.title}
              />

              {/* Timeline */}
              <Timeline steps={activeScenario.steps} title={activeScenario.title} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {!isLoading && scenarios.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center py-16 space-y-4"
          >
            <div className="text-6xl opacity-20">🌌</div>
            <p className="text-white/20 text-sm font-mono">
              No simulations yet. Enter a scenario above to begin.
            </p>
          </motion.div>
        )}

        {/* Footer */}
        <footer className="text-center text-white/15 text-xs font-mono py-6 space-y-1">
          <p>WHAT IF ENGINE v1.0 — Powered by Groq LLaMA-3.3-70B</p>
          <p>Explore alternate causality • No reality was harmed in this simulation</p>
        </footer>
      </div>
    </div>
  );
}
