import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computeModel } from './model';

export default function Scene3D({ params, isPlaying, speed, resetTick }) {
  const { derived } = computeModel(params);
  const flowRef = useRef(0);
  const dotRefs = useRef([]);

  useEffect(() => {
    flowRef.current = 0;
  }, [resetTick]);

  const { nephronCurve, nephronGeo } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.1, 0.9, 0),
      new THREE.Vector3(-1.1, 0.95, 0.3),
      new THREE.Vector3(-0.7, -1.25, 0.2),
      new THREE.Vector3(0.05, -1.25, -0.2),
      new THREE.Vector3(0.45, 0.95, -0.1),
      new THREE.Vector3(1.5, 0.9, 0.1),
      new THREE.Vector3(1.5, -1.35, 0.1),
    ]);
    const geo = new THREE.TubeGeometry(curve, 64, 0.16, 14, false);
    return { nephronCurve: curve, nephronGeo: geo };
  }, []);

  useEffect(() => () => nephronGeo.dispose(), [nephronGeo]);

  const dots = useMemo(() => Array.from({ length: 16 }, (_, i) => i / 16), []);

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    if (isPlaying) {
      flowRef.current = (flowRef.current + dt * (derived.gfr / 125) * 0.18 * speed) % 1;
    }

    const concFrac = (derived.urineOsm - 90) / 1110;
    dots.forEach((base, idx) => {
      const mesh = dotRefs.current[idx];
      if (!mesh) return;
      const t = (base + flowRef.current) % 1;
      mesh.position.copy(nephronCurve.getPoint(t));
      const localC = t > 0.7 ? concFrac : t > 0.3 && t < 0.6 ? 0.7 : 0.1;
      mesh.material.color.setRGB(0.22 + localC * 0.75, 0.74 - localC * 0.12, 0.97 - localC * 0.85);
    });
  });

  return (
    <group position={[0, 0.1, 0]}>
      {/* Glomerular Capillary Tuft */}
      <mesh position={[-2.15, 0.9, 0]}>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshPhysicalMaterial color="#F43F5E" emissive="#BE123C" emissiveIntensity={0.35} roughness={0.3} />
      </mesh>

      {/* Translucent Nephron Tubule */}
      <mesh geometry={nephronGeo}>
        <meshPhysicalMaterial color="#38BDF8" transparent opacity={0.28} roughness={0.25} />
      </mesh>

      {/* Flowing Filtrate Particles */}
      {dots.map((_, idx) => (
        <mesh key={`flt-${idx}`} ref={(el) => (dotRefs.current[idx] = el)}>
          <sphereGeometry args={[0.095, 10, 10]} />
          <meshStandardMaterial color="#38BDF8" />
        </mesh>
      ))}
    </group>
  );
}
