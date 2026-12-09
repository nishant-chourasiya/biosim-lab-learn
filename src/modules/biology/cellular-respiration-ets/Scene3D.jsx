import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { computeModel } from './model';

export default function Scene3D({ params = {}, isPlaying = true, speed = 1 }) {
  const glycolysisRef = useRef([]);
  const electronRefs = useRef([]);
  const atpRefs = useRef([]);
  const krebsRef = useRef();
  const { derived } = computeModel(params);
  const glycolysisParticles = useMemo(() => Array.from({ length: 8 }, (_, index) => ({ offset: index / 8 })), []);
  const electrons = useMemo(() => Array.from({ length: 8 }, (_, index) => ({ offset: index / 8 })), []);
  const atpParticles = useMemo(() => Array.from({ length: 7 }, (_, index) => ({ offset: index / 7 })), []);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    const rate = isPlaying ? speed : 0;
    if (krebsRef.current && isPlaying) krebsRef.current.rotation.z += delta * speed * 0.22;
    glycolysisParticles.forEach((particle, index) => {
      const mesh = glycolysisRef.current[index];
      if (!mesh) return;
      const progress = (time * 0.16 * rate + particle.offset) % 1;
      mesh.position.set(-2.2 + progress * 1.1, -0.5 + Math.sin(progress * Math.PI * 2) * 0.16, 0.45);
      mesh.visible = derived.glucoseSupply > 0;
    });
    electrons.forEach((particle, index) => {
      const mesh = electronRefs.current[index];
      if (!mesh) return;
      const progress = (time * 0.2 * rate + particle.offset) % 1;
      mesh.position.set(-0.2 + progress * 2.5, 0.2 + Math.sin(progress * Math.PI * 4) * 0.14, 0.45);
      mesh.visible = derived.electronTransport > 2;
    });
    atpParticles.forEach((particle, index) => {
      const mesh = atpRefs.current[index];
      if (!mesh) return;
      const progress = (time * 0.12 * rate + particle.offset) % 1;
      mesh.position.set(1.7 + progress * 0.7, -0.8 + progress * 1.5, 0.6);
      mesh.visible = index < Math.round(derived.aerobicFlux / 15);
    });
  });

  return (
    <group>
      <ambientLight intensity={0.65} />
      <pointLight position={[3, 4, 5]} intensity={1.4} color="#6ee7b7" />
      <mesh position={[0.5, 0, -0.2]} scale={[2.3, 1.25, 0.85]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshPhysicalMaterial color="#059669" transparent opacity={0.13} roughness={0.35} />
      </mesh>
      <mesh position={[0.5, 0, 0]}>
        <torusGeometry args={[1.8, 0.055, 12, 72]} />
        <meshStandardMaterial color="#34d399" transparent opacity={0.65} />
      </mesh>
      <mesh position={[-2.15, -0.5, 0]}>
        <boxGeometry args={[0.8, 0.68, 0.48]} />
        <meshStandardMaterial color="#f59e0b" emissive="#b45309" emissiveIntensity={0.28} />
      </mesh>
      <mesh ref={krebsRef} position={[-0.45, -0.15, 0.2]}>
        <torusGeometry args={[0.72, 0.12, 14, 48]} />
        <meshStandardMaterial color="#22d3ee" emissive="#0e7490" emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[1.05, 0.2, 0.35]}>
        <boxGeometry args={[2.1, 0.14, 0.5]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#6d28d9" emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[2.15, -0.18, 0.4]}>
        <cylinderGeometry args={[0.12, 0.12, 0.72, 16]} />
        <meshStandardMaterial color="#34d399" emissive="#059669" emissiveIntensity={0.5} />
      </mesh>
      {glycolysisParticles.map((particle, index) => (
        <mesh key={`glucose-${index}`} ref={(mesh) => { glycolysisRef.current[index] = mesh; }}>
          <sphereGeometry args={[0.075, 12, 12]} />
          <meshStandardMaterial color="#fbbf24" emissive="#d97706" emissiveIntensity={0.7} />
        </mesh>
      ))}
      {electrons.map((particle, index) => (
        <mesh key={`electron-${index}`} ref={(mesh) => { electronRefs.current[index] = mesh; }}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={1} />
        </mesh>
      ))}
      {atpParticles.map((particle, index) => (
        <mesh key={`atp-${index}`} ref={(mesh) => { atpRefs.current[index] = mesh; }}>
          <dodecahedronGeometry args={[0.09, 0]} />
          <meshStandardMaterial color="#6ee7b7" emissive="#10b981" emissiveIntensity={0.8} />
        </mesh>
      ))}
    </group>
  );
}
