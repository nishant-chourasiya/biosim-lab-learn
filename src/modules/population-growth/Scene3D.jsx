import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { computeModel } from './model';

export default function Scene3D({ params, isPlaying, speed, resetTick }) {
  const { derived } = computeModel(params);
  const timeRef = useRef(0);
  const ringRef = useRef();
  const indRefs = useRef([]);

  useEffect(() => {
    timeRef.current = 0;
  }, [resetTick]);

  const individuals = useMemo(
    () =>
      Array.from({ length: 64 }, (_, i) => ({
        angle: (i * 2.39996) % (Math.PI * 2),
        rFrac: Math.sqrt((i + 0.5) / 64),
        phase: i * 0.4,
      })),
    []
  );

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    if (isPlaying) {
      timeRef.current = (timeRef.current + dt * 1.4 * speed) % 20;
    }

    const t = timeRef.current;
    const N0 = Math.max(10, Math.round(derived.K * 0.08));
    const currentN =
      derived.r < 0
        ? N0 * Math.exp(derived.r * t)
        : derived.K / (1 + ((derived.K - N0) / N0) * Math.exp(-derived.r * t));

    const arenaR = 1.15 + (derived.K / 500) * 1.65;
    if (ringRef.current) {
      ringRef.current.scale.setScalar(arenaR);
    }

    // Show fraction of 64 individuals proportional to currentN / 500
    const visibleCount = Math.max(1, Math.min(64, Math.round((currentN / 500) * 64)));
    individuals.forEach((ind, idx) => {
      const mesh = indRefs.current[idx];
      if (!mesh) return;
      mesh.visible = idx < visibleCount;
      if (mesh.visible) {
        const orbitR = ind.rFrac * (arenaR - 0.15);
        const a = ind.angle + t * 0.25 * (1 - 0.5 * (currentN / derived.K));
        mesh.position.set(
          Math.cos(a) * orbitR,
          Math.sin(t * 2 + ind.phase) * 0.12,
          Math.sin(a) * orbitR
        );
      }
    });
  });

  return (
    <group position={[0, -0.25, 0]}>
      {/* Habitat Carrying Capacity Floor */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.25, 0]}>
        <ringGeometry args={[0.94, 1.0, 48]} />
        <meshStandardMaterial color="#F59E0B" emissive="#D97706" emissiveIntensity={0.6} side={2} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.27, 0]}>
        <circleGeometry args={[2.8, 48]} />
        <meshStandardMaterial color="#0F172A" transparent opacity={0.75} />
      </mesh>

      {/* Population Individuals */}
      {individuals.map((_, idx) => (
        <mesh key={`pop-${idx}`} ref={(el) => (indRefs.current[idx] = el)}>
          <capsuleGeometry args={[0.08, 0.12, 8, 12]} />
          <meshStandardMaterial
            color={derived.r < 0 ? '#FB7185' : '#10B981'}
            emissive={derived.r < 0 ? '#E11D48' : '#059669'}
            emissiveIntensity={0.45}
          />
        </mesh>
      ))}
    </group>
  );
}
