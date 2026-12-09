import { useEffect, useRef } from 'react';

export default function WebTopicCanvas2D({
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
      const isRealtime = moduleId === 'rest-vs-websockets-lab';
      context.clearRect(0, 0, width, height);
      context.fillStyle = '#090f1d';
      context.fillRect(0, 0, width, height);
      context.fillStyle = '#e2e8f0';
      context.font = 'bold 16px system-ui';
      context.fillText(
        isRealtime
          ? isHindi ? 'REST polling बनाम WebSocket push' : 'REST polling vs WebSocket push'
          : isHindi ? 'वेब सुरक्षा अनुरोध जाँच' : 'Web security request checks',
        24,
        32
      );

      if (isRealtime) {
        const frequency = Number(params.updateFrequency ?? 5);
        const clients = Number(params.activeClients ?? 100);
        const payload = Number(params.payloadKB ?? 12);
        const left = 72;
        const right = width - 72;
        const y1 = height * 0.39;
        const y2 = height * 0.68;
        context.font = 'bold 13px system-ui';
        context.fillStyle = '#67e8f9';
        context.fillText(`REST · ${clients} clients · ${frequency}/s`, left, y1 - 24);
        context.fillStyle = '#a78bfa';
        context.fillText(isHindi ? 'WebSocket · persistent channel' : 'WebSocket · persistent channel', left, y2 - 24);
        for (let lane = 0; lane < 2; lane += 1) {
          const y = lane ? y2 : y1;
          context.strokeStyle = lane ? '#7c3aed' : '#0e7490';
          context.lineWidth = 3;
          context.beginPath();
          context.moveTo(left, y);
          context.lineTo(right, y);
          context.stroke();
          const count = lane ? Math.min(7, Math.ceil(frequency / 4)) : Math.min(12, Math.ceil(frequency / 2));
          for (let index = 0; index < count; index += 1) {
            const progress = (phase + index / count) % 1;
            const x = left + progress * (right - left);
            context.fillStyle = lane ? '#c4b5fd' : '#22d3ee';
            context.beginPath();
            context.roundRect(x - 9, y - 6, 18, 12, 4);
            context.fill();
          }
          context.fillStyle = '#94a3b8';
          context.font = '11px system-ui';
          context.fillText(lane ? (isHindi ? 'server push → client' : 'server push → client') : (isHindi ? 'HTTP request ↔ response' : 'HTTP request ↔ response'), left, y + 22);
        }
        context.fillStyle = '#cbd5e1';
        context.font = '12px system-ui';
        context.fillText(isHindi ? `प्रति संदेश payload ${payload} KB` : `${payload} KB per update`, left, height - 20);
      } else {
        const originPolicy = Math.round(Number(params.originPolicy ?? 1));
        const csrfChecks = Number(params.csrfChecks ?? 85);
        const burst = Number(params.requestBurst ?? 60);
        const centers = [width * 0.18, width * 0.5, width * 0.82];
        const titles = isHindi
          ? ['Origin नीति', 'CSRF token जाँच', 'Rate limit']
          : ['Origin policy', 'CSRF token check', 'Rate limit'];
        const captions = [
          originPolicy === 0 ? (isHindi ? 'बहुत व्यापक' : 'Broad scope') : (isHindi ? 'स्पष्ट अनुमति' : 'Explicit scope'),
          `${csrfChecks}% ${isHindi ? 'coverage' : 'coverage'}`,
          `${burst} ${isHindi ? 'req/s' : 'req/s'}`,
        ];
        centers.forEach((x, index) => {
          const y = height * 0.53;
          const active = index === Math.floor(phase * 3);
          context.fillStyle = index === 0 && originPolicy === 0 ? '#fb7185' : active ? '#fbbf24' : ['#22d3ee', '#a78bfa', '#34d399'][index];
          context.beginPath();
          context.roundRect(x - 66, y - 38, 132, 76, 14);
          context.fill();
          context.fillStyle = '#0f172a';
          context.font = 'bold 12px system-ui';
          context.textAlign = 'center';
          context.fillText(titles[index], x, y - 4);
          context.font = '11px system-ui';
          context.fillText(captions[index], x, y + 17);
          context.textAlign = 'left';
          if (index < 2) {
            context.strokeStyle = '#64748b';
            context.lineWidth = 3;
            context.beginPath();
            context.moveTo(x + 69, y);
            context.lineTo(centers[index + 1] - 69, y);
            context.stroke();
          }
        });
        const risk = (100 - csrfChecks) > 55 || (originPolicy === 0 && burst > 80);
        context.fillStyle = risk ? '#fda4af' : '#86efac';
        context.font = 'bold 12px system-ui';
        context.fillText(
          risk
            ? isHindi ? 'Control coverage की समीक्षा करें' : 'Review control coverage'
            : isHindi ? 'तीनों controls अलग जोखिम घटाते हैं' : 'Each control addresses a distinct risk',
          24,
          height - 24
        );
      }
      frameId = requestAnimationFrame(draw);
    };
    frameId = requestAnimationFrame(draw);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [moduleId, params.updateFrequency, params.activeClients, params.payloadKB, params.originPolicy, params.csrfChecks, params.requestBurst, isPlaying, speed, language, resetTick]);

  return <canvas ref={canvasRef} className="h-full w-full" aria-label={language === 'hi' ? 'वेब विकास का 2D दृश्य' : 'Web development 2D visualization'} />;
}
