/**
 * Robot3D – A futuristic floating 3D robot built with Three.js primitives
 * Used as the hero visual (replaces Spline when unavailable)
 */
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function RobotHead() {
  const headRef = useRef();

  useFrame((state) => {
    if (!headRef.current) return;
    // Subtle look-around
    headRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
    headRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
  });

  return (
    <group ref={headRef} position={[0, 0.9, 0]}>
      {/* Head body */}
      <RoundedBox args={[1.2, 1, 1]} radius={0.2} smoothness={4}>
        <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.2} />
      </RoundedBox>

      {/* Visor / eyes strip */}
      <mesh position={[0, 0.05, 0.51]}>
        <boxGeometry args={[0.9, 0.2, 0.02]} />
        <meshStandardMaterial color="#7c5cfc" emissive="#7c5cfc" emissiveIntensity={2} />
      </mesh>

      {/* Left eye */}
      <mesh position={[-0.22, 0.05, 0.52]}>
        <circleGeometry args={[0.06, 16]} />
        <meshStandardMaterial color="#00d4aa" emissive="#00d4aa" emissiveIntensity={3} />
      </mesh>

      {/* Right eye */}
      <mesh position={[0.22, 0.05, 0.52]}>
        <circleGeometry args={[0.06, 16]} />
        <meshStandardMaterial color="#00d4aa" emissive="#00d4aa" emissiveIntensity={3} />
      </mesh>

      {/* Antenna */}
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
        <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.82, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#7c5cfc" emissive="#7c5cfc" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

function RobotBody() {
  return (
    <group position={[0, -0.3, 0]}>
      {/* Torso */}
      <RoundedBox args={[1.4, 1.3, 0.9]} radius={0.15} smoothness={4}>
        <meshStandardMaterial color="#0f1420" metalness={0.9} roughness={0.2} />
      </RoundedBox>

      {/* Chest plate */}
      <mesh position={[0, 0.1, 0.46]}>
        <boxGeometry args={[0.6, 0.6, 0.02]} />
        <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Chest glow circle */}
      <mesh position={[0, 0.1, 0.48]}>
        <circleGeometry args={[0.15, 32]} />
        <meshStandardMaterial color="#00d4aa" emissive="#00d4aa" emissiveIntensity={2} />
      </mesh>

      {/* Left arm */}
      <group position={[-0.9, 0.1, 0]}>
        <RoundedBox args={[0.3, 0.9, 0.3]} radius={0.1} smoothness={4}>
          <meshStandardMaterial color="#161b27" metalness={0.8} roughness={0.3} />
        </RoundedBox>
      </group>

      {/* Right arm */}
      <group position={[0.9, 0.1, 0]}>
        <RoundedBox args={[0.3, 0.9, 0.3]} radius={0.1} smoothness={4}>
          <meshStandardMaterial color="#161b27" metalness={0.8} roughness={0.3} />
        </RoundedBox>
      </group>
    </group>
  );
}

function GlowRing() {
  const ringRef = useRef();

  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = state.clock.elapsedTime * 0.3;
    ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.2;
  });

  return (
    <mesh ref={ringRef} position={[0, 0.2, -0.3]}>
      <torusGeometry args={[1.6, 0.015, 16, 64]} />
      <meshStandardMaterial color="#7c5cfc" emissive="#7c5cfc" emissiveIntensity={1.5} transparent opacity={0.4} />
    </mesh>
  );
}

function FloatingOrbs() {
  return (
    <>
      {[
        { pos: [1.8, 1, -1], color: "#7c5cfc", size: 0.08 },
        { pos: [-1.5, -0.5, -0.5], color: "#00d4aa", size: 0.06 },
        { pos: [1.2, -1, 0.5], color: "#00b4d8", size: 0.05 },
        { pos: [-1.8, 0.8, 0.3], color: "#ec4899", size: 0.04 },
      ].map((orb, i) => (
        <Float key={i} speed={2 + i * 0.5} rotationIntensity={0} floatIntensity={1}>
          <mesh position={orb.pos}>
            <sphereGeometry args={[orb.size, 16, 16]} />
            <meshStandardMaterial color={orb.color} emissive={orb.color} emissiveIntensity={3} />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function Robot3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0.5, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
        style={{ background: "transparent" }}
        onCreated={({ gl }) => {
          // Handle context loss gracefully
          const canvas = gl.domElement;
          canvas.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            console.warn("WebGL context lost — handled gracefully.");
          });
        }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[3, 5, 5]} intensity={0.8} color="#e2e8f0" />
        <pointLight position={[-3, 2, 2]} intensity={0.5} color="#7c5cfc" />
        <pointLight position={[2, -1, 3]} intensity={0.3} color="#00d4aa" />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.8}>
          <group scale={0.85}>
            <RobotHead />
            <RobotBody />
          </group>
        </Float>

        <GlowRing />
        <FloatingOrbs />
      </Canvas>
    </div>
  );
}
