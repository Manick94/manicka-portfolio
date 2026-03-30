import React, { useRef, useMemo, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ParticleField = ({ count = 3000, enableTrails = true }) => {
  const points = useRef();
  const trailsRef = useRef();
  const mouseRef = useRef(new THREE.Vector2(0, 0));
  const [hovered, setHovered] = useState(false);

  // Loki color palette - flamy orange, green, and gold
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const velocities = new Float32Array(count * 3);

    const colorPalette = [
      new THREE.Color("#ff6600"), // Loki orange
      new THREE.Color("#00ff41"), // Loki green
      new THREE.Color("#ffd700"), // Loki gold
      new THREE.Color("#ff8533"), // Light orange
      new THREE.Color("#33ff66"), // Light green
    ];

    for (let i = 0; i < count; i++) {
      // Position - spread across space
      positions[i * 3] = (Math.random() - 0.5) * 25;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 25;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 25;

      // Color - randomly pick from Loki palette
      const color =
        colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      // Size - varied particle sizes
      sizes[i] = Math.random() * 2.5 + 0.5;

      // Velocity for animation
      velocities[i * 3] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }

    return { positions, colors, sizes, velocities };
  }, [count]);

  // Trail particles
  const trailParticles = useMemo(() => {
    const trailCount = 500;
    const positions = new Float32Array(trailCount * 3);
    const colors = new Float32Array(trailCount * 3);
    const sizes = new Float32Array(trailCount);
    const lifetimes = new Float32Array(trailCount);

    for (let i = 0; i < trailCount; i++) {
      positions[i * 3] = 0;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = 0;
      colors[i * 3] = 1;
      colors[i * 3 + 1] = 0.4;
      colors[i * 3 + 2] = 0;
      sizes[i] = 3;
      lifetimes[i] = Math.random();
    }

    return { positions, colors, sizes, lifetimes, count: trailCount };
  }, []);

  let trailIndex = 0;

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (points.current) {
      // Rotate entire particle field
      points.current.rotation.y = time * 0.02;
      points.current.rotation.x = time * 0.01;

      const positions = points.current.geometry.attributes.position.array;
      const sizes = points.current.geometry.attributes.size.array;

      // Wave motion for particles
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;

        // Add subtle wave motion
        positions[i3 + 1] += Math.sin(time + positions[i3]) * 0.003;
        positions[i3] += Math.cos(time * 0.5 + positions[i3 + 2]) * 0.002;

        // Mouse interaction - particles flee from cursor
        if (enableTrails) {
          const dx = positions[i3] - mouseRef.current.x * 10;
          const dy = positions[i3 + 1] - mouseRef.current.y * 10;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 3) {
            const force = (3 - dist) * 0.05;
            positions[i3] += dx * force;
            positions[i3 + 1] += dy * force;
          }
        }

        // Pulsing size effect
        sizes[i] = 1 + Math.sin(time * 2 + i) * 0.5;
      }

      points.current.geometry.attributes.position.needsUpdate = true;
      points.current.geometry.attributes.size.needsUpdate = true;
    }

    // Update trail particles
    if (trailsRef.current && enableTrails) {
      const trailPositions =
        trailsRef.current.geometry.attributes.position.array;
      const trailSizes = trailsRef.current.geometry.attributes.size.array;
      const trailLifetimes =
        trailsRef.current.geometry.attributes.lifetime.array;

      for (let i = 0; i < trailParticles.count; i++) {
        const i3 = i * 3;

        // Move trails upward
        trailPositions[i3 + 1] += 0.02;

        // Decay lifetime
        trailLifetimes[i] -= 0.005;

        // Reset dead trails
        if (trailLifetimes[i] <= 0) {
          trailLifetimes[i] = 1;
          trailPositions[i3] = (Math.random() - 0.5) * 20;
          trailPositions[i3 + 1] = -10;
          trailPositions[i3 + 2] = (Math.random() - 0.5) * 10;
          trailSizes[i] = Math.random() * 2 + 1;
        }

        // Shrink as they age
        trailSizes[i] *= 0.99;
      }

      trailsRef.current.geometry.attributes.position.needsUpdate = true;
      trailsRef.current.geometry.attributes.size.needsUpdate = true;
      trailsRef.current.geometry.attributes.lifetime.needsUpdate = true;
    }
  });

  // Mouse move handler for interaction
  useEffect(() => {
    const handleMouseMove = (event) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <group>
      {/* Main particle field */}
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={particles.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={count}
            array={particles.colors}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={count}
            array={particles.sizes}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          vertexColors
          transparent
          opacity={0.9}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Trail particles */}
      {enableTrails && (
        <points ref={trailsRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={trailParticles.count}
              array={trailParticles.positions}
              itemSize={3}
            />
            <bufferAttribute
              attach="attributes-size"
              count={trailParticles.count}
              array={trailParticles.sizes}
              itemSize={1}
            />
            <bufferAttribute
              attach="attributes-lifetime"
              count={trailParticles.count}
              array={trailParticles.lifetimes}
              itemSize={1}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.15}
            color="#ffd700"
            transparent
            opacity={0.6}
            sizeAttenuation
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>
      )}
    </group>
  );
};

export default ParticleField;
