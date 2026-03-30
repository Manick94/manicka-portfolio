import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TERMINAL_COMMANDS = [
  { cmd: "whoami", output: "manicka-raja :: AI & XR Developer", delay: 400 },
  { cmd: "cat about.txt", output: ">> Novac Technology Solutions | Chennai, India", delay: 500 },
  { cmd: "cat skills.json", output: '["Agentic AI","AR/VR","WebXR","Python","Three.js"]', delay: 450 },
  { cmd: "./initialize --mode=loki --power=max", output: "[LOKI INTERFACE v2.0] Mystic neural interface ONLINE", delay: 600 },
  { cmd: "status --all", output: "ONLINE | AI: 94% | MAGIC: MAX | RUNES: ACTIVE", delay: 300 },
];

const JarvisInterface = ({ isActive }) => {
  const [visible, setVisible] = useState(false);
  const [terminalLines, setTerminalLines] = useState([]);
  const [showExtras, setShowExtras] = useState(false);
  const [systemStats, setSystemStats] = useState({ cpu: 12, mem: 45, ai: 78, magic: 100 });
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (isActive) {
      setVisible(true);
      setTerminalLines([]);
      setShowExtras(false);
      let lineIndex = 0;
      const addLine = () => {
        if (lineIndex < TERMINAL_COMMANDS.length) {
          const { cmd, output, delay } = TERMINAL_COMMANDS[lineIndex];
          setTerminalLines((prev) => [...prev, { cmd, output }]);
          lineIndex++;
          timeoutRef.current = setTimeout(addLine, delay + 400);
        } else {
          setShowExtras(true);
        }
      };
      timeoutRef.current = setTimeout(addLine, 600);
    } else {
      clearTimeout(timeoutRef.current);
      const t = setTimeout(() => {
        setVisible(false);
        setTerminalLines([]);
        setShowExtras(false);
      }, 300);
      return () => clearTimeout(t);
    }
    return () => clearTimeout(timeoutRef.current);
  }, [isActive]);

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setSystemStats({
        cpu: Math.floor(Math.random() * 30) + 10,
        mem: Math.floor(Math.random() * 20) + 40,
        ai: Math.floor(Math.random() * 15) + 78,
        magic: Math.floor(Math.random() * 8) + 92,
      });
    }, 1800);
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 pointer-events-none z-30"
        >
          {/* Vignette */}
          <div className="absolute inset-0" style={{
            background: "radial-gradient(ellipse at center, transparent 35%, rgba(5,5,5,0.65) 100%)",
          }} />

          {/* Sweep scan line */}
          <motion.div
            animate={{ y: ["0%", "100%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-x-0 pointer-events-none"
            style={{ height: "3px" }}
          >
            <div className="w-full h-full" style={{
              background: "linear-gradient(90deg, transparent 0%, rgba(255,102,0,0.4) 30%, rgba(0,255,65,0.7) 50%, rgba(255,102,0,0.4) 70%, transparent 100%)",
              boxShadow: "0 0 20px rgba(255,102,0,0.5)",
            }} />
          </motion.div>

          {/* Scanlines texture */}
          <div className="absolute inset-0 pointer-events-none opacity-4" style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,65,0.06) 2px, rgba(0,255,65,0.06) 4px)",
          }} />

          {/* ── RADAR (top-left) ── */}
          <RadarDisplay />

          {/* ── COMPASS STRIP (top-center) ── */}
          <CompassStrip />

          {/* ── TERMINAL (bottom-left) ── */}
          <TerminalWindow lines={terminalLines} />

          {/* ── VOICE WAVEFORM (bottom-right) ── */}
          <AnimatePresence>{showExtras && <VoiceWaveform />}</AnimatePresence>

          {/* ── SYSTEM STATS (top-right) ── */}
          <SystemStatsHUD stats={systemStats} />

          {/* ── ARC GAUGES (bottom-center) ── */}
          <AnimatePresence>{showExtras && <ArcGauges stats={systemStats} />}</AnimatePresence>

          {/* ── TARGETING RETICLE (center) ── */}
          <TargetingReticle />

          {/* ── HUD CORNERS ── */}
          <HudCorner position="top-left" />
          <HudCorner position="top-right" />
          <HudCorner position="bottom-left" />
          <HudCorner position="bottom-right" />

          {/* ── HOLOGRAPHIC RINGS (center) ── */}
          <HolographicRings />

          {/* ── ENERGY ARCS ── */}
          <EnergyArcs />

          {/* ── FLOATING RUNES ── */}
          <FloatingRunes />

          {/* ── DATA STREAMS (sides) ── */}
          <DataStreams />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ─────────────────────────────────────────
   RADAR DISPLAY  (canvas-based)
