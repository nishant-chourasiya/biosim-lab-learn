import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function SortingBars({ size, isPlaying, speed }) {
  const bars = useRef([]);
  useFrame((state, delta) => {
    if (!isPlaying) return;
    bars.current.forEach((bar, index) => {
      if (!bar) return;
      const wave = Math.abs(Math.sin(state.clock.elapsedTime * speed + index * 0.43));
      bar.scale.y = 0.45 + wave * 1.2;
      bar.position.y = -0.7 + bar.scale.y * 0.5;
    });
  });
  return (
    <group>
      {Array.from({ length: size }, (_, index) => (
        <mesh
          key={index}
          ref={(node) => { bars.current[index] = node; }}
          position={[(index - (size - 1) / 2) * 0.15, -0.15, 0]}
          scale={[0.11, 0.8, 0.11]}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={index % 5 === 0 ? '#fbbf24' : '#22d3ee'} />
        </mesh>
      ))}
    </group>
  );
}

function TravelingMarker({ active, speed }) {
  const marker = useRef();
  useFrame((state) => {
    if (!marker.current) return;
    marker.current.position.x = Math.sin(state.clock.elapsedTime * speed * 0.8) * 1.65;
    marker.current.position.y = Math.cos(state.clock.elapsedTime * speed * 0.5) * 0.65;
    marker.current.visible = active;
  });
  return (
    <mesh ref={marker}>
      <sphereGeometry args={[0.13, 18, 18]} />
      <meshStandardMaterial color="#fbbf24" emissive="#d97706" emissiveIntensity={1} />
    </mesh>
  );
}

export default function ComputerScienceTopicScene3D({ moduleId, params = {}, isPlaying = true, speed = 1 }) {
  const isSorting = moduleId === 'sorting-pathfinding-visualizer';
  const size = Math.max(8, Math.min(24, Math.round(Number(params.datasetSize ?? 32) / 2)));
  const threads = Math.max(2, Math.min(8, Math.round(Number(params.threadCount ?? 4))));
  const deadlockRisk = Number(params.lockOrder ?? 0) === 0 && Number(params.timeoutMode ?? 0) === 0;

  return (
    <group>
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 4, 4]} intensity={1.3} color="#67e8f9" />
      {isSorting ? (
        <group>
          <SortingBars size={size} isPlaying={isPlaying} speed={speed} />
          <TravelingMarker active={isPlaying} speed={speed} />
        </group>
      ) : (
        <group>
          {Array.from({ length: threads }, (_, index) => {
            const angle = (index / threads) * Math.PI * 2;
            const x = Math.cos(angle) * 1.7;
            const z = Math.sin(angle) * 1.7;
            return (
              <group key={index} position={[x, 0, z]}>
                <mesh>
                  <sphereGeometry args={[0.25, 20, 20]} />
                  <meshStandardMaterial color="#22d3ee" />
                </mesh>
                <mesh position={[-x * 0.35, 0, -z * 0.35]}>
                  <boxGeometry args={[0.28, 0.28, 0.28]} />
                  <meshStandardMaterial color={deadlockRisk ? '#fb7185' : '#a78bfa'} />
                </mesh>
              </group>
            );
          })}
          <TravelingMarker active={isPlaying} speed={speed} />
        </group>
      )}
    </group>
  );
}
