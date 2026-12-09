import { useEffect, useRef } from 'react';
import { useCanvasLoop } from '../../../utils/canvasHelpers';
import { computeModel } from './model';

export default function Canvas2D({ params, isPlaying, speed, language, resetTick }) {
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({ pulse: 0 });

  useEffect(() => {
    simRef.current.pulse = 0;
  }, [resetTick]);

  const canvasRef = useCanvasLoop((ctx, W, H, dt) => {
    const { params: p, isPlaying: playing, speed: spd, language: lang } = stateRef.current;
    const { derived } = computeModel(p, lang);
    const sim = simRef.current;

    if (playing) {
      sim.pulse = (sim.pulse + dt * 1.6 * spd) % (Math.PI * 2);
    }

    ctx.fillStyle = '#090F1D';
    ctx.fillRect(0, 0, W, H);

    const splitX = W * 0.48;

    // === LEFT: CHIASMA CROSSING OVER & TESTCROSS PUNNETT ===
    ctx.fillStyle = '#060B16';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(10, 10, splitX - 16, H - 20, 8);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(
      lang === 'hi' ? 'पैकीटीन जीन विनिमय (Chiasma)' : 'Pachytene Crossing Over',
      splitX * 0.5,
      26
    );

    const cx = splitX * 0.5;
    const chY = H * 0.30;
    const swapRatio = derived.rf / 50; // 0..1

    // Homologous Chromosome 1 (Cyan) & 2 (Coral)
    ctx.lineCap = 'round';
    ctx.lineWidth = 8;

    // Top chromatid A-B (Cyan)
    ctx.strokeStyle = '#06B6D4';
    ctx.beginPath();
    ctx.moveTo(cx - 75, chY - 22);
    ctx.lineTo(cx + 75, chY - 22);
    ctx.stroke();

    // Inner crossing chromatids (swap proportional to RF)
    const crossOffset = swapRatio * 18;
    ctx.strokeStyle = '#22D3EE';
    ctx.beginPath();
    ctx.moveTo(cx - 75, chY - 8);
    ctx.lineTo(cx, chY - 8 + crossOffset);
    ctx.stroke();
    ctx.strokeStyle = swapRatio > 0.05 ? '#F43F5E' : '#22D3EE';
    ctx.beginPath();
    ctx.moveTo(cx, chY - 8 + crossOffset);
    ctx.lineTo(cx + 75, chY - 8);
    ctx.stroke();

    ctx.strokeStyle = '#FB7185';
    ctx.beginPath();
    ctx.moveTo(cx - 75, chY + 12);
    ctx.lineTo(cx, chY + 12 - crossOffset);
    ctx.stroke();
    ctx.strokeStyle = swapRatio > 0.05 ? '#22D3EE' : '#FB7185';
    ctx.beginPath();
    ctx.moveTo(cx, chY + 12 - crossOffset);
    ctx.lineTo(cx + 75, chY + 12);
    ctx.stroke();

    // Bottom chromatid a-b (Coral)
    ctx.strokeStyle = '#E11D48';
    ctx.beginPath();
    ctx.moveTo(cx - 75, chY + 26);
    ctx.lineTo(cx + 75, chY + 26);
    ctx.stroke();

    ctx.font = '700 10px JetBrains Mono, monospace';
    ctx.fillStyle = '#A5F3FC';
    ctx.fillText('A           B', cx, chY - 34);
    ctx.fillStyle = '#FECDD3';
    ctx.fillText('a           b', cx, chY + 42);

    // Testcross Mini Punnett (AaBb x aabb)
    const punY = H * 0.54;
    const cellW = Math.min(82, (splitX - 48) * 0.45);
    const cellH = 44;
    const punLeft = cx - cellW;
    ctx.font = '600 10px Inter, sans-serif';
    ctx.fillStyle = '#94A3B8';
    ctx.fillText('Testcross: AaBb × aabb', cx, punY - 8);

    const cells = [
      { label: 'AaBb (Par.)', pct: derived.parentalPct / 2, x: 0, y: 0, col: '#06B6D4' },
      { label: 'aabb (Par.)', pct: derived.parentalPct / 2, x: 1, y: 0, col: '#0284C7' },
      { label: 'Aabb (Rec.)', pct: derived.recombinantPct / 2, x: 0, y: 1, col: '#10B981' },
      { label: 'aaBb (Rec.)', pct: derived.recombinantPct / 2, x: 1, y: 1, col: '#F59E0B' },
    ];
    cells.forEach((c) => {
      const bx = punLeft + c.x * cellW;
      const by = punY + c.y * cellH;
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = c.col;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bx + 2, by + 2, cellW - 4, cellH - 4, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#E2E8F0';
      ctx.font = '700 10px JetBrains Mono, monospace';
      ctx.fillText(c.label, bx + cellW / 2, by + 18);
      ctx.fillStyle = c.col;
      ctx.fillText(`${c.pct.toFixed(1)}%`, bx + cellW / 2, by + 33);
    });

    // === RIGHT: OFFSPRING PHENOTYPE RATIO BARS ===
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
      lang === 'hi' ? `संतति अनुपात (N = ${derived.N})` : `Progeny Distribution (N = ${derived.N})`,
      rX + rW * 0.5,
      26
    );

    const bars = [
      { label: 'AB (Par)', count: derived.countAB, col: '#06B6D4' },
      { label: 'ab (Par)', count: derived.countab, col: '#3B82F6' },
      { label: 'Ab (Rec)', count: derived.countAb, col: '#10B981' },
      { label: 'aB (Rec)', count: derived.countaB, col: '#F59E0B' },
    ];

    const chartX = rX + 26;
    const chartY = 52;
    const chartW = rW - 44;
    const chartH = H * 0.56;
    const maxCount = Math.max(10, derived.N * 0.55);
    const slotW = chartW / 4;

    bars.forEach((b, idx) => {
      const bx = chartX + idx * slotW + slotW * 0.16;
      const bw = slotW * 0.68;
      const bh = Math.min(chartH, (b.count / maxCount) * chartH);
      const by = chartY + chartH - bh;

      ctx.fillStyle = b.col;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 5);
      ctx.fill();

      ctx.font = '700 10px JetBrains Mono, monospace';
      ctx.fillStyle = '#F8FAFC';
      ctx.fillText(`${b.count}`, bx + bw / 2, by - 6);

      ctx.font = '600 10px Inter, sans-serif';
      ctx.fillStyle = '#94A3B8';
      ctx.fillText(b.label, bx + bw / 2, chartY + chartH + 15);
    });

    // Dominance Expressivity Swatch
    const swY = chartY + chartH + 40;
    const blend = derived.dom / 100;
    const r = Math.round(139 + (1 - blend) * 105);
    const g = Math.round(92 + (1 - blend) * 70);
    const bCol = Math.round(246 - (1 - blend) * 60);
    ctx.fillStyle = `rgb(${r}, ${g}, ${bCol})`;
    ctx.beginPath();
    ctx.arc(rX + rW * 0.25, swY + 12, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '600 10px Inter, sans-serif';
    ctx.fillText(
      derived.dom >= 75
        ? lang === 'hi'
          ? 'Aa: पूर्ण प्रभावी लक्षण'
          : 'Aa: Full Dominant Trait'
        : lang === 'hi'
        ? 'Aa: अपूर्ण मध्यवर्ती मिश्रण'
        : 'Aa: Incomplete Blend',
      rX + rW * 0.25 + 20,
      swY + 16
    );
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