───────────────────────────────────────── */
const RadarDisplay = () => {
  const canvasRef = useRef(null);
  const sweepRef = useRef(0);
  const blipsRef = useRef([]);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const SZ = 160;
    canvas.width = SZ;
    canvas.height = SZ;
    const ctx = canvas.getContext("2d");
    const cx = SZ / 2, cy = SZ / 2, R = SZ / 2 - 5;

    // seed blips
    blipsRef.current = Array.from({ length: 7 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 7 + Math.random() * 0.8;
      const dist = R * (0.25 + Math.random() * 0.65);
      return {
        x: cx + Math.cos(angle) * dist,
        y: cy + Math.sin(angle) * dist,
        angle,
        opacity: 0,
        color: ["#ff6600", "#00ff41", "#ffd700"][i % 3],
        size: 2 + Math.random() * 2,
      };
    });

    const draw = () => {
      ctx.clearRect(0, 0, SZ, SZ);

      // Clip to circle
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      // BG
      ctx.fillStyle = "rgba(0,8,0,0.92)";
      ctx.fillRect(0, 0, SZ, SZ);

      // Concentric rings
      [1, 2, 3, 4].forEach((k) => {
        ctx.beginPath();
        ctx.arc(cx, cy, (R * k) / 4, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(0,255,65,0.15)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      });

      // Grid lines (cross + diagonals)
      ctx.strokeStyle = "rgba(0,255,65,0.12)";
      ctx.lineWidth = 0.5;
      const lines = [
        [cx - R, cy, cx + R, cy],
        [cx, cy - R, cx, cy + R],
        [cx - R * 0.72, cy - R * 0.72, cx + R * 0.72, cy + R * 0.72],
        [cx + R * 0.72, cy - R * 0.72, cx - R * 0.72, cy + R * 0.72],
      ];
      lines.forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      });

      const sweep = sweepRef.current;

      // Sweep trail (wedge)
      const trail = Math.PI / 2.5;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
      grad.addColorStop(0, "rgba(0,255,65,0)");
      grad.addColorStop(0.6, "rgba(0,255,65,0.08)");
      grad.addColorStop(1, "rgba(0,255,65,0.18)");
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, sweep - trail, sweep);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Sweep line
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(sweep) * R, cy + Math.sin(sweep) * R);
      ctx.strokeStyle = "#00ff41";
      ctx.lineWidth = 1.5;
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#00ff41";
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Blips
      blipsRef.current.forEach((b) => {
        const diff = ((sweep - b.angle) + Math.PI * 2) % (Math.PI * 2);
        if (diff < 0.12) b.opacity = 1;
        else b.opacity = Math.max(0, b.opacity - 0.006);

        if (b.opacity > 0.02) {
          ctx.save();
          ctx.globalAlpha = b.opacity;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
          ctx.fillStyle = b.color;
          ctx.shadowBlur = 12;
          ctx.shadowColor = b.color;
          ctx.fill();
          // Tail ring
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.size * 2.5, 0, Math.PI * 2);
          ctx.strokeStyle = b.color;
          ctx.lineWidth = 0.5;
          ctx.globalAlpha = b.opacity * 0.3;
          ctx.stroke();
          ctx.restore();
        }
      });

      // Center dot
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#ff6600";
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#ff6600";
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.restore();

      // Border
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,102,0,0.5)";
      ctx.lineWidth = 1;
      ctx.stroke();

      sweepRef.current = (sweep + 0.025) % (Math.PI * 2);
      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 25 }}
      className="absolute top-24 left-8"
    >
      <div className="rounded-xl overflow-hidden bg-cyber-black/80 border border-loki-orange/30 glass-loki p-2">
        <div className="flex items-center gap-1.5 mb-1.5 px-1">
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-loki-green"
            style={{ boxShadow: "0 0 5px #00ff41" }}
          />
          <span className="text-xs font-mono text-loki-green/80 tracking-widest">RADAR SCAN</span>
          <span className="ml-auto text-xs font-mono text-loki-gold/50">360°</span>
        </div>
        <canvas ref={canvasRef} style={{ display: "block", width: 160, height: 160 }} />
        <div className="flex justify-between px-1 mt-1.5">
          <span className="text-xs font-mono text-loki-orange/60">RANGE: 5km</span>
          <span className="text-xs font-mono text-loki-green/60">
            {blipsRef.current.length} CONTACTS
          </span>
        </div>
      </div>
    </motion.div>
  );
};

