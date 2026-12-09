import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function Impulse({ active, speed, resetTick }) {
  const pulse = useRef();
  const progress = useRef(0);
  const previousResetTick = useRef(resetTick);

  useFrame((_, delta) => {
    if (!pulse.current) return;
    if (previousResetTick.current !== resetTick) {
      progress.current = 0;
      previousResetTick.current = resetTick;
    }
    if (active) progress.current = (progress.current + delta * speed * 0.22) % 1;
    pulse.current.position.x = -3.2 + progress.current * 5.3;
    pulse.current.visible = active;
  });

  return (
    <mesh ref={pulse}>
      <sphereGeometry args={[0.18, 20, 20]} />
      <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={2} />
    </mesh>
  );
}

export default function NerveImpulseScene3D({ params = {}, isPlaying = true, speed = 1, resetTick = 0 }) {
  const myelination = Number(params.myelination ?? 75);
  const stimulus = Number(params.stimulus ?? 65);
  const release = Number(params.releaseProbability ?? 70);
  const nodeXs = [-3.2, -2.35, -1.5, -0.65, 0.2, 1.05, 1.9];

  return (
    <group>
      <ambientLight intensity={0.75} />
      <pointLight position={[0, 3, 4]} intensity={1.4} color="#67e8f9" />
      {nodeXs.slice(0, -1).map((x, index) => (
        <mesh key={`axon-${x}`} position={[x + 0.42, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.12, 0.72, 16]} />
          <meshStandardMaterial color="#64748b" />
        </mesh>
      ))}
      {nodeXs.map((x, index) => (
        <group key={`node-${x}`} position={[x, 0, 0]}>
          <mesh>
            <sphereGeometry args={[0.2, 20, 20]} />
            <meshStandardMaterial color={index === nodeXs.length - 1 ? '#a78bfa' : '#22d3ee'} transparent opacity={0.35 + myelination / 160} roughness={0.35} />
          </mesh>
          <mesh scale={0.42}>
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshStandardMaterial color="#cffafe" emissive="#0891b2" emissiveIntensity={0.2} />
          </mesh>
        </group>
      ))}
      <Impulse active={stimulus >= 20 && isPlaying} speed={speed} resetTick={resetTick} />
      <mesh position={[2.8, 0, 0]}>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshStandardMaterial color="#c084fc" />
      </mesh>
      {Array.from({ length: Math.max(1, Math.round(release / 25)) }, (_, index) => (
        <mesh key={`transmitter-${index}`} position={[2.65 + index * 0.18, -0.45 - index * 0.12, 0.15]}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={0.5} />
        </mesh>
      ))}
      <mesh position={[3.65, 0, 0]}>
        <sphereGeometry args={[0.36, 24, 24]} />
        <meshStandardMaterial color="#475569" />
      </mesh>
    </group>
  );
}
