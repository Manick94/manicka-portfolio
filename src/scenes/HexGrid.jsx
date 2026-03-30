import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const Hexagon = ({ position, scale = 1, color = "#00ffff", opacity = 0.3 }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
      meshRef.current.scale.setScalar(
        scale * (1 + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.1),
      );
    }
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const vertices = [];
    const center = [0, 0, 0];

    for (let i = 0; i < 6; i++) {
      const angle1 = (Math.PI / 3) * i;
      const angle2 = (Math.PI / 3) * (i + 1);

      vertices.push(...center);
      vertices.push(Math.cos(angle1) * 0.5, Math.sin(angle1) * 0.5, 0);
      vertices.push(Math.cos(angle2) * 0.5, Math.sin(angle2) * 0.5, 0);
    }

    geo.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    return geo;
  }, []);

  return (
    <line ref={meshRef} geometry={geometry} position={position}>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </line>
  );
};

const HexGrid = () => {
  const groupRef = useRef();

  const hexagons = useMemo(() => {
    const hexes = [];
    const gridSize = 8;

    for (let x = -gridSize; x <= gridSize; x++) {
      for (let y = -gridSize; y <= gridSize; y++) {
        const posX = x * 1.75;
        const posY = y * 1.5 + (x % 2) * 0.75;
        const posZ = -10 + Math.random() * 5;

        const color =
          Math.random() > 0.7
            ? "#ff00ff"
            : Math.random() > 0.5
              ? "#00ffff"
              : "#00ff80";
        const scale = 0.5 + Math.random() * 0.5;
        const opacity = 0.1 + Math.random() * 0.2;

        hexes.push({ position: [posX, posY, posZ], scale, color, opacity });
      }
    }
    return hexes;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -5]}>
      {hexagons.map((hex, i) => (
        <Hexagon
          key={i}
          position={hex.position}
          scale={hex.scale}
          color={hex.color}
          opacity={hex.opacity}
        />
      ))}
    </group>
  );
};

export default HexGrid;