/* ─────────────────────────────────────────
   COMPASS STRIP  (top-center heading bar)
───────────────────────────────────────── */
const CompassStrip = () => {
  const [heading, setHeading] = useState(247);

  useEffect(() => {
    const id = setInterval(() => setHeading((h) => (h + 0.4) % 360), 40);
    return () => clearInterval(id);
  }, []);

  const cardinals = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const stripWidth = 260;
  const stripHeight = 36;
  const degsPerPx = 0.7;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 25 }}
      className="absolute top-24 left-1/2 -translate-x-1/2"
    >
      <div className="rounded-lg overflow-hidden bg-cyber-black/85 border border-loki-gold/25 glass-loki px-3 py-1.5">
        {/* Label row */}
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-mono text-loki-orange/60">HDG</span>
          <motion.span
            key={Math.floor(heading)}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
            className="text-sm font-orbitron text-loki-gold"
            style={{ textShadow: "0 0 10px rgba(255,215,0,0.7)" }}
          >
            {Math.floor(heading).toString().padStart(3, "0")}°
          </motion.span>
          <span className="text-xs font-mono text-loki-green/60">
            {cardinals[Math.round(heading / 45) % 8]}
          </span>
        </div>

        {/* Scrolling tick strip */}
        <svg width={stripWidth} height={stripHeight} style={{ overflow: "hidden" }}>
          <defs>
            <linearGradient id="compass-fade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(5,5,5,1)" />
              <stop offset="15%" stopColor="rgba(5,5,5,0)" />
              <stop offset="85%" stopColor="rgba(5,5,5,0)" />
              <stop offset="100%" stopColor="rgba(5,5,5,1)" />
            </linearGradient>
          </defs>

          {/* Ticks */}
          {Array.from({ length: 73 }, (_, i) => {
            const deg = i * 5;
            const x = stripWidth / 2 + (deg - heading) / degsPerPx;
            if (x < -10 || x > stripWidth + 10) return null;
            const isMajor = deg % 45 === 0;
            const isMinor = deg % 15 === 0 && !isMajor;
            return (
              <g key={i}>
                <line
                  x1={x} y1={0}
                  x2={x} y2={isMajor ? 18 : isMinor ? 12 : 7}
                  stroke={isMajor ? "#ff6600" : "#00ff41"}
                  strokeWidth={isMajor ? 1.5 : 0.75}
                  opacity={isMajor ? 0.8 : 0.4}
                />
                {isMajor && (
                  <text
                    x={x} y={28}
                    textAnchor="middle"
                    fontSize="8"
                    fill="#ff6600"
                    fontFamily="Orbitron, monospace"
                    opacity="0.8"
                  >
                    {cardinals[(deg / 45) % 8]}
                  </text>
                )}
              </g>
            );
          })}

          {/* Center marker */}
          <polygon
            points={`${stripWidth / 2},0 ${stripWidth / 2 - 4},8 ${stripWidth / 2 + 4},8`}
            fill="#ffd700"
            opacity="0.9"
          />
          <line
            x1={stripWidth / 2} y1="8"
            x2={stripWidth / 2} y2={stripHeight}
            stroke="#ffd700" strokeWidth="1" opacity="0.5"
          />

          {/* Fade mask */}
          <rect x={0} y={0} width={stripWidth} height={stripHeight} fill="url(#compass-fade)" />
        </svg>
      </div>
    </motion.div>
  );
};

