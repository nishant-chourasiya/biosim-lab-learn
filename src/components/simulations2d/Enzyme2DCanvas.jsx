import { useEffect, useRef } from 'react';
import { computeEnzymeModel } from '../../simulations/models';

export default function Enzyme2DCanvas({ params, isPlaying, speed, language, resetTick }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ params, isPlaying, speed, language });
  stateRef.current = { params, isPlaying, speed, language };

  const simRef = useRef({
    molecules: Array.from({ length: 26 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      type: i < 16 ? 'substrate' : 'inhibitor',
    })),
    products: [],
    time: 0,
  });

  useEffect(() => {
    simRef.current.products = [];
    simRef.current.time = 0;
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
      const { derived } = computeEnzymeModel(p, lang);
      const sim = simRef.current;

      if (playing) {
        sim.time += dt * spd;
        const thermalV = (0.4 + (derived.temp / 37) * 0.85) * spd;
        for (const m of sim.molecules) {
          m.x += m.vx * thermalV * dt;
          m.y += m.vy * thermalV * dt;
          if (m.x < 0.05 || m.x > 0.95) {
            m.vx *= -1;
            m.x = Math.max(0.05, Math.min(0.95, m.x));
          }
          if (m.y < 0.08 || m.y > 0.92) {
            m.vy *= -1;
            m.y = Math.max(0.08, Math.min(0.92, m.y));
          }
        }

        // Spawn glowing product sparks proportional to reactionRate
        if (Math.random() < (derived.reactionRate / 100) * 0.38 * spd) {
          const enzymeIdx = Math.floor(Math.random() * 3);
          sim.products.push({
            enzymeIdx,
            life: 1,
            dx: (Math.random() - 0.5) * 40,
            dy: -15 - Math.random() * 35,
          });
        }
        sim.products = sim.products
          .map((pr) => ({ ...pr, life: pr.life - dt * 1.1 * spd }))
          .filter((pr) => pr.life > 0);
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = canvas.width / dpr;
      const H = canvas.height / dpr;
      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = '#090F1D';
      ctx.fillRect(0, 0, W, H);

      const splitX = W * 0.53;

      // === LEFT PANEL: MICHAELIS-MENTEN & TEMP DENATURATION ===
      ctx.fillStyle = '#060B16';
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(10, 10, splitX - 16, H - 20, 8);
      ctx.fill();
      ctx.stroke();

      const gX = 48;
      const gY = 36;
      const gW = splitX - gX - 24;
      const gH = H * 0.52;

      ctx.font = '600 11px Inter, sans-serif';
      ctx.fillStyle = '#E2E8F0';
      ctx.textAlign = 'left';
      ctx.fillText(
        lang === 'hi' ? 'माइकलिस-मेंटेन बलगतिकी वक्र' : 'Michaelis-Menten Kinetics Curve',
        20,
        26
      );

      // Axes
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gX, gY);
      ctx.lineTo(gX, gY + gH);
      ctx.lineTo(gX + gW, gY + gH);
      ctx.stroke();

      ctx.font = '500 10px JetBrains Mono, monospace';
      ctx.fillStyle = '#94A3B8';
      ctx.textAlign = 'center';
      ctx.fillText('[S] (mM)', gX + gW * 0.5, gY + gH + 16);
      ctx.save();
      ctx.translate(22, gY + gH * 0.5);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('Rate V₀', 0, 0);
      ctx.restore();

      const maxV = 120;
      // Baseline Uninhibited 37°C dashed curve
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const s = (i / 50) * 100;
        const v = (100 * s) / (20 + s);
        const px = gX + (s / 100) * gW;
        const py = gY + gH - (v / maxV) * gH;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Current Live Curve
      ctx.strokeStyle = derived.denaturationLoss > 0.4 ? '#F43F5E' : '#10B981';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const s = (i / 50) * 100;
        const v = (derived.vMaxAtTemp * s) / (derived.kmApp + s);
        const px = gX + (s / 100) * gW;
        const py = gY + gH - Math.min(1, v / maxV) * gH;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Current operating dot
      const dotX = gX + (derived.substrate / 100) * gW;
      const dotY = gY + gH - Math.min(1, derived.reactionRate / maxV) * gH;
      ctx.fillStyle = '#22D3EE';
      ctx.shadowColor = '#22D3EE';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Inset Temperature Activity & Denaturation Curve at bottom-left
      const tY = gY + gH + 34;
      const tH = H - tY - 24;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(gX, tY);
      ctx.lineTo(gX, tY + tH);
      ctx.lineTo(gX + gW, tY + tH);
      ctx.stroke();

      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let t = 10; t <= 70; t += 2) {
        const kb = Math.pow(1.75, (Math.min(t, 45) - 37) / 10);
        const dl = t <= 43 ? 0 : 1 / (1 + Math.exp(-(t - 52) / 2.6));
        const act = Math.min(1.25, kb * (1 - dl));
        const px = gX + ((t - 10) / 60) * gW;
        const py = tY + tH - (act / 1.35) * tH;
        if (t === 10) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Current Temp marker
      const curTX = gX + ((derived.temp - 10) / 60) * gW;
      ctx.strokeStyle = derived.temp > 45 ? '#F43F5E' : '#22D3EE';
      ctx.beginPath();
      ctx.moveTo(curTX, tY);
      ctx.lineTo(curTX, tY + tH);
      ctx.stroke();

      ctx.font = '500 10px Inter, sans-serif';
      ctx.fillStyle = '#FCD34D';
      ctx.textAlign = 'left';
      ctx.fillText(
        lang === 'hi'
          ? `तापमान वक्र (${derived.temp}°C • 45°C+ विकृतीकरण)`
          : `Temp Profile (${derived.temp}°C • Denatures >45°C)`,
        gX + 4,
        tY + 10
      );

      // === RIGHT PANEL: LOCK & KEY + COMPETITIVE INHIBITION CHAMBER ===
      const rX = splitX + 4;
      const rW = W - splitX - 14;
      ctx.fillStyle = '#060B16';
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(rX, 10, rW, H - 20, 8);
      ctx.fill();
      ctx.stroke();

      ctx.font = '600 11px Inter, sans-serif';
      ctx.fillStyle = '#E2E8F0';
      ctx.textAlign = 'center';
      ctx.fillText(
        lang === 'hi' ? 'ताला-चाबी सक्रिय स्थल कक्ष' : 'Lock & Key Molecular Chamber',
        rX + rW * 0.5,
        28
      );

      // Draw 3 Enzymes
      const enzymeCenters = [
        { x: rX + rW * 0.3, y: H * 0.35 },
        { x: rX + rW * 0.7, y: H * 0.42 },
        { x: rX + rW * 0.48, y: H * 0.7 },
      ];

      const denatured = derived.denaturationLoss > 0.35;
      const inhibitedCount = Math.round((derived.inhibitorBlockPct / 100) * 3);

      enzymeCenters.forEach((ec, idx) => {
        ctx.save();
        ctx.translate(ec.x, ec.y);
        const wobble = denatured ? Math.sin(sim.time * 12 + idx) * 0.25 : Math.sin(sim.time * 1.5 + idx) * 0.08;
        ctx.rotate(wobble);

        // Enzyme Pac-Man / Notched Active Site shape
        ctx.fillStyle = denatured
          ? 'rgba(100, 116, 139, 0.55)'
          : 'rgba(6, 182, 212, 0.24)';
        ctx.strokeStyle = denatured ? '#94A3B8' : '#06B6D4';
        ctx.lineWidth = 2.5;

        const mouthAngle = denatured ? 0.95 : 0.42; // Unfolded active site when denatured!
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 26, mouthAngle, Math.PI * 2 - mouthAngle);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Inhibitor wedged in active site
        if (!denatured && idx < inhibitedCount) {
          ctx.fillStyle = '#F43F5E';
          ctx.beginPath();
          ctx.moveTo(6, 0);
          ctx.lineTo(26, -11);
          ctx.lineTo(26, 11);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      });

      // Draw free substrates (emerald) & inhibitors (coral)
      const activeSubstrates = Math.round((derived.substrate / 100) * 16);
      const activeInhibitors = Math.round((derived.inhibitor / 100) * 10);
      let sDrawn = 0;
      let iDrawn = 0;

      for (const m of sim.molecules) {
        if (m.type === 'substrate') {
          if (sDrawn >= activeSubstrates) continue;
          sDrawn++;
          ctx.fillStyle = '#10B981';
          ctx.beginPath();
          ctx.arc(rX + 12 + m.x * (rW - 24), 42 + m.y * (H - 80), 5.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          if (iDrawn >= activeInhibitors) continue;
          iDrawn++;
          const mx = rX + 12 + m.x * (rW - 24);
          const my = 42 + m.y * (H - 80);
          ctx.fillStyle = '#F43F5E';
          ctx.beginPath();
          ctx.moveTo(mx - 6, my);
          ctx.lineTo(mx + 5, my - 5);
          ctx.lineTo(mx + 5, my + 5);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Glowing Products popping out
      for (const pr of sim.products) {
        const ec = enzymeCenters[pr.enzymeIdx];
        ctx.fillStyle = `rgba(167, 243, 208, ${pr.life})`;
        ctx.beginPath();
        ctx.arc(ec.x + 24 + pr.dx * (1 - pr.life), ec.y + pr.dy * (1 - pr.life), 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Legend bottom-right
      ctx.font = '600 10px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#10B981';
      ctx.fillText(lang === 'hi' ? '● सबस्ट्रेट' : '● Substrate', rX + 14, H - 18);
      ctx.fillStyle = '#F43F5E';
      ctx.fillText(lang === 'hi' ? '▲ अवरोधक' : '▲ Inhibitor', rX + 90, H - 18);
      if (denatured) {
        ctx.fillStyle = '#FCA5A5';
        ctx.textAlign = 'right';
        ctx.fillText(lang === 'hi' ? 'विकृत (Denatured)' : 'DENATURED', rX + rW - 12, H - 18);
      }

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
