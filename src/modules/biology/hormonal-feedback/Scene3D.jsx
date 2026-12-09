import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computeModel } from './model';

export default function Scene3D({ params, isPlaying, speed }) {
  const { derived } = computeModel(params);
  const fwdRefs = useRef([]);
  const revRefs = useRef([]);
  const pitRef = useRef();
  const glandRef = useRef();

  const { fwdCurve, revCurve } = useMemo(() => {
    const fwd = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.3, 0.4, 0),
      new THREE.Vector3(0, 1.15, 0.3),
      new THREE.Vector3(1.3, 0.4, 0),
    ]);
    const rev = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.3, -0.4, 0),
      new THREE.Vector3(0, -1.15, -0.3),
      new THREE.Vector3(-1.3, -0.4, 0),
    ]);
    return { fwdCurve: fwd, revCurve: rev };
  }, []);

  const pulses = useMemo(() => Array.from({ length: 8 }, (_, i) => i / 8), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const rate = isPlaying ? speed : 0.1;

    if (pitRef.current) {
      pitRef.current.scale.setScalar(0.85 + (derived.tshVal / 100) * 0.45);
    }
    if (glandRef.current) {
      glandRef.current.scale.setScalar(0.8 + (derived.t4Val / 110) * 0.5);
    }

    pulses.forEach((base, idx) => {
      const fMesh = fwdRefs.current[idx];
      if (fMesh) {
        const u = (base + t * (0.25 + derived.tshVal / 180) * rate) % 1;
        fMesh.position.copy(fwdCurve.getPoint(u));
      }
      const rMesh = revRefs.current[idx];
      if (rMesh) {
        rMesh.visible = derived.feedback > 12;
        const u = (base + t * (0.25 + derived.t4Val / 180) * rate) % 1;
        rMesh.position.copy(revCurve.getPoint(u));
      }
    });
    void delta;
  });

  return (
    <group>
      {/* Pituitary Node (Amber) */}
      <mesh ref={pitRef} position={[-1.55, 0, 0]}>
        <sphereGeometry args={[0.62, 24, 24]} />
        <meshPhysicalMaterial color="#F59E0B" emissive="#D97706" emissiveIntensity={0.45} roughness={0.3} />
      </mesh>

      {/* Target Gland Node (Cyan) */}
      <mesh ref={glandRef} position={[1.55, 0, 0]}>
        <sphereGeometry args={[0.66, 24, 24]} />
        <meshPhysicalMaterial color="#06B6D4" emissive="#0891B2" emissiveIntensity={0.45} roughness={0.3} />
      </mesh>

      {/* Forward Stimulatory Pulses (+) */}
      {pulses.map((_, idx) => (
        <mesh key={`fwd-${idx}`} ref={(el) => (fwdRefs.current[idx] = el)}>
          <sphereGeometry args={[0.09, 10, 10]} />
          <meshStandardMaterial color="#10B981" emissive="#059669" emissiveIntensity={1.1} />
        </mesh>
      ))}

      {/* Negative Feedback Brake Pulses (-) */}
      {pulses.map((_, idx) => (
        <mesh key={`rev-${idx}`} ref={(el) => (revRefs.current[idx] = el)}>
          <sphereGeometry args={[0.09, 10, 10]} />
          <meshStandardMaterial color="#F43F5E" emissive="#E11D48" emissiveIntensity={1.1} />
        </mesh>
      ))}
    </group>
  );
}
