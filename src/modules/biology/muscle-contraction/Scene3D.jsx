import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { computeModel } from './model';

export default function Scene3D({ params, isPlaying, speed, resetTick }) {
  const { derived } = computeModel(params);
  const cycleRef = useRef(0);
  const leftGroupRef = useRef();
  const rightGroupRef = useRef();

  useEffect(() => {
    cycleRef.current = 0;
  }, [resetTick]);

  const actinY = useMemo(() => [-0.65, -0.22, 0.22, 0.65], []);
  const myosinY = useMemo(() => [-0.43, 0, 0.43], []);

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    if (isPlaying && !derived.rigor) {
      cycleRef.current = (cycleRef.current + dt * (0.5 + derived.velocity * 0.4) * speed) % (Math.PI * 2);
    }

    const slide = derived.rigor
      ? 0.55
      : derived.ca < 15
      ? 0
      : (Math.sin(cycleRef.current) * 0.5 + 0.5) * (derived.contractionPct / 100) * 0.72;

    if (leftGroupRef.current && rightGroupRef.current) {
      leftGroupRef.current.position.x = -2.2 + slide;
      rightGroupRef.current.position.x = 2.2 - slide;
    }
  });

  return (
    <group>
      {/* Left Z-Disc + Actin Thin Filaments */}
      <group ref={leftGroupRef} position={[-2.2, 0, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.14, 1.9, 1.2]} />
          <meshStandardMaterial color="#FACC15" emissive="#CA8A04" emissiveIntensity={0.35} />
        </mesh>
        {actinY.map((y, idx) => (
          <mesh key={`al-${idx}`} position={[0.95, y, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.055, 0.055, 1.9, 12]} />
            <meshStandardMaterial color="#22D3EE" />
          </mesh>
        ))}
      </group>

      {/* Right Z-Disc + Actin Thin Filaments */}
      <group ref={rightGroupRef} position={[2.2, 0, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.14, 1.9, 1.2]} />
          <meshStandardMaterial color="#FACC15" emissive="#CA8A04" emissiveIntensity={0.35} />
        </mesh>
        {actinY.map((y, idx) => (
          <mesh key={`ar-${idx}`} position={[-0.95, y, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.055, 0.055, 1.9, 12]} />
            <meshStandardMaterial color="#22D3EE" />
          </mesh>
        ))}
      </group>

      {/* Center Thick Myosin Filaments (Constant A-band) */}
      {myosinY.map((y, idx) => (
        <mesh key={`my-${idx}`} position={[0, y, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 2.3, 16]} />
          <meshStandardMaterial
            color={derived.rigor ? '#FDA4AF' : '#F43F5E'}
            emissive="#BE123C"
            emissiveIntensity={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}
