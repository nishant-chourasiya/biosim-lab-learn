import { useEffect, useRef } from 'react';
import { useCanvasLoop } from '../../../utils/canvasHelpers';
import { computeModel } from './model';

const CODONS_NORMAL = ['AUG', 'CCU', 'AAA', 'UGG', 'GAU', 'UUC', 'GGC', 'ACA', 'CUG'];
const AA_NORMAL = ['Met', 'Pro', 'Lys', 'Trp', 'Asp', 'Phe', 'Gly', 'Thr', 'Leu'];

export default function Canvas2D({ params, isPlaying, speed, language, resetTick }) {
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({ riboPos: 0 });

  useEffect(() => {
    simRef.current.riboPos = 0;
  }, [resetTick]);

  const canvasRef = useCanvasLoop((ctx, W, H, dt) => {
    const { params: p, isPlaying: playing, speed: spd, language: lang } = stateRef.current;
    const { derived } = computeModel(p, lang);
    const sim = simRef.current;

    if (playing) {
      const stepRate = (derived.aaRate / 18) * 0.25 * spd;
      sim.riboPos = (sim.riboPos + dt * stepRate) % 1;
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

    // === TOP: TRANSCRIPTION (DNA -> mRNA) ===
    const dnaY = H * 0.22;
    const leftX = 36;
    const rightX = W - 36;

    ctx.textAlign = 'left';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = '#38BDF8';
    ctx.fillText(
      lang === 'hi' ? '1. अनुलेखन (केंद्रक: DNA → mRNA)' : '1. TRANSCRIPTION (Nucleus: DNA → mRNA)',
      22,
      28
    );

    // DNA double line
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(leftX, dnaY);
    ctx.lineTo(rightX, dnaY);
    ctx.stroke();

    // RNA Polymerase bubble moving at tx rate
    const polyX = leftX + ((sim.riboPos * (derived.tx / 65)) % 1) * (rightX - leftX - 40);
    ctx.fillStyle = 'rgba(6, 182, 212, 0.25)';
    ctx.strokeStyle = '#06B6D4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(polyX + 20, dnaY, 28, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#A5F3FC';
    ctx.font = '700 9px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('RNA Pol', polyX + 20, dnaY + 3);

    // === BOTTOM: TRANSLATION (mRNA -> Ribosome -> Polypeptide) ===
    const mrnaY = H * 0.56;
    ctx.textAlign = 'left';
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillStyle = '#34D399';
    ctx.fillText(
      lang === 'hi'
        ? '2. अनुवाद (कोशिका द्रव्य: mRNA → प्रोटीन)'
        : '2. TRANSLATION (Ribosome: mRNA → Polypeptide)',
      22,
      H * 0.40
    );

    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(leftX, mrnaY);
    ctx.lineTo(rightX, mrnaY);
    ctx.stroke();

    const codons = CODONS_NORMAL.map((c, idx) =>
      derived.isTruncated && idx === 4 ? 'UAG' : derived.stopTrigger === 2 && idx === 4 ? 'GAC' : c
    );
    const aas = AA_NORMAL.map((a, idx) =>
      derived.isTruncated && idx === 4 ? 'STOP' : a
    );

    const slotW = (rightX - leftX) / codons.length;
    const activeIdx = Math.min(
      derived.isTruncated ? 4 : codons.length - 1,
      Math.floor(sim.riboPos * codons.length)
    );

    // Draw Ribosome spanning active codon
    const riboCx = leftX + (activeIdx + 0.5) * slotW;
    ctx.fillStyle = 'rgba(16, 185, 129, 0.2)';
    ctx.strokeStyle = derived.isTruncated && activeIdx === 4 ? '#F43F5E' : '#10B981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(riboCx - 30, mrnaY - 34, 60, 56, 16);
    ctx.fill();
    ctx.stroke();

    // Codon boxes along mRNA
    codons.forEach((cod, idx) => {
      const cx = leftX + (idx + 0.5) * slotW;
      const isStop = cod === 'UAG';
      ctx.fillStyle = isStop ? '#7F1D1D' : idx === activeIdx ? '#0891B2' : '#0F172A';
      ctx.strokeStyle = isStop ? '#F43F5E' : idx === activeIdx ? '#22D3EE' : '#334155';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(cx - slotW * 0.42, mrnaY - 10, slotW * 0.84, 20, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isStop ? '#FECDD3' : '#F8FAFC';
      ctx.font = '700 10px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(cod, cx, mrnaY + 3.5);
    });

    // Growing Amino Acid Chain above Ribosome
    const chainCount = Math.min(activeIdx + 1, derived.maxAa);
    const beadStartX = riboCx - (chainCount - 1) * 18;
    const chainY = mrnaY - 56;
    for (let i = 0; i < chainCount; i++) {
      const bx = Math.max(leftX + 16, beadStartX + i * 24);
      const by = chainY - Math.sin(i * 0.8) * 6;
      if (i > 0) {
        const px = Math.max(leftX + 16, beadStartX + (i - 1) * 24);
        const py = chainY - Math.sin((i - 1) * 0.8) * 6;
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(bx, by);
        ctx.stroke();
      }
      ctx.fillStyle = i === 0 ? '#F59E0B' : '#22D3EE';
      ctx.beginPath();
      ctx.arc(bx, by, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#082F49';
      ctx.font = '700 8px Inter, sans-serif';
      ctx.fillText(aas[i], bx, by + 3);
    }

    if (derived.isTruncated) {
      ctx.fillStyle = '#FDA4AF';
      ctx.font = '700 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        lang === 'hi'
          ? '⚠ अकाल UAG स्टॉप कोडॉन — अधूरा प्रोटीन!'
          : '⚠ Premature UAG Stop Codon — Truncated Polypeptide!',
        W * 0.5,
        H - 24
      );
    } else {
      ctx.fillStyle = '#6EE7B7';
      ctx.font = '600 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        lang === 'hi'
          ? '5′-AUG प्रारंभ → पूर्ण 9-अमीनो अम्ल पॉलीपेप्टाइड'
          : '5′-AUG Start → Full 9-Amino Acid Functional Chain',
        W * 0.5,
        H - 24
      );
    }
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
