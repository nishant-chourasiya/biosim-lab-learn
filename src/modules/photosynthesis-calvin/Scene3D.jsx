import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { computeModel } from './model';

export default function Scene3D({ params, isPlaying, speed }) {
  const { derived } = computeModel(params);
  const calvinRingRef = useRef();
  const photonRefs = useRef([]);
  const sugarRefs = useRef([]);

  const photons = useMemo(
    () => Array.from({ length: 14 }, (_, i) => ({ x: -1.8 + (i % 5) * 0.35, phase: i * 0.22 })),
    []
  );
  const sugars = useMemo(
    () => Array.from({ length: 10 }, (_, i) => ({ angle: (i / 10) * Math.PI * 2 })),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta);
    const t = state.clock.elapsedTime;

    if (calvinRingRef.current && isPlaying) {
      calvinRingRef.current.rotation.z -= dt * (0.3 + derived.netPhotosynthesis / 50) * speed;
    }

    const activePhotons = Math.round((derived.light / 100) * photons.length);
    photons.forEach((ph, idx) => {
      const mesh = photonRefs.current[idx];
      if (!mesh) return;
      mesh.visible = idx < activePhotons;
      if (mesh.visible) {
        const drop = ((t * (0.8 + derived.light / 80) * (isPlaying ? speed : 0.1) + ph.phase) % 1);
        mesh.position.set(ph.x, 1.8 - drop * 2.2, Math.sin(idx) * 0.35);
      }
    });

    const activeSugars = Math.max(1, Math.round((derived.netPhotosynthesis / 100) * sugars.length));
    sugars.forEach((sg, idx) => {
      const mesh = sugarRefs.current[idx];
      if (!mesh) return;
      mesh.visible = idx < activeSugars;
      if (mesh.visible) {
        const a = sg.angle + t * (0.4 + derived.netPhotosynthesis / 65) * (isPlaying ? speed : 0.1);
        mesh.position.set(1.0 + Math.cos(a) * 0.9, Math.sin(a) * 0.9, 0.2);
      }
    });
  });

  return (
    <group>
      {/* Translucent Chloroplast Outer Membrane */}
      <mesh scale={[1.65, 1.0, 1.0]}>
        <sphereGeometry args={[1.95, 32, 24]} />
        <meshPhysicalMaterial color="#059669" transparent opacity={0.14} roughness={0.3} />
      </mesh>

      {/* Thylakoid Grana Stack (Left) */}
      {[-0.45, -0.15, 0.15, 0.45].map((y, idx) => (
        <mesh key={`thy-${idx}`} position={[-1.1, y, 0]}>
          <cylinderGeometry args={[0.68, 0.68, 0.16, 24]} />
          <meshStandardMaterial
            color="#10B981"
            emissive="#047857"
            emissiveIntensity={0.2 + (derived.rubisco / 100) * 0.4}
          />
        </mesh>
      ))}

      {/* Calvin Cycle Stroma Ring (Right) */}
      <mesh ref={calvinRingRef} position={[1.0, 0, 0]}>
        <torusGeometry args={[0.9, 0.12, 16, 36]} />
        <meshStandardMaterial
          color={derived.photorespirationPct > 30 ? '#F43F5E' : '#06B6D4'}
          emissive={derived.photorespirationPct > 30 ? '#BE123C' : '#0891B2'}
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Golden Photons */}
      {photons.map((_, idx) => (
        <mesh key={`ph-${idx}`} ref={(el) => (photonRefs.current[idx] = el)}>
          <sphereGeometry args={[0.07, 10, 10]} />
          <meshStandardMaterial color="#FACC15" emissive="#EAB308" emissiveIntensity={1.5} />
        </mesh>
      ))}

      {/* Synthesized Glucose/G3P Spheres */}
      {sugars.map((_, idx) => (
        <mesh key={`sg-${idx}`} ref={(el) => (sugarRefs.current[idx] = el)}>
          <dodecahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial color="#A7F3D0" emissive="#10B981" emissiveIntensity={1.1} />
        </mesh>
      ))}
    </group>
  );
}
