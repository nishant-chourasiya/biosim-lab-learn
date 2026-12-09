import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { computeModel } from './model';

export default function Scene3D({ params, isPlaying, speed }) {
  const { derived } = computeModel(params);
  const groupRef = useRef();
  const helicaseRef = useRef();
  const fragRefs = useRef([]);

  const helixPairs = useMemo(() => Array.from({ length: 10 }, (_, i) => i), []);
  const fragments = useMemo(() => Array.from({ length: 4 }, (_, i) => i), []);

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta);
    const t = state.clock.elapsedTime;
    if (helicaseRef.current && isPlaying) {
      helicaseRef.current.rotation.x += dt * (derived.helicase / 30) * speed;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.18;
    }
    fragments.forEach((idx) => {
      const mesh = fragRefs.current[idx];
      if (!mesh) return;
      const gap = idx < derived.unsealedNicks ? 0.14 : 0.02;
      mesh.position.x = 0.4 + idx * (0.62 + gap);
    });
  });

  return (
    <group ref={groupRef}>
      {/* Unwound Parental Helix (Left) */}
      {helixPairs.map((i) => {
        const x = -2.6 + i * 0.24;
        const twist = i * 0.55;
        return (
          <group key={`bp-${i}`} position={[x, 0, 0]}>
            <mesh position={[0, Math.sin(twist) * 0.45, Math.cos(twist) * 0.45]}>
              <sphereGeometry args={[0.1, 12, 12]} />
              <meshStandardMaterial color="#06B6D4" />
            </mesh>
            <mesh position={[0, -Math.sin(twist) * 0.45, -Math.cos(twist) * 0.45]}>
              <sphereGeometry args={[0.1, 12, 12]} />
              <meshStandardMaterial color="#F43F5E" />
            </mesh>
            <mesh rotation={[twist, 0, 0]}>
              <cylinderGeometry args={[0.025, 0.025, 0.9, 8]} />
              <meshStandardMaterial color="#475569" />
            </mesh>
          </group>
        );
      })}

      {/* Helicase Cone at Replication Fork */}
      <mesh ref={helicaseRef} position={[-0.15, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.55, 0.85, 18]} />
        <meshPhysicalMaterial color="#F59E0B" emissive="#D97706" emissiveIntensity={0.45} transparent opacity={0.85} />
      </mesh>

      {/* Leading Template + Continuous New Strand (Top) */}
      <mesh position={[1.45, 0.85, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 2.9, 16]} />
        <meshStandardMaterial color="#06B6D4" />
      </mesh>
      <mesh position={[1.45 + (derived.ssDnaExposure > 20 ? 0.25 : 0), 0.65, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.09, 0.09, 2.7 - Math.max(0, derived.ssDnaExposure) * 0.015, 16]} />
        <meshStandardMaterial color="#10B981" emissive="#059669" emissiveIntensity={0.4} />
      </mesh>

      {/* Lagging Template (Bottom) */}
      <mesh position={[1.45, -0.85, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 2.9, 16]} />
        <meshStandardMaterial color="#F43F5E" />
      </mesh>

      {/* Discontinuous Okazaki Fragments */}
      {fragments.map((idx) => (
        <mesh
          key={`ok-${idx}`}
          ref={(el) => (fragRefs.current[idx] = el)}
          position={[0.4 + idx * 0.65, -0.65, 0]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <capsuleGeometry args={[0.085, 0.36, 8, 12]} />
          <meshStandardMaterial
            color={idx < derived.unsealedNicks ? '#F59E0B' : '#10B981'}
            emissive={idx < derived.unsealedNicks ? '#D97706' : '#059669'}
            emissiveIntensity={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}
