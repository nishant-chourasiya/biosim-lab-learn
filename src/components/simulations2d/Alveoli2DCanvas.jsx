import { useEffect, useRef } from 'react';
import { computeAlveoliModel } from '../../simulations/models';

export default function Alveoli2DCanvas({ params, isPlaying, speed, language, resetTick }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({
    breathPhase: 0,
    rbcs: Array.from({ length: 10 }, (_, i) => ({ t: i / 10 })),
    o2Particles: Array.from({ length: 18 }, () => ({
      t: Math.random(),
      angle: (Math.random() - 0.5) * 1.6,
    })),
    co2Particles: Array.from({ length: 12 }, () => ({
      t: Math.random(),
      angle: (Math.random() - 0.5) * 1.4,
    })),
  });

  useEffect(() => {
    simRef.current.breathPhase = 0;
  }, [resetTick]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const draw = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const { params: p, isPlaying: playing, speed: spd, language: lang } = stateRef.current;
      const { derived } = computeAlveoliModel(p, lang);
      const sim = simRef.current;

      if (playing) {
        const breathsPerSec = derived.breathingRate / 60;
        sim.breathPhase = (sim.breathPhase + dt * breathsPerSec * spd) % 1;

        for (const r of sim.rbcs) {
          r.t = (r.t + dt * 0.22 * spd) % 1;
        }
        const diffRate = (0.3 + derived.diffusionEfficiency * 0.7) * spd;
        for (const o of sim.o2Particles) {
          o.t = (o.t + dt * 0.45 * diffRate) % 1;
        }
        for (const c of sim.co2Particles) {
          c.t = (c.t + dt * 0.4 * diffRate) % 1;
        }
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = canvas.width / dpr;
      const H = canvas.height / dpr;
      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = '#090F1D';
      ctx.fillRect(0, 0, W, H);

      const leftW = W * 0.62;
      // === LEFT: ALVEOLUS + PULMONARY CAPILLARY ===
      ctx.fillStyle = '#060B16';
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(10, 10, leftW - 16, H - 20, 8);
      ctx.fill();
      ctx.stroke();

      const cx = leftW * 0.5;
      const cy = H * 0.46;
      const expand = Math.sin(sim.breathPhase * Math.PI * 2 - Math.PI * 0.5) * 0.5 + 0.5;
      const alvR = Math.min(leftW, H) * (0.24 + expand * 0.06);

      // Alveolar neck (bronchiole)
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(cx - 22, 18, 44, cy - alvR - 6);

      // Air flow arrow in bronchiole
      const inhaling = sim.breathPhase < 0.5;
      ctx.fillStyle = inhaling ? '#38BDF8' : '#F59E0B';
      ctx.font = '700 10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        inhaling
          ? lang === 'hi'
            ? '↓ अंतःश्वसन (O₂ अंदर)'
            : '↓ INHALE (O₂ In)'
          : lang === 'hi'
          ? '↑ निःश्वसन (CO₂ बाहर)'
          : '↑ EXHALE (CO₂ Out)',
        cx,
        32
      );

      // Alveolus sac (damaged surfaceArea reduces lobulation & turns dashed/ragged)
      const isDamaged = derived.surfaceArea < 65;
      ctx.save();
      ctx.fillStyle = `rgba(244, 114, 182, ${0.12 + (derived.inspiredO2 / 100) * 0.14})`;
      ctx.strokeStyle = isDamaged ? '#F59E0B' : '#FB7185';
      ctx.lineWidth = isDamaged ? 2.5 : 3.5;
      if (isDamaged) ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.arc(cx, cy, alvR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#FBCFE8';
      ctx.font = '600 11px Inter, sans-serif';
      ctx.fillText(
        lang === 'hi' ? 'कूपिका वायु कोश (Alveolus)' : 'Alveolar Air Sac',
        cx,
        cy - 8
      );
      ctx.font = '700 12px JetBrains Mono, monospace';
      ctx.fillStyle = '#38BDF8';
      ctx.fillText(`PAO₂: ${derived.pAO2} mmHg`, cx, cy + 12);

      // Capillary wrapping below/around alveolus
      const capR = alvR + 28;
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.95)';
      ctx.lineWidth = 26;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, capR, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, capR - 13, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, capR + 13, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      // Flowing RBCs changing color from venous blue-violet to oxygenated crimson
      const oxySat = (derived.spo2 - 40) / 60;
      for (const r of sim.rbcs) {
        // Right to left or left to right along arc (0.85pi -> 0.15pi)
        const angle = 0.85 * Math.PI - r.t * 0.7 * Math.PI;
        const rx = cx + Math.cos(angle) * capR;
        const ry = cy + Math.sin(angle) * capR;

        // Smoothly oxygenate as t goes 0 -> 1, capped by derived.spo2
        const localOxy = Math.min(1, r.t * 1.25) * oxySat;
        const cr = Math.round(99 + localOxy * 145);
        const cg = Math.round(102 - localOxy * 45);
        const cb = Math.round(241 - localOxy * 155);

        ctx.fillStyle = `rgb(${cr}, ${cg}, ${cb})`;
        ctx.beginPath();
        ctx.ellipse(rx, ry, 9, 6, angle + Math.PI * 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.25)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // O2 particles diffusing from Alveolus -> Capillary
      const activeO2 = Math.max(4, Math.round((derived.surfaceArea / 100) * 18));
      ctx.fillStyle = '#22D3EE';
      for (let i = 0; i < activeO2; i++) {
        const o = sim.o2Particles[i];
        const a = Math.PI * 0.5 + o.angle * 0.75;
        const rad = alvR * 0.45 + o.t * (capR - alvR * 0.45);
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // CO2 particles diffusing Capillary -> Alveolus
      ctx.fillStyle = '#F59E0B';
      for (const c of sim.co2Particles) {
        const a = Math.PI * 0.5 + c.angle * 0.75;
        const rad = capR - c.t * (capR - alvR * 0.4);
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 3.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Legend bottom-left
      ctx.textAlign = 'left';
      ctx.font = '600 10px Inter, sans-serif';
      ctx.fillStyle = '#22D3EE';
      ctx.fillText('● O₂ → Capillary', 20, H - 22);
      ctx.fillStyle = '#F59E0B';
      ctx.fillText('● CO₂ → Alveolus', 130, H - 22);

      // === RIGHT PANEL: PARTIAL PRESSURE BARS + DISSOCIATION CURVE ===
      const rX = leftW + 2;
      const rW = W - leftW - 12;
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
        lang === 'hi' ? 'गैस आंशिक दाब (mmHg)' : 'Partial Pressure Bars',
        rX + rW * 0.5,
        28
      );

      const drawBar = (bx, label, val, maxVal, color) => {
        const barW = 28;
        const barH = H * 0.36;
        const by = 48;
        ctx.fillStyle = '#111827';
        ctx.strokeStyle = '#1E293B';
        ctx.beginPath();
        ctx.roundRect(bx - barW / 2, by, barW, barH, 5);
        ctx.fill();
        ctx.stroke();

        const fillH = Math.min(1, val / maxVal) * (barH - 4);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(bx - barW / 2 + 2, by + barH - 2 - fillH, barW - 4, fillH, 4);
        ctx.fill();

        ctx.font = '700 11px JetBrains Mono, monospace';
        ctx.fillStyle = color;
        ctx.fillText(`${val}`, bx, by + barH + 16);
        ctx.font = '500 10px Inter, sans-serif';
        ctx.fillStyle = '#94A3B8';
        ctx.fillText(label, bx, by + barH + 30);
      };

      drawBar(rX + rW * 0.28, 'PaO₂', derived.paO2, 160, '#10B981');
      drawBar(rX + rW * 0.72, 'PaCO₂', derived.paCO2, 90, '#F59E0B');

      // Mini O2-Hb Sigmoid Curve at bottom-right
      const cX = rX + 26;
      const cY = H * 0.62;
      const cW = rW - 42;
      const cH = H * 0.28;

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cX, cY);
      ctx.lineTo(cX, cY + cH);
      ctx.lineTo(cX + cW, cY + cH);
      ctx.stroke();

      ctx.strokeStyle = '#F43F5E';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const pO2 = (i / 50) * 140;
        const sat = Math.pow(pO2, 2.7) / (Math.pow(pO2, 2.7) + Math.pow(26.8, 2.7));
        const px = cX + (pO2 / 140) * cW;
        const py = cY + cH - sat * cH;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Current Operating Point
      const opX = cX + Math.min(1, derived.paO2 / 140) * cW;
      const opY = cY + cH - (derived.spo2 / 100) * cH;
      ctx.fillStyle = '#22D3EE';
      ctx.shadowColor = '#22D3EE';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(opX, opY, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.font = '600 10px Inter, sans-serif';
      ctx.fillStyle = '#FDA4AF';
      ctx.textAlign = 'center';
      ctx.fillText(
        lang === 'hi' ? 'Hb-O₂ वियोजन वक्र' : 'O₂-Hb Dissociation Curve',
        rX + rW * 0.5,
        cY + cH + 16
      );

      ctx.restore();
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
