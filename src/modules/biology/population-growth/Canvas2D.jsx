import { useEffect, useRef } from 'react';
import { useCanvasLoop } from '../../../utils/canvasHelpers';
import { computeModel } from './model';

export default function Canvas2D({ params, isPlaying, speed, language, resetTick }) {
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({ timeCursor: 0 });

  useEffect(() => {
    simRef.current.timeCursor = 0;
  }, [resetTick]);

  const canvasRef = useCanvasLoop((ctx, W, H, dt) => {
    const { params: p, isPlaying: playing, speed: spd, language: lang } = stateRef.current;
    const { derived } = computeModel(p, lang);
    const sim = simRef.current;

    const maxT = 22;
    if (playing) {
      sim.timeCursor = (sim.timeCursor + dt * 2.2 * spd) % maxT;
    }

    ctx.fillStyle = '#090F1D';
    ctx.fillRect(0, 0, W, H);

    const splitX = W * 0.58;
    const N0 = Math.max(10, Math.round(derived.K * 0.08));

    const logisticN = (t) => {
      if (Math.abs(derived.r) < 0.001) return N0;
      if (derived.r < 0) return N0 * Math.exp(derived.r * t);
      return derived.K / (1 + ((derived.K - N0) / N0) * Math.exp(-derived.r * t));
    };

    const expN = (t) => N0 * Math.exp(derived.r * t);

    // === LEFT: N(t) EXPONENTIAL VS LOGISTIC ===
    ctx.fillStyle = '#060B16';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(10, 10, splitX - 16, H - 20, 8);
    ctx.fill();
    ctx.stroke();

    const gX = 48;
    const gY = 38;
    const gW = splitX - gX - 24;
    const gH = H - 76;

    ctx.textAlign = 'left';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(
      lang === 'hi' ? 'जनसंख्या बनाम समय N(t)' : 'Population N(t): Logistic vs Exponential',
      20,
      26
    );

    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gX, gY);
    ctx.lineTo(gX, gY + gH);
    ctx.lineTo(gX + gW, gY + gH);
    ctx.stroke();

    const maxY = derived.K * 1.25;
    const nToY = (n) => gY + gH - Math.min(1.05, Math.max(0, n / maxY)) * gH;

    // Carrying Capacity K line
    const kY = nToY(derived.K);
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.8)';
    ctx.beginPath();
    ctx.moveTo(gX, kY);
    ctx.lineTo(gX + gW, kY);
    ctx.stroke();
    ctx.restore();
    ctx.font = '700 10px JetBrains Mono, monospace';
    ctx.fillStyle = '#FCD34D';
    ctx.textAlign = 'right';
    ctx.fillText(`K=${derived.K}`, gX + gW - 4, kY - 5);

    // Exponential J-curve (dashed)
    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.55)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let i = 0; i <= 70; i++) {
      const t = (i / 70) * maxT;
      const n = expN(t);
      const px = gX + (t / maxT) * gW;
      const py = nToY(n);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
      if (n > maxY * 1.05) break;
    }
    ctx.stroke();
    ctx.restore();

    // Logistic S-curve (glowing emerald)
    ctx.strokeStyle = derived.r < 0 ? '#F43F5E' : '#10B981';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const t = (i / 80) * maxT;
      const px = gX + (t / maxT) * gW;
      const py = nToY(logisticN(t));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Live cursor dot
    const curN = logisticN(sim.timeCursor);
    const curX = gX + (sim.timeCursor / maxT) * gW;
    const curY = nToY(curN);
    ctx.fillStyle = '#22D3EE';
    ctx.shadowColor = '#22D3EE';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(curX, curY, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.textAlign = 'left';
    ctx.font = '600 10px JetBrains Mono, monospace';
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText(`N(t) = ${Math.round(curN)}`, gX + 8, gY + 14);
    ctx.fillStyle = '#FDA4AF';
    ctx.fillText('--- Exp (dN/dt=rN)', gX + 8, H - 18);

    // === RIGHT: dN/dt vs N PARABOLA ===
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
      lang === 'hi' ? 'वृद्धि वेग dN/dt बनाम N' : 'Growth Rate dN/dt vs N',
      rX + rW * 0.5,
      26
    );

    const pX = rX + 36;
    const pY = 52;
    const pW = rW - 52;
    const pH = H * 0.5;

    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pX, pY);
    ctx.lineTo(pX, pY + pH);
    ctx.lineTo(pX + pW, pY + pH);
    ctx.stroke();

    const maxRate = Math.max(10, derived.peakGrowthRate * 1.25);
    ctx.strokeStyle = '#06B6D4';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 50; i++) {
      const n = (i / 50) * derived.K;
      const rate = Math.max(0, derived.r * n * (1 - n / derived.K));
      const px = pX + (n / derived.K) * pW;
      const py = pY + pH - (rate / maxRate) * pH;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Inflection point marker at K/2
    const infX = pX + pW * 0.5;
    const curRate = Math.max(0, derived.r * curN * (1 - curN / derived.K));
    const dotRX = pX + Math.min(1, curN / derived.K) * pW;
    const dotRY = pY + pH - (curRate / maxRate) * pH;

    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = 'rgba(245,158,11,0.5)';
    ctx.beginPath();
    ctx.moveTo(infX, pY);
    ctx.lineTo(infX, pY + pH);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(dotRX, dotRY, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '600 10px JetBrains Mono, monospace';
    ctx.fillStyle = '#FCD34D';
    ctx.fillText(`K/2 = ${derived.inflectionN}`, infX, pY + pH + 15);
    ctx.fillStyle = '#94A3B8';
    ctx.fillText(`dN/dt: ${curRate.toFixed(1)}/yr`, rX + rW * 0.5, pY + pH + 38);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
