import React, { useRef, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { motion } from "framer-motion";
import AsciiMatrix from "../scenes/AsciiMatrix";
import JarvisInterface from "../scenes/JarvisInterface";
import HexGrid from "../scenes/HexGrid";
import ParticleField from "../scenes/ParticleField";
import {
  ChevronDown,
  Terminal,
  Sparkles,
  Brain,
  Cpu,
  Code2,
  Zap,
  Flame,
} from "lucide-react";

const Scene3D = () => {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#ff6600" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#00ff41" />
      <pointLight position={[0, 0, 0]} intensity={0.4} color="#ffd700" />
      <HexGrid />
      <Stars
        radius={50}
        depth={30}
        count={1000}
        factor={2}
        saturation={0.5}
        fade
        speed={0.5}
      />
    </>
  );
};

const InteractiveCursor = ({ mouseRef }) => {
  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseRef]);

  return null;
};

const Hero = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const mouseRef = useRef({ x: 0, y: 0 });
  const [jarvisActive, setJarvisActive] = useState(false);
  const [showTip, setShowTip] = useState(true);
  const [magicLevel, setMagicLevel] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setShowTip(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  // Increase magic level on interaction
  useEffect(() => {
    const handleMouseMove = () => {
      setMagicLevel((prev) => Math.min(prev + 0.1, 100));
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleJarvisActivate = () => {
    setJarvisActive(!jarvisActive);
    setMagicLevel((prev) => Math.min(prev + 20, 100));
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden bg-cyber-black"
    >
      {/* ASCII Matrix Background */}
      <AsciiMatrix mouseRef={mouseRef} />

      {/* 3D Hex Grid Background */}
      <div className="absolute inset-0 z-0 opacity-50">
        <Canvas
          camera={{ position: [0, 0, 15], fov: 60 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
        >
          <Scene3D />
          <ParticleField count={2000} enableTrails={true} />
        </Canvas>
      </div>

      {/* JARVIS/Loki Interface Overlay */}
      <JarvisInterface isActive={jarvisActive} />

      {/* Interactive Cursor Tracker */}
      <InteractiveCursor mouseRef={mouseRef} />

      {/* Gradient Overlay - Loki Colors */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-cyber-black/40 via-transparent to-cyber-black pointer-events-none" />

      {/* Grid Lines Overlay - Loki Theme */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div
          className="w-full h-full opacity-5"
          style={{
            backgroundImage: `
            linear-gradient(rgba(255, 102, 0, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 65, 0.15) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center"
        >
          {/* Status Bar - Loki Theme */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full bg-cyber-gray/40 border border-loki-orange/30 backdrop-blur-sm glass-loki">
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ opacity: [1, 0.3, 1], scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-loki-green"
                  style={{ boxShadow: "0 0 10px #00ff41" }}
                />
                <span className="text-xs font-mono text-loki-green">
                  SYSTEM ONLINE
                </span>
              </div>
              <div className="w-px h-4 bg-loki-orange/30" />
              <div className="flex items-center gap-2">
                <Cpu className="w-3 h-3 text-loki-orange" />
                <span className="text-xs font-mono text-gray-400">
                  AI_CORE: ACTIVE
                </span>
              </div>
              <div className="w-px h-4 bg-loki-green/30" />
              <div className="flex items-center gap-2">
                <Flame className="w-3 h-3 text-loki-gold animate-pulse" />
                <span className="text-xs font-mono text-loki-gold">
                  MAGIC: {Math.floor(magicLevel)}%
                </span>
              </div>
            </div>
          </motion.div>

          {/* Main Title - Loki Theme */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-orbitron mb-4">
            <motion.span
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="inline-block bg-gradient-to-r from-loki-orange via-loki-gold to-loki-green bg-clip-text text-transparent text-glow-loki"
            >
              MANICKA RAJA
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="inline-block text-white"
              style={{ textShadow: "0 0 20px rgba(255, 102, 0, 0.5)" }}
            >
              @Manick94
            </motion.span>
          </h1>

          {/* Terminal Subtitle - Loki Theme */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded bg-cyber-black/60 border border-loki-green/30 backdrop-blur-sm glass-loki"
          >
            <Terminal className="w-4 h-4 text-loki-green" />
            <span className="text-sm font-mono text-loki-green">
              <span className="text-loki-orange">$</span> whoami
            </span>
            <span className="text-gray-400 text-sm ml-2">
              AI & XR Developer @ Novac
            </span>
          </motion.div>

          {/* Skills Tags - Loki Colors */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="flex flex-wrap justify-center gap-3 mb-8"
          >
            {[
              "Agentic AI",
              "Machine Learning",
              "WebXR",
              "Computer Vision",
              "Generative AI",
            ].map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 + i * 0.1 }}
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0 0 20px rgba(255, 102, 0, 0.5)",
                }}
                className="px-3 py-1 text-xs font-mono text-loki-green bg-loki-green/10 border border-loki-green/30 rounded-full cursor-default transition-all"
                style={{ textShadow: "0 0 5px rgba(0, 255, 65, 0.5)" }}
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA Buttons - Loki Theme */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              type="button"
              onClick={() => scrollToSection("ai-projects")}
              whileHover={{
                scale: 1.05,
                boxShadow:
                  "0 0 30px rgba(255, 102, 0, 0.6), 0 0 60px rgba(0, 255, 65, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-loki-orange to-loki-gold rounded-lg font-orbitron font-semibold text-cyber-black transition-all btn-loki"
            >
              <Brain className="w-5 h-5" />
              <span>Explore Projects</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollToSection("skills")}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 30px rgba(0, 255, 65, 0.5)",
              }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-3 px-8 py-4 border-2 border-loki-green text-loki-green rounded-lg font-orbitron font-semibold hover:bg-loki-green hover:text-cyber-black transition-all"
            >
              <Code2 className="w-5 h-5" />
              <span>View Skills</span>
            </motion.button>

            {/* JARVIS/Loki Toggle */}
            <motion.button
              type="button"
              onClick={handleJarvisActivate}
              whileHover={{
                scale: 1.05,
                boxShadow: jarvisActive
                  ? "0 0 40px rgba(255, 215, 0, 0.6)"
                  : "0 0 20px rgba(255, 102, 0, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-3 px-8 py-4 rounded-lg font-orbitron font-semibold transition-all border-2 ${
                jarvisActive
                  ? "bg-loki-gold/20 text-loki-gold border-loki-gold"
                  : "bg-cyber-gray/50 text-loki-orange border-loki-orange/50 hover:bg-loki-orange/20"
              }`}
            >
              <Zap
                className={`w-5 h-5 ${jarvisActive ? "animate-pulse" : ""}`}
              />
              <span>{jarvisActive ? "LOKI MODE: ON" : "Activate Loki"}</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator - Loki Theme */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 cursor-pointer"
            onClick={() => scrollToSection("about")}
          >
            <span className="text-xs text-gray-500 font-mono tracking-widest">
              SCROLL
            </span>
            <ChevronDown
              className="w-6 h-6 text-loki-orange"
              style={{ filter: "drop-shadow(0 0 5px #ff6600)" }}
            />
          </motion.div>
        </motion.div>

        {/* Interaction Tip - Loki Theme */}
        {showTip && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="absolute bottom-24 right-8 max-w-xs p-4 rounded-lg bg-cyber-gray/80 border border-loki-orange/30 backdrop-blur-sm glass-loki"
          >
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-loki-gold flex-shrink-0 mt-1" />
              <div>
                <p className="text-sm text-white font-medium mb-1">
                  Try the Mystic Mode!
                </p>
                <p className="text-xs text-gray-400">
                  Move your cursor for magical trails. Click "Activate Loki" for
                  the full JARVIS experience with runes and energy arcs.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Side Decorations - Code Snippets with Loki Colors */}
      <div className="absolute left-4 top-1/3 z-20 hidden lg:flex flex-col gap-6 font-mono text-xs">
        {[
          "const ai = new Brain();",
          "await model.predict(data);",
          "neural.connect();",
          "<Loki active={true} />",
        ].map((code, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 0.4, x: 0 }}
            transition={{ duration: 0.5, delay: 2 + i * 0.2 }}
            className="text-gray-500 hover:text-loki-orange transition-colors cursor-default"
            style={{ textShadow: "0 0 5px rgba(255, 102, 0, 0.3)" }}
          >
            {code}
          </motion.div>
        ))}
      </div>

      <div className="absolute right-4 top-1/3 z-20 hidden lg:flex flex-col gap-6 font-mono text-xs text-right">
        {[
          "npm run deploy --magic",
          "git push origin main",
          "docker build -t loki",
          "python train.py --deep",
        ].map((code, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 0.4, x: 0 }}
            transition={{ duration: 0.5, delay: 2 + i * 0.2 }}
            className="text-gray-500 hover:text-loki-green transition-colors cursor-default"
            style={{ textShadow: "0 0 5px rgba(0, 255, 65, 0.3)" }}
          >
            {code}
          </motion.div>
        ))}
      </div>

      {/* Floating Energy Orbs */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {[1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={`orb-${i}`}
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 100,
              opacity: 0,
            }}
            animate={{
              y: -100,
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "linear",
            }}
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: `radial-gradient(circle, ${i % 2 === 0 ? "#ff6600" : "#00ff41"} 0%, transparent 70%)`,
              filter: "blur(2px)",
              boxShadow: `0 0 20px ${i % 2 === 0 ? "#ff6600" : "#00ff41"}`,
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
