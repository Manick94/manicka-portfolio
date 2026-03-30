import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Linkedin,
  Github,
  Twitter,
  MessageCircle,
  CheckCircle,
  Zap,
} from "lucide-react";

const Contact = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitStatus("success");
    setFormData({ name: "", email: "", subject: "", message: "" });

    setTimeout(() => setSubmitStatus(null), 5000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/manicka-raja-8a5927116/",
      color: "#ff6600",
      bg: "rgba(255,102,0,0.1)",
      border: "rgba(255,102,0,0.25)",
    },
    {
      icon: Github,
      label: "GitHub",
      url: "https://github.com/Manick94",
      color: "#00ff41",
      bg: "rgba(0,255,65,0.1)",
      border: "rgba(0,255,65,0.25)",
    },
    {
      icon: Twitter,
      label: "X / Twitter",
      url: "https://x.com/Manicksport",
      color: "#ffd700",
      bg: "rgba(255,215,0,0.1)",
      border: "rgba(255,215,0,0.25)",
    },
    {
      icon: MessageCircle,
      label: "Discord",
      url: "https://discord.gg/3rVc8RCE",
      color: "#ff8533",
      bg: "rgba(255,133,51,0.1)",
      border: "rgba(255,133,51,0.25)",
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 bg-cyber-black overflow-hidden"
    >
      {/* Background - Loki Theme */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-loki-orange/5 to-transparent" />
        <div className="absolute top-20 right-20 w-64 h-64 bg-loki-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-loki-green/5 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-3"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,102,0,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,65,0.15) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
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
            <Zap className="w-4 h-4 text-loki-orange animate-pulse" />
            <span className="text-sm font-orbitron text-loki-orange tracking-wider">
              ESTABLISH CONNECTION
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-orbitron mb-4">
            <span className="text-white">GET IN </span>
            <span className="bg-gradient-to-r from-loki-orange via-loki-gold to-loki-green bg-clip-text text-transparent text-glow-loki">
              TOUCH
            </span>
          </h2>
          <div
            className="w-24 h-1 bg-gradient-to-r from-loki-orange via-loki-gold to-loki-green mx-auto rounded-full mb-4"
            style={{ boxShadow: "0 0 20px rgba(255, 102, 0, 0.5)" }}
          />
          <p className="max-w-2xl mx-auto text-gray-400">
            Ready to collaborate on AI, Agentic AI, or AR/VR projects? Let's
            build the future together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info - Loki Theme */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="p-6 rounded-2xl bg-cyber-gray/20 border border-loki-orange/20 backdrop-blur-sm glass-loki">
              <h3 className="text-2xl font-bold text-white mb-6 font-orbitron">
                <span className="text-loki-orange">&gt;</span> Contact Info
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4 group">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-all"
                    style={{
                      background: "rgba(255,102,0,0.1)",
                      border: "1px solid rgba(255,102,0,0.2)",
                    }}
                  >
                    <Mail className="w-5 h-5 text-loki-orange" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1 font-orbitron">EMAIL</p>
                    <a
                      href="mailto:manicka.raja@novactech.com"
                      className="text-white hover:text-loki-orange transition-colors"
                    >
                      manicka.raja@novactech.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-all"
                    style={{
                      background: "rgba(0,255,65,0.1)",
                      border: "1px solid rgba(0,255,65,0.2)",
                    }}
                  >
                    <MapPin className="w-5 h-5 text-loki-green" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1 font-orbitron">LOCATION</p>
                    <p className="text-white">Chennai, Tamil Nadu, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-all"
                    style={{
                      background: "rgba(255,215,0,0.1)",
                      border: "1px solid rgba(255,215,0,0.2)",
                    }}
                  >
                    <Phone className="w-5 h-5 text-loki-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1 font-orbitron">PHONE</p>
                    <a
                      href="tel:+918098046688"
                      className="text-white hover:text-loki-gold transition-colors"
                    >
                      +91-8098046688
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links - Loki Theme */}
            <div className="p-6 rounded-2xl bg-cyber-gray/20 border border-loki-gold/20 backdrop-blur-sm glass-loki">
              <h3 className="text-xl font-bold text-white mb-4 font-orbitron">
                <span className="text-loki-gold">&gt;</span> Connect
              </h3>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all hover:scale-105"
                    style={{
                      background: social.bg,
                      border: `1px solid ${social.border}`,
                      color: social.color,
                    }}
                  >
                    <social.icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Badge - Loki Theme */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-loki-green/10 to-loki-orange/10 border border-loki-green/20 glass-loki">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ opacity: [1, 0.3, 1], scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-3 h-3 rounded-full bg-loki-green"
                  style={{ boxShadow: "0 0 10px #00ff41" }}
                />
                <span className="text-loki-green font-orbitron text-sm">
                  Available for Collaboration
                </span>
              </div>
              <p className="text-gray-400 text-sm mt-2">
                Open to collaborations in AI, Agentic AI, XR development, and
                EdTech innovation.
              </p>
            </div>
          </motion.div>

          {/* Contact Form - Loki Theme */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl bg-cyber-gray/20 border border-loki-orange/20 backdrop-blur-sm glass-loki"
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-loki-orange animate-pulse" />
                  <div className="w-3 h-3 rounded-full bg-loki-green animate-pulse" style={{ animationDelay: "0.2s" }} />
                  <div className="w-3 h-3 rounded-full bg-loki-gold animate-pulse" style={{ animationDelay: "0.4s" }} />
                </div>
                <span className="text-xs font-mono text-loki-green ml-2">loki@contact:~$</span>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-xs font-orbitron text-loki-orange mb-2">
                    NAME
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-cyber-black/60 border border-loki-orange/20 text-white placeholder-gray-600 focus:border-loki-orange focus:outline-none focus:ring-1 focus:ring-loki-orange/50 transition-all font-mono text-sm"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-orbitron text-loki-orange mb-2">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-cyber-black/60 border border-loki-orange/20 text-white placeholder-gray-600 focus:border-loki-orange focus:outline-none focus:ring-1 focus:ring-loki-orange/50 transition-all font-mono text-sm"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-xs font-orbitron text-loki-green mb-2">
                  SUBJECT
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-cyber-black/60 border border-loki-green/20 text-white placeholder-gray-600 focus:border-loki-green focus:outline-none focus:ring-1 focus:ring-loki-green/50 transition-all font-mono text-sm"
                  placeholder="Project collaboration, Research inquiry, etc."
                />
              </div>

              <div className="mb-6">
                <label className="block text-xs font-orbitron text-loki-gold mb-2">
                  MESSAGE
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-cyber-black/60 border border-loki-gold/20 text-white placeholder-gray-600 focus:border-loki-gold focus:outline-none focus:ring-1 focus:ring-loki-gold/50 transition-all resize-none font-mono text-sm"
                  placeholder="Tell me about your project or research interests..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 0 30px rgba(255,102,0,0.5), 0 0 60px rgba(0,255,65,0.3)",
                }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-loki-orange to-loki-green text-cyber-black font-bold font-orbitron transition-all disabled:opacity-50 disabled:cursor-not-allowed btn-loki"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-cyber-black border-t-transparent rounded-full animate-spin" />
                    Transmitting...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </motion.button>

              {/* Status Messages - Loki Theme */}
              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 rounded-lg bg-loki-green/10 border border-loki-green/30 flex items-center gap-2 glass-loki"
                >
                  <CheckCircle className="w-5 h-5 text-loki-green flex-shrink-0" />
                  <span className="text-loki-green font-mono text-sm">
                    [SUCCESS] Message transmitted! I'll get back to you soon.
                  </span>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
