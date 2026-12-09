import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { computeModel } from './model';

const PATHWAYS = ['SN1', 'SN2', 'E1', 'E2'];
const PATHWAY_COLORS = ['#a78bfa', '#22d3ee', '#f472b6', '#f59e0b'];
const SUBSTITUENT_POSITIONS = [
  [-1.12, -0.55, 0.1],
  [0.95, -0.82, -0.05],
  [1.1, 0.62, 0.05],
];

export default function Scene3D({ params = {}, isPlaying = true, speed = 1 }) {
  const incomingRef = useRef();
  const leavingRef = useRef();
  const orbitalRef = useRef();
  const { derived } = computeModel(params);
  const groupCount = derived.substrate + 1;

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    if (incomingRef.current && isPlaying) {
      incomingRef.current.position.x = -2.05 + ((time * speed * 0.34) % 1.6);
      incomingRef.current.position.y = -0.05 + Math.sin(time * speed * 1.8) * 0.08;
    }
    if (leavingRef.current && isPlaying) {
      leavingRef.current.position.y = 1.12 + ((time * speed * 0.18) % 0.45);
    }
    if (orbitalRef.current && isPlaying) orbitalRef.current.rotation.y += delta * speed * 0.12;
  });

  return (
    <group>
      <ambientLight intensity={0.65} />
      <pointLight position={[3, 4, 5]} intensity={1.4} color="#fbbf24" />

      <group ref={orbitalRef}>
        <mesh>
          <sphereGeometry args={[0.38, 24, 24]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
        {SUBSTITUENT_POSITIONS.slice(0, groupCount).map((position, index) => (
          <group key={`substituent-${index}`}>
            <mesh position={position}>
              <sphereGeometry args={[0.23, 18, 18]} />
              <meshStandardMaterial color="#34d399" emissive="#059669" emissiveIntensity={0.28} />
            </mesh>
            <mesh position={[position[0] * 0.5, position[1] * 0.5, position[2] * 0.5]}>
              <cylinderGeometry args={[0.045, 0.045, Math.hypot(...position) * 0.62, 10]} />
              <meshStandardMaterial color="#94a3b8" />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.94, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.72, 10]} />
          <meshStandardMaterial color="#fb7185" />
        </mesh>
        <mesh ref={leavingRef} position={[0, 1.28, 0]}>
          <sphereGeometry args={[0.2, 18, 18]} />
          <meshStandardMaterial color="#fb7185" emissive="#be123c" emissiveIntensity={0.55} />
        </mesh>
        <mesh position={[-0.5, 0.25, 0.55]}>
          <torusGeometry args={[0.78, 0.018, 8, 48]} />
          <meshStandardMaterial color={derived.favored === 'SN1' ? '#a78bfa' : '#22d3ee'} transparent opacity={0.8} />
        </mesh>
      </group>

      <mesh ref={incomingRef} position={[-1.9, 0, 0.25]}>
        <sphereGeometry args={[0.2, 18, 18]} />
        <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.75} />
      </mesh>
      <mesh position={[-1.1, 0, 0.15]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 1.15, 8]} />
        <meshStandardMaterial color="#22d3ee" transparent opacity={0.45} />
      </mesh>

      {PATHWAYS.map((pathway, index) => {
        const share = derived.shares[pathway];
        return (
          <mesh
            key={pathway}
            position={[1.15 + (index % 2) * 0.72, 0.95 - Math.floor(index / 2) * 1.35, 0.3]}
            scale={0.45 + share / 100}
          >
            <sphereGeometry args={[0.23, 18, 18]} />
            <meshStandardMaterial
              color={PATHWAY_COLORS[index]}
              emissive={PATHWAY_COLORS[index]}
              emissiveIntensity={0.25 + share / 100}
              transparent
              opacity={0.4 + share / 170}
            />
          </mesh>
        );
      })}
    </group>
  );
}
