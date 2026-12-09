import { useEffect, useRef } from 'react';
import { useCanvasLoop } from '../../../utils/canvasHelpers';
import { computeModel } from './model';

export default function Canvas2D({ params, isPlaying, speed, language, resetTick }) {
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({
    breathPhase: 0,
    rbcs: Array.from({ length: 8 }, (_, i) => ({ t: i / 8 })),
  });

  useEffect(() => {
    simRef.current.breathPhase = 0;
  }, [resetTick]);

  const canvasRef = useCanvasLoop((ctx, W, H, dt) => {
    const { params: p, isPlaying: playing, speed: spd, language: lang } = stateRef.current;
    const { derived } = computeModel(p, lang);
    const sim = simRef.current;

    if (playing) {
      sim.breathPhase = (sim.breathPhase + dt * 0.25 * spd) % 1;
      for (const r of sim.rbcs) r.t = (r.t + dt * 0.2 * spd) % 1;
    }

    ctx.fillStyle = '#090F1D';
    ctx.fillRect(0, 0, W, H);

    const splitX = W * 0.48;

    // === LEFT: THORAX, DIAPHRAGM & ALVEOLUS ===
    ctx.fillStyle = '#060B16';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(10, 10, splitX - 16, H - 20, 8);
    ctx.fill();
    ctx.stroke();

    const cx = splitX * 0.5;
    const cy = H * 0.44;
    const osc = Math.sin(sim.breathPhase * Math.PI * 2 - Math.PI * 0.5) * 0.5 + 0.5;
    const expAmp = (derived.expansion / 100) * 0.14;
    const lungScale = 0.88 + osc * expAmp;

    ctx.textAlign = 'center';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(
      lang === 'hi' ? 'वक्षीय यांत्रिकी (बॉयल का नियम)' : 'Thoracic Mechanics (Boyle’s Law)',
      cx,
      26
    );

    // Expanding/Contracting Lung Sac
    const alvR = Math.min(splitX * 0.28, H * 0.24) * lungScale;
    ctx.fillStyle = `rgba(244, 114, 182, ${0.15 + osc * 0.12})`;
    ctx.strokeStyle = derived.surfaceArea < 60 ? '#F59E0B' : '#FB7185';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, alvR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Intrapulmonary Pressure Readout
    const inhaling = sim.breathPhase < 0.5;
    const curP = inhaling
      ? (760 + derived.pressureSwing * Math.sin(sim.breathPhase * 2 * Math.PI)).toFixed(1)
      : (760 - derived.pressureSwing * 0.8 * Math.sin((sim.breathPhase - 0.5) * 2 * Math.PI)).toFixed(1);

    ctx.font = '700 11px JetBrains Mono, monospace';
    ctx.fillStyle = inhaling ? '#38BDF8' : '#F59E0B';
    ctx.fillText(`${curP} mmHg`, cx, cy - 2);
    ctx.font = '600 10px Inter, sans-serif';
    ctx.fillStyle = '#CBD5E1';
    ctx.fillText(
      inhaling ? (lang === 'hi' ? '↓ अंतःश्वसन' : '↓ INSPIRATION') : lang === 'hi' ? '↑ निःश्वसन' : '↑ EXPIRATION',
      cx,
      cy + 14
    );

    // Diaphragm Piston curving down during inspiration
    const diaY = cy + alvR + 24 + osc * 16;
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 75, diaY + 10);
    ctx.quadraticCurveTo(cx, diaY - 18 + osc * 22, cx + 75, diaY + 10);
    ctx.stroke();
    ctx.fillStyle = '#6EE7B7';
    ctx.font = '600 10px Inter, sans-serif';
    ctx.fillText(lang === 'hi' ? 'डायाफ्राम (Diaphragm)' : 'Diaphragm Dome', cx, diaY + 26);

    // Capillary RBC strip at very bottom
    const capY = H - 30;
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(28, capY);
    ctx.lineTo(splitX - 28, capY);
    ctx.stroke();

    const oxyFrac = (derived.spo2 - 35) / 65;
    for (const r of sim.rbcs) {
      const rx = 32 + r.t * (splitX - 64);
      const sat = Math.min(1, r.t * 1.2) * oxyFrac;
      ctx.fillStyle = `rgb(${Math.round(99 + sat * 145)}, ${Math.round(102 - sat * 45)}, ${Math.round(241 - sat * 155)})`;
      ctx.beginPath();
      ctx.ellipse(rx, capY, 7, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // === RIGHT: SIGMOID O2-HB DISSOCIATION CURVE WITH BOHR SHIFT ===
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
      lang === 'hi' ? 'O₂-हीमोग्लोबिन वियोजन वक्र (Bohr Shift)' : 'O₂-Hb Dissociation Curve (Bohr Shift)',
      rX + rW * 0.5,
      26
    );

    const gX = rX + 40;
    const gY = 48;
    const gW = rW - 56;
    const gH = H - 96;

    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gX, gY);
    ctx.lineTo(gX, gY + gH);
    ctx.lineTo(gX + gW, gY + gH);
    ctx.stroke();

    const drawSigmoid = (p50Val, color, dashed = false) => {
      ctx.save();
      if (dashed) ctx.setLineDash([4, 4]);
      ctx.strokeStyle = color;
      ctx.lineWidth = dashed ? 1.5 : 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const po2 = (i / 60) * 120;
        const sat = Math.pow(po2, 2.7) / (Math.pow(po2, 2.7) + Math.pow(p50Val, 2.7));
        const px = gX + (po2 / 120) * gW;
        const py = gY + gH - sat * gH;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    };

    // Baseline curve (P50 = 26.8)
    drawSigmoid(26.8, 'rgba(148, 163, 184, 0.5)', true);
    // Shifted active curve
    const shiftCol = derived.pCO2 > 46 ? '#F59E0B' : derived.pCO2 < 34 ? '#06B6D4' : '#10B981';
    drawSigmoid(derived.p50, shiftCol, false);

    // 50% Saturation dashed horizontal marker
    const y50 = gY + gH * 0.5;
    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.beginPath();
    ctx.moveTo(gX, y50);
    ctx.lineTo(gX + (derived.p50 / 120) * gW, y50);
    ctx.lineTo(gX + (derived.p50 / 120) * gW, gY + gH);
    ctx.stroke();
    ctx.restore();

    // Operating dot at arterial PaO2
    const dotX = gX + Math.min(1, derived.paO2 / 120) * gW;
    const dotY = gY + gH - (derived.spo2 / 100) * gH;
    ctx.fillStyle = '#F43F5E';
    ctx.shadowColor = '#F43F5E';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(dotX, dotY, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.textAlign = 'center';
    ctx.font = '600 10px JetBrains Mono, monospace';
    ctx.fillStyle = '#94A3B8';
    ctx.fillText('PO₂ (mmHg) →', gX + gW * 0.5, gY + gH + 16);
    ctx.fillStyle = shiftCol;
    ctx.fillText(`P₅₀ = ${derived.p50} mmHg (${derived.shiftLabel})`, rX + rW * 0.5, H - 14);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
