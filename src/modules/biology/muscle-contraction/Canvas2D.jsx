import { useEffect, useRef } from 'react';
import { useCanvasLoop } from '../../../utils/canvasHelpers';
import { computeModel } from './model';

export default function Canvas2D({ params, isPlaying, speed, language, resetTick }) {
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({ cycle: 0 });

  useEffect(() => {
    simRef.current.cycle = 0;
  }, [resetTick]);

  const canvasRef = useCanvasLoop((ctx, W, H, dt) => {
    const { params: p, isPlaying: playing, speed: spd, language: lang } = stateRef.current;
    const { derived } = computeModel(p, lang);
    const sim = simRef.current;

    if (playing && !derived.rigor) {
      sim.cycle = (sim.cycle + dt * (0.45 + derived.velocity * 0.45) * spd) % (Math.PI * 2);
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
        ? 'सार्कोमीयर स्लाइडिंग फिलामेंट मॉडल (A-बैंड स्थिर)'
        : 'Sarcomere Sliding Filament Model (A-Band Remains Constant)',
      22,
      28
    );

    const cx = W * 0.5;
    const cy = H * 0.44;
    const strokeOsc = derived.rigor
      ? 1
      : derived.ca < 15
      ? 0
      : (Math.sin(sim.cycle) * 0.5 + 0.5) * (derived.contractionPct / 100);

    // Z-lines distance scales with sarcomere length
    const halfSarcomereW = (W * 0.36) * (1 - strokeOsc * 0.28);
    const zLeft = cx - halfSarcomereW;
    const zRight = cx + halfSarcomereW;
    const myoHalfW = W * 0.22; // Constant A-band width!

    // A-Band highlight zone
    ctx.fillStyle = 'rgba(244, 63, 94, 0.08)';
    ctx.fillRect(cx - myoHalfW, cy - 82, myoHalfW * 2, 164);

    // Draw Z-lines (Zigzag)
    const drawZLine = (zx) => {
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      for (let y = -74; y <= 74; y += 18) {
        const xOff = (Math.abs(y / 18) % 2 === 0 ? -4 : 4);
        if (y === -74) ctx.moveTo(zx + xOff, cy + y);
        else ctx.lineTo(zx + xOff, cy + y);
      }
      ctx.stroke();
    };
    drawZLine(zLeft);
    drawZLine(zRight);

    // Thin Actin Filaments attached to Z-lines (Cyan)
    const actinLen = W * 0.24;
    [-54, -18, 18, 54].forEach((yOff) => {
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(zLeft, cy + yOff);
      ctx.lineTo(zLeft + actinLen, cy + yOff);
      ctx.moveTo(zRight, cy + yOff);
      ctx.lineTo(zRight - actinLen, cy + yOff);
      ctx.stroke();
    });

    // Thick Myosin Filaments centered at M-line (Coral)
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 72);
    ctx.lineTo(cx, cy + 72);
    ctx.stroke();

    [-36, 0, 36].forEach((yOff) => {
      ctx.strokeStyle = '#F43F5E';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(cx - myoHalfW, cy + yOff);
      ctx.lineTo(cx + myoHalfW, cy + yOff);
      ctx.stroke();

      // Myosin Cross-bridge heads when Ca2+ >= 25
      if (derived.ca >= 25) {
        const tilt = derived.rigor ? 0.5 : Math.sin(sim.cycle) * 0.5;
        for (let h = -3; h <= 3; h++) {
          if (h === 0) continue;
          const hx = cx + h * (myoHalfW * 0.26);
          ctx.strokeStyle = derived.rigor ? '#FCA5A5' : '#FB7185';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(hx, cy + yOff);
          ctx.lineTo(hx + tilt * 6, cy + yOff - 12);
          ctx.moveTo(hx, cy + yOff);
          ctx.lineTo(hx + tilt * 6, cy + yOff + 12);
          ctx.stroke();
        }
      }
    });

    // Band Labels above & below
    ctx.textAlign = 'center';
    ctx.font = '700 10px JetBrains Mono, monospace';
    ctx.fillStyle = '#FACC15';
    ctx.fillText('Z', zLeft, cy - 84);
    ctx.fillText('Z', zRight, cy - 84);
    ctx.fillStyle = '#FDA4AF';
    ctx.fillText('← A-BAND (CONSTANT) →', cx, cy - 88);

    const hWidth = Math.max(0, (cx - myoHalfW) * 0 + (zRight - actinLen) - (zLeft + actinLen));
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText(
      `H-zone: ${hWidth > 12 ? derived.hZone.toFixed(2) + ' μm' : 'OVERLAP'}`,
      cx,
      cy + 94
    );

    if (derived.rigor) {
      ctx.fillStyle = 'rgba(244, 63, 94, 0.22)';
      ctx.strokeStyle = '#F43F5E';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(cx - 130, H - 46, 260, 24, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FECDD3';
      ctx.font = '700 11px Inter, sans-serif';
      ctx.fillText(
        lang === 'hi' ? '⚠ ATP शून्य: क्रॉस-ब्रिज लॉक (Rigor Mortis)' : '⚠ ZERO ATP: CROSS-BRIDGES LOCKED (RIGOR)',
        cx,
        H - 30
      );
    }
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
