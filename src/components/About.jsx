import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { User, GraduationCap, Award, BookOpen } from "lucide-react";

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const stats = [
    { label: "Years Experience", value: "10+", icon: Award },
    { label: "AI Projects", value: "30+", icon: BookOpen },
    { label: "AR/VR Apps", value: "20+", icon: GraduationCap },
    { label: "Followers", value: "7K+", icon: User },
  ];

  return (
    <section
      id="about"
      className="relative py-24 bg-cyber-black overflow-hidden"
    >
      {/* Background Elements - Loki Theme */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-loki-orange/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-loki-green/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-loki-gold/5 rounded-full blur-3xl" />
      </div>

      <div
        ref={ref}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Section Header - Loki Theme */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-orbitron mb-4">
            <span className="text-white">ABOUT </span>
            <span className="bg-gradient-to-r from-loki-orange via-loki-gold to-loki-green bg-clip-text text-transparent text-glow-loki">
              ME
            </span>
          </h2>
          <div
            className="w-24 h-1 bg-gradient-to-r from-loki-orange via-loki-gold to-loki-green mx-auto rounded-full"
            style={{ boxShadow: "0 0 20px rgba(255, 102, 0, 0.5)" }}
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                I'm{" "}
                <span
                  className="text-loki-gold font-semibold"
                  style={{ textShadow: "0 0 10px rgba(255, 215, 0, 0.5)" }}
                >
                  Manicka Raja
                </span>
                , an experienced AI and XR Developer at Novac Technology
                Solutions, passionate about
                <span className="text-loki-orange">
                  {" "}
                  Artificial Intelligence
                </span>
                ,<span className="text-loki-green"> Augmented Reality</span>,
                and
                <span className="text-loki-gold"> Virtual Reality</span>.
              </p>

              <p className="text-gray-400 leading-relaxed mb-6">
                With over 10+ years of experience in AI and immersive technology
                development, I specialize in computer vision, deep learning,
                Agentic AI, and spatial computing. My work focuses on real-time
                speech processing, interactive avatars, and deploying AI-driven
                solutions across Web and VR platforms.
              </p>

              <p className="text-gray-400 leading-relaxed mb-8">
                I'm actively involved in EdTech transformation through AI,
                working on conversational role-play platforms and immersive
                learning solutions. My mission is to democratize AI and
                immersive technologies, making them accessible for education,
                healthcare, and industry.
              </p>
            </div>

            {/* Quick Info - Loki Theme */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-cyber-gray/30 border border-loki-orange/20 glass-loki hover:border-loki-orange/40 transition-all">
                <span className="text-loki-orange text-sm font-orbitron">
                  LOCATION
                </span>
                <p className="text-white mt-1">Chennai, Tamil Nadu, India</p>
              </div>
              <div className="p-4 rounded-lg bg-cyber-gray/30 border border-loki-green/20 glass-loki hover:border-loki-green/40 transition-all">
                <span className="text-loki-green text-sm font-orbitron">
                  EDUCATION
                </span>
                <p className="text-white mt-1">Anna University</p>
              </div>
              <div className="p-4 rounded-lg bg-cyber-gray/30 border border-loki-gold/20 glass-loki hover:border-loki-gold/40 transition-all">
                <span className="text-loki-gold text-sm font-orbitron">
                  ROLE
                </span>
                <p className="text-white mt-1">AI & XR Developer</p>
              </div>
              <div className="p-4 rounded-lg bg-cyber-gray/30 border border-loki-orange/20 glass-loki hover:border-loki-orange/40 transition-all">
                <span className="text-loki-orange text-sm font-orbitron">
                  COMPANY
                </span>
                <p className="text-white mt-1">Novac Technology Solutions</p>
              </div>
            </div>
          </motion.div>

          {/* Right Stats - Loki Theme */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative p-6 rounded-2xl bg-gradient-to-br from-cyber-gray/50 to-cyber-dark/50 border border-loki-orange/20 backdrop-blur-sm group glass-loki"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-loki-orange/10 to-loki-green/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <stat.icon
                  className="w-8 h-8 text-loki-gold mb-4"
                  style={{
                    filter: "drop-shadow(0 0 5px rgba(255, 215, 0, 0.5))",
                  }}
                />
                <div
                  className="text-4xl font-bold font-orbitron text-white mb-2"
                  style={{ textShadow: "0 0 20px rgba(255, 215, 0, 0.3)" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
