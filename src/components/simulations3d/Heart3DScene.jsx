import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computeHeartModel } from '../../simulations/models';

export default function Heart3DScene({ params, isPlaying, speed, resetTick }) {
  const { derived } = computeHeartModel(params);
  const phaseRef = useRef(0);
  const raRef = useRef();
  const laRef = useRef();
  const rvRef = useRef();
  const lvRef = useRef();
  const aortaRef = useRef();
  const blueDotsRef = useRef([]);
  const redDotsRef = useRef([]);

  useEffect(() => {
    phaseRef.current = 0;
  }, [resetTick]);

  // Smooth anatomical vessel curves
  const { venaCavaCurve, pulmArteryCurve, pulmVeinCurve, aortaCurve } = useMemo(() => {
    const venaCava = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.3, 1.9, -0.2),
      new THREE.Vector3(-0.9, 1.1, -0.1),
      new THREE.Vector3(-0.75, 0.55, 0.0),
    ]);
    const pulmArtery = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.4, -0.3, 0.3),
      new THREE.Vector3(-0.2, 0.7, 0.4),
      new THREE.Vector3(-0.8, 1.45, 0.25),
      new THREE.Vector3(-1.6, 1.35, 0.0),
    ]);
    const pulmVein = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.65, 0.9, -0.15),
      new THREE.Vector3(1.1, 0.7, -0.05),
      new THREE.Vector3(0.7, 0.55, 0.0),
    ]);
    const aorta = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.35, -0.35, 0.15),
      new THREE.Vector3(0.25, 0.9, 0.15),
      new THREE.Vector3(0.55, 1.65, 0.05),
      new THREE.Vector3(1.25, 1.5, -0.15),
      new THREE.Vector3(1.5, 0.3, -0.3),
    ]);
    return {
      venaCavaCurve: venaCava,
      pulmArteryCurve: pulmArtery,
      pulmVeinCurve: pulmVein,
      aortaCurve: aorta,
    };
  }, []);

  const geometries = useMemo(() => {
    const venaGeo = new THREE.TubeGeometry(venaCavaCurve, 24, 0.2, 12, false);
    const pulmArtGeo = new THREE.TubeGeometry(pulmArteryCurve, 28, 0.17, 12, false);
    const pulmVeinGeo = new THREE.TubeGeometry(pulmVeinCurve, 20, 0.16, 12, false);
    const aortaGeo = new THREE.TubeGeometry(aortaCurve, 32, 0.22, 14, false);
    return { venaGeo, pulmArtGeo, pulmVeinGeo, aortaGeo };
  }, [venaCavaCurve, pulmArteryCurve, pulmVeinCurve, aortaCurve]);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  // Oxygenated color shifts based on SpO2
  const oxyColor = useMemo(() => {
    const t = Math.max(0, Math.min(1, (derived.spo2 - 60) / 40));
    return new THREE.Color().setRGB(0.55 + t * 0.42, 0.2 + t * 0.05, 0.55 - t * 0.22);
  }, [derived.spo2]);

  const blueParticles = useMemo(() => Array.from({ length: 14 }, (_, i) => i / 14), []);
  const redParticles = useMemo(() => Array.from({ length: 14 }, (_, i) => i / 14), []);

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);
    if (isPlaying) {
      phaseRef.current = (phaseRef.current + dt * (derived.hr / 60) * speed) % 1;
    }

    const ph = phaseRef.current;
    const atrialContract =
      ph >= 0.08 && ph < 0.24 ? Math.sin(((ph - 0.08) / 0.16) * Math.PI) * 0.15 : 0;
    const ventContract =
      ph >= 0.26 && ph < 0.52 ? Math.sin(((ph - 0.26) / 0.26) * Math.PI) * 0.18 : 0;

    if (raRef.current) raRef.current.scale.setScalar(1 - atrialContract);
    if (laRef.current) laRef.current.scale.setScalar(1 - atrialContract);
    if (rvRef.current) rvRef.current.scale.set(1 - ventContract, 1 - ventContract * 0.7, 1 - ventContract);
    if (lvRef.current) lvRef.current.scale.set(1 - ventContract, 1 - ventContract * 0.7, 1 - ventContract);

    // Resistance constricts aortic scale slightly
    if (aortaRef.current) {
      const constrict = Math.max(0.7, 1.15 - (derived.res - 0.5) * 0.22);
      aortaRef.current.scale.set(constrict, 1, constrict);
    }

    const flowOffset = (phaseRef.current * (derived.cardiacOutput / 5.2)) % 1;

    // Move blue particles along vena cava -> pulm artery
    blueParticles.forEach((base, idx) => {
      const mesh = blueDotsRef.current[idx];
      if (!mesh) return;
      const t = (base + flowOffset) % 1;
      const pos = t < 0.45 ? venaCavaCurve.getPoint(t / 0.45) : pulmArteryCurve.getPoint((t - 0.45) / 0.55);
      mesh.position.copy(pos);
    });

    // Move red particles along pulm vein -> aorta
    redParticles.forEach((base, idx) => {
      const mesh = redDotsRef.current[idx];
      if (!mesh) return;
      const t = (base + flowOffset) % 1;
      const pos = t < 0.35 ? pulmVeinCurve.getPoint(t / 0.35) : aortaCurve.getPoint((t - 0.35) / 0.65);
      mesh.position.copy(pos);
    });
  });

  return (
    <group position={[0, -0.35, 0]}>
      {/* Right Atrium (viewer left-top) */}
      <mesh ref={raRef} position={[-0.65, 0.45, 0]}>
        <sphereGeometry args={[0.52, 28, 28]} />
        <meshPhysicalMaterial color="#0284C7" roughness={0.3} metalness={0.05} transparent opacity={0.82} />
      </mesh>

      {/* Right Ventricle (viewer left-bottom) */}
      <mesh ref={rvRef} position={[-0.45, -0.45, 0.08]} rotation={[0, 0, 0.2]}>
        <capsuleGeometry args={[0.45, 0.65, 16, 24]} />
        <meshPhysicalMaterial color="#0EA5E9" roughness={0.28} metalness={0.05} transparent opacity={0.86} />
      </mesh>

      {/* Left Atrium (viewer right-top) */}
      <mesh ref={laRef} position={[0.65, 0.45, 0]}>
        <sphereGeometry args={[0.52, 28, 28]} />
        <meshPhysicalMaterial color={oxyColor} roughness={0.3} metalness={0.05} transparent opacity={0.82} />
      </mesh>

      {/* Left Ventricle (viewer right-bottom, thick muscular chamber) */}
      <mesh ref={lvRef} position={[0.45, -0.5, 0.05]} rotation={[0, 0, -0.22]}>
        <capsuleGeometry args={[0.5, 0.78, 16, 24]} />
        <meshPhysicalMaterial color={oxyColor} roughness={0.25} metalness={0.08} transparent opacity={0.9} />
      </mesh>

      {/* Great Vessels */}
      <mesh geometry={geometries.venaGeo}>
        <meshPhysicalMaterial color="#0369A1" transparent opacity={0.48} roughness={0.35} />
      </mesh>
      <mesh geometry={geometries.pulmArtGeo}>
        <meshPhysicalMaterial color="#0284C7" transparent opacity={0.5} roughness={0.35} />
      </mesh>
      <mesh geometry={geometries.pulmVeinGeo}>
        <meshPhysicalMaterial color={oxyColor} transparent opacity={0.48} roughness={0.35} />
      </mesh>
      <mesh ref={aortaRef} geometry={geometries.aortaGeo}>
        <meshPhysicalMaterial color={oxyColor} transparent opacity={0.55} roughness={0.3} />
      </mesh>

      {/* Deoxygenated Blue Particles */}
      {blueParticles.map((_, idx) => (
        <mesh key={`b-${idx}`} ref={(el) => (blueDotsRef.current[idx] = el)}>
          <sphereGeometry args={[0.085, 12, 12]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.8} />
        </mesh>
      ))}

      {/* Oxygenated Red Particles */}
      {redParticles.map((_, idx) => (
        <mesh key={`r-${idx}`} ref={(el) => (redDotsRef.current[idx] = el)}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshStandardMaterial color={oxyColor} emissive={oxyColor} emissiveIntensity={0.7} />
        </mesh>
      ))}
    </group>
  );
}
