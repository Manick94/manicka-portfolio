import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShape = ({ geometry, position, color, speed = 1, scale = 1 }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime;
      meshRef.current.rotation.x = time * 0.2 * speed;
      meshRef.current.rotation.y = time * 0.3 * speed;
    }
  });

  return (
    <Float
      speed={2 * speed}
      rotationIntensity={1}
      floatIntensity={2}
    >
      <mesh ref={meshRef} position={position} scale={scale}>
        {geometry}
        <meshStandardMaterial
          color={color}
          metalness={0.8}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
};

const FloatingObjects = () => {
  return (
    <>
      {/* AI Brain - Icosahedron */}
      <FloatingShape
        geometry={<icosahedronGeometry args={[1, 0]} />}
        position={[-4, 2, -2]}
        color="#00ffff"
        speed={0.8}
        scale={0.8}
      />

      {/* VR Headset - Box */}
      <FloatingShape
        geometry={<boxGeometry args={[1.5, 0.8, 1]} />}
        position={[4, -1, -3]}
        color="#ff00ff"
        speed={0.6}
        scale={0.7}
      />

      {/* Data Sphere */}
      <FloatingShape
        geometry={<sphereGeometry args={[0.7, 32, 32]} />}
        position={[3, 3, -4]}
        color="#bf00ff"
        speed={1.2}
        scale={0.6}
      />

      {/* AR Cube */}
      <FloatingShape
        geometry={<octahedronGeometry args={[0.8]} />}
        position={[-3, -2, -3]}
        color="#00ff80"
        speed={0.9}
        scale={0.7}
      />

      {/* Neural Ring */}
      <FloatingShape
        geometry={<torusGeometry args={[0.6, 0.2, 16, 32]} />}
        position={[0, 4, -5]}
        color="#0080ff"
        speed={1.5}
        scale={0.8}
      />

      {/* Small particles */}
      {[...Array(8)].map((_, i) => (
        <FloatingShape
          key={i}
          geometry={<sphereGeometry args={[0.15, 8, 8]} />}
          position={[
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 5 - 2
          ]}
          color={['#00ffff', '#ff00ff', '#bf00ff'][i % 3]}
          speed={0.5 + Math.random()}
          scale={0.5 + Math.random() * 0.5}
        />
      ))}
    </>
  );
};

export default FloatingObjects;
