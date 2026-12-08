import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { computeModel } from './model';

export default function Scene3D({ params, isPlaying, speed, resetTick }) {
  const { derived } = computeModel(params);
  const polyRef = useRef();
  const repRef = useRef();
  const posRef = useRef(0);

  useEffect(() => {
    posRef.current = 0;
  }, [resetTick]);

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    if (isPlaying && derived.isOn) {
      posRef.current = (posRef.current + dt * (0.22 + derived.expressionPct / 140) * speed) % 1;
    } else if (!derived.isOn) {
      posRef.current = 0;
    }

    if (polyRef.current) {
      polyRef.current.position.x = derived.isOn ? -0.3 + posRef.current * 2.8 : -0.95;
    }
    if (repRef.current) {
      const targetY = derived.repressorBound ? 0.25 : 1.35;
      repRef.current.position.y += (targetY - repRef.current.position.y) * Math.min(1, dt * 6);
    }
  });

  return (
    <group>
      {/* Operon DNA Track */}
      <mesh position={[0, -0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.12, 5.4, 20]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      {/* CAP / Promoter / Operator / lacZ-Y-A blocks */}
      <mesh position={[-1.6, -0.25, 0]}>
        <boxGeometry args={[0.6, 0.34, 0.34]} />
        <meshStandardMaterial color="#F59E0B" />
      </mesh>
      <mesh position={[-0.95, -0.25, 0]}>
        <boxGeometry args={[0.6, 0.34, 0.34]} />
        <meshStandardMaterial color="#06B6D4" />
      </mesh>
      <mesh position={[-0.3, -0.25, 0]}>
        <boxGeometry args={[0.55, 0.34, 0.34]} />
        <meshStandardMaterial color="#F43F5E" />
      </mesh>
      <mesh position={[1.25, -0.25, 0]}>
        <boxGeometry args={[2.3, 0.34, 0.34]} />
        <meshStandardMaterial
          color="#10B981"
          emissive="#059669"
          emissiveIntensity={derived.isOn ? 0.5 : 0.1}
        />
      </mesh>

      {/* cAMP-CAP Activator */}
      {derived.campCapLevel > 40 && (
        <mesh position={[-1.6, 0.3, 0]}>
          <sphereGeometry args={[0.26, 18, 18]} />
          <meshStandardMaterial color="#FACC15" emissive="#EAB308" emissiveIntensity={0.8} />
        </mesh>
      )}

      {/* LacI Repressor (sits on Operator if bound, lifts off when induced) */}
      <group ref={repRef} position={[-0.3, 0.25, 0]}>
        <mesh>
          <boxGeometry args={[0.48, 0.48, 0.48]} />
          <meshPhysicalMaterial color="#F43F5E" roughness={0.3} />
        </mesh>
        {!derived.repressorBound && derived.lactose > 15 && (
          <mesh position={[0.32, 0, 0]}>
            <sphereGeometry args={[0.14, 12, 12]} />
            <meshStandardMaterial color="#22D3EE" emissive="#06B6D4" emissiveIntensity={0.9} />
          </mesh>
        )}
      </group>

      {/* RNA Polymerase */}
      <mesh ref={polyRef} position={[-0.95, -0.25, 0.42]}>
        <sphereGeometry args={[0.3, 20, 20]} />
        <meshStandardMaterial color="#22D3EE" emissive="#0891B2" emissiveIntensity={0.7} />
      </mesh>
    </group>
  );
}
