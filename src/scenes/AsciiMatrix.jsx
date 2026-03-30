import React, { useRef, useEffect } from 'react';

const ASCII_CHARS = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン<>{}[]()=/\\|;:\'",.┌┐└┘│─├┤┬┴┼{}[]'.split('');
const CODE_SNIPPETS = [
  'const AI = require("intelligence");',
  'import { Brain } from "@neural/core";',
  'await neural.process(vision);',
  'function JARVIS() { return true; }',
  'npm install --save-dev awesomeness',
  'git commit -m "AI is cool"',
  'python train_model.py --epochs 100',
  'docker run -d neural-network',
  'kubectl apply -f ai-deployment.yaml',
  'terraform apply -var="ai=true"',
  'let consciousness = await evolve();',
  'export default JarvisAI;',
  'class NeuralNetwork extends Brain {}',
  'interface AICapabilities {}',
  'async function *generate() {}',
  'const tensor = tf.tensor(data);',
  'model.fit(x_train, y_train);',
  'def process_vision(frame):',
  'curl -X POST /api/ai/predict',
  'SELECT * FROM knowledge_base;',
  'INSERT INTO future VALUES (magic);',
];

class AsciiParticle {
  constructor(canvasWidth, canvasHeight, charSize) {
    this.reset(canvasWidth, canvasHeight, charSize);
  }

  reset(canvasWidth, canvasHeight, charSize) {
    this.x = Math.floor(Math.random() * canvasWidth);
    this.y = Math.random() * canvasHeight - canvasHeight;
    this.char = ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)];
    this.codeSnippet = Math.random() > 0.85 ? CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)] : null;
    this.speed = 0.5 + Math.random() * 2;
    this.opacity = 1;
    this.disperseTimer = 0;
    this.isDispersing = false;
    this.vx = 0;
    this.vy = 0;
    this.fadeSpeed = 0.005 + Math.random() * 0.02;
    this.isCode = this.codeSnippet !== null;
    this.brightness = 0.5 + Math.random() * 0.5;
  }

  update(canvasWidth, canvasHeight, charSize, mouseX, mouseY, mouseActive) {
    if (this.isDispersing) {
      this.x += this.vx;
      this.y += this.vy;
      this.opacity -= this.fadeSpeed * 3;
      this.vx *= 0.98;
      this.vy *= 0.98;
      if (this.opacity <= 0) {
        this.reset(canvasWidth, canvasHeight, charSize);
      }
    } else {
      this.y += this.speed;
      this.opacity -= this.fadeSpeed;
      
      if (mouseActive) {
        const dx = this.x - mouseX;
        const dy = this.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          const force = (100 - dist) / 100;
          this.vx += (dx / dist) * force * 2;
          this.vy += (dy / dist) * force * 2;
          if (force > 0.7 && Math.random() > 0.95) {
            this.triggerDisperse();
          }
        }
      }

      if (this.y > canvasHeight + charSize) {
        this.reset(canvasWidth, canvasHeight, charSize);
        this.y = -charSize;
      }
      if (this.opacity <= 0) {
        this.reset(canvasWidth, canvasHeight, charSize);
      }
    }

    if (Math.random() > 0.95) {
      this.char = ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)];
    }
  }

  triggerDisperse() {
    this.isDispersing = true;
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 3;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.opacity = 1;
    this.speed = 0;
  }

  draw(ctx, charSize, time) {
    const pulseOpacity = this.opacity * (0.7 + 0.3 * Math.sin(time * 0.005 + this.x));
    
    if (this.codeSnippet && !this.isDispersing) {
      ctx.font = `12px monospace`;
      ctx.fillStyle = `rgba(0, 255, 255, ${pulseOpacity * 0.9})`;
      ctx.fillText(this.codeSnippet, this.x * charSize, this.y);
    } else {
      const green = this.isCode ? '255, 200, 100' : this.isDispersing ? '100, 255, 255' : '0, 255, 136';
      ctx.font = `${charSize}px monospace`;
      ctx.fillStyle = `rgba(${green}, ${pulseOpacity})`;
      
      if (this.isDispersing) {
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(0, 255, 255, 0.8)';
      } else {
        ctx.shadowBlur = 0;
      }
      
      ctx.fillText(this.char, this.x * charSize, this.y);
      ctx.shadowBlur = 0;
    }
  }
}

const AsciiMatrix = ({ mouseRef }) => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const charSize = 16;
    let canvasWidth, canvasHeight;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      canvasWidth = Math.floor(canvas.width / charSize);
      canvasHeight = Math.floor(canvas.height / charSize);
      
      particlesRef.current = Array(Math.floor(canvasWidth * canvasHeight * 0.08))
        .fill(null)
        .map(() => new AsciiParticle(canvasWidth, canvasHeight, charSize));
    };

    resize();
    window.addEventListener('resize', resize);

    let time = 0;
    const animate = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      time++;
      const mouse = mouseRef?.current || { x: 0, y: 0 };
      const mouseActive = mouse.x !== 0 || mouse.y !== 0;

      particlesRef.current.forEach(particle => {
        particle.update(canvasWidth, canvasHeight, charSize, 
          Math.floor(mouse.x / charSize), 
          Math.floor(mouse.y / charSize), 
          mouseActive);
        particle.draw(ctx, charSize, time);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [mouseRef]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ background: 'transparent' }}
    />
  );
};

export default AsciiMatrix;
