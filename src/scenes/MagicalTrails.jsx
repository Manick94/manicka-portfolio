import React, { useEffect, useRef, useState, useMemo } from "react";

const MagicalTrails = ({ enabled = true, particleCount = 3 }) => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationFrameRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // Loki color palette - memoized to avoid re-creation
  const colors = useMemo(
    () => [
      { r: 255, g: 102, b: 0 },   // Orange
      { r: 0,   g: 255, b: 65 },  // Green
      { r: 255, g: 215, b: 0 },   // Gold
      { r: 255, g: 133, b: 51 },  // Light Orange
      { r: 51,  g: 255, b: 102 }, // Light Green
    ],
    [],
  );

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useEffect(() => {
    if (!enabled || !canvasRef.current || !dimensions.width) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 8 + 4;
        this.speedX = (Math.random() - 0.5) * 2;
        this.speedY = (Math.random() - 0.5) * 2;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.015;
        this.gravity = 0.04;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedY += this.gravity;
        this.life -= this.decay;
        this.size *= 0.97;
      }

      draw(ctx) {
        if (this.life <= 0 || this.size < 0.5) return;
        ctx.save();
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = this.life;

        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.size * 2,
        );
        const { r, g, b } = this.color;
        gradient.addColorStop(0, `rgba(${r},${g},${b},${this.life})`);
        gradient.addColorStop(0.5, `rgba(${r},${g},${b},${this.life * 0.4})`);
        gradient.addColorStop(1, `rgba(${r},${g},${b},0)`);

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.shadowBlur = 15;
        ctx.shadowColor = `rgba(${r},${g},${b},0.8)`;
        ctx.fill();
        ctx.restore();
      }
    }

    class SparkleParticle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.life = 1;
        this.decay = Math.random() * 0.03 + 0.02;
        this.angle = Math.random() * Math.PI * 2;
        this.spinSpeed = (Math.random() - 0.5) * 0.2;
        this.color = colors[2]; // Gold
      }

      update() {
        this.life -= this.decay;
        this.angle += this.spinSpeed;
        this.size = Math.abs(Math.sin(this.angle)) * 3 + 1;
      }

      draw(ctx) {
        if (this.life <= 0) return;
        ctx.save();
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = this.life;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          ctx.lineTo(0, -this.size);
          ctx.rotate(Math.PI / 4);
          ctx.lineTo(0, -this.size / 2);
          ctx.rotate(Math.PI / 4);
        }
        ctx.closePath();
        const { r, g, b } = this.color;
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = `rgb(${r},${g},${b})`;
        ctx.fill();
        ctx.restore();
      }
    }

    class EnergyRing {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.radius = 5;
        this.maxRadius = Math.random() * 40 + 25;
        this.life = 1;
        this.decay = 0.025;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.05;
      }

      update() {
        this.radius += (this.maxRadius - this.radius) * 0.12;
        this.life -= this.decay;
        this.rotation += this.rotationSpeed;
      }

      draw(ctx) {
        if (this.life <= 0) return;
        ctx.save();
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = this.life * 0.5;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        const { r, g, b } = this.color;
        ctx.strokeStyle = `rgba(${r},${g},${b},${this.life})`;
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(${r},${g},${b},${this.life})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.radius, this.radius * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    const handleMouseMove = (e) => {
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push(
          new Particle(
            e.clientX + (Math.random() - 0.5) * 20,
            e.clientY + (Math.random() - 0.5) * 20,
          ),
        );
      }
      if (Math.random() > 0.7)
        particlesRef.current.push(new SparkleParticle(e.clientX, e.clientY));
      if (Math.random() > 0.92)
        particlesRef.current.push(new EnergyRing(e.clientX, e.clientY));
    };

    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      // KEY FIX: use destination-out to fade existing pixels toward transparency
      // instead of filling with dark color (which made canvas go black).
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Reset composite for particles
      ctx.globalCompositeOperation = "source-over";

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.update();
        p.draw(ctx);
        if (p.life <= 0 || p.size <= 0.1) {
          particlesRef.current.splice(i, 1);
        }
      }

      // Performance cap
      if (particlesRef.current.length > 400) {
        particlesRef.current.splice(0, particlesRef.current.length - 400);
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [enabled, particleCount, dimensions, colors]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ touchAction: "none" }}
    />
  );
};

export default MagicalTrails;
