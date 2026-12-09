import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const PARTICLE_COUNT = 32;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function ChemistryScene3D({
  params,
  isPlaying,
  speed,
  kind,
  computeModel,
}) {
  const particleRefs = useRef([]);
  const positions = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, index) => ({
        x: ((index * 17) % 29) / 11 - 1.25,
        y: ((index * 11) % 23) / 10 - 1.05,
        z: ((index * 7) % 19) / 9 - 1,
        phase: index * 1.73,
      })),
    []
  );
  const { derived } = computeModel(params);

  let activeCount = PARTICLE_COUNT;
  if (kind === 'equilibrium') {
    activeCount = Math.round(derived.productFraction * PARTICLE_COUNT);
  } else if (kind === 'kinetics') {
    activeCount = Math.round(
      (derived.reactionRate / (derived.reactionRate + 250)) * PARTICLE_COUNT
    );
  } else {
    activeCount = Math.round(
      clamp(
        derived.degreeIonization * 8 +
          Math.abs(derived.bufferLoad) /
            (Math.max(0.01, derived.concentration * 100) * 5),
        0.08,
        0.98
      ) * PARTICLE_COUNT
    );
  }

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    const thermalSpeed =
      kind === 'kinetics'
        ? Math.sqrt(derived.temperature / 450)
        : 0.75 + Math.abs(derived.shift || 0) * 0.2;
    const movement = isPlaying ? speed * thermalSpeed : 0;
    particleRefs.current.forEach((particle, index) => {
      if (!particle) return;
      const origin = positions[index];
      const phase = time * movement + origin.phase;
      particle.position.set(
        origin.x + Math.sin(phase) * 0.16,
        origin.y + Math.cos(phase * 1.17) * 0.13,
        origin.z + Math.sin(phase * 0.83) * 0.15
      );
      if (kind === 'kinetics' && isPlaying) {
        particle.rotation.x += delta * movement * (index % 2 ? 1 : -1);
        particle.rotation.y += delta * movement;
      }
    });
  });

  const colorForParticle = (index) => {
    if (kind === 'equilibrium') {
      return index < activeCount ? '#34D399' : '#22D3EE';
    }
    if (kind === 'kinetics') {
      return index < activeCount ? '#A7F3D0' : '#38BDF8';
    }
    if (index < activeCount) {
      const acidFraction = clamp(0.5 - derived.bufferLoad / 100, 0.05, 0.95);
      return index / Math.max(activeCount, 1) < acidFraction ? '#F87171' : '#60A5FA';
    }
    return '#FBBF24';
  };

  return (
    <group>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.55, 1.55, 2.6, 40, 1, true]} />
        <meshPhysicalMaterial
          color="#7DD3FC"
          transparent
          opacity={0.12}
          roughness={0.2}
          metalness={0.05}
          side={2}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, -1.3, 0]}>
        <cylinderGeometry args={[1.55, 1.55, 0.08, 40]} />
        <meshStandardMaterial color="#164E63" metalness={0.2} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.3, 0]}>
        <torusGeometry args={[1.55, 0.035, 8, 40]} />
        <meshStandardMaterial color="#67E8F9" emissive="#0891B2" emissiveIntensity={0.35} />
      </mesh>

      {positions.map((position, index) => (
        <mesh
          key={index}
          ref={(element) => {
            particleRefs.current[index] = element;
          }}
          position={[position.x, position.y, position.z]}
          scale={kind === 'ionic' && index >= activeCount ? 1.35 : 1}
        >
          <sphereGeometry args={[kind === 'ionic' && index < activeCount ? 0.09 : 0.12, 14, 14]} />
          <meshStandardMaterial
            color={colorForParticle(index)}
            emissive={colorForParticle(index)}
            emissiveIntensity={kind === 'kinetics' && index < activeCount ? 0.8 : 0.28}
            roughness={0.25}
            metalness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}
