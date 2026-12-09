import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function MovingMessage({ speed, isPlaying, path = 0 }) {
  const message = useRef();
  useFrame((state) => {
    if (!message.current) return;
    const phase = state.clock.elapsedTime * speed * 0.55 + path;
    message.current.position.x = Math.sin(phase) * 2;
    message.current.position.y = path ? 0.32 : -0.32;
    message.current.visible = isPlaying;
  });
  return (
    <mesh ref={message}>
      <sphereGeometry args={[0.12, 16, 16]} />
      <meshStandardMaterial color={path ? '#c4b5fd' : '#22d3ee'} emissive={path ? '#7c3aed' : '#0891b2'} emissiveIntensity={0.8} />
    </mesh>
  );
}

export default function WebTopicScene3D({ moduleId, params = {}, isPlaying = true, speed = 1 }) {
  const isRealtime = moduleId === 'rest-vs-websockets-lab';
  const clients = Math.max(2, Math.min(8, Math.ceil(Number(params.activeClients ?? 100) / 125)));
  const csrfChecks = Number(params.csrfChecks ?? 85);
  const originPolicy = Math.round(Number(params.originPolicy ?? 1));
  const requestBurst = Number(params.requestBurst ?? 60);
  const weakControls = originPolicy === 0 || csrfChecks < 50 || requestBurst > 120;

  return (
    <group>
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 4, 4]} intensity={1.4} color="#67e8f9" />
      {isRealtime ? (
        <group>
          <mesh position={[-2, 0, 0]}>
            <boxGeometry args={[0.72, 0.82, 0.58]} />
            <meshStandardMaterial color="#0e7490" />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.66, 0.96, 0.66]} />
            <meshStandardMaterial color="#7c3aed" />
          </mesh>
          <mesh position={[2, 0, 0]}>
            <boxGeometry args={[0.82, 1.15, 0.72]} />
            <meshStandardMaterial color="#059669" />
          </mesh>
          <MovingMessage speed={speed} isPlaying={isPlaying} />
          <MovingMessage speed={speed * 0.7} isPlaying={isPlaying} path={1} />
          {Array.from({ length: clients }, (_, index) => (
            <mesh key={index} position={[-2.8 + (index % 4) * 0.28, -1.1 - Math.floor(index / 4) * 0.25, 0.2]}>
              <sphereGeometry args={[0.08, 12, 12]} />
              <meshStandardMaterial color="#67e8f9" />
            </mesh>
          ))}
        </group>
      ) : (
        <group>
          {[-2.1, 0, 2.1].map((x, index) => (
            <mesh key={x} position={[x, 0, 0]}>
              <boxGeometry args={[0.9, 0.92, 0.75]} />
              <meshStandardMaterial color={index === 0 && originPolicy === 0 ? '#fb7185' : ['#22d3ee', '#a78bfa', '#34d399'][index]} />
            </mesh>
          ))}
          <mesh position={[0, 0.9, 0]}>
            <octahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial color={weakControls ? '#fb7185' : '#34d399'} wireframe />
          </mesh>
          <MovingMessage speed={speed} isPlaying={isPlaying} />
          {Array.from({ length: Math.min(8, Math.ceil(requestBurst / 25)) }, (_, index) => (
            <mesh key={index} position={[-2.2 + (index % 4) * 0.25, -0.9 - Math.floor(index / 4) * 0.25, 0.15]}>
              <sphereGeometry args={[0.07, 12, 12]} />
              <meshStandardMaterial color={index > 4 ? '#fb7185' : '#fbbf24'} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}
