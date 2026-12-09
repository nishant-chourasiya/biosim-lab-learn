import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const REQUEST_COUNT = 28;
const WORKER_COUNT = 18;

function CachingScene({ params, isPlaying, speed }) {
  const refs = useRef([]);
  const positions = useMemo(
    () => Array.from({ length: REQUEST_COUNT }, (_, index) => ({
      y: ((index % 7) - 3) * 0.38,
      z: (Math.floor(index / 7) - 1.5) * 0.46,
      phase: index * 0.71,
    })),
    []
  );
  const hitRatio = Number(params.cacheHitRatio ?? 70);
  const load = Math.min(1.5, Number(params.incomingTraffic ?? 800) / Math.max(1, Number(params.backendCapacity ?? 1000)));

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    refs.current.forEach((particle, index) => {
      if (!particle) return;
      const phase = time * (isPlaying ? speed * (0.45 + load) : 0) + positions[index].phase;
      particle.position.x = Math.sin(phase) * 1.1;
      particle.position.y = positions[index].y + Math.sin(phase * 1.3) * 0.08;
      particle.position.z = positions[index].z;
      particle.rotation.y += delta * (isPlaying ? speed : 0);
    });
  });

  return (
    <group>
      <mesh position={[-1.35, 0, 0]}>
        <boxGeometry args={[0.65, 1.5, 1.9]} />
        <meshStandardMaterial color="#0E7490" emissive="#0891B2" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.9, 1.8, 2.4]} />
        <meshStandardMaterial color="#164E63" transparent opacity={0.48} metalness={0.2} roughness={0.3} />
      </mesh>
      {[0, 1, 2].map((index) => (
        <mesh key={index} position={[1.45, 0.65 - index * 0.65, 0]}>
          <boxGeometry args={[0.55, 0.42, 0.85]} />
          <meshStandardMaterial color={load > 1 ? '#F97316' : '#34D399'} emissive={load > 1 ? '#C2410C' : '#047857'} emissiveIntensity={0.3} />
        </mesh>
      ))}
      {positions.map((position, index) => {
        const hit = index / REQUEST_COUNT < hitRatio / 100;
        return (
          <mesh key={index} ref={(node) => { refs.current[index] = node; }} position={[-0.8, position.y, position.z]}>
            <sphereGeometry args={[0.075, 12, 12]} />
            <meshStandardMaterial color={hit ? '#22D3EE' : '#FBBF24'} emissive={hit ? '#0891B2' : '#B45309'} emissiveIntensity={0.6} />
          </mesh>
        );
      })}
    </group>
  );
}

function IndexScene({ params, isPlaying, speed }) {
  const cursorRef = useRef(null);
  const rowCount = Number(params.tableRows ?? 500000);
  const coverage = Number(params.indexCoverage ?? 80) / 100;
  const levels = Math.max(2, Math.min(5, Math.ceil(Math.log2(Math.max(2, rowCount)) / 5)));
  const nodes = useMemo(() => {
    const result = [];
    for (let level = 0; level < levels; level += 1) {
      const count = 2 ** level;
      for (let index = 0; index < count; index += 1) {
        result.push({
          level,
          index,
          x: (index - (count - 1) / 2) * (2.5 / count),
          y: 1.15 - level * 0.62,
          z: 0,
        });
      }
    }
    return result;
  }, [levels]);

  useFrame((state) => {
    if (!cursorRef.current) return;
    const t = state.clock.elapsedTime * (isPlaying ? speed * 0.7 : 0);
    cursorRef.current.position.x = Math.sin(t) * 0.85;
    cursorRef.current.position.y = 1.15 - (Math.abs(Math.sin(t * 0.22)) * (levels - 1) * 0.62);
  });

  return (
    <group>
      {nodes.map((node, index) => (
        <group key={index}>
          {node.level > 0 && (
            <mesh
              position={[
                (nodes.find((candidate) => candidate.level === node.level - 1 && candidate.index === Math.floor(node.index / 2))?.x ?? 0),
                node.y + 0.3,
                0,
              ]}
              rotation={[0, 0, Math.atan2(node.y - (node.y + 0.62), node.x - (nodes.find((candidate) => candidate.level === node.level - 1 && candidate.index === Math.floor(node.index / 2))?.x ?? 0))]}
            >
              <cylinderGeometry args={[0.012, 0.012, 0.9, 6]} />
              <meshStandardMaterial color="#475569" />
            </mesh>
          )}
          <mesh position={[node.x, node.y, node.z]}>
            <boxGeometry args={[0.32, 0.22, 0.25]} />
            <meshStandardMaterial color={node.level === levels - 1 ? (coverage > 0.5 ? '#8B5CF6' : '#64748B') : '#22D3EE'} emissive={node.level === levels - 1 ? '#6D28D9' : '#0E7490'} emissiveIntensity={0.22} />
          </mesh>
        </group>
      ))}
      <mesh ref={cursorRef} position={[0, 1.1, 0.38]}>
        <sphereGeometry args={[0.12, 14, 14]} />
        <meshStandardMaterial color="#FBBF24" emissive="#D97706" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, -1.25, 0]}>
        <boxGeometry args={[3.5, 0.12, 1.2]} />
        <meshStandardMaterial color="#312E81" />
      </mesh>
      {Array.from({ length: 10 }, (_, index) => (
        <mesh key={`row-${index}`} position={[-1.45 + index * 0.32, -1.06, 0]}>
          <boxGeometry args={[0.22, 0.22, 0.25]} />
          <meshStandardMaterial color={index < Math.round(coverage * 10) ? '#34D399' : '#475569'} />
        </mesh>
      ))}
    </group>
  );
}

