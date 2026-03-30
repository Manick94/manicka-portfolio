# CLAUDE.md - Claude Code Configuration

## Project Overview
This is a **creative coder & tech artist portfolio** built with React, Three.js, and TailwindCSS. The theme is **Loki-inspired JARVIS interface** with flamy orange (#ff6600), mystic green (#00ff41), and asgard gold (#ffd700) colors.

## Tech Stack
- **Frontend**: React 18, Framer Motion, TailwindCSS
- **3D/Graphics**: Three.js, React Three Fiber, React Three Drei
- **Icons**: Lucide React
- **Build**: Create React App (react-scripts)

## Key Features
- JARVIS-like interactive interface with Loki theme
- Magical cursor trails with particle effects
- 3D hex grid and particle fields
- Animated HUD elements with Norse runes
- Glassmorphic design with energy glows

## Development Commands
```bash
npm start          # Start dev server
npm run build      # Production build
npm test           # Run tests
```

## Code Style & Conventions
- **Components**: Functional components with hooks
- **Styling**: TailwindCSS with custom Loki theme colors
- **Animations**: Framer Motion for UI, custom CSS for effects
- **3D Scenes**: Separate components in `/src/scenes/`
- **Icons**: Lucide React icons

## Project Structure
```
src/
├── components/     # UI components (Hero, Navigation, About, etc.)
├── scenes/         # Three.js/Canvas scenes (ParticleField, HexGrid, etc.)
├── App.jsx         # Main app component
├── App.css         # Global styles + Loki magic effects
└── index.js        # Entry point
```

## Loki Theme Colors (use these)
- `loki-orange`: #ff6600
- `loki-green`: #00ff41
- `loki-gold`: #ffd700
- `loki-orange-light`: #ff8533
- `loki-green-light`: #33ff66
- `loki-gold-light`: #ffea00
- `cyber-black`: #050505
- `cyber-gray`: #1a1a1a

## Creative Coder Skills to Highlight
When updating content, emphasize:
- Generative Art & Creative Coding
- Interactive Installations
- Real-time Graphics & Shaders
- Audio-Reactive Visuals
- Projection Mapping
- Physical Computing (Arduino, sensors)
- Machine Learning for Art
- WebGL & GLSL Shaders
- Particle Systems
- Procedural Generation

## AI Assistant Guidelines
1. **Preserve the Loki theme** - always use loki-* colors
2. **Maintain performance** - optimize Three.js scenes
3. **Keep animations smooth** - 60fps target
4. **Mobile-first** - ensure responsive design
5. **Accessibility** - respect prefers-reduced-motion
6. **Add artistic flair** - particle effects, glows, trails

## Common Tasks
### Adding new sections
1. Create component in `/src/components/`
2. Import in `App.jsx`
3. Add to navigation in `Navigation.jsx`
4. Use Loki theme colors and glass-loki class

### Adding 3D effects
1. Create scene in `/src/scenes/`
2. Use React Three Fiber patterns
3. Add to Hero or background layers
4. Optimize particle counts for performance

### Updating skills
Edit `/src/components/Skills.jsx` - add creative coder categories like:
- `creative`: Creative Coding & Generative Art
- `graphics`: Graphics Programming & Shaders
- `interactive`: Interactive Installations
