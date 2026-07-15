import { useEffect, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, Float, Stars, Line, Html } from "@react-three/drei";
import * as THREE from "three";

const NodeNetwork = () => {
  const nodesCount = 20;
  const nodes = useRef([]);
  const linesRef = useRef();

  // Create random nodes
  const nodePositions = useMemo(() => {
    const pos = [];
    for (let i = 0; i < nodesCount; i++) {
      pos.push(new THREE.Vector3(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 5
      ));
    }
    return pos;
  }, []);

  // Create connections
  const connections = useMemo(() => {
    const lines = [];
    for (let i = 0; i < nodesCount; i++) {
      for (let j = i + 1; j < nodesCount; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 5) {
          lines.push([nodePositions[i], nodePositions[j]]);
        }
      }
    }
    return lines;
  }, [nodePositions]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (nodes.current) {
      nodes.current.forEach((node, i) => {
        if (node) {
          node.position.y += Math.sin(t + i) * 0.002;
          node.position.x += Math.cos(t + i) * 0.002;
        }
      });
    }
    if (linesRef.current) {
      linesRef.current.rotation.y = t * 0.05;
    }
  });

  return (
    <group ref={linesRef}>
      {connections.map((c, i) => (
        <Line
          key={i}
          points={c}
          color="#D4A43A"
          lineWidth={0.5}
          transparent
          opacity={0.15}
        />
      ))}
      
      {nodePositions.map((pos, i) => (
        <Float key={i} speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <mesh position={pos} ref={(el) => (nodes.current[i] = el)}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial color={i % 3 === 0 ? "#D4A43A" : "#ffffff"} />
            {i % 4 === 0 && (
              <Html distanceFactor={15}>
                <div className="w-2 h-2 rounded-full bg-brass animate-ping opacity-50" />
              </Html>
            )}
          </mesh>
        </Float>
      ))}
    </group>
  );
};

export default function ThreeHero() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <ambientLight intensity={0.2} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#D4A43A" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#4A65A8" />
        
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        <NodeNetwork />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/80 to-ink pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,16,32,0.8)_100%)] pointer-events-none" />
    </div>
  );
}
