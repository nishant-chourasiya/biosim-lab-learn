import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { computeModel } from './model';

export default function Scene3D({ params, isPlaying, speed, resetTick }) {
  const { derived } = computeModel(params);
  const phaseRef = useRef(0.1);
  const cellGroupRef = useRef();
  const leftCellRef = useRef();
  const rightCellRef = useRef();
  const leftChromoRefs = useRef([]);
  const rightChromoRefs = useRef([]);
  const spindleRefs = useRef([]);

  useEffect(() => {
    phaseRef.current = 0.1;
  }, [resetTick]);

  const chromoOffsets = useMemo(() => [-0.55, -0.18, 0.18, 0.55], []);

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta);
    if (isPlaying) {
      const targetStop = derived.mArrested ? 0.88 : derived.g2Arrested ? 0.78 : null;
      const rate = (derived.growthRate / 100) * 0.15 * speed;
      if (targetStop !== null) {
        if (Math.abs(phaseRef.current - targetStop) < 0.025) {
          phaseRef.current = targetStop;
        } else {
          phaseRef.current = (phaseRef.current + dt * rate) % 1;
        }
      } else {
        phaseRef.current = (phaseRef.current + dt * rate) % 1;
      }
    }

    const ph = phaseRef.current;
    // Cell grows during G1->G2, pinches in Telophase (ph > 0.92)
    const pinch = ph > 0.92 && !derived.isArrested ? (ph - 0.92) / 0.08 : 0;
    const growth = 0.82 + Math.min(0.92, ph) * 0.25;

    if (leftCellRef.current && rightCellRef.current) {
      leftCellRef.current.position.x = -pinch * 0.95;
      rightCellRef.current.position.x = pinch * 0.95;
      rightCellRef.current.visible = pinch > 0.05;
      leftCellRef.current.scale.setScalar(growth * (1 - pinch * 0.2));
      rightCellRef.current.scale.setScalar(growth * (1 - pinch * 0.2));
    }

    if (cellGroupRef.current && isPlaying) {
      cellGroupRef.current.rotation.y += dt * 0.18 * speed;
    }

    // Chromatids duplicate in S (ph > 0.4), align at equator in Metaphase (0.82..0.90), pull apart in Anaphase (0.90+)
    const anaphaseSep = ph > 0.9 && !derived.isArrested ? ((ph - 0.9) / 0.1) * 1.15 : 0;
    const duplicated = ph > 0.42;

    chromoOffsets.forEach((yOff, idx) => {
      const lMesh = leftChromoRefs.current[idx];
      const rMesh = rightChromoRefs.current[idx];
      if (!lMesh || !rMesh) return;

      const aneuBias = derived.aneuploidyRisk && idx === 0 ? 0.55 : 0;
      lMesh.position.set(-0.08 - anaphaseSep + aneuBias, yOff, 0);
      rMesh.position.set(0.08 + anaphaseSep + aneuBias, yOff, 0);
      rMesh.visible = duplicated;

      // Wobble slightly if arrested or low spindle integrity
      const jitter = derived.spindle < 60 ? Math.sin(state.clock.elapsedTime * 10 + idx) * 0.08 : 0;
      lMesh.rotation.z = jitter;
      rMesh.rotation.z = -jitter;
    });

    // Spindle fibers visible during M phase (ph > 0.80)
    const spindleVisible = ph > 0.80;
    spindleRefs.current.forEach((sMesh, idx) => {
      if (!sMesh) return;
      sMesh.visible = spindleVisible && idx < Math.round((derived.spindle / 100) * 4);
    });
  });

  return (
    <group ref={cellGroupRef}>
      {/* Primary / Left Dividing Cell Membrane */}
      <mesh ref={leftCellRef}>
        <sphereGeometry args={[1.45, 32, 32]} />
        <meshPhysicalMaterial
          color={derived.isArrested ? '#F43F5E' : '#0284C7'}
          roughness={0.25}
          transparent
          opacity={0.24}
        />
      </mesh>

      {/* Daughter Right Cell (appears during cytokinesis) */}
      <mesh ref={rightCellRef} visible={false}>
        <sphereGeometry args={[1.45, 32, 32]} />
        <meshPhysicalMaterial color="#10B981" roughness={0.25} transparent opacity={0.24} />
      </mesh>

      {/* Centrosomes at poles */}
      <mesh position={[-1.25, 0, 0]}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial color="#F59E0B" emissive="#D97706" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[1.25, 0, 0]}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial color="#F59E0B" emissive="#D97706" emissiveIntensity={0.6} />
      </mesh>

      {/* Spindle Fibers */}
      {chromoOffsets.map((yOff, idx) => (
        <mesh
          key={`sp-${idx}`}
          ref={(el) => (spindleRefs.current[idx] = el)}
          position={[0, yOff * 0.5, 0]}
          rotation={[0, 0, Math.PI / 2 - yOff * 0.35]}
        >
          <cylinderGeometry args={[0.015, 0.015, 2.4, 8]} />
          <meshStandardMaterial color="#FDE68A" transparent opacity={0.55} />
        </mesh>
      ))}

      {/* Sister Chromatid Pairs */}
      {chromoOffsets.map((yOff, idx) => (
        <group key={`chr-${idx}`}>
          <mesh ref={(el) => (leftChromoRefs.current[idx] = el)} position={[-0.08, yOff, 0]}>
            <capsuleGeometry args={[0.06, 0.24, 8, 12]} />
            <meshStandardMaterial color="#22D3EE" emissive="#0891B2" emissiveIntensity={0.5} />
          </mesh>
          <mesh ref={(el) => (rightChromoRefs.current[idx] = el)} position={[0.08, yOff, 0]}>
            <capsuleGeometry args={[0.06, 0.24, 8, 12]} />
            <meshStandardMaterial color="#10B981" emissive="#059669" emissiveIntensity={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