/* ─────────────────────────────────────────
   TARGETING RETICLE  (center screen)
───────────────────────────────────────── */
const TargetingReticle = () => {
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setLocked((l) => !l), 4000);
    return () => clearInterval(id);
  }, []);

  const ticks = Array.from({ length: 36 }, (_, i) => {
    const deg = i * 10;
    const rad = (deg * Math.PI) / 180;
    const isMajor = deg % 90 === 0;
    const r1 = isMajor ? 138 : 142;
    return {
      x1: 150 + Math.cos(rad) * r1,
      y1: 150 + Math.sin(rad) * r1,
      x2: 150 + Math.cos(rad) * 148,
      y2: 150 + Math.sin(rad) * 148,
      isMajor,
    };
  });

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <motion.div
        initial={{ opacity: 0, scale: 1.5 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.5 }}
        transition={{ duration: 0.7, type: "spring" }}
        className="relative"
      >
        <svg width="300" height="300" viewBox="0 0 300 300">
          <defs>
            <filter id="reticle-glow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* Outer dashed ring - slow rotation */}
          <motion.circle
            cx="150" cy="150" r="148"
            fill="none" stroke="rgba(255,102,0,0.3)" strokeWidth="0.5"
            strokeDasharray="6 14"
            style={{ transformOrigin: "150px 150px" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />

          {/* Main ring */}
          <circle cx="150" cy="150" r="130"
            fill="none" stroke="rgba(255,102,0,0.25)" strokeWidth="1" />

          {/* Tick marks around outer ring */}
          {ticks.map((t, i) => (
            <line
              key={i}
              x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
              stroke={t.isMajor ? "#ff6600" : "rgba(255,102,0,0.3)"}
              strokeWidth={t.isMajor ? 1.5 : 0.5}
            />
          ))}

          {/* Middle orbit ring - counter-rotation */}
          <motion.circle
            cx="150" cy="150" r="100"
            fill="none" stroke="rgba(0,255,65,0.3)" strokeWidth="1"
            strokeDasharray="10 15"
            style={{ transformOrigin: "150px 150px" }}
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />

          {/* Inner ring */}
          <motion.circle
            cx="150" cy="150" r="60"
            fill="none" stroke="rgba(255,215,0,0.35)" strokeWidth="1"
            strokeDasharray="4 8"
            style={{ transformOrigin: "150px 150px" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          />

          {/* Crosshairs */}
          {[
            [150, 20, 150, 90], [150, 210, 150, 280],
            [20, 150, 90, 150], [210, 150, 280, 150],
          ].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="rgba(255,102,0,0.5)" strokeWidth="1" />
          ))}

          {/* Corner brackets inside middle ring */}
          {[
            [110, 110, 130, 110, 110, 130],
            [170, 110, 190, 110, 190, 130],
            [110, 170, 110, 190, 130, 190],
            [190, 170, 190, 190, 170, 190],
          ].map(([x1, y1, x2, y2, x3, y3], i) => (
            <path key={i}
              d={`M${x1},${y1} L${x2},${y2} L${x3},${y3}`}
              fill="none"
              stroke={locked ? "#ffd700" : "#ff6600"}
              strokeWidth="1.5"
              filter="url(#reticle-glow)"
            />
          ))}

          {/* Diagonal dashes at 45° */}
          {[[113, 113, 124, 124], [176, 113, 187, 124],
            [113, 176, 124, 187], [176, 176, 187, 187]].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="rgba(255,215,0,0.4)" strokeWidth="0.5" />
          ))}

          {/* Center pulsing rings */}
          <motion.circle cx="150" cy="150" r="8"
            fill="none" stroke="#ff6600" strokeWidth="1.5"
            animate={{ r: [8, 18, 8], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <circle cx="150" cy="150" r="4"
            fill={locked ? "#ffd700" : "#ff6600"}
            style={{ filter: `drop-shadow(0 0 6px ${locked ? "#ffd700" : "#ff6600"})` }}
          />

          {/* Lock status arc segments */}
          {locked && (
            <>
              <motion.path
                d="M 150 22 A 128 128 0 0 1 278 150"
                fill="none" stroke="#ffd700" strokeWidth="2" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.5 }}
                style={{ filter: "drop-shadow(0 0 4px #ffd700)" }}
              />
              <motion.path
                d="M 22 150 A 128 128 0 0 1 150 278"
                fill="none" stroke="#ffd700" strokeWidth="2" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{ filter: "drop-shadow(0 0 4px #ffd700)" }}
              />
            </>
          )}
        </svg>

        {/* LOCK text */}
        <motion.div
          animate={{ opacity: locked ? [0.5, 1, 0.5] : 0.3 }}
          transition={{ duration: 1, repeat: Infinity }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs font-mono tracking-widest"
          style={{ color: locked ? "#ffd700" : "#ff6600" }}
        >
          {locked ? "◈ TARGET LOCKED" : "◎ SCANNING"}
        </motion.div>
      </motion.div>
    </div>
  );
};

