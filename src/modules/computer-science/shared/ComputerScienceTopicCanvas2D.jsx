import { useEffect, useRef } from 'react';

export default function ComputerScienceTopicCanvas2D({
  moduleId,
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
      if (isPlaying && previousTime) phase = (phase + (time - previousTime) * speed / 2000) % 1;
      previousTime = time;
      const isHindi = language === 'hi';
      context.clearRect(0, 0, width, height);
      context.fillStyle = '#090f1d';
      context.fillRect(0, 0, width, height);
      context.fillStyle = '#e2e8f0';
      context.font = 'bold 16px system-ui';
      const sorting = moduleId === 'sorting-pathfinding-visualizer';
      context.fillText(
        sorting
          ? isHindi ? 'Sorting और pathfinding trace' : 'Sorting & pathfinding trace'
          : isHindi ? 'Thread synchronization और locks' : 'Thread synchronization & locks',
        24,
        32
      );

      if (sorting) {
        const size = Math.max(8, Math.min(52, Math.round(Number(params.datasetSize ?? 32))));
        const strategy = Math.round(Number(params.strategy ?? 1));
        const order = Number(params.inputOrder ?? 50);
        const left = 36;
        const baseY = height * 0.78;
        const usableWidth = width - 72;
        const barWidth = usableWidth / size;
        for (let index = 0; index < size; index += 1) {
          const noise = Math.abs(Math.sin(index * 12.9898) * Math.cos(index * 4.141));
          const orderedHeight = (index + 1) / size;
          const value = orderedHeight * order / 100 + noise * (1 - order / 100);
          const barHeight = Math.max(8, value * height * 0.42);
          const active = index === Math.floor(phase * size);
          context.fillStyle = active ? '#fbbf24' : strategy === 2 ? '#a78bfa' : '#22d3ee';
          context.fillRect(left + index * barWidth, baseY - barHeight, Math.max(2, barWidth - 2), barHeight);
        }
        if (strategy === 2) {
          const cols = 8;
          const rows = 5;
          const gridLeft = width * 0.63;
          const gridTop = height * 0.28;
          const cell = Math.min(22, (width * 0.3) / cols, (height * 0.35) / rows);
          for (let row = 0; row < rows; row += 1) {
            for (let col = 0; col < cols; col += 1) {
              const isWall = (row === 1 && col > 1 && col < 6) || (row === 3 && col > 3 && col < 7);
              const isTrail = (row + col * 2) % 7 === Math.floor(phase * 7);
              context.fillStyle = isWall ? '#334155' : isTrail ? '#fbbf24' : '#164e63';
              context.fillRect(gridLeft + col * cell, gridTop + row * cell, cell - 2, cell - 2);
            }
          }
          context.fillStyle = '#86efac';
          context.fillText(isHindi ? 'मार्ग खोज' : 'Route search', gridLeft, gridTop - 8);
        }
        context.fillStyle = '#cbd5e1';
        context.font = '12px system-ui';
        context.fillText(isHindi ? 'बार की ऊँचाई = item का मान · पीला = सक्रिय चरण' : 'Bar height = item value · amber = active step', 24, height - 18);
      } else {
        const threadCount = Math.max(2, Math.min(8, Math.round(Number(params.threadCount ?? 4))));
        const lockOrder = Math.round(Number(params.lockOrder ?? 0));
        const timeoutMode = Math.round(Number(params.timeoutMode ?? 0));
        const deadlock = lockOrder === 0 && timeoutMode === 0;
        const cx = width * 0.5;
        const cy = height * 0.55;
        const radius = Math.min(width * 0.3, height * 0.32);
        context.strokeStyle = deadlock ? '#fb7185' : '#34d399';
        context.lineWidth = 3;
        context.beginPath();
        context.arc(cx, cy, radius * 0.68, 0, Math.PI * 2);
        context.stroke();
        for (let index = 0; index < threadCount; index += 1) {
          const angle = (index / threadCount) * Math.PI * 2 - Math.PI / 2;
          const x = cx + Math.cos(angle) * radius;
          const y = cy + Math.sin(angle) * radius;
          context.fillStyle = '#22d3ee';
          context.beginPath();
          context.arc(x, y, 22, 0, Math.PI * 2);
          context.fill();
          context.fillStyle = '#082f49';
          context.font = 'bold 11px system-ui';
          context.fillText(`T${index + 1}`, x - 8, y + 4);
          context.fillStyle = deadlock ? '#fb7185' : '#a78bfa';
          const tokenX = cx + Math.cos(angle + phase * Math.PI * 2) * radius * 0.68;
          const tokenY = cy + Math.sin(angle + phase * Math.PI * 2) * radius * 0.68;
          context.beginPath();
          context.arc(tokenX, tokenY, 7, 0, Math.PI * 2);
          context.fill();
        }
        context.fillStyle = deadlock ? '#fda4af' : '#86efac';
        context.font = 'bold 13px system-ui';
        context.fillText(
          deadlock
            ? isHindi ? 'Circular wait संभव' : 'Circular wait possible'
            : isHindi ? 'नीति प्रगति सुरक्षित करती है' : 'Policy allows progress',
          24,
          height - 24
        );
        context.fillStyle = '#cbd5e1';
        context.font = '12px system-ui';
        context.fillText(isHindi ? 'लॉक / resource' : 'Locks / resources', cx - 44, cy + 5);
      }
      frameId = requestAnimationFrame(draw);
    };
    frameId = requestAnimationFrame(draw);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [moduleId, params.datasetSize, params.strategy, params.inputOrder, params.threadCount, params.lockOrder, params.timeoutMode, isPlaying, speed, language, resetTick]);

  return <canvas ref={canvasRef} className="h-full w-full" aria-label={language === 'hi' ? 'कंप्यूटर विज्ञान का 2D दृश्य' : 'Computer science 2D visualization'} />;
}
