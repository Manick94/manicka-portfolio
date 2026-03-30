import React, { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import AIProjects from './components/AIProjects';
import ARVRProjects from './components/ARVRProjects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MagicalTrails from './scenes/MagicalTrails';
import LokiHUD from './scenes/LokiHUD';
import MysticAmulet from './scenes/MysticAmulet';
import './App.css';

function App() {
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-cyber-black text-white overflow-x-hidden">
      {/* Global magical cursor trail — active on all pages */}
      <MagicalTrails enabled={true} particleCount={4} />

      {/* Global floating JARVIS HUD panel */}
      <LokiHUD />

      {/* Dr. Strange Eye of Agamotto — scrolls through all sections */}
      <MysticAmulet />

      <Navigation />
      <main>
        <Hero />
        <About />
        <AIProjects />
        <ARVRProjects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
