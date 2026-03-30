import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Zap, Activity } from "lucide-react";

/**
 * LokiHUD — a persistent floating JARVIS-style status panel.
 * Shows live clock, system metrics, and subtle HUD decorations
 * across all sections of the portfolio.
 */
const LokiHUD = () => {
  const [time, setTime] = useState(new Date());
  const [metrics, setMetrics] = useState({ cpu: 18, ai: 84, magic: 97 });
  const [showPanel, setShowPanel] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Live clock
  useEffect(() => {
    const tick = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(tick);
  }, []);

  // Animate metrics
  useEffect(() => {
    const id = setInterval(() => {
      setMetrics({
        cpu: Math.floor(Math.random() * 25) + 10,
        ai: Math.floor(Math.random() * 15) + 80,
        magic: Math.floor(Math.random() * 8) + 92,
      });
    }, 2500);
    return () => clearInterval(id);
  }, []);

  // Show panel after user scrolls past hero
  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 0.5;
      setScrolled(past);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const timeStr = time.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const dateStr = time.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "2-digit",
  });

  return (
    <>
      {/* Floating toggle button — always visible */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            key="hud-toggle"
            initial={{ opacity: 0, scale: 0, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0, x: 40 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onClick={() => setShowPanel((p) => !p)}
            aria-label="Toggle JARVIS HUD"
            className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center transition-all"
            style={{
              background: showPanel
                ? "linear-gradient(135deg, #ff6600, #00ff41)"
                : "rgba(5,5,5,0.85)",
              border: `1px solid ${showPanel ? "transparent" : "rgba(255,102,0,0.4)"}`,
              boxShadow: showPanel
                ? "0 0 25px rgba(255,102,0,0.6), 0 0 50px rgba(0,255,65,0.3)"
                : "0 0 15px rgba(255,102,0,0.25)",
              backdropFilter: "blur(10px)",
            }}
          >
            <motion.div
              animate={{ rotate: showPanel ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <Zap
                className="w-5 h-5"
                style={{ color: showPanel ? "#050505" : "#ff6600" }}
              />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* HUD Panel */}
      <AnimatePresence>
        {scrolled && showPanel && (
          <motion.div
            key="hud-panel"
            initial={{ opacity: 0, x: 80, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 80, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed bottom-24 right-6 z-50 w-56 rounded-xl overflow-hidden"
            style={{
              background: "rgba(5,5,5,0.92)",
              border: "1px solid rgba(255,102,0,0.35)",
              boxShadow:
                "0 0 25px rgba(255,102,0,0.15), 0 0 50px rgba(0,255,65,0.08)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* HUD header bar */}
            <div
              className="px-3 py-2 flex items-center gap-2"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,102,0,0.2), rgba(0,255,65,0.15))",
                borderBottom: "1px solid rgba(255,102,0,0.2)",
              }}
            >
              <motion.div
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-2 h-2 rounded-full"
                style={{ background: "#00ff41", boxShadow: "0 0 6px #00ff41" }}
              />
              <span className="text-xs font-mono text-loki-green tracking-wider">
                LOKI·INTERFACE
              </span>
              <span className="ml-auto text-xs font-mono text-loki-gold/50">
                v2.0
              </span>
            </div>

            <div className="p-3 space-y-3">
              {/* Live Clock */}
              <div
                className="p-2 rounded-lg text-center"
                style={{
                  background: "rgba(255,102,0,0.05)",
                  border: "1px solid rgba(255,102,0,0.15)",
                }}
              >
                <div
                  className="font-orbitron text-xl font-bold"
                  style={{
                    color: "#ff6600",
                    textShadow: "0 0 15px rgba(255,102,0,0.7)",
                    letterSpacing: "0.1em",
                  }}
                >
                  {timeStr}
                </div>
                <div className="text-xs text-gray-500 font-mono mt-0.5">
                  {dateStr}
                </div>
              </div>

              {/* Metrics */}
              <div className="space-y-2">
                <HUDBar label="CPU" value={metrics.cpu} color="#ff6600" icon={Cpu} />
                <HUDBar label="AI" value={metrics.ai} color="#00ff41" icon={Activity} />
                <HUDBar label="MAGIC" value={metrics.magic} color="#ffd700" icon={Zap} />
              </div>

              {/* Status line */}
              <div
                className="flex items-center gap-2 px-2 py-1.5 rounded"
                style={{ background: "rgba(0,255,65,0.05)" }}
              >
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "#00ff41", boxShadow: "0 0 6px #00ff41" }}
                />
                <span className="text-xs font-mono text-loki-green">
                  SYSTEMS NOMINAL
                </span>
              </div>
            </div>

            {/* Corner decoration */}
            <div
              className="absolute top-0 right-0 w-6 h-6"
              style={{
                borderTop: "1px solid rgba(255,215,0,0.4)",
                borderRight: "1px solid rgba(255,215,0,0.4)",
              }}
            />
            <div
              className="absolute bottom-0 left-0 w-6 h-6"
              style={{
                borderBottom: "1px solid rgba(0,255,65,0.4)",
                borderLeft: "1px solid rgba(0,255,65,0.4)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const HUDBar = ({ label, value, color, icon: Icon }) => (
  <div className="flex items-center gap-2">
    <Icon className="w-3 h-3 flex-shrink-0" style={{ color }} />
    <span className="text-xs font-mono text-gray-500 w-10">{label}</span>
    <div className="flex-1 h-1.5 bg-cyber-gray/40 rounded-full overflow-hidden">
      <motion.div
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.5 }}
        className="h-full rounded-full"
        style={{
          background: `linear-gradient(90deg, ${color}, ${color}60)`,
          boxShadow: `0 0 6px ${color}80`,
        }}
      />
    </div>
    <span className="text-xs font-mono w-7 text-right" style={{ color }}>
      {value}%
    </span>
  </div>
);

export default LokiHUD;
