import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { computeInteractiveModel } from './computeInteractiveModel.js';

export default function InteractiveScene3D({ moduleId, params, isPlaying, speed }) {
  const refs = useRef([]);
  const { derived } = computeInteractiveModel(moduleId, params);
  const count = ['api-integration-lab', 'authentication-simulator'].includes(moduleId)
    ? 20
    : 18;
  const isVesselModule = ['acid-base-titration', 'electrochemistry-lab', 'ionic-equilibrium-ph'].includes(moduleId);
  const isTree = [
    'html-playground',
    'react-component-builder',
    'data-structures-visualizer',
    'compiler-design-simulator',
    'database-query-practice',
  ].includes(moduleId);
  const isBoxModule = [
    'html-playground',
    'css-sandbox',
    'react-component-builder',
    'docker-deployment-lab',
    'cicd-pipeline-simulator',
  ].includes(moduleId);
  const nodes = useMemo(
    () => Array.from({ length: count }, (_, index) => {
      if (isTree) {
        const level = Math.floor(Math.log2(index + 1));
        const firstAtLevel = 2 ** level - 1;
        const indexInLevel = index - firstAtLevel;
        const levelSize = 2 ** level;
        return {
          angle: index * 0.71,
          x: (indexInLevel - (levelSize - 1) / 2) * Math.max(0.28, 2.8 / levelSize),
          y: 1.35 - level * 0.55,
          z: 0,
        };
      }
      if (moduleId === 'css-sandbox' || moduleId === 'docker-deployment-lab') {
        if (moduleId === 'docker-deployment-lab' && index >= 9) {
          return {
            angle: index * 0.71,
            x: 0.65 + ((index - 9) % 3) * 0.48,
            y: -0.45 + Math.floor((index - 9) / 3) * 0.55,
            z: -0.25 + ((index - 9) % 2) * 0.35,
          };
        }
        return {
          angle: index * 0.71,
          x: moduleId === 'css-sandbox' ? 0 : -0.35,
          y: (index % 9) * 0.34 - 1.3,
          z: moduleId === 'css-sandbox' ? (index % 3) * 0.28 : 0,
        };
      }
      if (moduleId === 'javascript-practice') {
        return {
          angle: index * 0.71,
          x: index < 9 ? -0.9 + (index % 3) * 0.4 : 0.55 + ((index - 9) % 3) * 0.4,
          y: index < 9 ? (index % 3) * 0.48 - 0.6 : ((index - 9) % 6) * 0.3 - 0.75,
          z: index < 9 ? 0.2 : -0.3,
        };
      }
      if (moduleId === 'api-integration-lab' || moduleId === 'authentication-simulator') {
        const stage = Math.floor(index / 4);
        return {
          angle: index * 0.71,
          x: -1.8 + stage * 1.2,
          y: ((index % 4) - 1.5) * 0.42,
          z: Math.sin(index) * 0.3,
        };
      }
      if (moduleId === 'mern-stack-project-lab') {
        const tier = Math.floor(index / 6);
        return {
          angle: index * 0.71,
          x: -1.5 + tier * 1.5,
          y: ((index % 6) - 2.5) * 0.42,
          z: Math.sin(index * 1.2) * 0.35,
        };
      }
      if (moduleId === 'cicd-pipeline-simulator') {
        const stage = index % 5;
        return {
          angle: index * 0.71,
          x: -2 + stage * 1,
          y: Math.floor(index / 5) * 0.55 - 0.45,
          z: Math.sin(index) * 0.28,
        };
      }
      if (moduleId === 'system-design-playground') {
        const angle = (index / count) * Math.PI * 2;
        return {
          angle,
          x: Math.cos(angle) * (index % 3 === 0 ? 2 : 1.25),
          y: Math.sin(angle) * 0.9,
          z: Math.sin(angle * 2) * 0.65,
        };
      }
      if (moduleId === 'os-scheduler-memory') {
        return {
          angle: index * 0.71,
          x: index < 6 ? -1.5 + (index % 3) * 0.55 : -1.2 + ((index - 6) % 6) * 0.48,
          y: index < 6 ? 0.65 : -0.55 - Math.floor((index - 6) / 6) * 0.42,
          z: index < 6 ? 0.2 : -0.45,
        };
      }
      if (moduleId === 'ai-ml-playground') {
        return {
          angle: index * 0.71,
          x: ((index * 7) % 13) / 4 - 1.5,
          y: ((index * 5) % 11) / 5 - 1,
          z: ((index * 3) % 9) / 3 - 1,
        };
      }
      if (moduleId === 'networking-packet-flow') {
        const angle = (index / count) * Math.PI * 2;
        return { angle, x: Math.cos(angle) * 2, y: Math.sin(angle) * 0.8, z: Math.sin(angle * 2) * 0.5 };
      }
      return {
        angle: index * 0.71,
        x: ((index % 6) - 2.5) * 0.48,
        y: Math.floor(index / 6) * 0.7 - 0.6 + Math.sin(index) * 0.12,
        z: Math.sin(index * 1.8) * 0.35,
      };
    }),
    [moduleId]
  );
  const links = useMemo(
    () => nodes.flatMap((node, index) => {
      if (isTree) {
        if (index === 0) return [];
        return [[nodes[Math.floor((index - 1) / 2)], node]];
      }
      if (moduleId === 'networking-packet-flow') {
        return [[node, nodes[(index + 1) % nodes.length]]];
      }
      if (moduleId === 'ai-ml-playground') return [];
      if (moduleId === 'system-design-playground') {
        return [[node, nodes[(index + 3) % nodes.length]]];
      }
      if (moduleId === 'api-integration-lab' || moduleId === 'authentication-simulator') {
        if (index >= nodes.length - 4) return [];
        return [[node, nodes[index + 4]]];
      }
      if (moduleId === 'mern-stack-project-lab') {
        if (index >= nodes.length - 6) return [];
        return [[node, nodes[index + 6]]];
      }
      if (moduleId === 'cicd-pipeline-simulator') {
        if (index % 5 === 4 || index >= nodes.length - 1) return [];
        return [[node, nodes[index + 1]]];
      }
      if (moduleId === 'docker-deployment-lab') {
        if (index === 8 || index === nodes.length - 1) return [];
        return [[node, nodes[index + 1]]];
      }
      if (moduleId === 'javascript-practice') {
        if (index === 8 || index === 11 || index === 14 || index === 17) return [];
        return [[node, nodes[index + 1]]];
      }
      if (moduleId === 'css-sandbox') {
        if (index >= 8) return [];
        return [[node, nodes[index + 1]]];
      }
      if (index < nodes.length - 1 && (moduleId !== 'os-scheduler-memory' || Math.floor(index / 6) === Math.floor((index + 1) / 6))) {
        return [[node, nodes[index + 1]]];
      }
      return [];
    }),
    [isTree, moduleId, nodes]
  );

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    refs.current.forEach((node, index) => {
      if (!node) return;
      const phase = time * (isPlaying ? speed * 0.65 : 0) + nodes[index].angle;
      node.position.y = nodes[index].y + Math.sin(phase * 2) * 0.13;
      node.rotation.y += delta * (isPlaying ? speed * 0.25 : 0);
    });
  });

  return (
    <group>
      {isVesselModule && (
        <mesh position={[0, 0, -0.15]}>
          <cylinderGeometry args={[1.25, 0.9, 2.4, 32, 1, true]} />
          <meshPhysicalMaterial color="#7DD3FC" transparent opacity={0.1} roughness={0.2} side={2} depthWrite={false} />
        </mesh>
      )}
      {links.map(([from, to], index) => {
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const dz = to.z - from.z;
        const length = Math.hypot(dx, dy, dz);
        return (
          <mesh
            key={`link-${index}`}
            position={[(from.x + to.x) / 2, (from.y + to.y) / 2, (from.z + to.z) / 2]}
            rotation={[0, 0, Math.atan2(dx, dy)]}
          >
            <cylinderGeometry args={[0.012, 0.012, length, 6]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
        );
      })}
      {nodes.map((node, index) => (
        <group key={index}>
          <mesh
            ref={(element) => { refs.current[index] = element; }}
            position={[node.x, node.y, node.z]}
            scale={0.75 + ((index + derived.metrics[0]) % 5) * 0.08}
          >
            {isBoxModule ? (
              <boxGeometry args={[0.25, 0.2, 0.18]} />
            ) : (
              <sphereGeometry args={[0.13, 16, 16]} />
            )}
            <meshStandardMaterial
              color={
                moduleId === 'acid-base-titration' && index < 6
                  ? { red: '#F87171', yellow: '#FBBF24', green: '#34D399', pink: '#F472B6' }[derived.indicatorColor]
                  : index < Math.round(derived.progress / 6) ? '#34D399' : '#22D3EE'
              }
              emissive={index < Math.round(derived.progress / 6) ? '#047857' : '#0E7490'}
              emissiveIntensity={0.42}
              roughness={0.3}
              metalness={0.12}
            />
          </mesh>
        </group>
      ))}
      <mesh position={[0, -1.35, 0]}>
        <cylinderGeometry args={[1.3, 1.3, 0.08, 32]} />
        <meshStandardMaterial color="#164E63" metalness={0.2} roughness={0.4} />
      </mesh>
    </group>
  );
}