/* ─────────────────────────────────────────
   ARC GAUGES  (bottom-center)
───────────────────────────────────────── */
const ArcGauges = ({ stats }) => {
  const gauges = [
    { label: "CPU", value: stats.cpu, color: "#ff6600" },
    { label: "NEURAL", value: stats.ai, color: "#00ff41" },
    { label: "MAGIC", value: stats.magic, color: "#ffd700" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ delay: 1.4, type: "spring", stiffness: 200, damping: 25 }}
      className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3"
    >
      {gauges.map((g) => (
        <div key={g.label} className="flex flex-col items-center">
          <div className="rounded-lg bg-cyber-black/80 border border-loki-orange/20 glass-loki p-2">
            <ArcGauge value={g.value} color={g.color} />
          </div>
          <span className="text-xs font-mono mt-1" style={{ color: g.color, textShadow: `0 0 6px ${g.color}` }}>
            {g.label}
          </span>
        </div>
      ))}
    </motion.div>
  );
};

const ArcGauge = ({ value, color }) => {
  const SZ = 72, cx = 36, cy = 40, r = 26;
  const startA = Math.PI * 0.8;
  const endA = Math.PI * 2.2;
  const range = endA - startA;
  const valA = startA + (value / 100) * range;

  const arc = (a1, a2) => {
    const sx = cx + r * Math.cos(a1), sy = cy + r * Math.sin(a1);
    const ex = cx + r * Math.cos(a2), ey = cy + r * Math.sin(a2);
    const large = a2 - a1 > Math.PI ? 1 : 0;
    return `M ${sx} ${sy} A ${r} ${r} 0 ${large} 1 ${ex} ${ey}`;
  };

  return (
    <svg width={SZ} height={SZ} viewBox={`0 0 ${SZ} ${SZ}`}>
      {/* Track */}
      <path d={arc(startA, endA)} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" strokeLinecap="round" />
      {/* Value */}
      <motion.path
        d={arc(startA, valA)}
        fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ filter: `drop-shadow(0 0 5px ${color})` }}
      />
      {/* Tick marks */}
      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
        const a = startA + t * range;
        const r1 = r + 3, r2 = r + 8;
        return (
          <line
            key={t}
            x1={cx + r1 * Math.cos(a)} y1={cy + r1 * Math.sin(a)}
            x2={cx + r2 * Math.cos(a)} y2={cy + r2 * Math.sin(a)}
            stroke={color} strokeWidth="0.8" opacity="0.5"
          />
        );
      })}
      {/* Center value */}
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11"
        fontFamily="Orbitron, monospace" fill={color} fontWeight="bold">
        {value}
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle" fontSize="6"
        fontFamily="Orbitron, monospace" fill={color} opacity="0.6">
        %
      </text>
    </svg>
  );
};

