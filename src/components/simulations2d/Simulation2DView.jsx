import { Suspense } from 'react';
import { LAZY_CANVAS_2D } from '../../modules/registry';

export default function Simulation2DView({ moduleId, params, isPlaying, speed, language, resetTick }) {
  const LazyCanvas = LAZY_CANVAS_2D[moduleId] || LAZY_CANVAS_2D['osmosis-water-potential'];

  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center bg-[#090F1D] text-xs font-mono text-cyan-300">
          Loading 2D Engine...
        </div>
      }
    >
      <LazyCanvas
        moduleId={moduleId}
        params={params}
        isPlaying={isPlaying}
        speed={speed}
        language={language}
        resetTick={resetTick}
      />
    </Suspense>
  );
}
