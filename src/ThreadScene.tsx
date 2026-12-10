import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const THREAD_COLORS = ["#1f9d55", "#0b6b3a", "#d9c58a", "#e8efe6", "#2fbf71"];

function Thread({ index, total }: { index: number; total: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const phase = (index / total) * Math.PI * 2;
    for (let i = 0; i <= 220; i++) {
      const t = i / 220;
      const x = (t - 0.5) * 14;
      const y = Math.sin(t * Math.PI * 4 + phase) * 1.1;
      const z = Math.cos(t * Math.PI * 4 + phase) * 1.1;
      pts.push(new THREE.Vector3(x, y, z));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 0.075, 12, false);
  }, [index, total]);
  useFrame((s) => {
    if (ref.current) ref.current.rotation.x = s.clock.elapsedTime * 0.35 + index * 0.02;
  });
  return (
    <mesh ref={ref} geometry={geometry}>
      <meshStandardMaterial
        color={THREAD_COLORS[index % THREAD_COLORS.length] ?? "#1f9d55"}
        roughness={0.35}
        metalness={index % 3 === 2 ? 0.8 : 0.15}
      />
    </mesh>
  );
}

function Label({ position, rotation, color }: { position: [number, number, number]; rotation: [number, number, number]; color: string }) {
  return (
    <Float speed={1.6} rotationIntensity={1.2} floatIntensity={1.4}>
      <group position={position} rotation={rotation}>
        <RoundedBox args={[1.6, 0.7, 0.05]} radius={0.04} smoothness={4}>
          <meshStandardMaterial color={color} roughness={0.6} />
        </RoundedBox>
        {[-0.2, 0, 0.2].map((y) => (
          <mesh key={y} position={[0, y, 0.03]}>
            <boxGeometry args={[1.2, 0.05, 0.01]} />
            <meshStandardMaterial color="#d9c58a" metalness={0.9} roughness={0.25} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function Rig({ progress }: { progress: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  useFrame((s, dt) => {
    const g = group.current;
    if (!g) return;
    const p = progress.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.5 + s.pointer.x * 0.35 + p * 1.6, 3, dt);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, 0.25 + s.pointer.y * 0.15, 3, dt);
    s.camera.position.z = THREE.MathUtils.damp(s.camera.position.z, 9 - p * 4, 3, dt);
  });
  const total = 7;
  return (
    <group ref={group}>
      {Array.from({ length: total }, (_, i) => (
        <Thread key={i} index={i} total={total} />
      ))}
      <Label position={[-3.6, 2, 1]} rotation={[0.2, 0.5, -0.2]} color="#0b6b3a" />
      <Label position={[3.4, -1.9, 1.5]} rotation={[-0.3, -0.4, 0.25]} color="#f3efe2" />
      <Label position={[1.4, 2.4, -1.5]} rotation={[0.1, -0.2, 0.15]} color="#14301f" />
    </group>
  );
}

export default function ThreadScene({ progress }: { progress: React.MutableRefObject<number> }) {
  return (
    <Canvas camera={{ position: [0, 0, 9], fov: 45 }} dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 6, 5]} intensity={1.6} />
      <pointLight position={[-6, -3, 4]} intensity={30} color="#2fbf71" />
      <Rig progress={progress} />
      <Sparkles count={70} scale={[14, 7, 6]} size={2.2} speed={0.35} color="#d9c58a" />
      <hemisphereLight args={["#e8efe6", "#0b2a18", 0.8]} />
    </Canvas>
  );
}
