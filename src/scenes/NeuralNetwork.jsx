import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const NeuralNetwork = () => {
  const groupRef = useRef();
  const linesRef = useRef();

  // Create nodes positions
  const nodes = useMemo(() => {
    const layers = [4, 6, 6, 4]; // Nodes per layer
    const spacing = 3;
    const nodePositions = [];
    const connections = [];

    layers.forEach((count, layerIndex) => {
      const x = (layerIndex - layers.length / 2) * spacing;
      for (let i = 0; i < count; i++) {
        const y = (i - count / 2) * 1.2;
        const z = (Math.random() - 0.5) * 2;
        nodePositions.push({ x, y, z, layer: layerIndex });

        // Create connections to next layer
        if (layerIndex < layers.length - 1) {
          const nextCount = layers[layerIndex + 1];
          for (let j = 0; j < nextCount; j++) {
            connections.push({
              from: nodePositions.length - 1,
              to: nodePositions.length + j,
              layer: layerIndex
            });
          }
        }
      }
    });

    return { positions: nodePositions, connections };
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime;
      groupRef.current.rotation.y = Math.sin(time * 0.2) * 0.1;

      // Animate nodes
      groupRef.current.children.forEach((child, i) => {
        if (child.type === 'Mesh') {
          child.scale.setScalar(1 + Math.sin(time * 2 + i) * 0.2);
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -8]} scale={0.6}>
      {/* Nodes */}
      {nodes.positions.map((pos, i) => (
        <mesh key={i} position={[pos.x, pos.y, pos.z]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial
            color={pos.layer % 2 === 0 ? '#00ffff' : '#ff00ff'}
            emissive={pos.layer % 2 === 0 ? '#00ffff' : '#ff00ff'}
            emissiveIntensity={0.5}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* Connections */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodes.connections.length * 2}
            array={new Float32Array(
              nodes.connections.flatMap(conn => {
                const from = nodes.positions[conn.from];
                const to = nodes.positions[conn.to];
                return [from.x, from.y, from.z, to.x, to.y, to.z];
              })
            )}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#444444" transparent opacity={0.3} />
      </lineSegments>
    </group>
  );
};

export default NeuralNetwork;
