import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Github, Linkedin, Twitter, ArrowUp, Zap } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 bg-cyber-black border-t border-loki-orange/20 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-loki-orange/30 to-transparent" />
        <div className="absolute bottom-0 left-1/4 w-64 h-32 bg-loki-orange/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-32 bg-loki-green/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright - Loki Theme */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #ff6600, #00ff41)',
                  boxShadow: '0 0 15px rgba(255,102,0,0.4)',
                }}
              >
                <span className="text-cyber-black font-bold font-orbitron text-sm relative z-10">M</span>
              </div>
              <span
                className="text-white font-orbitron font-bold"
                style={{ textShadow: '0 0 10px rgba(255,102,0,0.3)' }}
              >
                MANICKA RAJA
              </span>
            </div>
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-loki-green"
                style={{ boxShadow: '0 0 6px #00ff41' }}
              />
              <p className="text-gray-500 text-xs font-mono">
                © {currentYear} · All systems operational
              </p>
            </div>
          </div>

          {/* Social Links - Loki Theme */}
          <div className="flex items-center gap-3">
            {[
              { href: "https://github.com/Manick94", icon: Github, label: "GitHub", color: "#00ff41" },
              { href: "https://www.linkedin.com/in/manicka-raja-8a5927116/", icon: Linkedin, label: "LinkedIn", color: "#ff6600" },
              { href: "https://x.com/Manicksport", icon: Twitter, label: "X / Twitter", color: "#ffd700" },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-lg bg-cyber-gray/30 flex items-center justify-center text-gray-400 transition-all"
                style={{
                  border: '1px solid rgba(255,102,0,0.1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = social.color;
                  e.currentTarget.style.background = `${social.color}15`;
                  e.currentTarget.style.borderColor = `${social.color}40`;
                  e.currentTarget.style.boxShadow = `0 0 15px ${social.color}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#9ca3af';
                  e.currentTarget.style.background = 'rgba(26,26,26,0.3)';
                  e.currentTarget.style.borderColor = 'rgba(255,102,0,0.1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          {/* Back to Top - Loki Theme */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{
              scale: 1.1,
              y: -2,
              boxShadow: '0 0 20px rgba(255,102,0,0.4)',
            }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-loki-orange/10 border border-loki-orange/30 text-loki-orange transition-all font-orbitron text-sm"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Bottom divider - Loki Theme */}
        <div className="mt-8 pt-8 border-t border-loki-orange/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-gray-600 text-sm flex items-center gap-1.5">
              Made with{' '}
              <Heart className="w-4 h-4 text-loki-orange fill-loki-orange" />
              {' '}using React, Three.js & Tailwind CSS
            </p>
            <div className="flex items-center gap-2 text-xs text-gray-600 font-mono">
              <Zap className="w-3 h-3 text-loki-gold" />
              <span>Powered by <span className="text-loki-gold">Loki Interface</span> v2.0</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
