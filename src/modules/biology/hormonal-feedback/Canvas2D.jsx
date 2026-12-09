import { useEffect, useRef } from 'react';
import { useCanvasLoop } from '../../../utils/canvasHelpers';
import { computeModel } from './model';

export default function Canvas2D({ params, isPlaying, speed, language, resetTick }) {
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({
    time: 0,
    tshBuf: new Array(160).fill(35),
    t4Buf: new Array(160).fill(50),
  });

  useEffect(() => {
    simRef.current.time = 0;
    simRef.current.tshBuf.fill(35);
    simRef.current.t4Buf.fill(50);
  }, [resetTick]);

  const canvasRef = useCanvasLoop((ctx, W, H, dt) => {
    const { params: p, isPlaying: playing, speed: spd, language: lang } = stateRef.current;
    const { derived } = computeModel(p, lang);
    const sim = simRef.current;

    if (playing) {
      sim.time += dt * 3.0 * spd;
      // Oscillation increases when feedback sensitivity is low or gland changes
      const oscAmp = (1 - derived.feedback / 120) * 10 + 2.5;
      const curTsh = Math.max(4, Math.min(100, derived.tshVal + Math.sin(sim.time * 1.4) * oscAmp));
      const curT4 = Math.max(4, Math.min(115, derived.t4Val + Math.sin(sim.time * 1.4 - 0.9) * oscAmp));
      sim.tshBuf.push(curTsh);
      sim.t4Buf.push(curT4);
      if (sim.tshBuf.length > 160) sim.tshBuf.shift();
      if (sim.t4Buf.length > 160) sim.t4Buf.shift();
    }

    ctx.fillStyle = '#090F1D';
    ctx.fillRect(0, 0, W, H);

    const splitX = W * 0.56;

    // === LEFT: OSCILLATION & HOMEOSTASIS WAVEFORM ===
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
      lang === 'hi' ? 'हार्मोनल दोलन बनाम स्थिरता' : 'Closed-Loop Hormone Oscillation',
      20,
      26
    );

    const gX = 40;
    const gY = 44;
    const gW = splitX - gX - 20;
    const gH = H - 80;

    // Healthy Setpoint Zone (35..70)
    const yHigh = gY + gH - (70 / 120) * gH;
    const yLow = gY + gH - (35 / 120) * gH;
    ctx.fillStyle = 'rgba(16, 185, 129, 0.1)';
    ctx.fillRect(gX, yHigh, gW, yLow - yHigh);
    ctx.font = '500 9px JetBrains Mono, monospace';
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText('TARGET SETPOINT', gX + 6, yHigh + 11);

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(gX, gY);
    ctx.lineTo(gX, gY + gH);
    ctx.lineTo(gX + gW, gY + gH);
    ctx.stroke();

    const plotLine = (buf, color) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i < buf.length; i++) {
        const px = gX + (i / (buf.length - 1)) * gW;
        const py = gY + gH - Math.min(1, buf[i] / 120) * gH;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    };

    plotLine(sim.tshBuf, '#F59E0B');
    plotLine(sim.t4Buf, '#22D3EE');

    ctx.font = '600 10px Inter, sans-serif';
    ctx.fillStyle = '#F59E0B';
    ctx.fillText('● Pituitary TSH', gX, H - 18);
    ctx.fillStyle = '#22D3EE';
    ctx.fillText('● Target T₄', gX + 105, H - 18);

    // === RIGHT: CLOSED LOOP DIAGRAM ===
    const rX = splitX + 4;
    const rW = W - splitX - 14;
    ctx.fillStyle = '#060B16';
    ctx.strokeStyle = '#1E293B';
    ctx.beginPath();
    ctx.roundRect(rX, 10, rW, H - 20, 8);
    ctx.fill();
    ctx.stroke();

    const cx = rX + rW * 0.5;
    const topY = H * 0.28;
    const botY = H * 0.72;

    // Pituitary Node
    ctx.fillStyle = 'rgba(245, 158, 11, 0.22)';
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx - 64, topY - 22, 128, 44, 10);
    ctx.fill();
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FEF08A';
    ctx.font = '700 11px Inter, sans-serif';
    ctx.fillText(lang === 'hi' ? 'पिट्यूटरी (TSH)' : 'Pituitary (TSH)', cx, topY + 4);

    // Target Gland Node
    ctx.fillStyle = 'rgba(6, 182, 212, 0.22)';
    ctx.strokeStyle = '#06B6D4';
    ctx.beginPath();
    ctx.roundRect(cx - 64, botY - 22, 128, 44, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#A5F3FC';
    ctx.fillText(lang === 'hi' ? 'थायरॉइड ग्रंथि (T₄)' : 'Target Gland (T₄)', cx, botY + 4);

    // Forward (+) Arc on Left
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx - 34, topY + 24);
    ctx.quadraticCurveTo(cx - 68, H * 0.5, cx - 34, botY - 24);
    ctx.stroke();
    ctx.fillStyle = '#34D399';
    ctx.font = '700 10px JetBrains Mono, monospace';
    ctx.fillText('+ TSH', cx - 68, H * 0.5);

    // Negative Feedback (-) Arc on Right
    ctx.strokeStyle = derived.feedback < 25 ? '#475569' : '#F43F5E';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx + 34, botY - 24);
    ctx.quadraticCurveTo(cx + 68, H * 0.5, cx + 34, topY + 24);
    ctx.stroke();
    ctx.fillStyle = derived.feedback < 25 ? '#64748B' : '#FDA4AF';
    ctx.fillText('− Feedback', cx + 68, H * 0.5);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
