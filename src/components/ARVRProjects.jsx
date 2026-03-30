import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Glasses,
  Box,
  Globe,
  Smartphone,
  Gamepad2,
  Layers,
  ExternalLink,
  Play,
  Zap,
  Users,
  Monitor,
  Clock,
} from "lucide-react";

const ARVRProjects = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const projects = [
    {
      id: 1,
      title: "Spatial Classroom",
      category: "Education VR",
      description:
        "Immersive virtual learning environment enabling students to explore 3D models of molecular structures, historical sites, and astronomical phenomena in real-time collaboration.",
      tech: ["Unity", "C#", "WebXR", "Photon"],
      icon: Box,
      accentColor: "#ff6600",
      gradient: "from-loki-orange to-loki-gold",
      features: ["Multi-user", "Hand Tracking", "Voice Chat"],
      platform: "Meta Quest, Web",
    },
    {
      id: 2,
      title: "AR Industrial Assistant",
      category: "Enterprise AR",
      description:
        "Mixed reality application for manufacturing technicians providing step-by-step visual guidance, remote expert assistance, and IoT data visualization overlaid on physical machinery.",
      tech: ["ARKit", "ARCore", "Unity", "Azure Spatial Anchors"],
      icon: Layers,
      accentColor: "#00ff41",
      gradient: "from-loki-green to-loki-gold",
      features: ["SLAM", "Object Recognition", "Remote Assist"],
      platform: "HoloLens 2, Mobile",
    },
    {
      id: 3,
      title: "Metaverse Gallery",
      category: "Social VR",
      description:
        "Persistent virtual art gallery and social space featuring AI-generated artwork, NFT integration, and interactive creative tools for collaborative digital art creation.",
      tech: ["Three.js", "React Three Fiber", "Node.js", "Web3"],
      icon: Globe,
      accentColor: "#ffd700",
      gradient: "from-loki-gold to-loki-orange",
      features: ["Web3 Ready", "Real-time", "Persistent"],
      platform: "Web, VR Headsets",
    },
    {
      id: 4,
      title: "Medical AR Visualization",
      category: "Healthcare AR",
      description:
        "Augmented reality system for surgeons displaying 3D patient scans overlaid on the body during procedures, with real-time vital signs and AI-powered risk assessment.",
      tech: ["Unity", "C++", "DICOM", "OpenCV"],
      icon: Glasses,
      accentColor: "#ff8533",
      gradient: "from-loki-orange-light to-loki-green",
      features: ["DICOM Support", "Real-time Overlay", "AI Analysis"],
      platform: "HoloLens 2, Magic Leap",
    },
    {
      id: 5,
      title: "VR Training Simulator",
      category: "Corporate Training",
      description:
        "High-fidelity virtual training environment for high-risk industrial scenarios including chemical plant operations, emergency response, and equipment maintenance procedures.",
      tech: ["Unreal Engine", "Blueprint", "Haptic Feedback", "Analytics"],
      icon: Gamepad2,
      accentColor: "#33ff66",
      gradient: "from-loki-green-light to-loki-gold",
      features: ["Haptic Feedback", "Analytics", "Certification"],
      platform: "PC VR, Standalone",
    },
    {
      id: 6,
      title: "Mobile AR Experience",
      category: "Consumer AR",
      description:
        "Location-based augmented reality mobile app combining gamification, social features, and computer vision to create persistent shared experiences in physical spaces.",
      tech: ["ARKit", "ARCore", "React Native", "Firebase"],
      icon: Smartphone,
      accentColor: "#ffd700",
      gradient: "from-loki-gold to-loki-green",
      features: ["Geolocation", "Social", "Computer Vision"],
      platform: "iOS, Android",
    },
  ];

  return (
    <section
      id="arvr-projects"
      className="relative py-24 bg-cyber-black overflow-hidden"
    >
      {/* Background Effects - Loki Theme */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-loki-gold/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-loki-orange/5 to-transparent" />
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-loki-green/5 to-transparent" />

        {/* Floating geometric shapes - Loki colors */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-32 h-32 border border-loki-orange/15 rounded-lg"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-40 left-20 w-24 h-24 border border-loki-green/15 rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/2 right-1/4 w-48 h-48 border border-loki-gold/10 rounded-full"
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-4"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,215,0,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,102,0,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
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
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-loki-gold/10 border border-loki-gold/30 glass-loki">
            <Glasses className="w-4 h-4 text-loki-gold" />
            <span className="text-sm font-orbitron text-loki-gold tracking-wider">
              IMMERSIVE TECHNOLOGY
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold font-orbitron mb-4">
            <span className="text-white">AR / VR </span>
            <span className="bg-gradient-to-r from-loki-gold via-loki-orange to-loki-green bg-clip-text text-transparent text-glow-loki">
              EXPERIENCES
            </span>
          </h2>
          <div
            className="w-24 h-1 bg-gradient-to-r from-loki-gold via-loki-orange to-loki-green mx-auto rounded-full mb-4"
            style={{ boxShadow: "0 0 20px rgba(255, 215, 0, 0.5)" }}
          />
          <p className="max-w-2xl mx-auto text-gray-400 text-lg">
            Creating next-generation spatial computing experiences that blend
            digital and physical realities for education, enterprise, and
            entertainment.
          </p>
        </motion.div>

        {/* Projects Showcase */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="group relative"
            >
              <div className="relative h-full rounded-2xl overflow-hidden bg-cyber-gray/20 border border-loki-orange/10 backdrop-blur-sm card-loki transition-all duration-500">
                {/* Project Header gradient bar */}
                <div
                  className={`h-1 bg-gradient-to-r ${project.gradient}`}
                  style={{ boxShadow: `0 0 10px ${project.accentColor}60` }}
                />

                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-16 h-16 rounded-xl bg-gradient-to-br ${project.gradient} p-4 flex items-center justify-center shadow-lg`}
                        style={{
                          boxShadow: `0 0 25px ${project.accentColor}40`,
                        }}
                      >
                        <project.icon className="w-8 h-8 text-cyber-black" />
                      </div>
                      <div>
                        <span
                          className="text-xs font-orbitron tracking-wider block mb-1"
                          style={{ color: project.accentColor }}
                        >
                          {project.category.toUpperCase()}
                        </span>
                        <h3
                          className="text-2xl font-bold text-white font-orbitron group-hover:text-loki-gold transition-colors"
                          style={{ textShadow: "0 0 10px rgba(255,215,0,0.2)" }}
                        >
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    {/* Platform Badge */}
                    <span className="px-3 py-1 text-xs rounded-full bg-loki-orange/5 text-gray-400 border border-loki-orange/20 font-mono">
                      {project.platform}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features - Loki Theme */}
                  <div className="flex flex-wrap gap-3 mb-6">
                    {project.features.map((feature) => (
                      <span
                        key={feature}
                        className="flex items-center gap-1 px-3 py-1 text-sm rounded-full border transition-all"
                        style={{
                          background: `${project.accentColor}10`,
                          borderColor: `${project.accentColor}30`,
                          color: project.accentColor,
                        }}
                      >
                        <Zap className="w-3 h-3" />
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-md bg-loki-gold/5 text-gray-300 border border-loki-gold/10 hover:border-loki-gold/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions - Loki Theme */}
                  <div className="flex gap-4">
                    <button
                      className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-cyber-black transition-all btn-loki"
                      style={{
                        background: `linear-gradient(135deg, ${project.accentColor}, #ffd700)`,
                        boxShadow: `0 0 20px ${project.accentColor}40`,
                      }}
                    >
                      <Play className="w-4 h-4" />
                      Live Demo
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 rounded-lg border border-loki-green/30 text-loki-green hover:border-loki-green hover:bg-loki-green/10 transition-all">
                      <ExternalLink className="w-4 h-4" />
                      Case Study
                    </button>
                  </div>
                </div>

                {/* Corner bracket HUD decorations */}
                <div
                  className="absolute top-3 left-3 w-5 h-5 opacity-20 group-hover:opacity-50 transition-opacity"
                  style={{
                    borderTop: `1px solid ${project.accentColor}`,
                    borderLeft: `1px solid ${project.accentColor}`,
                  }}
                />
                <div
                  className="absolute bottom-3 right-3 w-5 h-5 opacity-20 group-hover:opacity-50 transition-opacity"
                  style={{
                    borderBottom: `1px solid ${project.accentColor}`,
                    borderRight: `1px solid ${project.accentColor}`,
                  }}
                />

                {/* Hover Glow Effect */}
                <div
                  className={`absolute -inset-px bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500 -z-10`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats - Loki Theme */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: "Headsets Supported", value: "12+", icon: Glasses, color: "#ff6600" },
            { label: "Active Users", value: "50K+", icon: Users, color: "#00ff41" },
            { label: "Enterprise Clients", value: "20+", icon: Monitor, color: "#ffd700" },
            { label: "Immersive Hours", value: "100K+", icon: Clock, color: "#ff8533" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, y: -3 }}
              className="text-center p-4 rounded-xl bg-cyber-gray/20 border border-loki-orange/10 glass-loki hover:border-loki-gold/30 transition-all group"
            >
              <stat.icon
                className="w-6 h-6 mx-auto mb-2 transition-all"
                style={{ color: stat.color, filter: `drop-shadow(0 0 5px ${stat.color}80)` }}
              />
              <div
                className="text-3xl font-bold font-orbitron mb-1"
                style={{ color: stat.color, textShadow: `0 0 10px ${stat.color}60` }}
              >
                {stat.value}
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ARVRProjects;
