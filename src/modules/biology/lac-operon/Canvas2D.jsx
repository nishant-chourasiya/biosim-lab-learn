import { useEffect, useRef } from 'react';
import { useCanvasLoop } from '../../../utils/canvasHelpers';
import { computeModel } from './model';

export default function Canvas2D({ params, isPlaying, speed, language, resetTick }) {
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({ polyPos: 0 });

  useEffect(() => {
    simRef.current.polyPos = 0;
  }, [resetTick]);

  const canvasRef = useCanvasLoop((ctx, W, H, dt) => {
    const { params: p, isPlaying: playing, speed: spd, language: lang } = stateRef.current;
    const { derived } = computeModel(p, lang);
    const sim = simRef.current;

    if (playing && derived.isOn) {
      sim.polyPos = (sim.polyPos + dt * (0.2 + derived.expressionPct / 150) * spd) % 1;
    } else if (!derived.isOn) {
      sim.polyPos = 0;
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
      lang === 'hi' ? 'लैक ओपेरॉन आनुवंशिक स्विच (E. coli)' : 'Lac Operon DNA Regulatory Track (E. coli)',
      22,
      28
    );

    const trackY = H * 0.45;
    const leftX = 28;
    const rightX = W - 28;
    const totalW = rightX - leftX;

    // DNA Backbone
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(leftX, trackY);
    ctx.lineTo(rightX, trackY);
    ctx.stroke();

    const segments = [
      { id: 'lacI', frac: 0.13, col: '#64748B' },
      { id: 'CAP', frac: 0.12, col: '#F59E0B' },
      { id: 'Promoter', frac: 0.13, col: '#06B6D4' },
      { id: 'Operator', frac: 0.12, col: '#F43F5E' },
      { id: 'lacZ', frac: 0.18, col: '#10B981' },
      { id: 'lacY', frac: 0.16, col: '#10B981' },
      { id: 'lacA', frac: 0.16, col: '#10B981' },
    ];

    let curX = leftX;
    let promX = 0;
    let opX = 0;
    let capX = 0;
    let zStart = 0;

    segments.forEach((seg) => {
      const sw = seg.frac * totalW;
      if (seg.id === 'CAP') capX = curX + sw * 0.5;
      if (seg.id === 'Promoter') promX = curX + sw * 0.5;
      if (seg.id === 'Operator') opX = curX + sw * 0.5;
      if (seg.id === 'lacZ') zStart = curX;

      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = seg.col;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(curX + 2, trackY - 14, sw - 4, 28, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 10px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(seg.id, curX + sw * 0.5, trackY + 4);
      curX += sw;
    });

    // cAMP-CAP Complex above CAP site (when glucose is low -> campCapLevel > 40)
    const capBound = derived.campCapLevel > 40;
    ctx.fillStyle = capBound ? 'rgba(245, 158, 11, 0.35)' : 'rgba(100, 116, 139, 0.2)';
    ctx.strokeStyle = capBound ? '#FACC15' : '#475569';
    ctx.beginPath();
    ctx.roundRect(capX - 24, capBound ? trackY - 46 : trackY - 78, 48, 22, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = capBound ? '#FEF08A' : '#64748B';
    ctx.font = '700 9px JetBrains Mono, monospace';
    ctx.fillText('cAMP-CAP', capX, capBound ? trackY - 32 : trackY - 64);

    // LacI Repressor Protein (Bound on Operator vs Detached with Lactose)
    const repY = derived.repressorBound ? trackY - 32 : trackY - 96;
    ctx.fillStyle = derived.repressorBound ? 'rgba(244, 63, 94, 0.45)' : 'rgba(244, 63, 94, 0.22)';
    ctx.strokeStyle = '#FB7185';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(opX, repY, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FECDD3';
    ctx.font = '700 9px Inter, sans-serif';
    ctx.fillText('LacI', opX, repY + 3);

    if (!derived.repressorBound && derived.lactose > 15) {
      // Cyan Allolactose inducer attached to detached LacI
      ctx.fillStyle = '#22D3EE';
      ctx.beginPath();
      ctx.arc(opX + 16, repY + 4, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // RNA Polymerase traveling across lacZ, lacY, lacA when ON
    const polyX = derived.isOn ? zStart + sim.polyPos * (rightX - zStart - 20) : promX;
    ctx.fillStyle = 'rgba(6, 182, 212, 0.35)';
    ctx.strokeStyle = '#22D3EE';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(polyX, trackY + 34, 24, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#A5F3FC';
    ctx.font = '700 9px JetBrains Mono, monospace';
    ctx.fillText('RNA Pol', polyX, trackY + 37);

    // Enzyme Expression Bars at bottom
    const barY = H * 0.72;
    const barW = totalW * 0.65;
    const barX = leftX + totalW * 0.175;
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, 14, 7);
    ctx.fill();

    ctx.fillStyle = derived.expressionPct >= 65 ? '#10B981' : derived.isOn ? '#F59E0B' : '#F43F5E';
    ctx.beginPath();
    ctx.roundRect(barX, barY, (barW * derived.expressionPct) / 100, 14, 7);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.font = '700 11px Inter, sans-serif';
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(
      lang === 'hi'
        ? `β-गैलेक्टोसिडेज़ + परमीएज संश्लेषण: ${derived.expressionPct}%`
        : `lacZ / lacY / lacA mRNA Expression: ${derived.expressionPct}%`,
      W * 0.5,
      barY + 34
    );
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
