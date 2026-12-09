import { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { LAZY_SCENE_3D } from '../../modules/registry';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#090F1D] text-slate-300 p-6 text-center">
          <p className="text-sm font-semibold text-amber-400 mb-1">
            3D WebGL Renderer Unavailable
          </p>
          <p className="text-xs text-slate-400">
            Please switch to 2D View or enable hardware acceleration in your browser.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function Simulation3DView({ moduleId, params, isPlaying, speed, resetTick, dragHint }) {
  const LazyScene = LAZY_SCENE_3D[moduleId] || LAZY_SCENE_3D['osmosis-water-potential'];

  return (
    <WebGLErrorBoundary>
      <div className="relative w-full h-full bg-[#090F1D]">
        <Canvas
          key={moduleId}
          dpr={[1, 2]}
          camera={{ position: [0, 0.8, 5.4], fov: 46 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.setClearColor('#090F1D');
          }}
        >
          <ambientLight intensity={0.65} />
          <directionalLight position={[5, 6, 5]} intensity={1.25} color="#F8FAFC" />
          <pointLight position={[-4, -3, 4]} intensity={0.7} color="#06B6D4" />
          <pointLight position={[4, 2, -4]} intensity={0.5} color="#10B981" />

          <Suspense fallback={null}>
            <LazyScene
              moduleId={moduleId}
              params={params}
              isPlaying={isPlaying}
              speed={speed}
              resetTick={resetTick}
            />
          </Suspense>

          <OrbitControls
            enableDamping
            dampingFactor={0.08}
            minDistance={2.5}
            maxDistance={10}
          />
        </Canvas>

        <div className="pointer-events-none absolute bottom-2.5 right-3 rounded-md bg-slate-900/80 border border-slate-700/60 px-2.5 py-1 text-[11px] font-medium text-slate-300 backdrop-blur-sm">
          {dragHint}
        </div>
      </div>
    </WebGLErrorBoundary>
  );
}
