import { useEffect, useRef } from 'react';
import { useCanvasLoop } from '../../../utils/canvasHelpers';
import { computeModel } from './model';

const PHASES = [
  { id: 'G1', start: 0, end: 0.36, color: '#06B6D4', dna: 2 },
  { id: 'S', start: 0.36, end: 0.66, color: '#8B5CF6', dna: 3 },
  { id: 'G2', start: 0.66, end: 0.82, color: '#F59E0B', dna: 4 },
  { id: 'M', start: 0.82, end: 1.0, color: '#10B981', dna: 4 },
];

export default function Canvas2D({ params, isPlaying, speed, language, resetTick }) {
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({ phase: 0.05 });

  useEffect(() => {
    simRef.current.phase = 0.05;
  }, [resetTick]);

  const canvasRef = useCanvasLoop((ctx, W, H, dt) => {
    const { params: p, isPlaying: playing, speed: spd, language: lang } = stateRef.current;
    const { derived } = computeModel(p, lang);
    const sim = simRef.current;

    if (playing) {
      const targetStop = derived.mArrested ? 0.89 : derived.g2Arrested ? 0.79 : null;
      const rate = (derived.growthRate / 100) * 0.14 * spd;
      if (targetStop !== null) {
        if (Math.abs(sim.phase - targetStop) < 0.025) {
          sim.phase = targetStop;
        } else {
          sim.phase = (sim.phase + dt * rate) % 1;
        }
      } else {
        sim.phase = (sim.phase + dt * rate) % 1;
      }
    }

    ctx.fillStyle = '#090F1D';
    ctx.fillRect(0, 0, W, H);

    const splitX = W * 0.54;

    // === LEFT: CELL CYCLE WHEEL + LIVE MITOTIC CELL ===
    ctx.fillStyle = '#060B16';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(10, 10, splitX - 16, H - 20, 8);
    ctx.fill();
    ctx.stroke();

    const cx = splitX * 0.5;
    const cy = H * 0.53;
    const outerR = Math.min(splitX * 0.37, H * 0.35);

    ctx.font = '600 11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(
      lang === 'hi' ? 'कोशिका चक्र व जाँच बिंदु' : 'Cell Cycle & Checkpoints Wheel',
      cx,
      28
    );

    // Draw 4 Arcs
    const startOffset = -Math.PI / 2;
    PHASES.forEach((ph) => {
      const a0 = startOffset + ph.start * Math.PI * 2;
      const a1 = startOffset + ph.end * Math.PI * 2;
      const active = sim.phase >= ph.start && sim.phase < ph.end;
      ctx.strokeStyle = ph.color;
      ctx.globalAlpha = active ? 1 : 0.32;
      ctx.lineWidth = active ? 18 : 13;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, a0 + 0.03, a1 - 0.03);
      ctx.stroke();
      ctx.globalAlpha = 1;

      const mid = (a0 + a1) / 2;
      ctx.fillStyle = active ? '#FFFFFF' : '#94A3B8';
      ctx.font = '700 11px JetBrains Mono, monospace';
      ctx.fillText(ph.id, cx + Math.cos(mid) * (outerR + 22), cy + Math.sin(mid) * (outerR + 22) + 4);
    });

    // Checkpoint Gates (G1=0.33, G2=0.80, M=0.89)
    const gates = [
      { pos: 0.33, label: 'G1', arrested: false },
      { pos: 0.80, label: 'G2', arrested: derived.g2Arrested },
      { pos: 0.89, label: 'M', arrested: derived.mArrested },
    ];
    gates.forEach((g) => {
      const ga = startOffset + g.pos * Math.PI * 2;
      const gx = cx + Math.cos(ga) * outerR;
      const gy = cy + Math.sin(ga) * outerR;
      ctx.fillStyle = g.arrested ? '#F43F5E' : derived.aneuploidyRisk && g.label === 'M' ? '#F59E0B' : '#10B981';
      ctx.beginPath();
      ctx.arc(gx, gy, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#090F1D';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    // Rotating pointer needle
    const ptrA = startOffset + sim.phase * Math.PI * 2;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx + Math.cos(ptrA) * outerR, cy + Math.sin(ptrA) * outerR, 5, 0, Math.PI * 2);
    ctx.fill();

    // Central animated cell inside wheel
    const cellR = outerR * 0.56;
    const isCytokinesis = sim.phase >= 0.94 && !derived.isArrested;
    const pinch = isCytokinesis ? ((sim.phase - 0.94) / 0.06) * 0.45 : 0;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.strokeStyle = derived.isArrested ? '#F43F5E' : derived.aneuploidyRisk ? '#F59E0B' : '#38BDF8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx - pinch * 18, cy, cellR * (1 - pinch * 0.3), cellR, 0, 0, Math.PI * 2);
    if (isCytokinesis) {
      ctx.ellipse(cx + pinch * 18, cy, cellR * (1 - pinch * 0.3), cellR, 0, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.stroke();

    // Chromosomes inside central cell
    const sep = sim.phase > 0.90 && !derived.isArrested ? (sim.phase - 0.90) / 0.1 : 0;
    const aneuShift = derived.aneuploidyRisk ? 0.35 : 0;
    for (let i = -1; i <= 1; i++) {
      const yOff = i * 10;
      // Left chromatid
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - 4 - sep * (18 + aneuShift * 10), cy + yOff - 5);
      ctx.lineTo(cx - 4 - sep * (18 + aneuShift * 10), cy + yOff + 5);
      ctx.stroke();

      // Right chromatid (only visible after S phase starts)
      if (sim.phase > 0.4) {
        ctx.strokeStyle = '#10B981';
        ctx.beginPath();
        ctx.moveTo(cx + 4 + sep * (18 - aneuShift * 10), cy + yOff - 5);
        ctx.lineTo(cx + 4 + sep * (18 - aneuShift * 10), cy + yOff + 5);
        ctx.stroke();
      }
    }

    // Current Phase caption
    const curPh = PHASES.find((ph) => sim.phase >= ph.start && sim.phase < ph.end) || PHASES[0];
    ctx.fillStyle = derived.isArrested ? '#FDA4AF' : curPh.color;
    ctx.font = '700 11px JetBrains Mono, monospace';
    ctx.fillText(
      derived.mArrested
        ? '⚠ M-CHECKPOINT ARREST'
        : derived.g2Arrested
        ? '⚠ G2-CHECKPOINT ARREST'
        : `${curPh.id} PHASE`,
      cx,
      H - 22
    );

    // === RIGHT: DNA CONTENT (2C vs 4C) GRAPH ===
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
      lang === 'hi' ? 'DNA मात्रा बनाम चक्र चरण (2C → 4C)' : 'DNA Content vs Cycle Phase',
      rX + rW * 0.5,
      28
    );

    const gX = rX + 38;
    const gY = 56;
    const gW = rW - 56;
    const gH = H * 0.48;

    // Axes
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gX, gY);
    ctx.lineTo(gX, gY + gH);
    ctx.lineTo(gX + gW, gY + gH);
    ctx.stroke();

    const dnaToY = (c) => gY + gH - ((c - 1) / 4) * gH;

    // 2C & 4C reference lines
    [2, 4].forEach((c) => {
      const y = dnaToY(c);
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(148,163,184,0.35)';
      ctx.beginPath();
      ctx.moveTo(gX, y);
      ctx.lineTo(gX + gW, y);
      ctx.stroke();
      ctx.restore();
      ctx.textAlign = 'right';
      ctx.font = '600 10px JetBrains Mono, monospace';
      ctx.fillStyle = '#94A3B8';
      ctx.fillText(`${c}C`, gX - 6, y + 3);
    });

    // Plot DNA curve 2C -> 4C -> 2C
    const sampleDNA = (t) => {
      if (t < 0.36) return 2;
      if (t < 0.66) return 2 + ((t - 0.36) / 0.3) * 2;
      if (t < 0.95) return 4;
      return 2;
    };

    ctx.strokeStyle = '#8B5CF6';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const t = i / 80;
      const px = gX + t * gW;
      const py = dnaToY(sampleDNA(t));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Current dot
    const curDNA = sampleDNA(sim.phase);
    const dotX = gX + sim.phase * gW;
    const dotY = dnaToY(curDNA);
    ctx.fillStyle = '#22D3EE';
    ctx.shadowColor = '#22D3EE';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Labels along X
    ctx.textAlign = 'center';
    ctx.font = '600 10px JetBrains Mono, monospace';
    ctx.fillStyle = '#94A3B8';
    ctx.fillText('G1', gX + gW * 0.18, gY + gH + 15);
    ctx.fillText('S', gX + gW * 0.51, gY + gH + 15);
    ctx.fillText('G2', gX + gW * 0.74, gY + gH + 15);
    ctx.fillText('M', gX + gW * 0.91, gY + gH + 15);

    // Info box below graph
    const boxY = gY + gH + 34;
    ctx.fillStyle = '#0F172A';
    ctx.strokeStyle = '#1E293B';
    ctx.beginPath();
    ctx.roundRect(rX + 16, boxY, rW - 32, H - boxY - 22, 8);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = '#38BDF8';
    ctx.fillText(
      `${lang === 'hi' ? 'वर्तमान DNA मात्रा' : 'Current DNA Content'}: ${curDNA.toFixed(1)}C`,
      rX + 26,
      boxY + 22
    );
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '500 11px Inter, sans-serif';
    ctx.fillText(
      `${lang === 'hi' ? 'स्पिंडल अखंडता' : 'Spindle Integrity'}: ${derived.spindle}%`,
      rX + 26,
      boxY + 42
    );
    ctx.fillStyle = derived.aneuploidyRisk ? '#FB7185' : '#34D399';
    ctx.fillText(
      derived.aneuploidyRisk
        ? lang === 'hi'
          ? 'चेतावनी: असमान गुणसूत्र बँटवारा!'
          : 'Alert: Aneuploid Division!'
        : lang === 'hi'
        ? 'चेकपॉइंट सुरक्षा सक्रिय'
        : 'Checkpoint Guard Active',
      rX + 26,
      boxY + 62
    );
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
