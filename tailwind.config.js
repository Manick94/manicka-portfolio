/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        // Loki Theme - Flamy Orange & Green
        "cyber-black": "#050505",
        "cyber-dark": "#0a0a0a",
        "cyber-gray": "#1a1a1a",
        "loki-green": "#00ff41",
        "loki-green-dark": "#00cc33",
        "loki-green-light": "#33ff66",
        "loki-orange": "#ff6600",
        "loki-orange-dark": "#cc5200",
        "loki-orange-light": "#ff8533",
        "loki-gold": "#ffd700",
        "loki-gold-dark": "#ccac00",
        "loki-gold-light": "#ffea00",
        "asgard-gold": "#d4af37",
        "tesseract-blue": "#00d9ff",
        // Legacy colors (kept for compatibility)
        "neon-cyan": "#00ffff",
        "neon-pink": "#ff00ff",
        "neon-purple": "#bf00ff",
        "neon-blue": "#0080ff",
        "neon-green": "#00ff80",
      },
      fontFamily: {
        orbitron: ["Orbitron", "monospace"],
        inter: ["Inter", "sans-serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "loki-flame": "loki-flame 3s ease-in-out infinite",
        "magic-trail": "magic-trail 1.5s ease-out forwards",
        "energy-pulse": "energy-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "mystic-orbit": "mystic-orbit 20s linear infinite",
        "glow-flicker": "glow-flicker 0.5s ease-in-out infinite alternate",
        "particle-rise": "particle-rise 4s ease-out infinite",
        "arc-rotate": "arc-rotate 10s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px #00ffff, 0 0 10px #00ffff" },
          "100%": { boxShadow: "0 0 20px #00ffff, 0 0 30px #00ffff" },
        },
        "loki-flame": {
          "0%, 100%": {
            transform: "scale(1) translateY(0)",
            opacity: 0.8,
            filter: "hue-rotate(0deg)",
          },
          "50%": {
            transform: "scale(1.1) translateY(-5px)",
            opacity: 1,
            filter: "hue-rotate(30deg)",
          },
        },
        "magic-trail": {
          "0%": {
            transform: "scale(0)",
            opacity: 1,
          },
          "100%": {
            transform: "scale(2)",
            opacity: 0,
          },
        },
        "energy-pulse": {
          "0%, 100%": {
            boxShadow: "0 0 10px #ff6600, 0 0 20px #00ff41, 0 0 30px #ffd700",
            transform: "scale(1)",
          },
          "50%": {
            boxShadow: "0 0 20px #ff6600, 0 0 40px #00ff41, 0 0 60px #ffd700",
            transform: "scale(1.05)",
          },
        },
        "mystic-orbit": {
          "0%": { transform: "rotate(0deg) scale(1)" },
          "50%": { transform: "rotate(180deg) scale(1.2)" },
          "100%": { transform: "rotate(360deg) scale(1)" },
        },
        "glow-flicker": {
          "0%": {
            opacity: 0.8,
            textShadow: "0 0 10px #ff6600, 0 0 20px #00ff41",
          },
          "100%": {
            opacity: 1,
            textShadow: "0 0 20px #ff6600, 0 0 40px #00ff41, 0 0 60px #ffd700",
          },
        },
        "particle-rise": {
          "0%": {
            transform: "translateY(0) scale(0)",
            opacity: 0,
          },
          "20%": { opacity: 1 },
          "100%": {
            transform: "translateY(-100px) scale(1.5)",
            opacity: 0,
          },
        },
        "arc-rotate": {
          "0%": { transform: "rotate(0deg)", strokeDashoffset: "0" },
          "50%": { strokeDashoffset: "-100" },
          "100%": { transform: "rotate(360deg)", strokeDashoffset: "0" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "cyber-gradient":
          "linear-gradient(135deg, #00ffff 0%, #bf00ff 50%, #ff00ff 100%)",
        "loki-gradient":
          "linear-gradient(135deg, #ff6600 0%, #00ff41 50%, #ffd700 100%)",
        "loki-gradient-vertical":
          "linear-gradient(180deg, #ff6600 0%, #00ff41 50%, #ffd700 100%)",
        "loki-radial":
          "radial-gradient(circle, #ff6600 0%, #00ff41 50%, #050505 100%)",
        "mystic-gradient":
          "linear-gradient(45deg, #ff6600, #ffd700, #00ff41, #ff6600)",
      },
      boxShadow: {
        "loki-glow": "0 0 10px #ff6600, 0 0 20px #00ff41, 0 0 30px #ffd700",
        "loki-glow-sm": "0 0 5px #ff6600, 0 0 10px #00ff41",
        "loki-glow-lg": "0 0 20px #ff6600, 0 0 40px #00ff41, 0 0 60px #ffd700",
        "mystic-glow":
          "0 0 15px rgba(255, 102, 0, 0.5), 0 0 30px rgba(0, 255, 65, 0.3)",
      },
    },
  },
  plugins: [],
};
