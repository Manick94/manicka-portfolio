import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Brain,
  Code2,
  Box,
  Cpu,
  Eye,
  GitBranch,
  Terminal,
  Layers,
  Glasses,
  Smartphone,
  Globe,
  Zap,
  Palette,
  Wand2,
  Sparkles,
  MonitorPlay,
  Radio,
  ScanLine,
  Lightbulb,
  Move3d,
  Waves,
} from "lucide-react";

const Skills = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [activeCategory, setActiveCategory] = useState("creative");

  const categories = {
    creative: {
      title: "Creative Coding",
      icon: Palette,
      color: "loki-gold",
      skills: [
        { name: "Generative Art", level: 94, icon: Wand2 },
        { name: "Particle Systems", level: 96, icon: Sparkles },
        { name: "Procedural Generation", level: 92, icon: Layers },
        { name: "Fractals & L-Systems", level: 88, icon: Move3d },
        { name: "Algorithmic Design", level: 90, icon: Code2 },
        { name: "Parametric Modeling", level: 87, icon: Box },
        { name: "Noise Functions", level: 93, icon: ScanLine },
        { name: "Interactive Visuals", level: 95, icon: MonitorPlay },
      ],
    },
    graphics: {
      title: "Graphics Programming",
      icon: Cpu,
      color: "loki-orange",
      skills: [
        { name: "GLSL Shaders", level: 91, icon: Code2 },
        { name: "WebGL / Three.js", level: 94, icon: Globe },
        { name: "Ray Marching", level: 85, icon: ScanLine },
        { name: "Post-processing FX", level: 90, icon: Eye },
        { name: "GPU Computing", level: 87, icon: Cpu },
        { name: "Signed Distance Fields", level: 83, icon: Move3d },
        { name: "Volumetric Rendering", level: 82, icon: Box },
        { name: "Real-time Rendering", level: 92, icon: Zap },
      ],
    },
    interactive: {
      title: "Interactive Installations",
      icon: Radio,
      color: "loki-green",
      skills: [
        { name: "Projection Mapping", level: 89, icon: MonitorPlay },
        { name: "Motion Tracking", level: 91, icon: Eye },
        { name: "Touch Interfaces", level: 88, icon: Smartphone },
        { name: "Gesture Recognition", level: 87, icon: Waves },
        { name: "Audio-Reactive Visuals", level: 93, icon: Radio },
        { name: "Sensor Integration", level: 85, icon: Zap },
        { name: "Physical Computing", level: 82, icon: Cpu },
        { name: "Immersive Experiences", level: 94, icon: Glasses },
      ],
    },
    ai: {
      title: "AI for Art",
      icon: Brain,
      color: "loki-gold",
      skills: [
        { name: "Style Transfer", level: 90, icon: Palette },
        { name: "GANs for Art", level: 87, icon: Sparkles },
        { name: "Neural Style", level: 88, icon: Wand2 },
        { name: "Diffusion Models", level: 91, icon: Layers },
        { name: "Pose Estimation", level: 89, icon: Move3d },
        { name: "Image-to-Image", level: 92, icon: Eye },
        { name: "Creative AI Tools", level: 94, icon: Lightbulb },
        { name: "ML + Shaders", level: 86, icon: Code2 },
      ],
    },
    arvr: {
      title: "AR / VR / XR",
      icon: Glasses,
      color: "loki-orange",
      skills: [
        { name: "Unity 3D", level: 94, icon: Box },
        { name: "Unreal Engine", level: 85, icon: Box },
        { name: "WebXR / Three.js", level: 92, icon: Globe },
        { name: "ARKit / ARCore", level: 88, icon: Smartphone },
        { name: "Blender / 3D Modeling", level: 85, icon: Box },
        { name: "Shader Graph", level: 88, icon: Code2 },
        { name: "Spatial Computing", level: 90, icon: Glasses },
        { name: "Haptic Design", level: 78, icon: Zap },
      ],
    },
    dev: {
      title: "Creative Tech Stack",
      icon: Terminal,
      color: "loki-green",
      skills: [
        { name: "p5.js / Processing", level: 95, icon: Palette },
        { name: "openFrameworks", level: 87, icon: Code2 },
        { name: "TouchDesigner", level: 89, icon: MonitorPlay },
        { name: "Notch / VFX", level: 82, icon: Sparkles },
        { name: "Python / C++", level: 90, icon: Terminal },
        { name: "JavaScript / TypeScript", level: 92, icon: Code2 },
        { name: "React / React Three Fiber", level: 93, icon: Globe },
        { name: "Git / Version Control", level: 88, icon: GitBranch },
      ],
    },
  };

  const currentCategory = categories[activeCategory];

  return (
    <section
      id="skills"
      className="relative py-24 bg-cyber-dark overflow-hidden"
    >
      {/* Background - Loki Theme */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-loki-gold/5 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-loki-orange/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-loki-green/5 rounded-full blur-3xl" />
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
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-orbitron mb-4">
            <span className="text-white">CREATIVE </span>
            <span className="bg-gradient-to-r from-loki-orange via-loki-gold to-loki-green bg-clip-text text-transparent text-glow-loki">
              EXPERTISE
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-400">
            Where code meets canvas - blending creative coding, generative art,
            and cutting-edge technology to craft immersive digital experiences.
          </p>
        </motion.div>

        {/* Category Tabs - Loki Theme */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {Object.entries(categories).map(([key, category]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-orbitron text-sm transition-all duration-300 glass-loki ${
                activeCategory === key
                  ? `bg-gradient-to-r from-loki-orange to-loki-gold text-cyber-black shadow-loki-glow`
                  : "bg-cyber-gray/30 text-gray-400 border border-loki-orange/20 hover:border-loki-gold/30 hover:text-loki-gold"
              }`}
            >
              <category.icon className="w-4 h-4" />
              {category.title}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid - Loki Theme */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {currentCategory.skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative p-6 rounded-xl bg-cyber-gray/20 border border-loki-orange/10 backdrop-blur-sm hover:border-loki-gold/30 transition-all duration-300 glass-loki"
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 mb-4 rounded-lg bg-${currentCategory.color}/10 flex items-center justify-center group-hover:scale-110 transition-transform`}
              >
                <skill.icon
                  className={`w-6 h-6 text-${currentCategory.color}`}
                  style={{
                    filter: `drop-shadow(0 0 5px ${currentCategory.color === "loki-gold" ? "#ffd700" : currentCategory.color === "loki-orange" ? "#ff6600" : "#00ff41"})`,
                  }}
                />
              </div>

              {/* Skill Name */}
              <h3
                className="text-white font-semibold mb-2 group-hover:text-loki-gold transition-colors"
                style={{ textShadow: "0 0 10px rgba(255, 215, 0, 0.3)" }}
              >
                {skill.name}
              </h3>

              {/* Progress Bar - Loki Theme */}
              <div className="relative h-2 bg-cyber-black rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-loki-orange via-loki-gold to-loki-green rounded-full"
                  style={{ boxShadow: "0 0 10px rgba(255, 215, 0, 0.5)" }}
                />
              </div>

              {/* Percentage */}
              <div className="mt-2 text-right">
                <span
                  className={`text-sm font-orbitron text-${currentCategory.color}`}
                  style={{
                    textShadow: `0 0 5px ${currentCategory.color === "loki-gold" ? "#ffd700" : currentCategory.color === "loki-orange" ? "#ff6600" : "#00ff41"}`,
                  }}
                >
                  {skill.level}%
                </span>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-loki-orange/5 to-loki-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info - Loki Theme */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          <div className="p-6 rounded-xl bg-gradient-to-br from-cyber-gray/30 to-cyber-dark/30 border border-loki-gold/20 glass-loki">
            <div className="w-12 h-12 mb-4 rounded-full bg-loki-gold/10 flex items-center justify-center">
              <Palette className="w-6 h-6 text-loki-gold" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 font-orbitron">
              Generative Art
            </h3>
            <p className="text-gray-400 text-sm">
              Creating algorithmic art with code, from fractals and particle
              systems to AI-generated visuals and interactive installations.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-br from-cyber-gray/30 to-cyber-dark/30 border border-loki-orange/20 glass-loki">
            <div className="w-12 h-12 mb-4 rounded-full bg-loki-orange/10 flex items-center justify-center">
              <Glasses className="w-6 h-6 text-loki-orange" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 font-orbitron">
              Immersive XR
            </h3>
            <p className="text-gray-400 text-sm">
              Building AR/VR/MR experiences that blend physical and digital
              realms using Unity, WebXR, and spatial computing.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-br from-cyber-gray/30 to-cyber-dark/30 border border-loki-green/20 glass-loki">
            <div className="w-12 h-12 mb-4 rounded-full bg-loki-green/10 flex items-center justify-center">
              <Brain className="w-6 h-6 text-loki-green" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 font-orbitron">
              Creative AI
            </h3>
            <p className="text-gray-400 text-sm">
              Leveraging machine learning for artistic expression - style
              transfer, GANs, diffusion models, and neural aesthetics.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
