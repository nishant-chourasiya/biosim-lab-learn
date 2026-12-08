import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { computeOsmosisModel } from '../../simulations/models';

export default function Osmosis3DScene({ params, isPlaying, speed, resetTick }) {
  const { derived } = computeOsmosisModel(params);
  const rbcRef = useRef();
  const currentVolRef = useRef(100);
  const waterRefs = useRef([]);
  const saltRefs = useRef([]);

  useEffect(() => {
    currentVolRef.current = 100;
  }, [resetTick]);

  // High-res Sphere Geometry whose vertices are dynamically morphed into biconcave / swollen / crenated RBC
  const { rbcGeometry, basePositions } = useMemo(() => {
    const geo = new THREE.SphereGeometry(1.35, 48, 36);
    const base = Float32Array.from(geo.attributes.position.array);
    return { rbcGeometry: geo, basePositions: base };
  }, []);

  useEffect(() => {
    return () => {
      rbcGeometry.dispose();
    };
  }, [rbcGeometry]);

  const waterParticles = useMemo(
    () =>
      Array.from({ length: 32 }, (_, i) => ({
        angle: (i / 32) * Math.PI * 2,
        yOffset: ((i % 7) - 3) * 0.4,
        radius: 1.4 + (i % 5) * 0.35,
        speed: 0.7 + (i % 4) * 0.25,
      })),
    []
  );

  const saltParticles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        angle: (i / 24) * Math.PI * 2 + 0.3,
        yOffset: ((i % 5) - 2) * 0.55,
        radius: 2.35 + (i % 3) * 0.45,
      })),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta);
    const t = state.clock.elapsedTime;

    if (isPlaying) {
      const rate = 1.6 * (derived.permeability / 65) * speed;
      currentVolRef.current +=
        (derived.cellVolume - currentVolRef.current) * Math.min(1, dt * rate);
    }

    const vol = currentVolRef.current;
    // Update vertex positions for biconcave -> swollen -> crenated morphing
    const posAttr = rbcGeometry.attributes.position;
    const arr = posAttr.array;

    // 100% -> biconcave disc; >125% -> sphere; <85% -> spiky crenation
    const scaleFactor = 0.72 + (vol / 100) * 0.32;
    const biconcaveDepth = Math.max(0, 1 - Math.max(0, vol - 100) / 38) * 0.55;
    const crenationAmp = vol < 88 ? ((88 - vol) / 36) * 0.16 : 0;

    for (let i = 0; i < arr.length; i += 3) {
      const bx = basePositions[i];
      const by = basePositions[i + 1];
      const bz = basePositions[i + 2];
      const rXZ = Math.sqrt(bx * bx + bz * bz) / 1.35;

      // Biconcave profile pinches center along Y axis
      const pinchY = 1 - biconcaveDepth * Math.exp(-rXZ * rXZ * 3.2) - 0.38 * (1 - Math.max(0, vol - 105) / 50);
      // Crenation spikes
      const spike =
        crenationAmp *
        (Math.sin(bx * 6.5) * Math.cos(by * 6.5) * Math.sin(bz * 6.5));

      arr[i] = bx * scaleFactor * (1 + spike);
      arr[i + 1] = by * scaleFactor * Math.max(0.28, pinchY) * (1 + spike);
      arr[i + 2] = bz * scaleFactor * (1 + spike);
    }
    posAttr.needsUpdate = true;
    rbcGeometry.computeVertexNormals();

    if (rbcRef.current) {
      rbcRef.current.rotation.y += dt * 0.25 * (isPlaying ? speed : 0);
      rbcRef.current.rotation.x = 0.38;
      if (derived.lysisRisk && isPlaying) {
        rbcRef.current.position.x = Math.sin(t * 28) * 0.04;
      } else {
        rbcRef.current.position.x = 0;
      }
    }

    // Animate water molecules moving inward or outward based on waterFlux
    const thermalSpeed = (0.4 + derived.temp / 38) * (isPlaying ? speed : 0);
    waterParticles.forEach((wp, idx) => {
      const mesh = waterRefs.current[idx];
      if (!mesh) return;
      const fluxDir = derived.waterFlux; // + inward, - outward
      const cycle = ((t * wp.speed * (0.6 + Math.abs(fluxDir) * 0.08) * (isPlaying ? speed : 0.2)) + idx * 0.17) % 1;
      let r = wp.radius;
      if (fluxDir > 0.3) {
        r = 3.0 - cycle * 1.9; // moving inward
      } else if (fluxDir < -0.3) {
        r = 1.1 + cycle * 2.0; // moving outward
      } else {
        r = 1.65 + Math.sin(t * wp.speed * thermalSpeed + idx) * 0.55;
      }
      const a = wp.angle + t * 0.25 * (isPlaying ? speed : 0);
      mesh.position.set(Math.cos(a) * r, wp.yOffset, Math.sin(a) * r);
    });

    // Salt ions outside
    const visibleSaltCount = Math.round((derived.externalSalt / 2.0) * 24);
    saltParticles.forEach((sp, idx) => {
      const mesh = saltRefs.current[idx];
      if (!mesh) return;
      mesh.visible = idx < visibleSaltCount;
      const a = sp.angle - t * 0.18 * (isPlaying ? speed : 0);
      mesh.position.set(Math.cos(a) * sp.radius, sp.yOffset, Math.sin(a) * sp.radius);
    });
  });

  return (
    <group>
      {/* Dynamic Morphing 3D Red Blood Cell */}
      <mesh ref={rbcRef} geometry={rbcGeometry}>
        <meshPhysicalMaterial
          color={derived.lysisRisk ? '#FB7185' : '#E11D48'}
          emissive={derived.lysisRisk ? '#F43F5E' : '#881337'}
          emissiveIntensity={derived.lysisRisk ? 0.55 : 0.2}
          roughness={0.28}
          metalness={0.05}
        />
      </mesh>

      {/* Water Molecules (Cyan) */}
      {waterParticles.map((_, idx) => (
        <mesh key={`w-${idx}`} ref={(el) => (waterRefs.current[idx] = el)}>
          <sphereGeometry args={[0.075, 10, 10]} />
          <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.6} />
        </mesh>
      ))}

      {/* Salt Ions (Amber) */}
      {saltParticles.map((_, idx) => (
        <mesh key={`s-${idx}`} ref={(el) => (saltRefs.current[idx] = el)}>
          <octahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial color="#F59E0B" emissive="#D97706" emissiveIntensity={0.4} />
        </mesh>
      ))}
    </group>
  );
}
