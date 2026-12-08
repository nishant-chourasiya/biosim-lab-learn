import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computeNeuronModel } from '../../simulations/models';

export default function Neuron3DScene({ params, isPlaying, speed, resetTick }) {
  const { derived } = computeNeuronModel(params);
  const pulsePosRef = useRef(0);
  const pulseRingRef = useRef();
  const pulseLightRef = useRef();
  const vesiclesRef = useRef([]);

  useEffect(() => {
    pulsePosRef.current = 0;
  }, [resetTick]);

  const sheathPositions = useMemo(() => [-1.6, -0.45, 0.7, 1.85], []);
  const vesicles = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        offsetY: ((i % 5) - 2) * 0.16,
        offsetZ: (Math.floor(i / 5) - 0.5) * 0.22,
        phase: i * 0.3,
      })),
    []
  );

  const dendriteAngles = useMemo(() => [0.6, 1.3, 2.2, 3.1, 4.0, 4.9], []);

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta);
    if (isPlaying && derived.firesAP) {
      const rate = 0.18 + (derived.conductionVelocity / 120) * 1.15;
      pulsePosRef.current = (pulsePosRef.current + dt * rate * speed) % 1;
    } else if (!derived.firesAP) {
      pulsePosRef.current = 0;
    }

    // Map pulsePos [0, 1] along axon x in [-2.3, 2.7]
    let t = pulsePosRef.current;
    // Saltatory jump acceleration across myelin internodes when myelination > 40%
    if (derived.firesAP && derived.myelination > 40) {
      const segments = 4;
      const segIdx = Math.floor(t * segments);
      const frac = (t * segments) % 1;
      const jump = Math.pow(frac, 0.35);
      t = (segIdx + jump) / segments;
    }

    const pulseX = -2.3 + t * 5.0;
    if (pulseRingRef.current) {
      pulseRingRef.current.visible = derived.firesAP;
      pulseRingRef.current.position.x = pulseX;
      const glowScale = 1 + Math.sin(state.clock.elapsedTime * 14) * 0.12;
      pulseRingRef.current.scale.setScalar(glowScale);
    }
    if (pulseLightRef.current) {
      pulseLightRef.current.intensity = derived.firesAP ? 3.5 : 0;
      pulseLightRef.current.position.x = pulseX;
    }

    // Neurotransmitter vesicles burst across synaptic cleft when pulse nears terminal
    const nearTerminal = derived.firesAP && t > 0.78;
    const burst = nearTerminal ? (t - 0.78) / 0.22 : 0;
    vesiclesRef.current.forEach((vMesh, idx) => {
      if (!vMesh) return;
      const cfg = vesicles[idx];
      vMesh.position.x = 2.95 + burst * 0.55;
      vMesh.position.y = cfg.offsetY * (1 + burst * 0.6);
      vMesh.position.z = cfg.offsetZ * (1 + burst * 0.6);
      vMesh.scale.setScalar(derived.firesAP ? 1 : 0.45);
    });
  });

  const myelinOpacity = 0.12 + (derived.myelination / 100) * 0.75;
  const myelinScaleY = 0.55 + (derived.myelination / 100) * 0.55;

  return (
    <group position={[-0.3, 0, 0]}>
      {/* Soma (Cell Body) */}
      <mesh position={[-2.9, 0, 0]}>
        <sphereGeometry args={[0.72, 28, 28]} />
        <meshPhysicalMaterial
          color="#0284C7"
          emissive={derived.firesAP ? '#06B6D4' : '#000000'}
          emissiveIntensity={derived.firesAP ? 0.3 : 0}
          roughness={0.3}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Nucleus */}
      <mesh position={[-2.95, 0.05, 0]}>
        <sphereGeometry args={[0.3, 20, 20]} />
        <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={0.4} />
      </mesh>

      {/* Dendrites */}
      {dendriteAngles.map((ang, i) => (
        <mesh
          key={`den-${i}`}
          position={[-3.3, Math.sin(ang) * 0.85, Math.cos(ang) * 0.85]}
          rotation={[ang, 0, 1.15]}
        >
          <cylinderGeometry args={[0.04, 0.09, 0.9, 10]} />
          <meshStandardMaterial color="#0EA5E9" roughness={0.4} />
        </mesh>
      ))}

      {/* Main Axon Tube */}
      <mesh position={[0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.16, 0.16, 5.2, 24]} />
        <meshStandardMaterial color="#1E293B" roughness={0.35} metalness={0.2} />
      </mesh>

      {/* Myelin Sheaths (Schwann Cells) */}
      {derived.myelination > 4 &&
        sheathPositions.map((sx, idx) => (
          <mesh
            key={`myelin-${idx}`}
            position={[sx, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            scale={[myelinScaleY, 1, myelinScaleY]}
          >
            <capsuleGeometry args={[0.32, 0.65, 12, 20]} />
            <meshPhysicalMaterial
              color="#F59E0B"
              roughness={0.25}
              transparent
              opacity={myelinOpacity}
            />
          </mesh>
        ))}

      {/* Action Potential Electrical Pulse */}
      <mesh ref={pulseRingRef} position={[-2.3, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.38, 0.09, 16, 32]} />
        <meshStandardMaterial
          color="#22D3EE"
          emissive="#22D3EE"
          emissiveIntensity={2.2}
        />
      </mesh>
      <pointLight ref={pulseLightRef} color="#22D3EE" distance={3.5} intensity={3} />

      {/* Synaptic Terminal Bulb */}
      <mesh position={[2.85, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.42, 0.6, 24]} />
        <meshPhysicalMaterial color="#0284C7" roughness={0.3} transparent opacity={0.85} />
      </mesh>

      {/* Post-synaptic Dendrite Receptor Plate */}
      <mesh position={[3.75, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.52, 0.45, 0.22, 24]} />
        <meshStandardMaterial color="#10B981" roughness={0.35} />
      </mesh>

      {/* Neurotransmitter Vesicles */}
      {vesicles.map((_, idx) => (
        <mesh key={`ves-${idx}`} ref={(el) => (vesiclesRef.current[idx] = el)} position={[2.95, 0, 0]}>
          <sphereGeometry args={[0.065, 10, 10]} />
          <meshStandardMaterial color="#34D399" emissive="#10B981" emissiveIntensity={1.2} />
        </mesh>
      ))}
    </group>
  );
}