/* ─────────────────────────────────────────
   VOICE WAVEFORM  (bottom-right)
───────────────────────────────────────── */
const VoiceWaveform = () => {
  const [bars, setBars] = useState(Array(24).fill(10));
  const COLORS = ["#ff6600", "#00ff41", "#ffd700", "#ff8533", "#33ff66"];

  useEffect(() => {
    const id = setInterval(() => setBars((p) => p.map(() => Math.random() * 100)), 80);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      className="absolute bottom-24 right-8 flex flex-col items-end gap-2"
    >
      <div className="flex items-end gap-1 h-16 px-3 py-2 rounded-lg bg-cyber-black/80 border border-loki-green/30 glass-loki">
        {bars.map((h, i) => (
          <motion.div key={i}
            animate={{ height: `${Math.max(h, 5)}%` }}
            transition={{ duration: 0.08 }}
            className="w-1.5 rounded-full"
            style={{
              background: `linear-gradient(to top, ${COLORS[i % 5]}, transparent)`,
              boxShadow: `0 0 6px ${COLORS[i % 5]}80`,
              minHeight: 3,
            }}
          />
        ))}
      </div>
      <span className="text-xs font-mono text-loki-green animate-pulse px-2">◉ LISTENING</span>
    </motion.div>
  );
};

/* ─────────────────────────────────────────
   TERMINAL WINDOW  (bottom-left)
───────────────────────────────────────── */
const TerminalWindow = ({ lines }) => (
  <motion.div
    initial={{ x: -120, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    exit={{ x: -120, opacity: 0 }}
    transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 25 }}
    className="absolute bottom-24 left-8 w-96 pointer-events-auto"
  >
    <div className="bg-cyber-black/95 border border-loki-orange/40 rounded-lg overflow-hidden backdrop-blur-sm glass-loki">
      <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-loki-orange/20 to-loki-green/20 border-b border-loki-orange/20">
        <div className="flex gap-1.5">
          {["bg-loki-orange", "bg-loki-green", "bg-loki-gold"].map((c, i) => (
            <div key={i} className={`w-3 h-3 rounded-full ${c} animate-pulse`} style={{ animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
        <span className="text-xs text-loki-green font-mono ml-2">loki@manicka:~</span>
        <span className="text-xs text-loki-gold/60 font-mono ml-auto">INTERFACE v2.0</span>
      </div>
      <div className="p-4 h-52 overflow-y-auto font-mono text-sm space-y-2" style={{ scrollbarWidth: "none" }}>
        {lines.map((line, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
            <div className="text-loki-green"><span className="text-loki-orange">$</span> {line.cmd}</div>
            <div className="text-gray-400 pl-4 text-xs">{line.output}</div>
          </motion.div>
        ))}
        <div className="text-loki-green flex items-center gap-1">
          <span className="text-loki-orange">$</span>
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="inline-block w-2 h-4 bg-loki-green ml-1"
          />
        </div>
      </div>
    </div>
  </motion.div>
);

/* ─────────────────────────────────────────
   SYSTEM STATS HUD  (top-right)
───────────────────────────────────────── */
const SystemStatsHUD = ({ stats }) => (
  <motion.div
    initial={{ opacity: 0, x: 60 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 60 }}
    transition={{ delay: 0.6, type: "spring", stiffness: 200, damping: 25 }}
    className="absolute top-24 right-8 p-4 rounded-lg glass-loki border border-loki-orange/30"
  >
    <div className="flex items-center gap-2 mb-3">
      <motion.div
        animate={{ opacity: [1, 0.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="w-2 h-2 rounded-full bg-loki-green"
        style={{ boxShadow: "0 0 6px #00ff41" }}
      />
      <span className="text-xs font-mono text-loki-gold">SYSTEM STATUS</span>
    </div>
    <div className="space-y-2">
      {[
        { label: "CPU",   value: stats.cpu,   color: "#ff6600" },
        { label: "MEM",   value: stats.mem,   color: "#00ff41" },
        { label: "AI",    value: stats.ai,    color: "#ffd700" },
        { label: "MAGIC", value: stats.magic, color: "#ff8533" },
      ].map(({ label, value, color }) => (
        <div key={label} className="flex items-center gap-2">
          <span className="text-xs font-mono text-gray-400 w-10">{label}</span>
          <div className="w-28 h-1.5 bg-cyber-gray/50 rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${value}%` }}
              transition={{ duration: 0.4 }}
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${color}, ${color}80)`, boxShadow: `0 0 8px ${color}` }}
            />
          </div>
          <span className="text-xs font-mono w-8" style={{ color }}>{value}%</span>
        </div>
      ))}
    </div>
  </motion.div>
);

/* ─────────────────────────────────────────
   HUD CORNERS
───────────────────────────────────────── */
const HudCorner = ({ position }) => {
  const posMap = {
    "top-left":     { top: "80px",    left:  "16px", rotate: 0 },
    "top-right":    { top: "80px",    right: "16px", rotate: 90 },
    "bottom-left":  { bottom: "80px", left:  "16px", rotate: 270 },
    "bottom-right": { bottom: "80px", right: "16px", rotate: 180 },
  };
  const pos = posMap[position];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{ delay: 0.5, type: "spring" }}
      className="absolute"
      style={pos}
    >
      <svg width="60" height="60" viewBox="0 0 60 60" style={{ transform: `rotate(${pos.rotate}deg)` }}>
        <motion.path d="M4 56 L4 4 L56 4" fill="none" stroke="rgba(255,102,0,0.6)" strokeWidth="1.5"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.5 }} />
        <motion.circle cx="4" cy="4" r="3" fill="#ff6600"
          animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity }} />
        <motion.line x1="4" y1="20" x2="4" y2="30" stroke="rgba(0,255,65,0.5)" strokeWidth="1"
          animate={{ opacity: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }} />
        <motion.line x1="20" y1="4" x2="30" y2="4" stroke="rgba(255,215,0,0.5)" strokeWidth="1"
          animate={{ opacity: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }} />
      </svg>
    </motion.div>
  );
};

/* ─────────────────────────────────────────
   HOLOGRAPHIC RINGS  (center)
───────────────────────────────────────── */
const HolographicRings = () => (
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
    {[1, 2, 3, 4].map((i) => (
      <motion.div key={i}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1, rotate: i % 2 === 0 ? 360 : -360 }}
        exit={{ opacity: 0, scale: 0 }}
        transition={{
          opacity: { duration: 0.6, delay: i * 0.1 },
          scale:   { duration: 0.6, delay: i * 0.1 },
          rotate:  { duration: 15 + i * 5, repeat: Infinity, ease: "linear" },
        }}
        className="absolute top-1/2 left-1/2"
        style={{ marginLeft: `${-(60 + i * 30)}px`, marginTop: `${-(60 + i * 30)}px` }}
      >
        <svg width={120 + i * 60} height={120 + i * 60} viewBox="0 0 200 200" className="opacity-10">
          <defs>
            <linearGradient id={`holo-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff6600" />
              <stop offset="50%" stopColor="#00ff41" />
              <stop offset="100%" stopColor="#ffd700" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="80" fill="none"
            stroke={`url(#holo-${i})`} strokeWidth="1"
            strokeDasharray={`${8 + i * 3} ${6 + i * 2}`} />
        </svg>
      </motion.div>
    ))}
  </div>
);

/* ─────────────────────────────────────────
   ENERGY ARCS
───────────────────────────────────────── */
const EnergyArcs = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {[
      { top: "15%", left: "5%",  w: 180, c1: "#ff6600", c2: "#00ff41", delay: 0 },
      { top: "50%", left: "40%", w: 240, c1: "#ffd700", c2: "#ff6600", delay: 1 },
      { top: "25%", right: "5%", w: 160, c1: "#00ff41", c2: "#ffd700", delay: 0.5 },
    ].map((a, i) => (
      <motion.div key={i}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.08, 0.22, 0.08] }}
        transition={{ duration: 3 + i, repeat: Infinity, delay: a.delay }}
        className="absolute"
        style={{ top: a.top, left: a.left, right: a.right, width: a.w, height: a.w }}
      >
        <svg width="100%" height="100%" viewBox="0 0 200 200">
          {[["M20,100 Q100,20 180,100", a.c1, a.delay], ["M20,100 Q100,180 180,100", a.c2, a.delay + 1.2]].map(([d, stroke, delay], j) => (
            <motion.path key={j} d={d} fill="none" stroke={stroke}
              strokeWidth="1.5" strokeDasharray="15 8"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: [0, 1, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay }}
            />
          ))}
        </svg>
      </motion.div>
    ))}
  </div>
);

/* ─────────────────────────────────────────
   FLOATING RUNES
───────────────────────────────────────── */
const FloatingRunes = () => {
  const runes = ["ᚠ", "ᚢ", "ᚦ", "ᚨ", "ᚱ", "ᚲ", "ᚷ", "ᚹ", "ᚺ", "ᚾ", "ᛁ", "ᛃ", "ᛇ", "ᛈ"];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {runes.map((rune, i) => {
        const color = i % 3 === 0 ? "#ffd700" : i % 3 === 1 ? "#ff6600" : "#00ff41";
        return (
          <motion.div key={i}
            initial={{ opacity: 0, y: 60 }}
            animate={{
              opacity: [0, 0.35, 0],
              y: [60, -80],
              rotate: [0, i % 2 === 0 ? 360 : -360],
              x: [0, (i % 2 === 0 ? 20 : -20)],
            }}
            transition={{ duration: 7 + (i % 5), repeat: Infinity, delay: i * 0.6 }}
            className="absolute font-mono text-xl select-none"
            style={{ left: `${5 + i * 6.5}%`, top: `${25 + (i * 17) % 50}%`, color, textShadow: `0 0 12px ${color}` }}
          >
            {rune}
          </motion.div>
        );
      })}
    </div>
  );
};

/* ─────────────────────────────────────────
   DATA STREAMS  (sides)
───────────────────────────────────────── */
const BINARY_LEFT  = Array.from({ length: 20 }, (_, i) => i % 3 === 0 ? "1" : "0");
const BINARY_RIGHT = Array.from({ length: 20 }, (_, i) => i % 2 === 0 ? "0" : "1");

const DataStreams = () => (
  <>
    <div className="absolute left-2 top-1/4 bottom-1/4 w-4 overflow-hidden pointer-events-none opacity-25">
      <motion.div animate={{ y: ["-100%", "100%"] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="font-mono text-loki-green text-xs leading-4" style={{ writingMode: "vertical-rl" }}>
        {BINARY_LEFT.map((v, i) => <span key={i} style={{ opacity: i % 3 === 0 ? 1 : 0.3 }}>{v}</span>)}
      </motion.div>
    </div>
    <div className="absolute right-2 top-1/4 bottom-1/4 w-4 overflow-hidden pointer-events-none opacity-25">
      <motion.div animate={{ y: ["100%", "-100%"] }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="font-mono text-loki-orange text-xs leading-4" style={{ writingMode: "vertical-rl" }}>
        {BINARY_RIGHT.map((v, i) => <span key={i} style={{ opacity: i % 2 === 0 ? 1 : 0.3 }}>{v}</span>)}
      </motion.div>
    </div>
  </>
);

export default JarvisInterface;
