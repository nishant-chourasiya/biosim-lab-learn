import { useEffect, useRef } from 'react';

export default function NerveImpulseCanvas2D({
  params = {},
  isPlaying = true,
  speed = 1,
  language = 'en',
  resetTick = 0,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;

    let frameId;
    let phase = 0;
    let previousTime = 0;
    let width = 0;
    let height = 0;
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const draw = (time) => {
      const stimulus = Number(params.stimulus ?? 65);
      const myelination = Number(params.myelination ?? 75);
      const release = Number(params.releaseProbability ?? 70);
      const fires = stimulus >= 20;
      const isHindi = language === 'hi';
      if (isPlaying && previousTime) phase = (phase + (time - previousTime) * speed / 2300) % 1;
      previousTime = time;

      context.clearRect(0, 0, width, height);
      context.fillStyle = '#090f1d';
      context.fillRect(0, 0, width, height);
      context.fillStyle = '#e2e8f0';
      context.font = 'bold 16px system-ui';
      context.fillText(isHindi ? 'तंत्रिका आवेग और सिनेप्स' : 'Nerve impulse & synapse', 24, 32);

      const left = 42;
      const right = width - 94;
      const centerY = height * 0.52;
      const terminalX = right - 28;
      const cleftX = right + 10;
      const nodeCount = 7;
      context.strokeStyle = '#64748b';
      context.lineWidth = 7;
      context.beginPath();
      context.moveTo(left, centerY);
      context.lineTo(terminalX, centerY);
      context.stroke();

      for (let index = 0; index < nodeCount; index += 1) {
        const x = left + 18 + index * ((terminalX - left - 36) / (nodeCount - 1));
        context.fillStyle = `rgba(34, 211, 238, ${0.12 + myelination / 150})`;
        context.beginPath();
        context.roundRect(x - 16, centerY - 13, 32, 26, 13);
        context.fill();
        context.fillStyle = '#a5f3fc';
        context.beginPath();
        context.arc(x, centerY, 3.5, 0, Math.PI * 2);
        context.fill();
      }

      if (fires) {
        const pulseX = left + 18 + phase * (terminalX - left - 36);
        context.shadowBlur = 18;
        context.shadowColor = '#fbbf24';
        context.fillStyle = '#fbbf24';
        context.beginPath();
        context.arc(pulseX, centerY, 10, 0, Math.PI * 2);
        context.fill();
        context.shadowBlur = 0;
      }

      context.fillStyle = '#a78bfa';
      context.beginPath();
      context.arc(terminalX, centerY, 18, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = '#475569';
      context.setLineDash([5, 5]);
      context.beginPath();
      context.moveTo(cleftX, centerY - 44);
      context.lineTo(cleftX, centerY + 44);
      context.stroke();
      context.setLineDash([]);

      const vesicleCount = Math.max(1, Math.round(release / 20));
      for (let index = 0; index < vesicleCount; index += 1) {
        const y = centerY - 26 + index * 13;
        context.fillStyle = '#f0abfc';
        context.beginPath();
        context.arc(terminalX - 7, y, 4, 0, Math.PI * 2);
        context.fill();
      }
      if (fires && release > 0) {
        const particleX = cleftX + 16 + ((phase * 2) % 1) * 55;
        context.fillStyle = '#34d399';
        context.beginPath();
        context.arc(particleX, centerY + Math.sin(phase * Math.PI * 8) * 12, 5, 0, Math.PI * 2);
        context.fill();
      }
      context.fillStyle = '#cbd5e1';
      context.font = '12px system-ui';
      context.fillText(isHindi ? 'माइलिनयुक्त अक्षतंतु' : 'Myelinated axon', left, centerY + 52);
      context.fillText(isHindi ? 'सिनेप्टिक दरार' : 'Synaptic cleft', cleftX - 30, centerY + 74);
      context.fillStyle = fires ? '#86efac' : '#fca5a5';
      context.fillText(
        fires
          ? isHindi ? 'क्रियाविभव चल रहा है' : 'Action potential propagating'
          : isHindi ? 'उद्दीपन threshold से कम' : 'Stimulus is below threshold',
        left,
        height - 24
      );

      frameId = requestAnimationFrame(draw);
    };
    frameId = requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [params.stimulus, params.myelination, params.releaseProbability, isPlaying, speed, language, resetTick]);

  return <canvas ref={canvasRef} className="h-full w-full" aria-label={language === 'hi' ? 'तंत्रिका आवेग का 2D दृश्य' : '2D nerve impulse visualization'} />;
}
