import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { computeEnzymeModel } from '../../simulations/models';

export default function Enzyme3DScene({ params, isPlaying, speed }) {
  const { derived } = computeEnzymeModel(params);
  const enzymeRefs = useRef([]);
  const subRefs = useRef([]);
  const inhRefs = useRef([]);
  const prodRefs = useRef([]);

  const enzymeHomes = useMemo(
    () => [
      [-1.5, 0.4, 0.2],
      [0.0, -0.45, -0.3],
      [1.5, 0.35, 0.2],
    ],
    []
  );

  const substrates = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        baseX: ((i % 6) - 2.5) * 0.85,
        baseY: (Math.floor(i / 6) - 1) * 0.95,
        baseZ: ((i % 3) - 1) * 0.8,
        freq: 0.7 + (i % 5) * 0.22,
      })),
    []
  );

  const inhibitors = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        baseX: ((i % 4) - 1.5) * 1.1,
        baseY: (Math.floor(i / 4) - 1) * 0.95,
        baseZ: ((i % 3) - 1) * 0.75,
        freq: 0.65 + (i % 4) * 0.25,
      })),
    []
  );

  const products = useMemo(() => Array.from({ length: 8 }, (_, i) => i), []);

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta);
    const t = state.clock.elapsedTime;
    const thermalRate = (0.45 + (derived.temp / 37) * 0.9) * (isPlaying ? speed : 0);
    const denatured = derived.denaturationLoss > 0.35;
    const inhibitedCount = Math.round((derived.inhibitorBlockPct / 100) * 3);

    // Animate 3 Enzyme Complexes
    enzymeHomes.forEach((home, idx) => {
      const grp = enzymeRefs.current[idx];
      if (!grp) return;
      if (isPlaying) {
        grp.rotation.y += dt * 0.45 * speed;
        grp.rotation.z = denatured ? Math.sin(t * 8 + idx) * 0.25 : Math.sin(t * 1.2 + idx) * 0.12;
      }
      // Denatured enzymes stretch/unfold
      const stretch = 1 + derived.denaturationLoss * 0.45;
      grp.scale.set(stretch, 1 / Math.sqrt(stretch), stretch);

      // Show wedged inhibitor in active site if blocked
      const wedge = grp.getObjectByName('blockedInhibitor');
      if (wedge) {
        wedge.visible = !denatured && idx < inhibitedCount;
      }
    });

    // Substrates
    const activeSubs = Math.round((derived.substrate / 100) * substrates.length);
    substrates.forEach((s, idx) => {
      const mesh = subRefs.current[idx];
      if (!mesh) return;
      mesh.visible = idx < activeSubs;
      const phase = t * s.freq * (isPlaying ? 0.45 + (derived.temp / 37) * 0.9 : 0.05) * speed;
      mesh.position.set(
        s.baseX + Math.sin(phase + idx) * 0.75,
        s.baseY + Math.cos(phase * 1.2 + idx) * 0.55,
        s.baseZ + Math.sin(phase * 0.8 + idx * 2) * 0.65
      );
    });

    // Inhibitors
    const activeInhs = Math.round((derived.inhibitor / 100) * inhibitors.length);
    inhibitors.forEach((inh, idx) => {
      const mesh = inhRefs.current[idx];
      if (!mesh) return;
      mesh.visible = idx < activeInhs;
      const phase = t * inh.freq * (isPlaying ? 0.45 + (derived.temp / 37) * 0.9 : 0.05) * speed;
      mesh.position.set(
        inh.baseX + Math.cos(phase + idx) * 0.7,
        inh.baseY + Math.sin(phase * 1.1 + idx) * 0.55,
        inh.baseZ + Math.cos(phase * 0.7 + idx) * 0.6
      );
      mesh.rotation.x += dt * thermalRate;
      mesh.rotation.y += dt * thermalRate;
    });

    // Products emerging at speed proportional to reactionRate
    const prodActive = derived.reactionRate > 8;
    products.forEach((_, idx) => {
      const mesh = prodRefs.current[idx];
      if (!mesh) return;
      mesh.visible = prodActive;
      const eIdx = idx % 3;
      const home = enzymeHomes[eIdx];
      const prog = ((t * (0.4 + derived.reactionRate / 90) * (isPlaying ? speed : 0.1)) + idx * 0.25) % 1;
      mesh.position.set(
        home[0] + Math.sin(idx * 2.1) * prog * 0.9,
        home[1] + prog * 1.25,
        home[2] + Math.cos(idx * 2.1) * prog * 0.9
      );
      mesh.scale.setScalar((1 - prog * 0.5) * (derived.reactionRate / 100 + 0.35));
    });
  });

  const denatured = derived.denaturationLoss > 0.35;

  return (
    <group>
      {/* 3D Enzyme Proteins with notched active site torus/sphere */}
      {enzymeHomes.map((pos, idx) => (
        <group key={`enz-${idx}`} ref={(el) => (enzymeRefs.current[idx] = el)} position={pos}>
          <mesh>
            <sphereGeometry args={[0.58, 24, 24, 0, Math.PI * 1.65]} />
            <meshPhysicalMaterial
              color={denatured ? '#64748B' : '#0891B2'}
              roughness={denatured ? 0.75 : 0.25}
              metalness={0.1}
              side={2}
            />
          </mesh>
          {/* Active site glowing ring */}
          <mesh rotation={[0, 0.3, 0]} position={[0.28, 0, 0.2]}>
            <torusGeometry args={[0.22, 0.055, 12, 24]} />
            <meshStandardMaterial
              color={denatured ? '#94A3B8' : '#22D3EE'}
              emissive={denatured ? '#000000' : '#06B6D4'}
              emissiveIntensity={0.8}
            />
          </mesh>
          {/* Competitive inhibitor wedged into active site */}
          <mesh name="blockedInhibitor" position={[0.35, 0, 0.22]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.18, 0.34, 8]} />
            <meshStandardMaterial color="#F43F5E" emissive="#E11D48" emissiveIntensity={0.6} />
          </mesh>
        </group>
      ))}

      {/* Free Substrates (Emerald Spheres) */}
      {substrates.map((_, idx) => (
        <mesh key={`sub-${idx}`} ref={(el) => (subRefs.current[idx] = el)}>
          <sphereGeometry args={[0.12, 14, 14]} />
          <meshStandardMaterial color="#10B981" emissive="#059669" emissiveIntensity={0.5} />
        </mesh>
      ))}

      {/* Competitive Inhibitors (Coral Tetrahedrons) */}
      {inhibitors.map((_, idx) => (
        <mesh key={`inh-${idx}`} ref={(el) => (inhRefs.current[idx] = el)}>
          <coneGeometry args={[0.13, 0.24, 6]} />
          <meshStandardMaterial color="#F43F5E" emissive="#BE123C" emissiveIntensity={0.5} />
        </mesh>
      ))}

      {/* Newly Catalyzed Products (Bright Cyan Sparks) */}
      {products.map((_, idx) => (
        <mesh key={`prod-${idx}`} ref={(el) => (prodRefs.current[idx] = el)}>
          <dodecahedronGeometry args={[0.09, 0]} />
          <meshStandardMaterial color="#A7F3D0" emissive="#34D399" emissiveIntensity={1.4} />
        </mesh>
      ))}
    </group>
  );
}
