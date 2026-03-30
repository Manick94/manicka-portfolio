import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Brain,
  Glasses,
  User,
  Code,
  Mail,
  Linkedin,
  Flame,
} from "lucide-react";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navItems = useMemo(
    () => [
      { id: "hero", label: "Home", icon: User },
      { id: "about", label: "About", icon: User },
      { id: "ai-projects", label: "AI Projects", icon: Brain },
      { id: "arvr-projects", label: "AR/VR Projects", icon: Glasses },
      { id: "skills", label: "Skills", icon: Code },
      { id: "contact", label: "Contact", icon: Mail },
    ],
    [],
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-cyber-black/80 backdrop-blur-lg border-b border-loki-orange/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo - Loki Theme */}
            <motion.a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("hero");
              }}
              className="flex items-center gap-2 group"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-loki-orange to-loki-green flex items-center justify-center relative overflow-hidden">
                <motion.div
                  animate={{
                    rotate: 360,
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity },
                  }}
                  className="absolute inset-0 bg-gradient-to-br from-loki-gold/30 to-transparent"
                />
                <span className="text-cyber-black font-bold font-orbitron text-lg relative z-10">
                  M
                </span>
              </div>
              <span
                className="text-white font-orbitron font-bold text-xl hidden sm:block group-hover:text-loki-gold transition-colors"
                style={{ textShadow: "0 0 10px rgba(255, 215, 0, 0.5)" }}
              >
                MANICKA RAJA
              </span>
            </motion.a>

            {/* Desktop Navigation - Loki Theme */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                    activeSection === item.id
                      ? "text-loki-gold"
                      : "text-gray-400 hover:text-loki-orange"
                  }`}
                >
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-loki-orange/10 rounded-lg border border-loki-orange/30"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                      style={{ boxShadow: "0 0 20px rgba(255, 102, 0, 0.2)" }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              ))}
            </div>

            {/* CTA Button - Loki Theme */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/manicka-raja-8a5927116/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-gray-400 hover:text-loki-gold hover:bg-loki-gold/10 transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <motion.button
                onClick={() => scrollToSection("contact")}
                whileHover={{
                  scale: 1.05,
                  boxShadow:
                    "0 0 20px rgba(255, 102, 0, 0.5), 0 0 40px rgba(0, 255, 65, 0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 rounded-full bg-gradient-to-r from-loki-orange to-loki-green text-cyber-black font-semibold text-sm btn-loki relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Flame className="w-4 h-4 animate-pulse" />
                  Hire Me
                </span>
              </motion.button>
            </div>

            {/* Mobile Menu Button - Loki Theme */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-400 hover:text-loki-orange transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu - Loki Theme */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 z-40 md:hidden"
          >
            <div className="mx-4 p-4 rounded-2xl bg-cyber-gray/95 backdrop-blur-lg border border-loki-orange/20 shadow-2xl glass-loki">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                    activeSection === item.id
                      ? "bg-loki-orange/10 text-loki-gold border border-loki-orange/30"
                      : "text-gray-400 hover:bg-loki-orange/5 hover:text-loki-orange"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </motion.button>
              ))}

              <div className="mt-4 pt-4 border-t border-loki-orange/20">
                <button
                  onClick={() => scrollToSection("contact")}
                  className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-loki-orange to-loki-green text-cyber-black font-semibold btn-loki"
                >
                  Hire Me
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
