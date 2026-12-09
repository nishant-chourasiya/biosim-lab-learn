import { useEffect, useRef } from 'react';
import { useCanvasLoop } from '../../../utils/canvasHelpers';
import { computeModel } from './model';

export default function Canvas2D({ params, isPlaying, speed, language, resetTick }) {
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({ scroll: 0 });

  useEffect(() => {
    simRef.current.scroll = 0;
  }, [resetTick]);

  const canvasRef = useCanvasLoop((ctx, W, H, dt) => {
    const { params: p, isPlaying: playing, speed: spd, language: lang } = stateRef.current;
    const { derived } = computeModel(p, lang);
    const sim = simRef.current;

    if (playing) {
      sim.scroll = (sim.scroll + dt * (derived.forkRateBp / 700) * 0.35 * spd) % 1;
    }

    ctx.fillStyle = '#090F1D';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#060B16';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(10, 10, W - 20, H - 20, 8);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(
      lang === 'hi'
        ? 'DNA प्रतिकृति द्विशाख (5′ → 3′ संश्लेषण)'
        : 'DNA Replication Fork (Strictly 5′ → 3′ Synthesis)',
      22,
      28
    );

    const cy = H * 0.52;
    const forkX = W * 0.42 + (derived.ssDnaExposure > 20 ? 18 : 0);

    // 1. Parental Double Helix (Left side up to forkX)
    for (let x = 30; x < forkX; x += 14) {
      const wave = Math.sin((x - sim.scroll * 56) * 0.08) * 18;
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x, cy - wave);
      ctx.lineTo(x, cy + wave);
      ctx.stroke();

      ctx.fillStyle = '#06B6D4';
      ctx.beginPath();
      ctx.arc(x, cy - wave, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F43F5E';
      ctx.beginPath();
      ctx.arc(x, cy + wave, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Helicase Wedge at Fork
    ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(forkX - 18, cy);
    ctx.lineTo(forkX + 20, cy - 26);
    ctx.lineTo(forkX + 20, cy + 26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FCD34D';
    ctx.font = '700 10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Helicase', forkX + 4, cy + 40);

    // 3. Top Leading Template (3' -> 5') & Continuous New Strand (5' -> 3')
    const topY = cy - 68;
    const botY = cy + 68;
    const rightEnd = W - 36;

    // Leading Template
    ctx.strokeStyle = '#06B6D4';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(forkX, cy - 16);
    ctx.quadraticCurveTo(forkX + 35, topY, forkX + 70, topY);
    ctx.lineTo(rightEnd, topY);
    ctx.stroke();

    // Lagging Template
    ctx.strokeStyle = '#F43F5E';
    ctx.beginPath();
    ctx.moveTo(forkX, cy + 16);
    ctx.quadraticCurveTo(forkX + 35, botY, forkX + 70, botY);
    ctx.lineTo(rightEnd, botY);
    ctx.stroke();

    // New Leading Strand (Continuous Emerald 5' -> 3' toward fork!)
    const leadStart = forkX + 36 + Math.max(0, derived.ssDnaExposure) * 1.1;
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(rightEnd, topY + 14);
    ctx.lineTo(Math.min(rightEnd - 20, leadStart), topY + 14);
    ctx.stroke();

    // Pol III enzyme on Leading Strand
    ctx.fillStyle = '#34D399';
    ctx.beginPath();
    ctx.arc(Math.min(rightEnd - 20, leadStart), topY + 14, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#022C22';
    ctx.font = '700 8px JetBrains Mono, monospace';
    ctx.fillText('Pol', Math.min(rightEnd - 20, leadStart), topY + 17);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#6EE7B7';
    ctx.font = '600 10px Inter, sans-serif';
    ctx.fillText(
      lang === 'hi' ? 'लीडिंग रज्जु (सतत 5′→3′)' : '← Leading Strand (Continuous 5′→3′)',
      forkX + 76,
      topY - 12
    );

    // 4. Lagging Strand: Discontinuous Okazaki Fragments (5' -> 3' away from fork!)
    const fragCount = 4;
    const segSpan = (rightEnd - (forkX + 66)) / fragCount;
    for (let i = 0; i < fragCount; i++) {
      const fx0 = forkX + 66 + i * segSpan + ((sim.scroll * segSpan) % segSpan) * 0.25;
      const gap = i < derived.unsealedNicks ? 14 : 4;
      const fx1 = Math.min(rightEnd, fx0 + segSpan - gap);
      if (fx1 <= fx0 + 6) continue;

      // Amber RNA primer at 5' start of fragment
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(fx0, botY - 14);
      ctx.lineTo(fx0 + 12, botY - 14);
      ctx.stroke();

      // Emerald DNA segment
      ctx.strokeStyle = '#10B981';
      ctx.beginPath();
      ctx.moveTo(fx0 + 12, botY - 14);
      ctx.lineTo(fx1, botY - 14);
      ctx.stroke();

      // Ligase sealing indicator on gaps
      if (i >= derived.unsealedNicks && i < fragCount - 1) {
        ctx.fillStyle = '#A78BFA';
        ctx.beginPath();
        ctx.arc(fx1 + gap * 0.5, botY - 14, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = '#FDA4AF';
    ctx.font = '600 10px Inter, sans-serif';
    ctx.fillText(
      lang === 'hi'
        ? 'लैगिंग रज्जु (ओकाज़ाकी खंड 5′→3′ →)'
        : 'Lagging Strand (Okazaki Fragments 5′→3′ →)',
      forkX + 76,
      botY + 22
    );

    // Legend bar at bottom
    ctx.font = '600 10px Inter, sans-serif';
    ctx.fillStyle = '#F59E0B';
    ctx.fillText('■ RNA Primer', 24, H - 22);
    ctx.fillStyle = '#10B981';
    ctx.fillText('■ New DNA', 115, H - 22);
    ctx.fillStyle = '#A78BFA';
    ctx.fillText('● DNA Ligase', 200, H - 22);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
