import { useState, useRef } from "react";
import { motion } from "framer-motion";

const EXAMPLE_PROMPTS = [
  "the internet",
  "electricity",
  "antibiotics",
  "money",
  "gravity",
  "the printing press",
];

export default function InputBox({ onSimulate, isLoading }) {
  const [input, setInput] = useState("");
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSimulate(input.trim());
    }
  };

  const handleExample = (example) => {
    setInput(example);
    textareaRef.current?.focus();
  };

  const charCount = input.length;
  const maxChars = 300;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full max-w-3xl mx-auto"
    >
      <form onSubmit={handleSubmit} className="glass neon-border-blue border p-6 space-y-4">
        {/* Prompt prefix */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm text-white/40">SIM_INPUT://</span>
          <span className="text-sm font-medium text-white/70">Enter your scenario</span>
        </div>

        {/* Input row */}
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 mt-1">
            <span className="font-mono text-xl neon-text-blue font-bold">
              What if
            </span>
          </div>
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value.slice(0, maxChars))}
              placeholder="the internet didn't exist?"
              rows={2}
              className="w-full bg-transparent text-white text-lg font-medium placeholder-white/20 resize-none outline-none leading-relaxed"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
            <span
              className={`absolute bottom-0 right-0 text-xs font-mono ${
                charCount > maxChars * 0.9 ? "text-[#ff00aa]" : "text-white/20"
              }`}
            >
              {charCount}/{maxChars}
            </span>
          </div>
        </div>

        {/* Example chips */}
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PROMPTS.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => handleExample(ex)}
              className="px-3 py-1 text-xs font-mono rounded-full border border-white/10 text-white/40 hover:border-[#00f0ff]/40 hover:text-[#00f0ff] transition-all duration-200 bg-white/5"
            >
              {ex}
            </button>
          ))}
        </div>

        {/* Simulate button */}
        <div className="flex justify-end">
          <motion.button
            type="submit"
            disabled={!input.trim() || isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-simulate flex items-center gap-3"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>Simulating...</span>
              </>
            ) : (
              <>
                <span>⚡</span>
                <span>Simulate</span>
              </>
            )}
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
}
