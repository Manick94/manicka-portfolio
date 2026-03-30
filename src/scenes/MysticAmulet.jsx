import React, { useEffect, useRef, useState } from "react";

/**
 * MysticAmulet — Dr. Strange Eye-of-Agamotto + Sling-Ring style
 * animated mandala that lives as a fixed background canvas.
 *
 * Behaviour:
 *   • Invisible while on the hero section
 *   • Fades in as you scroll past the hero
 *   • Stays visible through all content sections
 *   • Fades out as you approach the footer
 */
const MysticAmulet = () => {
  const canvasRef = useRef(null);
  const animRef   = useRef(null);
  const tRef      = useRef(0);
  const sparksRef = useRef([]);
  const [opacity, setOpacity] = useState(0);

  /* ── scroll-driven opacity ── */
  useEffect(() => {
    const onScroll = () => {
      const y   = window.scrollY;
      const vh  = window.innerHeight;
      const doc = document.documentElement.scrollHeight;

      const fadeInA  = vh * 0.55;
      const fadeInB  = vh * 1.1;
      const fadeOutA = doc - vh - 320;
      const fadeOutB = doc - vh - 60;

      let op = 0;
      if      (y < fadeInA)  op = 0;
      else if (y < fadeInB)  op = (y - fadeInA) / (fadeInB - fadeInA);
      else if (y < fadeOutA) op = 1;
      else if (y < fadeOutB) op = 1 - (y - fadeOutA) / (fadeOutB - fadeOutA);
      else                   op = 0;

      setOpacity(Math.max(0, Math.min(1, op)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── canvas draw loop ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      initSparks(canvas.width, canvas.height);
    };

    const initSparks = (W, H) => {
      const S   = Math.min(W, H);
      const sc  = S / 900;
      // ring radii in "base" units (designed for 900px viewport)
      const rings = [
        { r: 128 * sc, speed:  0.009, color: "#ff6600", count: 4 },
        { r: 178 * sc, speed: -0.007, color: "#ffd700", count: 5 },
        { r: 228 * sc, speed:  0.006, color: "#00ff41", count: 4 },
        { r: 278 * sc, speed: -0.005, color: "#ff8533", count: 3 },
      ];

      sparksRef.current = [];
      rings.forEach((ring, ri) => {
        for (let i = 0; i < ring.count; i++) {
          sparksRef.current.push({
            r:     ring.r,
            angle: (Math.PI * 2 * i) / ring.count + Math.random() * 0.5,
            speed: ring.speed * (0.8 + Math.random() * 0.4),
            size:  (2 + Math.random() * 2) * sc,
            color: ring.color,
            trail: [],
            trailMax: 18 + ri * 6,
          });
        }
      });
    };

    resize();
    window.addEventListener("resize", resize);

    const ctx = canvas.getContext("2d");

    const draw = () => {
      const W  = canvas.width;
      const H  = canvas.height;
      const cx = W / 2;
      const cy = H / 2;
      const t  = tRef.current;
      const S  = Math.min(W, H);
      const sc = S / 900;           // uniform scale factor

      ctx.clearRect(0, 0, W, H);

      /* ── 1. ATMOSPHERIC RADIAL GLOW ── */
      const atmR  = 500 * sc;
      const atmGr = ctx.createRadialGradient(cx, cy, 0, cx, cy, atmR);
      atmGr.addColorStop(0,   "rgba(255,102,0,0.045)");
      atmGr.addColorStop(0.35,"rgba(255,215,0,0.03)");
      atmGr.addColorStop(0.65,"rgba(0,255,65,0.02)");
      atmGr.addColorStop(1,   "rgba(0,0,0,0)");
      ctx.fillStyle = atmGr;
      ctx.beginPath();
      ctx.arc(cx, cy, atmR, 0, Math.PI * 2);
      ctx.fill();

      /* ── 2. OUTER SLOW RINGS (decoration) ── */
      [
        { r: 400*sc, speed:  0.03, dash: [4,22],  color:"rgba(255,102,0,0.10)" },
        { r: 355*sc, speed: -0.04, dash: [2,14],  color:"rgba(255,215,0,0.08)" },
        { r: 320*sc, speed:  0.035,dash: [8,18],  color:"rgba(0,255,65,0.06)"  },
      ].forEach(ring => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * ring.speed);
        ctx.beginPath();
        ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth   = 0.8;
        ctx.setLineDash(ring.dash);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      });

      /* ── 3. MAIN AMULET RINGS with tick marks ── */
      const mainRings = [
        { r:275*sc, speed: 0.12,  dash:[7,11], color:"rgba(255,102,0,0.32)",  w:1.5, ticks:24 },
        { r:235*sc, speed:-0.16,  dash:[4, 7], color:"rgba(255,215,0,0.28)",  w:1.5, ticks:18 },
        { r:195*sc, speed: 0.20,  dash:[9, 9], color:"rgba(0,255,65,0.26)",   w:1.2, ticks:16 },
        { r:158*sc, speed:-0.14,  dash:[3,10], color:"rgba(255,133,51,0.22)", w:1,   ticks:12 },
        { r:122*sc, speed: 0.26,  dash:[5, 8], color:"rgba(255,215,0,0.28)", w:1,   ticks:12 },
      ];

      mainRings.forEach((ring, ri) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * ring.speed);

        /* ring stroke */
        ctx.beginPath();
        ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth   = ring.w;
        ctx.setLineDash(ring.dash);
        ctx.shadowBlur  = 6;
        ctx.shadowColor = ring.color;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.shadowBlur = 0;

        /* tick marks */
        for (let i = 0; i < ring.ticks; i++) {
          const a      = (Math.PI * 2 * i) / ring.ticks;
          const major  = i % (ring.ticks / 4) === 0;
          const minor  = i % (ring.ticks / 8) === 0;
          const inner  = ring.r - (major ? 10*sc : minor ? 6*sc : 3*sc);
          const outer  = ring.r + (major ? 10*sc : minor ? 6*sc : 3*sc);
          const alpha  = major ? 0.7 : minor ? 0.4 : 0.2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a)*inner, Math.sin(a)*inner);
          ctx.lineTo(Math.cos(a)*outer, Math.sin(a)*outer);
          ctx.strokeStyle = ring.color.replace(/[\d.]+\)$/, `${alpha})`);
          ctx.lineWidth   = major ? 1.5 : 0.5;
          ctx.stroke();
        }

        /* angular bracket decorations (4 per ring) */
        if (ri <= 2) {
          for (let i = 0; i < 4; i++) {
            const a  = (Math.PI * 2 * i) / 4;
            const bw = 14 * sc;
            const bx = Math.cos(a) * ring.r;
            const by = Math.sin(a) * ring.r;
            ctx.save();
            ctx.translate(bx, by);
            ctx.rotate(a);
            ctx.strokeStyle = ring.color.replace(/[\d.]+\)$/, "0.55)");
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-bw, -bw * 0.4);
            ctx.lineTo(-bw,  bw * 0.4);
            ctx.moveTo(-bw, -bw * 0.4);
            ctx.lineTo( bw * 0.2, -bw * 0.4);
            ctx.stroke();
            ctx.restore();
          }
        }

        ctx.restore();
      });

      /* ── 4. SLING-RING ORBITAL SPARKS (with trails) ── */
      sparksRef.current.forEach(spark => {
        spark.angle += spark.speed;
        const sx = cx + Math.cos(spark.angle) * spark.r;
        const sy = cy + Math.sin(spark.angle) * spark.r;

        spark.trail.unshift({ x: sx, y: sy });
        if (spark.trail.length > spark.trailMax) spark.trail.pop();

        /* trail */
        spark.trail.forEach((pt, ti) => {
          const frac = 1 - ti / spark.trail.length;
          ctx.save();
          ctx.globalAlpha = frac * 0.75;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, spark.size * frac, 0, Math.PI * 2);
          ctx.fillStyle   = spark.color;
          ctx.shadowBlur  = 8 * frac;
          ctx.shadowColor = spark.color;
          ctx.fill();
          ctx.restore();
        });

        /* bright head */
        ctx.save();
        ctx.beginPath();
        ctx.arc(sx, sy, spark.size * 1.6, 0, Math.PI * 2);
        ctx.fillStyle   = "#ffffff";
        ctx.globalAlpha = 0.9;
        ctx.shadowBlur  = 14;
        ctx.shadowColor = spark.color;
        ctx.fill();
        ctx.restore();
      });

      /* ── 5. EYE OF AGAMOTTO  (mandorla / vesica piscis) ── */
      const ew = 270 * sc;
      const eh = 108 * sc;
      const pulse = Math.sin(t * 1.8) * 0.25 + 0.75;   // 0.5 – 1.0

      /* inner gradient fill */
      const eyeGr = ctx.createRadialGradient(cx, cy, 0, cx, cy, ew * 0.55);
      eyeGr.addColorStop(0,   `rgba(255,215,0,${0.10 * pulse})`);
      eyeGr.addColorStop(0.4, `rgba(255,102,0,${0.06 * pulse})`);
      eyeGr.addColorStop(1,   "rgba(255,102,0,0)");

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx - ew / 2, cy);
      ctx.bezierCurveTo(cx - ew*0.25, cy - eh, cx + ew*0.25, cy - eh, cx + ew/2, cy);
      ctx.bezierCurveTo(cx + ew*0.25, cy + eh, cx - ew*0.25, cy + eh, cx - ew/2, cy);
      ctx.closePath();
      ctx.fillStyle = eyeGr;
      ctx.fill();

      /* glowing outline */
      ctx.strokeStyle = `rgba(255,215,0,${0.55 * pulse})`;
      ctx.lineWidth   = 2;
      ctx.shadowBlur  = 22 * pulse;
      ctx.shadowColor = "#ffd700";
      ctx.stroke();
      ctx.shadowBlur  = 0;
      ctx.restore();

      /* second inner eye-outline (slightly smaller, green) */
      const ew2 = ew * 0.72, eh2 = eh * 0.72;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx - ew2/2, cy);
      ctx.bezierCurveTo(cx - ew2*0.25, cy - eh2, cx + ew2*0.25, cy - eh2, cx + ew2/2, cy);
      ctx.bezierCurveTo(cx + ew2*0.25, cy + eh2, cx - ew2*0.25, cy + eh2, cx - ew2/2, cy);
      ctx.closePath();
      ctx.strokeStyle = `rgba(0,255,65,${0.22 * pulse})`;
      ctx.lineWidth   = 1;
      ctx.setLineDash([4, 8]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      /* tip jewels at left & right points */
      [-1, 1].forEach(dir => {
        const jx = cx + dir * ew / 2;
        const jy = cy;
        const jgr = ctx.createRadialGradient(jx, jy, 0, jx, jy, 10 * sc);
        jgr.addColorStop(0,   "rgba(255,255,255,0.95)");
        jgr.addColorStop(0.3, "rgba(255,215,0,0.9)");
        jgr.addColorStop(1,   "rgba(255,215,0,0)");
        ctx.beginPath();
        ctx.arc(jx, jy, 10 * sc, 0, Math.PI * 2);
        ctx.fillStyle   = jgr;
        ctx.shadowBlur  = 18;
        ctx.shadowColor = "#ffd700";
        ctx.fill();
        ctx.shadowBlur  = 0;
      });

      /* ── 6. INNER FAST RINGS (inside the eye) ── */
      [
        { r: 82*sc, speed:  0.45, dash:[3,5], color:"rgba(255,102,0,0.45)" },
        { r: 56*sc, speed: -0.55, dash:[5,9], color:"rgba(0,255,65,0.40)"  },
        { r: 30*sc, speed:  0.70, dash:[2,4], color:"rgba(255,215,0,0.45)" },
      ].forEach(ring => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * ring.speed);
        ctx.beginPath();
        ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth   = 1;
        ctx.setLineDash(ring.dash);
        ctx.shadowBlur  = 7;
        ctx.shadowColor = ring.color;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.shadowBlur  = 0;
        ctx.restore();
      });

      /* ── 7. RADIAL ENERGY SPOKES (8) ── */
      for (let i = 0; i < 8; i++) {
        const a      = (Math.PI * 2 * i) / 8 + t * 0.04;
        const spokePulse = (Math.sin(t * 2.5 + i * 0.9) + 1) / 2;
        const innerR = 35 * sc;
        const outerR = 285 * sc;

        const sg = ctx.createLinearGradient(
          cx + Math.cos(a) * innerR, cy + Math.sin(a) * innerR,
          cx + Math.cos(a) * outerR, cy + Math.sin(a) * outerR,
        );
        sg.addColorStop(0,   `rgba(255,215,0,${spokePulse * 0.32})`);
        sg.addColorStop(0.5, `rgba(255,102,0,${spokePulse * 0.14})`);
        sg.addColorStop(1,   "rgba(255,102,0,0)");

        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * innerR, cy + Math.sin(a) * innerR);
        ctx.lineTo(cx + Math.cos(a) * outerR, cy + Math.sin(a) * outerR);
        ctx.strokeStyle = sg;
        ctx.lineWidth   = 0.8;
        ctx.stroke();
      }

      /* ── 8. RUNE CHARACTERS on outer ring ── */
      const RUNES = ["ᚠ","ᚢ","ᚦ","ᚨ","ᚱ","ᚲ","ᚷ","ᚹ"];
      ctx.font = `${Math.round(13 * sc)}px 'Orbitron', monospace`;
      RUNES.forEach((rune, i) => {
        const a     = (Math.PI * 2 * i) / 8 + t * 0.08;
        const rr    = 312 * sc;
        const rx    = cx + Math.cos(a) * rr;
        const ry    = cy + Math.sin(a) * rr;
        const alpha = ((Math.sin(t * 1.5 + i * 0.9) + 1) / 2) * 0.45;

        ctx.save();
        ctx.translate(rx, ry);
        ctx.rotate(a + Math.PI / 2);
        ctx.textAlign    = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle    = `rgba(255,215,0,${alpha})`;
        ctx.shadowBlur   = 8;
        ctx.shadowColor  = "#ffd700";
        ctx.fillText(rune, 0, 0);
        ctx.shadowBlur   = 0;
        ctx.restore();
      });

      /* ── 9. PULSING CENTRAL CORE ── */
      const coreR   = (14 + Math.sin(t * 2.8) * 4) * sc;
      const coreGlo = coreR * 4;

      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreGlo);
      cg.addColorStop(0,   "rgba(255,255,255,0.9)");
      cg.addColorStop(0.15,"rgba(255,215,0,0.8)");
      cg.addColorStop(0.4, "rgba(255,102,0,0.35)");
      cg.addColorStop(0.7, "rgba(0,255,65,0.10)");
      cg.addColorStop(1,   "rgba(0,0,0,0)");

      ctx.beginPath();
      ctx.arc(cx, cy, coreGlo, 0, Math.PI * 2);
      ctx.fillStyle = cg;
      ctx.fill();

      /* hard bright dot */
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 0.35, 0, Math.PI * 2);
      ctx.fillStyle   = "rgba(255,255,255,0.95)";
      ctx.shadowBlur  = 20;
      ctx.shadowColor = "#ffd700";
      ctx.fill();
      ctx.shadowBlur  = 0;

      /* ── 10. CORNER GEOMETRY (4 × triangular arcs at 45°) ── */
      [45, 135, 225, 315].forEach(deg => {
        const rad = (deg * Math.PI) / 180;
        const d   = 220 * sc;
        const gx  = cx + Math.cos(rad) * d;
        const gy  = cy + Math.sin(rad) * d;
        const spinPulse = (Math.sin(t * 1.2 + deg) + 1) / 2;

        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(t * (deg % 90 === 45 ? 0.3 : -0.3));

        /* small diamond */
        const ds = 8 * sc;
        ctx.beginPath();
        ctx.moveTo(0, -ds); ctx.lineTo(ds, 0);
        ctx.lineTo(0,  ds); ctx.lineTo(-ds, 0);
        ctx.closePath();
        ctx.strokeStyle = `rgba(255,215,0,${0.3 * spinPulse})`;
        ctx.lineWidth   = 0.8;
        ctx.stroke();

        /* outer mini-circle */
        ctx.beginPath();
        ctx.arc(0, 0, ds * 2.2, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,102,0,${0.2 * spinPulse})`;
        ctx.lineWidth   = 0.5;
        ctx.setLineDash([2, 5]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.restore();
      });

      tRef.current += 0.016;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 2, opacity, transition: "opacity 0.9s ease" }}
      aria-hidden="true"
    />
  );
};

export default MysticAmulet;
