import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computeModel } from './model';

export default function Scene3D({ params, isPlaying, speed, resetTick }) {
  const { derived } = computeModel(params);
  const breathRef = useRef(0);
  const leftLungRef = useRef();
  const rightLungRef = useRef();
  const diaRef = useRef();
  const rbcRefs = useRef([]);

  useEffect(() => {
    breathRef.current = 0;
  }, [resetTick]);

  const { capCurve, capGeo } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.3, -0.7, 0.7),
      new THREE.Vector3(-1.0, -0.85, 1.0),
      new THREE.Vector3(0, -0.9, 1.05),
      new THREE.Vector3(1.0, -0.85, 1.0),
      new THREE.Vector3(2.3, -0.7, 0.7),
    ]);
    const geo = new THREE.TubeGeometry(curve, 36, 0.14, 12, false);
    return { capCurve: curve, capGeo: geo };
  }, []);

  useEffect(() => () => capGeo.dispose(), [capGeo]);

  const rbcOffsets = useMemo(() => Array.from({ length: 8 }, (_, i) => i / 8), []);

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    if (isPlaying) {
      breathRef.current = (breathRef.current + dt * 0.25 * speed) % 1;
    }

    const osc = Math.sin(breathRef.current * Math.PI * 2 - Math.PI * 0.5) * 0.5 + 0.5;
    const expand = 0.85 + osc * (derived.expansion / 100) * 0.28;
    const areaScale = 0.65 + (derived.surfaceArea / 100) * 0.35;

    if (leftLungRef.current && rightLungRef.current) {
      leftLungRef.current.scale.setScalar(expand * areaScale);
      rightLungRef.current.scale.setScalar(expand * areaScale);
    }
    if (diaRef.current) {
      diaRef.current.position.y = -1.1 - osc * (derived.expansion / 100) * 0.35;
    }

    const oxyMax = (derived.spo2 - 35) / 65;
    rbcOffsets.forEach((base, idx) => {
      const mesh = rbcRefs.current[idx];
      if (!mesh) return;
      const t = (base + breathRef.current * 1.5) % 1;
      mesh.position.copy(capCurve.getPoint(t));
      const sat = Math.min(1, t * 1.2) * oxyMax;
      mesh.material.color.setRGB(0.38 + sat * 0.58, 0.4 - sat * 0.22, 0.95 - sat * 0.65);
    });
  });

  return (
    <group position={[0, 0.2, 0]}>
      {/* Trachea */}
      <mesh position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.18, 0.2, 1.3, 18]} />
        <meshPhysicalMaterial color="#94A3B8" transparent opacity={0.6} roughness={0.35} />
      </mesh>

      {/* Left & Right Lung Lobes */}
      <mesh ref={leftLungRef} position={[-0.95, 0.15, 0]} scale={[0.9, 1.25, 0.85]}>
        <sphereGeometry args={[0.82, 24, 24]} />
        <meshPhysicalMaterial
          color={derived.surfaceArea < 60 ? '#F59E0B' : '#FB7185'}
          transparent
          opacity={0.55}
          roughness={0.28}
        />
      </mesh>
      <mesh ref={rightLungRef} position={[0.95, 0.15, 0]} scale={[0.9, 1.25, 0.85]}>
        <sphereGeometry args={[0.82, 24, 24]} />
        <meshPhysicalMaterial
          color={derived.surfaceArea < 60 ? '#F59E0B' : '#FB7185'}
          transparent
          opacity={0.55}
          roughness={0.28}
        />
      </mesh>

      {/* Diaphragm Dome */}
      <mesh ref={diaRef} position={[0, -1.15, 0]} scale={[1.8, 0.28, 1.1]}>
        <sphereGeometry args={[1.0, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial color="#10B981" transparent opacity={0.75} />
      </mesh>

      {/* Capillary + RBCs */}
      <mesh geometry={capGeo}>
        <meshPhysicalMaterial color="#334155" transparent opacity={0.35} />
      </mesh>
      {rbcOffsets.map((_, idx) => (
        <mesh key={`rbc-${idx}`} ref={(el) => (rbcRefs.current[idx] = el)}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshStandardMaterial color="#6366F1" />
        </mesh>
      ))}
    </group>
  );
}
