import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computeAlveoliModel } from '../../simulations/models';

export default function Alveoli3DScene({ params, isPlaying, speed, resetTick }) {
  const { derived } = computeAlveoliModel(params);
  const breathRef = useRef(0);
  const sacRefs = useRef([]);
  const rbcRefs = useRef([]);
  const gasRefs = useRef([]);

  useEffect(() => {
    breathRef.current = 0;
  }, [resetTick]);

  // 12 grape-like alveoli positions around acinus center
  const sacPositions = useMemo(
    () => [
      [0, 0.3, 0],
      [-0.75, 0.15, 0.3],
      [0.75, 0.15, 0.3],
      [-0.45, -0.5, 0.65],
      [0.45, -0.5, 0.65],
      [0, -0.7, 0.0],
      [-0.75, -0.25, -0.45],
      [0.75, -0.25, -0.45],
      [0, 0.0, -0.78],
      [-0.35, 0.65, -0.35],
      [0.35, 0.65, -0.35],
      [0, -0.15, 0.82],
    ],
    []
  );

  // Capillary loop wrapping the alveoli cluster
  const { capCurve, capGeo } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-2.4, -0.8, 0.5),
        new THREE.Vector3(-1.3, -1.0, 1.0),
        new THREE.Vector3(0, -1.15, 1.15),
        new THREE.Vector3(1.3, -0.95, 0.9),
        new THREE.Vector3(1.5, -0.2, -0.8),
        new THREE.Vector3(0, 0.45, -1.25),
        new THREE.Vector3(-1.5, 0.25, -0.9),
        new THREE.Vector3(-2.4, 0.4, -0.3),
      ],
      false
    );
    const geo = new THREE.TubeGeometry(curve, 56, 0.16, 14, false);
    return { capCurve: curve, capGeo: geo };
  }, []);

  useEffect(() => {
    return () => capGeo.dispose();
  }, [capGeo]);

  const rbcOffsets = useMemo(() => Array.from({ length: 10 }, (_, i) => i / 10), []);
  const gasParticles = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        isO2: i < 12,
        angle: (i / 20) * Math.PI * 2,
        speed: 0.55 + (i % 4) * 0.18,
      })),
    []
  );

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    if (isPlaying) {
      breathRef.current = (breathRef.current + dt * (derived.breathingRate / 60) * speed) % 1;
    }

    const expand = 1 + (Math.sin(breathRef.current * Math.PI * 2 - Math.PI * 0.5) * 0.5 + 0.5) * 0.22;
    const activeSacCount = Math.max(3, Math.round((derived.surfaceArea / 100) * sacPositions.length));

    sacPositions.forEach((_, idx) => {
      const mesh = sacRefs.current[idx];
      if (!mesh) return;
      const alive = idx < activeSacCount;
      mesh.visible = alive;
      if (alive) {
        mesh.scale.setScalar(expand);
      }
    });

    // RBCs moving along capillary & shifting from venous purple-blue to arterial crimson
    const flowPhase = isPlaying ? (breathRef.current * 1.4) % 1 : 0.4;
    const oxyMax = (derived.spo2 - 40) / 60;
    rbcOffsets.forEach((base, idx) => {
      const mesh = rbcRefs.current[idx];
      if (!mesh) return;
      const t = (base + flowPhase) % 1;
      const pos = capCurve.getPoint(t);
      mesh.position.copy(pos);

      const localOxy = Math.min(1, t * 1.25) * oxyMax;
      mesh.material.color.setRGB(
        0.38 + localOxy * 0.58,
        0.4 - localOxy * 0.22,
        0.95 - localOxy * 0.65
      );
    });

    // Gas diffusion particles oscillating between alveolar sacs and capillary ring
    gasParticles.forEach((gp, idx) => {
      const mesh = gasRefs.current[idx];
      if (!mesh) return;
      const prog = ((breathRef.current * 2 + idx * 0.13) % 1);
      const rad = gp.isO2 ? 0.55 + prog * 0.75 : 1.3 - prog * 0.75;
      mesh.position.set(
        Math.cos(gp.angle) * rad,
        -0.3 + Math.sin(idx) * 0.45,
        Math.sin(gp.angle) * rad
      );
    });
  });

  return (
    <group position={[0, 0.15, 0]}>
      {/* Bronchiole Airway Stem */}
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.24, 0.3, 1.4, 20]} />
        <meshPhysicalMaterial color="#94A3B8" roughness={0.4} transparent opacity={0.65} />
      </mesh>

      {/* Alveoli Cluster Sacs */}
      {sacPositions.map((pos, idx) => (
        <mesh key={`sac-${idx}`} ref={(el) => (sacRefs.current[idx] = el)} position={pos}>
          <sphereGeometry args={[0.52, 24, 24]} />
          <meshPhysicalMaterial
            color={derived.surfaceArea < 60 ? '#F59E0B' : '#FB7185'}
            roughness={0.25}
            transparent
            opacity={0.48}
          />
        </mesh>
      ))}

      {/* Pulmonary Capillary Mesh Loop */}
      <mesh geometry={capGeo}>
        <meshPhysicalMaterial color="#334155" transparent opacity={0.38} roughness={0.3} />
      </mesh>

      {/* Flowing RBCs */}
      {rbcOffsets.map((_, idx) => (
        <mesh key={`rbc-${idx}`} ref={(el) => (rbcRefs.current[idx] = el)} scale={[1.2, 0.65, 1.2]}>
          <sphereGeometry args={[0.11, 12, 12]} />
          <meshStandardMaterial color="#6366F1" roughness={0.3} />
        </mesh>
      ))}

      {/* O2 (Cyan) & CO2 (Amber) Gas Particles */}
      {gasParticles.map((gp, idx) => (
        <mesh key={`gas-${idx}`} ref={(el) => (gasRefs.current[idx] = el)}>
          <sphereGeometry args={[0.06, 10, 10]} />
          <meshStandardMaterial
            color={gp.isO2 ? '#22D3EE' : '#F59E0B'}
            emissive={gp.isO2 ? '#06B6D4' : '#D97706'}
            emissiveIntensity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}
