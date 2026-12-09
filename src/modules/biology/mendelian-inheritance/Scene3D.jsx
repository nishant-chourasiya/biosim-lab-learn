import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { computeModel } from './model';

export default function Scene3D({ params, isPlaying, speed }) {
  const { derived } = computeModel(params);
  const groupRef = useRef();

  const swapFrac = derived.rf / 50; // 0..1

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    if (groupRef.current && isPlaying) {
      groupRef.current.rotation.y += dt * 0.35 * speed;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Paternal Homolog (Cyan) */}
      <mesh position={[-0.45, 0, 0]} rotation={[0, 0, -0.18 * swapFrac]}>
        <capsuleGeometry args={[0.16, 2.3, 12, 20]} />
        <meshPhysicalMaterial color="#06B6D4" roughness={0.25} />
      </mesh>
      {/* Swapped lower tip on Paternal chromatid */}
      <mesh position={[-0.45 - 0.16 * swapFrac, -0.95, 0]} rotation={[0, 0, -0.18 * swapFrac]}>
        <capsuleGeometry args={[0.165, 0.2 + swapFrac * 0.75, 12, 20]} />
        <meshStandardMaterial
          color={swapFrac > 0.06 ? '#F43F5E' : '#06B6D4'}
          emissive={swapFrac > 0.06 ? '#E11D48' : '#0891B2'}
          emissiveIntensity={0.35}
        />
      </mesh>

      {/* Maternal Homolog (Coral) */}
      <mesh position={[0.45, 0, 0]} rotation={[0, 0, 0.18 * swapFrac]}>
        <capsuleGeometry args={[0.16, 2.3, 12, 20]} />
        <meshPhysicalMaterial color="#F43F5E" roughness={0.25} />
      </mesh>
      {/* Swapped lower tip on Maternal chromatid */}
      <mesh position={[0.45 + 0.16 * swapFrac, -0.95, 0]} rotation={[0, 0, 0.18 * swapFrac]}>
        <capsuleGeometry args={[0.165, 0.2 + swapFrac * 0.75, 12, 20]} />
        <meshStandardMaterial
          color={swapFrac > 0.06 ? '#06B6D4' : '#F43F5E'}
          emissive={swapFrac > 0.06 ? '#0891B2' : '#E11D48'}
          emissiveIntensity={0.35}
        />
      </mesh>

      {/* Glowing Chiasma Recombinase Complex at Crossover Point */}
      {swapFrac > 0.03 && (
        <mesh position={[0, -0.4, 0]}>
          <sphereGeometry args={[0.24 + swapFrac * 0.12, 20, 20]} />
          <meshStandardMaterial color="#FACC15" emissive="#EAB308" emissiveIntensity={1.2} />
        </mesh>
      )}
    </group>
  );
}
