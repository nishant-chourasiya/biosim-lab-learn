import { useEffect, useRef } from 'react';

export default function ChemistryTopicCanvas2D({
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
      if (isPlaying && previousTime) phase = (phase + (time - previousTime) * speed / 2200) % 1;
      previousTime = time;
      const isHindi = language === 'hi';
      context.clearRect(0, 0, width, height);
      context.fillStyle = '#090f1d';
      context.fillRect(0, 0, width, height);
      context.fillStyle = '#e2e8f0';
      context.font = 'bold 16px system-ui';
      const vsepr = moduleId === 'vsepr-hybridization';
      context.fillText(
        vsepr
          ? isHindi ? 'VSEPR: electron domains' : 'VSEPR: electron domains'
          : isHindi ? 'विलयन और परासरण' : 'Solution & osmosis',
        24,
        32
      );

      if (vsepr) {
        const bondPairs = Math.round(Number(params.bondPairs ?? 4));
        const lonePairs = Math.round(Number(params.lonePairs ?? 0));
        const count = Math.max(2, Math.min(9, bondPairs + lonePairs));
        const cx = width * 0.47;
        const cy = height * 0.53;
        const radius = Math.min(width * 0.25, height * 0.28);
        for (let index = 0; index < count; index += 1) {
          const angle = (index / count) * Math.PI * 2 + phase * Math.PI * 2;
          const x = cx + Math.cos(angle) * radius;
          const y = cy + Math.sin(angle) * radius;
          context.strokeStyle = '#475569';
          context.lineWidth = 3;
          context.beginPath();
          context.moveTo(cx, cy);
          context.lineTo(x, y);
          context.stroke();
          context.fillStyle = index < bondPairs ? '#22d3ee' : '#fbbf24';
          context.shadowColor = context.fillStyle;
          context.shadowBlur = 12;
          context.beginPath();
          context.arc(x, y, 13, 0, Math.PI * 2);
          context.fill();
          context.shadowBlur = 0;
        }
        context.fillStyle = '#f8fafc';
        context.beginPath();
        context.arc(cx, cy, 20, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = '#0f172a';
        context.font = 'bold 12px system-ui';
        context.fillText('A', cx - 4, cy + 4);
        context.fillStyle = '#cbd5e1';
        context.font = '12px system-ui';
        context.fillText(isHindi ? `बंध: ${bondPairs} · एकाकी: ${lonePairs}` : `Bonding: ${bondPairs} · Lone pairs: ${lonePairs}`, 24, height - 24);
        context.fillStyle = '#67e8f9';
        context.fillText(isHindi ? 'नीला: बंधकारी युग्म' : 'Cyan: bonding domain', width * 0.66, height * 0.45);
        context.fillStyle = '#fcd34d';
        context.fillText(isHindi ? 'पीला: एकाकी युग्म' : 'Amber: lone pair', width * 0.66, height * 0.45 + 24);
      } else {
        const molality = Number(params.molality ?? 0.5);
        const vanthoff = Number(params.vanthoff ?? 2);
        const cx = width * 0.52;
        const top = height * 0.34;
        const bottom = height * 0.79;
        const beakerWidth = Math.min(width * 0.48, 260);
        context.strokeStyle = '#94a3b8';
        context.lineWidth = 4;
        context.beginPath();
        context.moveTo(cx - beakerWidth / 2, top);
        context.lineTo(cx - beakerWidth / 2, bottom);
        context.lineTo(cx + beakerWidth / 2, bottom);
        context.lineTo(cx + beakerWidth / 2, top);
        context.stroke();
        context.fillStyle = 'rgba(34, 211, 238, 0.16)';
        context.fillRect(cx - beakerWidth / 2 + 3, height * 0.56, beakerWidth - 6, bottom - height * 0.56);
        const count = Math.min(24, Math.max(4, Math.round(molality * vanthoff * 8)));
        for (let index = 0; index < count; index += 1) {
          const x = cx - beakerWidth * 0.4 + ((index * 47) % (beakerWidth * 0.8));
          const y = height * 0.58 + ((index * 31 + phase * 70) % Math.max(24, bottom - height * 0.62));
          context.fillStyle = index % 2 ? '#fbbf24' : '#34d399';
          context.beginPath();
          context.arc(x, y, 4 + (index % 2), 0, Math.PI * 2);
          context.fill();
        }
        const membraneX = cx + beakerWidth * 0.18;
        context.setLineDash([6, 5]);
        context.strokeStyle = '#c084fc';
        context.beginPath();
        context.moveTo(membraneX, height * 0.53);
        context.lineTo(membraneX, bottom);
        context.stroke();
        context.setLineDash([]);
        const arrowY = height * 0.48 + Math.sin(phase * Math.PI * 2) * 5;
        context.strokeStyle = '#f0abfc';
        context.lineWidth = 3;
        context.beginPath();
        context.moveTo(cx - beakerWidth * 0.22, arrowY);
        context.lineTo(cx + beakerWidth * 0.12, arrowY);
        context.lineTo(cx + beakerWidth * 0.06, arrowY - 7);
        context.moveTo(cx + beakerWidth * 0.12, arrowY);
        context.lineTo(cx + beakerWidth * 0.06, arrowY + 7);
        context.stroke();
        context.fillStyle = '#cbd5e1';
        context.font = '12px system-ui';
        context.fillText(isHindi ? 'विलायक का शुद्ध प्रवाह' : 'Net solvent flow', 24, height - 24);
        context.fillText(isHindi ? 'अर्धपारगम्य झिल्ली' : 'Semipermeable membrane', membraneX - 60, height * 0.88);
      }

      frameId = requestAnimationFrame(draw);
    };
    frameId = requestAnimationFrame(draw);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [moduleId, params.bondPairs, params.lonePairs, params.molality, params.vanthoff, isPlaying, speed, language, resetTick]);

  return <canvas ref={canvasRef} className="h-full w-full" aria-label={language === 'hi' ? 'रसायन विज्ञान का 2D दृश्य' : 'Chemistry 2D visualization'} />;
}