function TransactionsScene({ params, isPlaying, speed }) {
  const workerRefs = useRef([]);
  const lockRef = useRef(null);
  const contention = Number(params.contention ?? 35) / 100;
  const sessions = Number(params.concurrentSessions ?? 50);
  const hold = Number(params.lockHoldMs ?? 200);
  const positions = useMemo(
    () => Array.from({ length: WORKER_COUNT }, (_, index) => ({
      angle: (index / WORKER_COUNT) * Math.PI * 2,
      radius: 1.9 + (index % 3) * 0.18,
    })),
    []
  );

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    const movement = isPlaying ? speed * (100 / hold) : 0;
    positions.forEach((position, index) => {
      const worker = workerRefs.current[index];
      if (!worker) return;
      const angle = position.angle + time * movement * (index % 2 ? 1 : -1);
      const isWaiting = index / WORKER_COUNT < contention;
      worker.position.set(
        Math.cos(angle) * position.radius,
        isWaiting ? -0.75 + Math.sin(time + index) * 0.06 : 0.45 + Math.sin(time * 0.8 + index) * 0.15,
        Math.sin(angle) * position.radius
      );
      worker.rotation.y += delta * movement;
    });
    if (lockRef.current) {
      lockRef.current.rotation.y += delta * movement * 0.4;
      lockRef.current.material.color.set(contention > 0.7 ? '#F97316' : '#34D399');
    }
  });

  return (
    <group>
      <mesh ref={lockRef} position={[0, 0, 0]}>
        <dodecahedronGeometry args={[0.55, 1]} />
        <meshStandardMaterial color="#34D399" emissive="#047857" emissiveIntensity={0.6} metalness={0.3} roughness={0.25} />
      </mesh>
      <mesh position={[0, -1.4, 0]}>
        <cylinderGeometry args={[2.2, 2.2, 0.12, 48]} />
        <meshStandardMaterial color="#1E293B" metalness={0.2} roughness={0.65} />
      </mesh>
      {positions.map((position, index) => {
        const isWaiting = index / WORKER_COUNT < contention;
        const visible = index < Math.max(1, Math.ceil(Math.min(sessions, 200) / 12));
        return (
          <mesh
            key={index}
            visible={visible}
            ref={(node) => { workerRefs.current[index] = node; }}
            position={[Math.cos(position.angle) * position.radius, 0.4, Math.sin(position.angle) * position.radius]}
          >
            <boxGeometry args={[0.22, 0.32, 0.22]} />
            <meshStandardMaterial color={isWaiting ? '#FB7185' : '#38BDF8'} emissive={isWaiting ? '#BE123C' : '#0369A1'} emissiveIntensity={0.35} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function SystemsScene3D({ params, isPlaying, speed, kind }) {
  if (kind === 'caching') return <CachingScene params={params} isPlaying={isPlaying} speed={speed} />;
  if (kind === 'indexing') return <IndexScene params={params} isPlaying={isPlaying} speed={speed} />;
  return <TransactionsScene params={params} isPlaying={isPlaying} speed={speed} />;
}
