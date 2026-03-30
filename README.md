# 🚀 Manicka Raja - AI & AR/VR Developer Portfolio

[![Netlify Status](https://api.netlify.com/api/v1/badges/deploy-status)](https://app.netlify.com/sites/manicka-portfolio/deploys)

A futuristic, immersive portfolio webapp showcasing expertise in Artificial Intelligence, Augmented Reality, and Virtual Reality development. Built with React, Three.js/React Three Fiber, and modern web technologies.

![Portfolio Preview](https://i.imgur.com/preview.png)

## ✨ Features

- **🌌 Immersive 3D Background** - Interactive particle system and floating geometries using React Three Fiber
- **🤖 AI Showcase Section** - Neural network visualizations and ML project highlights
- **🥽 AR/VR Experience Hub** - Interactive demonstrations of immersive technology expertise
- **⚡ Futuristic UI/UX** - Cyberpunk-inspired design with neon accents and glassmorphism
- **📱 Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- **🎭 Smooth Animations** - GSAP and Framer Motion powered transitions
- **🌐 SEO Optimized** - Meta tags and structured data for better discoverability

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript (optional), Tailwind CSS
- **3D Graphics**: Three.js, React Three Fiber, React Three Drei
- **Animations**: Framer Motion, GSAP
- **Icons**: Lucide React
- **Build Tool**: Create React App
- **Deployment**: Netlify (with GitHub integration)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- Git

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/manicka-portfolio.git
   cd manicka-portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm start
   ```

   Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

4. **Build for production**
   ```bash
   npm run build
   ```

## 🌐 Deployment

### Netlify Deployment (Recommended)

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/Manick94/manicka-portfolio.git
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [Netlify](https://app.netlify.com/)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
   - Build settings will auto-detect (build command: `npm run build`, publish directory: `build`)
   - Click "Deploy site"

3. **Custom Domain (Optional)**
   - In Netlify site settings, add your custom domain
   - Configure DNS settings as instructed

### Manual Deploy

```bash
npm run build
# Drag and drop the 'build' folder to Netlify's deploy dropzone
```

## 📁 Project Structure

```
manicka-portfolio/
├── public/
│   ├── index.html          # HTML template
│   ├── manifest.json       # PWA manifest
│   └── assets/             # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── Hero.jsx       # 3D hero section
│   │   ├── About.jsx      # About section
│   │   ├── AIProjects.jsx # AI showcase
│   │   ├── ARVRProjects.jsx # AR/VR showcase
│   │   ├── Skills.jsx     # Skills matrix
│   │   ├── Contact.jsx    # Contact form
│   │   └── Navigation.jsx # Nav component
│   ├── scenes/            # Three.js scenes
│   │   ├── ParticleField.jsx
│   │   ├── NeuralNetwork.jsx
│   │   └── FloatingObjects.jsx
│   ├── hooks/             # Custom React hooks
│   ├── utils/             # Utility functions
│   ├── App.jsx            # Main app component
│   ├── App.css            # Global styles
│   └── index.js           # Entry point
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
└── package.json
```

## 🎨 Customization

### Personal Information

Edit `src/components/` files to update:

- Name and title in `Hero.jsx`
- Bio in `About.jsx`
- Projects in `AIProjects.jsx` and `ARVRProjects.jsx`
- Skills in `Skills.jsx`
- Contact info in `Contact.jsx`

### Styling

- **Colors**: Edit `tailwind.config.js` theme colors
- **Fonts**: Import fonts in `index.html` and update Tailwind config
- **3D Effects**: Modify `src/scenes/` components

### Adding Projects

In `AIProjects.jsx` or `ARVRProjects.jsx`, add to the projects array:

```javascript
{
  title: "Your Project",
  description: "Description here",
  tech: ["React", "Three.js", "TensorFlow"],
  image: "/assets/project.jpg",
  link: "https://github.com/..."
}
```

## 🔧 Performance Optimization

- **3D Assets**: Use Draco compression for models
- **Images**: Use WebP format with fallbacks
- **Code Splitting**: Implemented via React.lazy()
- **Font Loading**: Preload critical fonts

## 📝 Environment Variables

Create `.env.local` for local development:

```
REACT_APP_CONTACT_EMAIL=your@email.com
REACT_APP_LINKEDIN_URL=https://linkedin.com/in/...
```

## 🤝 Contributing

This is a personal portfolio, but suggestions are welcome via issues!

## 📄 License

MIT License - feel free to use as a template for your own portfolio.

## 🙏 Credits

- 3D Models: Self-created or from Three.js examples
- Icons: [Lucide React](https://lucide.dev/)
- Fonts: [Google Fonts](https://fonts.google.com/)

---

**Built with ❤️ by Manicka Raja**

🔗 [LinkedIn](https://linkedin.com/in/manicka-raja-8a5927116) | 🐙 [GitHub](https://github.com/yourusername)
