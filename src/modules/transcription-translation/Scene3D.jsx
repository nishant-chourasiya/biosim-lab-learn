import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { computeModel } from './model';

export default function Scene3D({ params, isPlaying, speed, resetTick }) {
  const { derived } = computeModel(params);
  const posRef = useRef(0);
  const riboRef = useRef();
  const beadRefs = useRef([]);

  useEffect(() => {
    posRef.current = 0;
  }, [resetTick]);

  const beads = useMemo(() => Array.from({ length: 9 }, (_, i) => i), []);

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    if (isPlaying) {
      posRef.current = (posRef.current + dt * (derived.aaRate / 20) * 0.25 * speed) % 1;
    }

    const maxFrac = derived.isTruncated ? 4 / 9 : 1;
    const progress = Math.min(maxFrac, posRef.current);
    const rx = -2.2 + progress * 4.4;

    if (riboRef.current) {
      riboRef.current.position.x = rx;
    }

    const activeBeads = Math.max(1, Math.min(derived.maxAa, Math.ceil(progress * 9)));
    beads.forEach((idx) => {
      const mesh = beadRefs.current[idx];
      if (!mesh) return;
      mesh.visible = idx < activeBeads;
      if (mesh.visible) {
        mesh.position.set(
          rx - (activeBeads - 1 - idx) * 0.28,
          0.95 + Math.sin(idx * 0.9) * 0.18,
          Math.cos(idx * 0.9) * 0.18
        );
      }
    });
  });

  return (
    <group>
      {/* mRNA Strand */}
      <mesh position={[0, -0.35, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.09, 0.09, 5.2, 18]} />
        <meshStandardMaterial color="#F59E0B" emissive="#B45309" emissiveIntensity={0.35} />
      </mesh>

      {/* Moving Ribosome Complex (30S + 50S subunits) */}
      <group ref={riboRef} position={[-2.2, -0.2, 0]}>
        <mesh position={[0, -0.3, 0]}>
          <sphereGeometry args={[0.42, 20, 20]} />
          <meshPhysicalMaterial color="#059669" roughness={0.3} transparent opacity={0.82} />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <sphereGeometry args={[0.56, 24, 24]} />
          <meshPhysicalMaterial
            color={derived.isTruncated ? '#F43F5E' : '#10B981'}
            roughness={0.28}
            transparent
            opacity={0.86}
          />
        </mesh>
      </group>

      {/* Emerging Polypeptide Bead Chain */}
      {beads.map((idx) => (
        <mesh key={`aa-${idx}`} ref={(el) => (beadRefs.current[idx] = el)}>
          <sphereGeometry args={[0.13, 14, 14]} />
          <meshStandardMaterial
            color={idx === 0 ? '#FACC15' : '#22D3EE'}
            emissive={idx === 0 ? '#CA8A04' : '#0891B2'}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}
