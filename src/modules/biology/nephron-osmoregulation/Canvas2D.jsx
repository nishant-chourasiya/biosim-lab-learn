import { useEffect, useRef } from 'react';
import { useCanvasLoop } from '../../../utils/canvasHelpers';
import { computeModel } from './model';

export default function Canvas2D({ params, isPlaying, speed, language, resetTick }) {
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({
    particles: Array.from({ length: 20 }, (_, i) => ({ t: i / 20 })),
  });

  useEffect(() => {
    simRef.current.particles.forEach((p, i) => {
      p.t = i / 20;
    });
  }, [resetTick]);

  const canvasRef = useCanvasLoop((ctx, W, H, dt) => {
    const { params: p, isPlaying: playing, speed: spd, language: lang } = stateRef.current;
    const { derived } = computeModel(p, lang);
    const sim = simRef.current;

    if (playing) {
      const flowSpeed = (derived.gfr / 125) * 0.16 * spd;
      for (const pt of sim.particles) {
        pt.t = (pt.t + dt * flowSpeed) % 1;
      }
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

    // Cortex vs Outer/Inner Medulla Osmolarity Gradient Bands
    const cortexH = H * 0.44;
    ctx.fillStyle = 'rgba(14, 116, 144, 0.08)';
    ctx.fillRect(14, 34, W - 28, cortexH - 34);
    ctx.fillStyle = 'rgba(245, 158, 11, 0.10)';
    ctx.fillRect(14, cortexH, W - 28, H - cortexH - 14);

    ctx.textAlign = 'left';
    ctx.font = '600 10px JetBrains Mono, monospace';
    ctx.fillStyle = '#67E8F9';
    ctx.fillText(
      lang === 'hi' ? 'कॉर्टेक्स (Cortex): ~300 mOsm/L' : 'CORTEX: 300 mOsm/L',
      22,
      26
    );
    ctx.fillStyle = '#FCD34D';
    ctx.fillText(
      lang === 'hi' ? 'मेडुला प्रवणता: 300 → 1200 mOsm/L' : 'MEDULLA GRADIENT: 300 → 1200 mOsm/L',
      22,
      H - 22
    );

    // Nephron Path Coordinates (normalized to canvas)
    const pts = [
      { x: W * 0.16, y: H * 0.28 }, // 0: Glomerulus / Bowman
      { x: W * 0.34, y: H * 0.28 }, // 1: PCT
      { x: W * 0.38, y: H * 0.80 }, // 2: Descending Loop bottom
      { x: W * 0.52, y: H * 0.80 }, // 3: Hairpin turn
      { x: W * 0.56, y: H * 0.28 }, // 4: Ascending Loop -> DCT
      { x: W * 0.76, y: H * 0.28 }, // 5: Collecting Duct top
      { x: W * 0.76, y: H * 0.84 }, // 6: Collecting Duct exit
    ];

    // Draw Nephron Tubule Tube
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.stroke();

    // Glomerulus tuft
    ctx.fillStyle = 'rgba(244, 63, 94, 0.45)';
    ctx.strokeStyle = '#FB7185';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(pts[0].x, pts[0].y, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // ADH Aquaporin-2 Water Arrows exiting Collecting Duct
    if (derived.adh > 15) {
      const arrows = Math.max(1, Math.round((derived.adh / 100) * 4));
      ctx.fillStyle = '#38BDF8';
      ctx.font = '700 10px Inter, sans-serif';
      ctx.textAlign = 'left';
      for (let a = 0; a < arrows; a++) {
        const ay = H * 0.40 + a * 34;
        ctx.fillText('→ H₂O (ADH)', pts[5].x + 18, ay);
      }
    }

    // Helper to sample path at t in [0, 1]
    const samplePath = (t) => {
      const segs = pts.length - 1;
      const scaled = t * segs;
      const idx = Math.min(segs - 1, Math.floor(scaled));
      const u = scaled - idx;
      return {
        x: pts[idx].x + (pts[idx + 1].x - pts[idx].x) * u,
        y: pts[idx].y + (pts[idx + 1].y - pts[idx].y) * u,
      };
    };

    // Filtrate Particles shifting color with Osmolarity (pale cyan -> deep gold at 1200 mOsm)
    const concFrac = (derived.urineOsm - 90) / 1110;
    for (const pt of sim.particles) {
      const pos = samplePath(pt.t);
      const localConc = pt.t > 0.72 ? concFrac : pt.t > 0.3 && pt.t < 0.6 ? 0.75 : 0.15;
      const r = Math.round(56 + localConc * 190);
      const g = Math.round(189 - localConc * 30);
      const b = Math.round(248 - localConc * 220);
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Labels
    ctx.textAlign = 'center';
    ctx.font = '600 10px Inter, sans-serif';
    ctx.fillStyle = '#FECDD3';
    ctx.fillText('Glomerulus', pts[0].x, pts[0].y - 26);
    ctx.fillStyle = '#CBD5E1';
    ctx.fillText('PCT', pts[1].x, pts[1].y - 18);
    ctx.fillText('Loop of Henle', (pts[2].x + pts[3].x) * 0.5, pts[2].y + 22);
    ctx.fillText('DCT', pts[4].x + 28, pts[4].y - 18);
    ctx.fillText('Collecting Duct', pts[5].x, pts[5].y - 18);

    ctx.textAlign = 'right';
    ctx.font = '700 11px JetBrains Mono, monospace';
    ctx.fillStyle = '#FCD34D';
    ctx.fillText(`Urine: ${derived.urineOsm} mOsm/L • ${derived.urineVolL} L/d`, W - 20, 26);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
