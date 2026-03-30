import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Brain,
  Eye,
  MessageSquare,
  Activity,
  Github,
  ExternalLink,
  Cpu,
  Network,
  Zap,
} from "lucide-react";

const AIProjects = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const projects = [
    {
      id: 1,
      title: "Neural Vision Pro",
      category: "Computer Vision",
      description:
        "Advanced object detection and recognition system using YOLO and Transformer architectures. Achieves 98.5% accuracy on real-time video streams.",
      tech: ["PyTorch", "OpenCV", "TensorRT", "Python"],
      icon: Eye,
      accentColor: "#ff6600",
      accentName: "loki-orange",
      gradient: "from-loki-orange to-loki-gold",
      stats: { accuracy: "98.5%", speed: "60 FPS", dataset: "50K+ images" },
    },
    {
      id: 2,
      title: "Cognitive NLP Engine",
      category: "Natural Language Processing",
      description:
        "Transformer-based language model for sentiment analysis, named entity recognition, and text summarization in multiple languages.",
      tech: ["BERT", "HuggingFace", "spaCy", "FastAPI"],
      icon: MessageSquare,
      accentColor: "#00ff41",
      accentName: "loki-green",
      gradient: "from-loki-green to-loki-gold",
      stats: { languages: "12+", accuracy: "94%", latency: "<100ms" },
    },
    {
      id: 3,
      title: "Predictive Health AI",
      category: "Healthcare AI",
      description:
        "Deep learning system for early disease detection and patient outcome prediction using electronic health records and medical imaging.",
      tech: ["TensorFlow", "Keras", "Pandas", "Scikit-learn"],
      icon: Activity,
      accentColor: "#ffd700",
      accentName: "loki-gold",
      gradient: "from-loki-gold to-loki-orange",
      stats: { precision: "96%", recall: "93%", hospitals: "5+" },
    },
    {
      id: 4,
      title: "Autonomous Decision System",
      category: "Reinforcement Learning",
      description:
        "Multi-agent reinforcement learning framework for autonomous navigation and decision-making in dynamic environments.",
      tech: ["Ray RLlib", "PyTorch", "Gym", "ROS"],
      icon: Network,
      accentColor: "#ff6600",
      accentName: "loki-orange",
      gradient: "from-loki-orange to-loki-green",
      stats: { agents: "100+", scenarios: "500+", success: "92%" },
    },
    {
      id: 5,
      title: "Edge AI Optimizer",
      category: "Model Optimization",
      description:
        "Model compression and quantization toolkit for deploying large neural networks on edge devices with minimal performance loss.",
      tech: ["ONNX", "TensorFlow Lite", "CUDA", "C++"],
      icon: Cpu,
      accentColor: "#ffd700",
      accentName: "loki-gold",
      gradient: "from-loki-gold to-loki-green",
      stats: { compression: "10x", speedup: "5x", devices: "20+" },
    },
    {
      id: 6,
      title: "Brain-Computer Interface",
      category: "Neurotechnology",
      description:
        "EEG signal processing and classification system for thought-controlled interfaces and cognitive state monitoring.",
      tech: ["MNE-Python", "PyTorch", "Signal Processing", "MQTT"],
      icon: Brain,
      accentColor: "#00ff41",
      accentName: "loki-green",
      gradient: "from-loki-green to-loki-orange",
      stats: { channels: "64", accuracy: "89%", latency: "50ms" },
    },
  ];

  return (
    <section
      id="ai-projects"
      className="relative py-24 bg-cyber-dark overflow-hidden"
    >
      {/* Background - Loki Theme */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-loki-orange/20 to-transparent" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-loki-orange/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-loki-green/5 to-transparent" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,102,0,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,65,0.3) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div
        ref={ref}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Header - Loki Theme */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-loki-orange/10 border border-loki-orange/30 glass-loki">
            <Brain className="w-4 h-4 text-loki-orange" />
            <span className="text-sm font-orbitron text-loki-orange tracking-wider">
              ARTIFICIAL INTELLIGENCE
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold font-orbitron mb-4">
            <span className="text-white">AI </span>
            <span className="bg-gradient-to-r from-loki-orange via-loki-gold to-loki-green bg-clip-text text-transparent text-glow-loki">
              PROJECTS
            </span>
          </h2>
          <div
            className="w-24 h-1 bg-gradient-to-r from-loki-orange via-loki-gold to-loki-green mx-auto rounded-full mb-4"
            style={{ boxShadow: "0 0 20px rgba(255, 102, 0, 0.5)" }}
          />
          <p className="max-w-2xl mx-auto text-gray-400 text-lg">
            Cutting-edge machine learning solutions pushing the boundaries of
            computer vision, NLP, and intelligent systems.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div
                className="relative h-full p-6 rounded-2xl bg-cyber-gray/30 border border-loki-orange/10 backdrop-blur-sm overflow-hidden transition-all duration-500 card-loki"
                style={{
                  "--accent": project.accentColor,
                }}
              >
                {/* Top accent bar */}
                <div
                  className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${project.gradient} opacity-60 group-hover:opacity-100 transition-opacity`}
                />

                {/* Corner bracket decoration */}
                <div
                  className="absolute top-3 right-3 w-6 h-6 opacity-30 group-hover:opacity-60 transition-opacity"
                  style={{
                    borderTop: `1px solid ${project.accentColor}`,
                    borderRight: `1px solid ${project.accentColor}`,
                  }}
                />

                {/* Gradient Background on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />

                {/* Icon */}
                <div
                  className={`w-14 h-14 mb-4 rounded-xl bg-gradient-to-br ${project.gradient} p-3 flex items-center justify-center`}
                  style={{
                    boxShadow: `0 0 20px ${project.accentColor}30`,
                  }}
                >
                  <project.icon className="w-8 h-8 text-cyber-black" />
                </div>

                {/* Category */}
                <span
                  className="text-xs font-orbitron mb-2 block"
                  style={{ color: project.accentColor }}
                >
                  {project.category.toUpperCase()}
                </span>

                {/* Title */}
                <h3
                  className="text-xl font-bold text-white mb-3 font-orbitron transition-colors group-hover:text-loki-gold"
                  style={{ textShadow: "0 0 10px rgba(255,215,0,0.2)" }}
                >
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4 py-3 border-y border-loki-orange/10">
                  {Object.entries(project.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div
                        className="text-sm font-bold font-orbitron"
                        style={{ color: project.accentColor }}
                      >
                        {value}
                      </div>
                      <div className="text-xs text-gray-500 capitalize">
                        {key}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs rounded-md bg-loki-orange/5 text-gray-300 border border-loki-orange/10 hover:border-loki-gold/30 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <button
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-loki-orange/10 text-sm text-loki-orange border border-loki-orange/20 hover:bg-loki-orange/20 transition-all btn-loki"
                    style={{ boxShadow: "none" }}
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </button>
                  <button
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-loki-green/10 text-sm text-loki-green border border-loki-green/20 hover:bg-loki-green/20 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </button>
                </div>

                {/* Scan line on hover */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                  <div
                    className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-loki-orange/30 to-transparent"
                    style={{ animation: "scan-line 2s linear infinite" }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 flex flex-wrap justify-center gap-8"
        >
          {[
            { label: "Models Deployed", value: "50+", icon: Cpu },
            { label: "Avg Accuracy", value: "94%", icon: Activity },
            { label: "Research Papers", value: "8+", icon: Brain },
            { label: "Open Source", value: "15+", icon: Zap },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-cyber-gray/20 border border-loki-orange/10 glass-loki hover:border-loki-gold/30 transition-all group"
            >
              <stat.icon className="w-5 h-5 text-loki-gold group-hover:text-loki-orange transition-colors" />
              <div>
                <div className="text-xl font-bold font-orbitron text-loki-orange">{stat.value}</div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AIProjects;
