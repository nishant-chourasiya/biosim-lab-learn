import { useEffect, useRef } from 'react';
import { useCanvasLoop } from '../../../utils/canvasHelpers';
import { computeModel } from './model';

export default function Canvas2D({ params, isPlaying, speed, language, resetTick }) {
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({ angle: 0, photonPhase: 0 });

  useEffect(() => {
    simRef.current.angle = 0;
    simRef.current.photonPhase = 0;
  }, [resetTick]);

  const canvasRef = useCanvasLoop((ctx, W, H, dt) => {
    const { params: p, isPlaying: playing, speed: spd, language: lang } = stateRef.current;
    const { derived } = computeModel(p, lang);
    const sim = simRef.current;

    if (playing) {
      sim.angle = (sim.angle + dt * (0.4 + derived.netPhotosynthesis / 45) * spd) % (Math.PI * 2);
      sim.photonPhase = (sim.photonPhase + dt * (0.4 + derived.light / 75) * spd) % 1;
    }

    ctx.fillStyle = '#090F1D';
    ctx.fillRect(0, 0, W, H);

    const splitX = W * 0.62;

    // === LEFT: THYLAKOID + CALVIN CYCLE SCHEMATIC ===
    ctx.fillStyle = '#060B16';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(10, 10, splitX - 16, H - 20, 8);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(
      lang === 'hi' ? 'हरितलवक: प्रकाश अभिक्रिया → कैल्विन चक्र' : 'Chloroplast: Thylakoid → Calvin Cycle',
      20,
      26
    );

    // Thylakoid Stack (Left side of box)
    const thyX = splitX * 0.27;
    const thyY = H * 0.56;

    // Photon Rays coming down from top-left
    const rayCount = Math.max(1, Math.round((derived.light / 100) * 5));
    for (let i = 0; i < rayCount; i++) {
      const rx = thyX - 36 + i * 18;
      const py = 46 + ((sim.photonPhase + i * 0.2) % 1) * (thyY - 95);
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(rx - 10, 42);
      ctx.lineTo(rx, thyY - 48);
      ctx.stroke();

      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(rx - (1 - (py - 46) / (thyY - 95)) * 10, py, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4 Stacked Thylakoid Discs
    for (let d = 0; d < 4; d++) {
      ctx.fillStyle = `rgba(16, 185, 129, ${0.28 + (derived.rubisco / 100) * 0.4})`;
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(thyX - 46, thyY - 40 + d * 20, 92, 14, 7);
      ctx.fill();
      ctx.stroke();
    }
    ctx.textAlign = 'center';
    ctx.font = '700 10px Inter, sans-serif';
    ctx.fillStyle = '#A7F3D0';
    ctx.fillText(lang === 'hi' ? 'थाइलाकोइड (PS II/I)' : 'Thylakoid (Light Rxn)', thyX, thyY + 56);

    // O2 bubbles escaping upward
    ctx.fillStyle = '#22D3EE';
    ctx.font = '700 10px JetBrains Mono, monospace';
    ctx.fillText(`O₂ ↑ ${derived.o2Output}`, thyX, thyY + 72);

    // ATP & NADPH transfer arrows -> Calvin Cycle
    const calX = splitX * 0.72;
    const calY = H * 0.54;
    const calR = Math.min(splitX * 0.17, H * 0.24);

    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(thyX + 52, calY - 12);
    ctx.lineTo(calX - calR - 12, calY - 12);
    ctx.stroke();
    ctx.fillStyle = '#FCD34D';
    ctx.font = '700 10px JetBrains Mono, monospace';
    ctx.fillText('ATP / NADPH →', (thyX + 52 + calX - calR - 12) * 0.5, calY - 19);

    // Calvin Cycle Ring
    ctx.strokeStyle = derived.photorespirationPct > 30 ? '#F43F5E' : '#06B6D4';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(calX, calY, calR, 0, Math.PI * 2);
    ctx.stroke();

    // Orbiting Carbon/Enzyme beads on Calvin wheel
    for (let b = 0; b < 3; b++) {
      const a = sim.angle + (b * Math.PI * 2) / 3;
      ctx.fillStyle = b === 0 ? '#22D3EE' : b === 1 ? '#10B981' : '#F59E0B';
      ctx.beginPath();
      ctx.arc(calX + Math.cos(a) * calR, calY + Math.sin(a) * calR, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#E2E8F0';
    ctx.font = '700 11px Inter, sans-serif';
    ctx.fillText(lang === 'hi' ? 'कैल्विन चक्र' : 'Calvin Cycle', calX, calY - 4);
    ctx.font = '600 10px JetBrains Mono, monospace';
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText(`G3P: ${derived.netPhotosynthesis}`, calX, calY + 12);

    ctx.fillStyle = '#94A3B8';
    ctx.fillText(`CO₂: ${derived.co2} ppm ↓`, calX, calY - calR - 14);

    if (derived.photorespirationPct > 28) {
      ctx.fillStyle = 'rgba(244, 63, 94, 0.2)';
      ctx.strokeStyle = '#F43F5E';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(calX - 74, H - 44, 148, 22, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FDA4AF';
      ctx.font = '700 10px Inter, sans-serif';
      ctx.fillText(
        lang === 'hi' ? '⚠ उच्च प्रकाश-श्वसन!' : '⚠ Photorespiration Active!',
        calX,
        H - 29
      );
    }

    // === RIGHT: BLACKMAN LIMITING FACTORS CURVE ===
    const rX = splitX + 4;
    const rW = W - splitX - 14;
    ctx.fillStyle = '#060B16';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(rX, 10, rW, H - 20, 8);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(
      lang === 'hi' ? 'सीमाकारी कारक वक्र (Blackman)' : 'Limiting Factor Curve',
      rX + rW * 0.5,
      26
    );

    const gX = rX + 36;
    const gY = 54;
    const gW = rW - 50;
    const gH = H * 0.52;

    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gX, gY);
    ctx.lineTo(gX, gY + gH);
    ctx.lineTo(gX + gW, gY + gH);
    ctx.stroke();

    // Plot curve vs Light Intensity at current CO2
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 50; i++) {
      const l = (i / 50) * 100;
      const ls = (l / (l + 22)) * 1.22 * (derived.rubisco / 100) * 100;
      const rate = Math.min(ls, derived.co2Supply);
      const px = gX + (l / 100) * gW;
      const py = gY + gH - Math.min(1, rate / 100) * gH;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Current Operating Dot
    const dotX = gX + (derived.light / 100) * gW;
    const dotY = gY + gH - Math.min(1, derived.netPhotosynthesis / 100) * gH;
    ctx.fillStyle = '#22D3EE';
    ctx.shadowColor = '#22D3EE';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.font = '600 10px Inter, sans-serif';
    ctx.fillStyle = '#94A3B8';
    ctx.fillText(lang === 'hi' ? 'प्रकाश तीव्रता →' : 'Light Intensity →', gX + gW * 0.5, gY + gH + 16);

    ctx.fillStyle = '#38BDF8';
    ctx.font = '700 11px Inter, sans-serif';
    ctx.fillText(derived.limitingFactor, rX + rW * 0.5, gY + gH + 42);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
