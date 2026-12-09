import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function RotatingDomains({ count, bondPairs, lonePairs, speed, isPlaying }) {
  const group = useRef();
  useFrame((_, delta) => {
    if (group.current && isPlaying) group.current.rotation.y += delta * speed * 0.18;
  });
  return (
    <group ref={group}>
      {Array.from({ length: count }, (_, index) => {
        const angle = (index / count) * Math.PI * 2;
        const x = Math.cos(angle) * 1.55;
        const z = Math.sin(angle) * 1.55;
        const isBond = index < bondPairs;
        return (
          <group key={index} position={[x, (index % 2 ? 0.48 : -0.48), z]}>
            <mesh>
              <sphereGeometry args={[0.24, 20, 20]} />
              <meshStandardMaterial color={isBond ? '#22d3ee' : '#fbbf24'} emissive={isBond ? '#0891b2' : '#d97706'} emissiveIntensity={0.28} />
            </mesh>
            <mesh position={[-x * 0.45, -((index % 2 ? 0.48 : -0.48) * 0.45), -z * 0.45]}>
              <cylinderGeometry args={[0.045, 0.045, 0.65, 10]} />
              <meshStandardMaterial color="#94a3b8" />
            </mesh>
          </group>
        );
      })}
      <mesh>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[0.7, 0.018, 8, 48]} />
        <meshStandardMaterial color={lonePairs ? '#fbbf24' : '#22d3ee'} />
      </mesh>
    </group>
  );
}

function MovingSolute({ index, speed, isPlaying }) {
  const particle = useRef();
  const offset = index * 0.51;
  useFrame((_, delta) => {
    if (!particle.current || !isPlaying) return;
    particle.current.position.y = -1 + ((particle.current.position.y + 1 + delta * speed * 0.3) % 2);
    particle.current.position.x = Math.sin(offset + particle.current.position.y * 2) * 0.85;
  });
  return (
    <mesh ref={particle} position={[Math.sin(offset) * 0.7, -1 + (index % 5) * 0.42, 0]}>
      <sphereGeometry args={[0.1, 14, 14]} />
      <meshStandardMaterial color={index % 2 ? '#34d399' : '#fbbf24'} emissive={index % 2 ? '#059669' : '#d97706'} emissiveIntensity={0.35} />
    </mesh>
  );
}

export default function ChemistryTopicScene3D({ moduleId, params = {}, isPlaying = true, speed = 1 }) {
  const isVsepr = moduleId === 'vsepr-hybridization';
  const bondPairs = Math.round(Number(params.bondPairs ?? 4));
  const lonePairs = Math.round(Number(params.lonePairs ?? 0));
  const count = Math.max(2, Math.min(9, bondPairs + lonePairs));
  const concentration = Number(params.molality ?? 0.5);
  const particleCount = Math.max(4, Math.min(18, Math.round(concentration * 9)));

  return (
    <group>
      <ambientLight intensity={0.65} />
      <pointLight position={[3, 4, 4]} intensity={1.5} color="#67e8f9" />
      {isVsepr ? (
        <RotatingDomains count={count} bondPairs={bondPairs} lonePairs={lonePairs} speed={speed} isPlaying={isPlaying} />
      ) : (
        <group>
          <mesh position={[0, 0, -0.9]}>
            <boxGeometry args={[2.8, 2.8, 0.08]} />
            <meshStandardMaterial color="#0891b2" transparent opacity={0.16} />
          </mesh>
          <mesh position={[1.05, 0, 0]}>
            <boxGeometry args={[0.045, 2.25, 1.5]} />
            <meshStandardMaterial color="#c084fc" transparent opacity={0.65} />
          </mesh>
          {Array.from({ length: particleCount }, (_, index) => (
            <MovingSolute key={index} index={index} speed={speed} isPlaying={isPlaying} />
          ))}
          <mesh position={[-0.2, 0, 0]}>
            <sphereGeometry args={[0.16, 20, 20]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        </group>
      )}
    </group>
  );
}
